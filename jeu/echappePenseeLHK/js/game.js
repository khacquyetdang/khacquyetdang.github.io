// Les règles du jeu, à chaque image
import { ZONES, RAR, BASEW, WH, ZW, WORLDW, WORLD, TAPIS, SHOP, PORTAL, PORTAL_BTN, RESPAWN, PICKS, ROCK_HP, ROCK_RESPAWN,
  rockReward, zoneX, px, tapisGain, weapon } from './config.js';
import { st, save, totalSpd, income, shelfCap } from './state.js';
import { player, world, zoneOf, spawnEgg, burst, addFloat, resetPlayer, updateEffects } from './world.js';
import { inputVec, consumeAttack, consumeDrop } from './input.js';
import { fmt, rnd } from './utils.js';
import { rarCol } from './render/sprites.js';
import { toast } from './ui/toast.js';
import { openShop } from './ui/shopScreen.js';
import { openPortalScreen } from './ui/portalScreen.js';
import { setTapisVisible } from './ui/tapisPanel.js';

export const game = { onTapis: false };
let nearShop = false, nearPortal = false, nearBtn = false, warnZone = -2, saveT = 0, hintT = 0;

// ---------- Œufs ----------
// Ramener les œufs à la base. Base pleine : l'œuf le plus nul part et le nouveau le remplace.
function deposit() {
  let gain = 0;
  for (const d of player.carry) {
    gain += d.v; st.seen[d.k] = true;
    const egg = { k: d.k, v: d.v, r: d.r, n: d.n };
    if (st.slots.length < shelfCap()) st.slots.push(egg);
    else {
      let mi = 0;
      st.slots.forEach((s, i) => { if (s.v < st.slots[mi].v) mi = i; });
      if (d.v > st.slots[mi].v) st.slots[mi] = egg;
    }
  }
  st.money += gain;
  addFloat(player.x, player.y - 50, '+' + fmt(gain) + ' LK', '#2e7d32', 1.6);
  burst(player.x, player.y, '#ffd84d', 24);
  player.carry = [];
  save();
}

function updateEggs(dt, now) {
  const eggs = world.eggs;
  for (let i = eggs.length - 1; i >= 0; i--) {
    const e = eggs[i]; e.t += dt;
    const d = Math.hypot(e.x - player.x, e.y - player.y);
    if (e.wait) { if (d > 90) e.wait = false; continue; }
    if (player.carry.length || d >= 40) continue;
    player.carry.push({ ...e.d, from: { zi: e.zi, x: e.x, y: e.y } });
    eggs.splice(i, 1);
    burst(e.x, e.y, rarCol(e.d.r, now), 14);
    addFloat(e.x, e.y - 30, e.d.n + ' (' + RAR[e.d.r].name + ')', ZONES[e.zi].dark ? '#fff' : '#2b2140');
    if ('SEi'.includes(e.d.r)) toast('✨ ' + RAR[e.d.r].name.toUpperCase() + ' ! ' + e.d.n + ' ✨', 2.2);
    const zi = e.zi;
    setTimeout(() => { if (ZONES[zi]) spawnEgg(zi); }, 3000 + Math.random() * 3000);
  }
  if (player.x < BASEW && player.carry.length) deposit();
}

// Relâcher l'œuf qu'on ne veut pas : il revient à sa place
function updateDrop() {
  if (!consumeDrop() || !player.carry.length) return;
  for (const d of player.carry) {
    const { from, ...egg } = d;
    if (from) { spawnEgg(from.zi, { x: from.x, y: from.y, d: ZONES[from.zi].eggs.find(e => e.k === egg.k) || egg }); burst(from.x, from.y, '#fff', 10); }
  }
  addFloat(player.x, player.y - 50, '↩️ L\'œuf retourne à sa place', '#5d4037', 1.2);
  player.carry = [];
}

// ---------- Déplacement, tapis, marchand ----------
function movePlayer(dt) {
  const v = inputVec(), sp = px(totalSpd());
  player.x = Math.max(30, Math.min(WORLDW - 30, player.x + v.x * sp * dt));
  player.y = Math.max(40, Math.min(WH - 30, player.y + v.y * sp * dt));
  if (Math.abs(v.x) > .1) player.face = v.x > 0 ? 1 : -1;
  player.inv -= dt;
  return Math.hypot(v.x, v.y) > .1;
}

function updateTapis(dt, moving) {
  const T = TAPIS;
  game.onTapis = player.x > T.x && player.x < T.x + T.w && player.y > T.y && player.y < T.y + T.h;
  player.bob += (game.onTapis ? 22 : moving ? 14 : 3) * dt;
  if (game.onTapis) {
    const g = tapisGain(st.lvl);
    st.spd += g * dt;
    if (Math.random() < dt * 4) addFloat(player.x + rnd(-30, 30), player.y - 40, '+' + fmt(g) + ' ⚡', '#1565c0', .9);
  }
  setTapisVisible(game.onTapis);
}

// Le marchand et le portail ne sortent pas de la base : on va les voir
function updateBaseSpots() {
  const dShop = Math.hypot(player.x - SHOP.x, player.y - SHOP.y);
  if (dShop < 70 && !nearShop) { nearShop = true; openShop(); }
  if (dShop > 130) nearShop = false;
  if (WORLD !== 1 || !st.portal) return;
  const dPortal = Math.hypot(player.x - PORTAL.x, player.y - PORTAL.y);
  if (dPortal < 60 && !nearPortal) { nearPortal = true; openPortalScreen(); }
  if (dPortal > 120) nearPortal = false;
}

// Le bouton de la zone 6 : il faut lui donner un œuf de rareté i pour ouvrir le portail
function takeIEgg() {
  let i = player.carry.findIndex(e => e.r === 'i');
  if (i >= 0) return player.carry.splice(i, 1)[0];
  i = st.inv.findIndex(e => e.r === 'i');
  if (i >= 0) return st.inv.splice(i, 1)[0];
  i = st.slots.findIndex(e => e.r === 'i');
  if (i >= 0) return st.slots.splice(i, 1)[0];
  return null;
}
function updatePortalButton() {
  if (WORLD !== 1) return;
  const d = Math.hypot(player.x - PORTAL_BTN.x, player.y - PORTAL_BTN.y);
  if (d > 110) { nearBtn = false; return; }
  if (d > 55 || nearBtn) return;
  nearBtn = true;
  if (st.portal) { toast('🌀 Le portail est déjà ouvert dans ta base !'); return; }
  const egg = takeIEgg();
  if (!egg) { toast('🔴 Pour appuyer sur le bouton, il faut un œuf de rareté <b>i</b> (Impossible)', 3); return; }
  st.portal = true; save();
  burst(PORTAL_BTN.x, PORTAL_BTN.y, '#b388ff', 50); world.shake = .4;
  toast('🌀 Tu as donné ton ' + egg.n + ' au bouton…<br>Un portail s\'est ouvert dans ta base !', 3.5);
}

function warnOnZoneChange(pz) {
  if (pz === warnZone) return;
  warnZone = pz;
  if (pz < 0) return;
  const z = ZONES[pz];
  toast(z.name + ' · poursuiveur : ' + z.cn + ' (⚡' + fmt(z.cs) + ')<br>' +
    (totalSpd() >= z.cs ? '✅ Tu es plus rapide !' : '⚠️ Il est plus rapide que toi !'), 2.2);
}

// ---------- Attaque : pioche sur les rochers, épée sur les poursuiveurs ----------
let swordCd = 0, mineCd = 0;
const MINE_RANGE = 95;
function updateAttack(dt) {
  swordCd -= dt; mineCd -= dt;
  player.swing = Math.max(0, (player.swing || 0) - dt);
  player.dig = Math.max(0, (player.dig || 0) - dt);
  if (!consumeAttack()) return;
  const mined = WORLD === 1 && mine();
  const s = weapon(st);
  if (!s || swordCd > 0) { if (!mined && !s) addFloat(player.x, player.y - 50, 'Achète une épée ou une pioche !', '#757575', 1); return; }
  swordCd = s.cooldown; player.swing = .3;
  let hits = 0;
  for (const c of world.chasers) {
    if (c.dead > 0) continue;
    const dx = c.x - player.x, dy = c.y - player.y, d = Math.hypot(dx, dy) || 1;
    if (d > s.range + c.size) continue;
    hits++;
    c.kx = dx / d * s.push * 4; c.ky = dy / d * s.push * 4; // repoussé
    c.stun = s.stun; c.chase = false;
    burst(c.x, c.y, '#ffeb3b', 16);
    if (s.dmg > 0) {
      c.hp -= s.dmg;
      addFloat(c.x, c.y - c.size - 20, '-' + String(s.dmg).replace('.', ',') + ' ❤️', '#c62828', 1);
      if (c.hp <= 0) knockOut(c);
    } else addFloat(c.x, c.y - c.size - 20, '💫 Étourdi !', '#e65100', 1);
  }
  if (!hits && !mined) addFloat(player.x, player.y - 50, 'Raté !', '#757575', .7);
}

const nearRock = () => world.rocks.find(r => !r.dead && Math.hypot(r.x - player.x, r.y - player.y) < MINE_RANGE);
function mine() {
  const r = nearRock();
  if (!r) return false;
  if (!st.pick) { addFloat(r.x, r.y - 50, '⛏️ Il te faut une pioche !', '#757575', 1); return true; }
  if (mineCd > 0) return true;
  mineCd = .35; player.dig = .25;
  r.hp -= PICKS[st.pick - 1].power; r.shake = .2;
  burst(r.x, r.y, '#9e9e9e', 10);
  if (r.hp <= 0) {
    const gain = rockReward(r.zi);
    st.money += gain; save(); r.dead = ROCK_RESPAWN;
    burst(r.x, r.y, '#ffd54f', 30); world.shake = .15;
    addFloat(r.x, r.y - 40, '💎 +' + fmt(gain) + ' LK', '#2e7d32', 1.6);
  } else addFloat(r.x, r.y - 50, '⛏️ ' + r.hp + ' / ' + ROCK_HP[r.zi], '#5d4037', .6);
  return true;
}
function updateRocks(dt) {
  for (const r of world.rocks) {
    r.shake = Math.max(0, r.shake - dt);
    if (r.dead > 0) { r.dead -= dt; if (r.dead <= 0) { r.hp = ROCK_HP[r.zi]; burst(r.x, r.y, '#bdbdbd', 12); } }
  }
}

// ---------- Poursuiveurs ----------
function knockOut(c) {
  const z = ZONES[c.zi];
  c.dead = RESPAWN; c.stun = 0; c.kx = c.ky = 0;
  burst(c.x, c.y, '#ff5722', 40); world.shake = .25;
  if (z.jet) { // Monde 2 : un monstre tué donne des jetons
    st.jetons += z.jet; save();
    addFloat(c.x, c.y - 30, '💥 +' + z.jet + ' 🪙', '#d84315', 1.6);
    toast('💥 ' + z.cn + ' est KO ! +' + z.jet + ' jeton' + (z.jet > 1 ? 's' : ''), 2);
  } else {
    addFloat(c.x, c.y - 30, '💥 KO !', '#d84315', 1.6);
    toast('💥 ' + z.cn + ' est KO ! Il revient dans ' + RESPAWN + ' s', 2);
  }
}
function respawn(c) {
  c.hp = ZONES[c.zi].hp;
  const left = player.x - zoneX(c.zi) > ZW / 2; // réapparaît du côté opposé au joueur
  c.x = zoneX(c.zi) + (left ? rnd(150, 400) : rnd(ZW - 400, ZW - 80));
  c.y = rnd(100, WH - 80);
  burst(c.x, c.y, '#9c27b0', 20);
}
function caught(c) {
  const lost = player.carry.length;
  toast('😱 ' + ZONES[c.zi].cn + ' t\'a attrapé !' + (lost ? '<br>Tu as perdu ' + (lost > 1 ? 'tes œufs' : 'ton œuf') : ''), 2.2);
  burst(player.x, player.y, '#e53935', 30);
  resetPlayer();
  player.inv = 2; world.shake = .4;
}
function updateChasers(dt, pz) {
  for (const c of world.chasers) {
    if (c.dead > 0) { c.dead -= dt; if (c.dead <= 0) respawn(c); continue; }
    if (c.kx || c.ky) { // glissade quand il est repoussé
      c.x += c.kx * dt; c.y += c.ky * dt;
      c.kx *= Math.pow(.02, dt); c.ky *= Math.pow(.02, dt);
      if (Math.hypot(c.kx, c.ky) < 20) c.kx = c.ky = 0;
      c.x = Math.max(zoneX(c.zi) + 60, Math.min(zoneX(c.zi) + ZW - 40, c.x));
      c.y = Math.max(60, Math.min(WH - 40, c.y));
    }
    if (c.stun > 0) { c.stun -= dt; continue; }
    const z = ZONES[c.zi], dx = player.x - c.x, dy = player.y - c.y, d = Math.hypot(dx, dy);
    c.chase = pz === c.zi && player.inv <= 0 && d < (c.chase ? 520 : 260);
    let vx, vy, s;
    if (c.chase) { vx = dx / d; vy = dy / d; s = px(z.cs); }
    else {
      c.t -= dt;
      if (c.t <= 0) { c.a = Math.random() * 7; c.t = rnd(1, 3); }
      vx = Math.cos(c.a); vy = Math.sin(c.a); s = 90;
    }
    c.x += vx * s * dt; c.y += vy * s * dt;
    if (Math.abs(vx) > .2) c.face = vx > 0 ? 1 : -1;
    const x0 = zoneX(c.zi) + 60, x1 = zoneX(c.zi) + ZW - 40;
    if (c.x < x0 || c.x > x1) { c.x = Math.max(x0, Math.min(x1, c.x)); c.a = Math.PI - c.a; }
    if (c.y < 60 || c.y > WH - 40) { c.y = Math.max(60, Math.min(WH - 40, c.y)); c.a = -c.a; }
    if (player.inv <= 0 && d < c.size + 26) { caught(c); return; }
  }
}

export function update(dt, now) {
  st.money += income() * dt;
  const moving = movePlayer(dt);
  updateTapis(dt, moving);
  updateBaseSpots();
  updatePortalButton();
  const pz = zoneOf(player.x);
  warnOnZoneChange(pz);
  updateEggs(dt, now);
  updateDrop();
  updateAttack(dt);
  updateRocks(dt);
  updateChasers(dt, pz);
  updateEffects(dt);
  hintT += dt;
  if (st.spd < 1 && hintT > 4 && !game.onTapis) { hintT = -6; toast('🏃 Monte sur le tapis de course pour gagner de la vitesse !', 3); }
  saveT += dt;
  if (saveT > 3) { saveT = 0; save(); }
}

// Pendant qu'un écran est ouvert, les œufs de la base rapportent quand même
export function idle(dt) {
  st.money += income() * dt;
  setTapisVisible(false);
}
