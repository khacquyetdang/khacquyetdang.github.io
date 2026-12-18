// Œufs, poursuiveurs, joueur (avec son aura) et effets
import { ctx } from './canvas.js';
import { drawSprite, drawEggIcon, rarCol } from './sprites.js';
import { ZONES, SWORDS, PICKS, CHASER_HP, ROCK_HP, swordStats } from '../config.js';
import { st, auraDef } from '../state.js';
import { player, world } from '../world.js';
import { rnd } from '../utils.js';

export function drawEgg(e, now) {
  const bob = Math.sin(e.t * 3) * 3;
  if ('LSEi'.includes(e.d.r)) { // halo pour les œufs rares
    ctx.save(); ctx.globalAlpha = .35 + .2 * Math.sin(e.t * 5); ctx.fillStyle = rarCol(e.d.r, now);
    ctx.beginPath(); ctx.arc(e.x, e.y + bob, 36, 0, 7); ctx.fill(); ctx.restore();
  }
  ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.beginPath(); ctx.ellipse(e.x, e.y + 26, 18, 6, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.strokeStyle = rarCol(e.d.r, now); ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(e.x, e.y + bob, 25, 0, 7); ctx.fill(); ctx.stroke();
  drawEggIcon(e.d.k, e.x, e.y + bob, 40);
}

// Barre de vie (seulement quand il a été blessé)
function drawHpBar(c, y) {
  const max = CHASER_HP[c.zi];
  if (c.hp >= max) return;
  const w = c.size * 1.6, bx = c.x - w / 2, by = y - c.size - 34;
  ctx.fillStyle = '#2b2140'; ctx.fillRect(bx - 2, by - 2, w + 4, 12);
  ctx.fillStyle = '#ef9a9a'; ctx.fillRect(bx, by, w, 8);
  ctx.fillStyle = '#e53935'; ctx.fillRect(bx, by, w * c.hp / max, 8);
}

export function drawChaser(c, now) {
  if (c.dead > 0) return; // KO : invisible jusqu'à son retour
  const z = ZONES[c.zi], s = c.size, y = c.y + Math.sin(now * 8 + c.x * .01) * 3;
  drawHpBar(c, y);
  ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(c.x, c.y + s * .95, s * .8, s * .22, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.strokeStyle = c.chase ? '#e53935' : '#2b2140'; ctx.lineWidth = c.chase ? 6 : 4;
  ctx.beginPath(); ctx.arc(c.x, y, s, 0, 7); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(c.x, y); ctx.scale(c.face, 1); drawSprite(z.chaser, 0, 0, s * 1.8); ctx.restore();
  if (c.stun > 0) { // étoiles qui tournent au-dessus de la tête
    ctx.fillStyle = '#ffc107'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 0; i < 3; i++) { const a = now * 5 + i * 2.1; ctx.fillText('★', c.x + Math.cos(a) * s * .7, y - s - 8 + Math.sin(a) * 6); }
  } else if (c.chase) {
    ctx.fillStyle = '#e53935'; ctx.font = 'bold 30px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('!', c.x, y - s - 18);
  }
}

function drawAura(x, y, now) {
  const a = auraDef();
  if (!a) return;
  ctx.save();
  ctx.globalAlpha = .25 + .1 * Math.sin(now * 4); ctx.fillStyle = a.cols[0];
  ctx.beginPath(); ctx.arc(x, y, 54, 0, 7); ctx.fill();
  ctx.globalAlpha = .9;
  for (let i = 0; i < 12; i++) {
    const ang = now * 2 + i / 12 * Math.PI * 2, r = 48 + 6 * Math.sin(now * 5 + i);
    ctx.fillStyle = a.cols[i % a.cols.length];
    ctx.beginPath(); ctx.arc(x + Math.cos(ang) * r, y + Math.sin(ang) * r, 6, 0, 7); ctx.fill();
  }
  if (a.zap && Math.floor(now * 8) % 3 === 0) { // éclairs
    ctx.strokeStyle = a.cols[0]; ctx.lineWidth = 3; ctx.beginPath();
    const ang = Math.random() * 7;
    let zx = x + Math.cos(ang) * 30, zy = y + Math.sin(ang) * 30;
    ctx.moveTo(zx, zy);
    for (let k = 0; k < 4; k++) { zx += Math.cos(ang) * 10 + rnd(-8, 8); zy += Math.sin(ang) * 10 + rnd(-8, 8); ctx.lineTo(zx, zy); }
    ctx.stroke();
  }
  ctx.restore();
}

// Rocher à casser avec la pioche (cristaux de la couleur de la zone, fissures quand il s'abîme)
const CRYSTAL = ['#66bb6a', '#ffa726', '#ec407a', '#5c6bc0', '#8d6e63', '#b388ff'];
export function drawRock(r) {
  if (r.dead > 0) return;
  const x = r.x + (r.shake > 0 ? rnd(-3, 3) : 0), y = r.y;
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(x, y + 26, 40, 9, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#9e9e9e'; ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 4;
  ctx.beginPath();
  [[-42, 24], [-36, -8], [-14, -30], [16, -28], [40, -4], [44, 24]].forEach(([dx, dy], i) => i ? ctx.lineTo(x + dx, y + dy) : ctx.moveTo(x + dx, y + dy));
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = CRYSTAL[r.zi];
  for (const [dx, dy, h] of [[-16, -6, 18], [4, -14, 24], [22, -2, 16]]) {
    ctx.beginPath(); ctx.moveTo(x + dx - 6, y + dy + 8); ctx.lineTo(x + dx, y + dy - h); ctx.lineTo(x + dx + 6, y + dy + 8); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  const dmg = 1 - r.hp / ROCK_HP[r.zi]; // fissures
  if (dmg > 0) {
    ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(x - 30, y + 18); ctx.lineTo(x - 18, y + 6); ctx.lineTo(x - 22, y - 6);
    if (dmg > .4) { ctx.moveTo(x + 30, y + 20); ctx.lineTo(x + 18, y + 4); ctx.lineTo(x + 26, y - 10); }
    if (dmg > .7) { ctx.moveTo(x - 4, y + 22); ctx.lineTo(x + 2, y + 8); ctx.lineTo(x - 6, y - 2); }
    ctx.stroke();
  }
}

// La pioche dans l'autre main, qui creuse pendant un coup
function drawPick(x, y) {
  const p = PICKS[st.pick - 1], f = -player.face, dig = player.dig || 0;
  ctx.save();
  ctx.translate(x + f * 36, y + 6);
  ctx.scale(f, 1);
  ctx.rotate(dig > 0 ? 1.2 - dig * 4 : 0.2);
  drawSprite(p.k, 0, -16, 50);
  ctx.restore();
}

// L'épée dans la main, qui tourne pendant un coup
function drawSword(x, y) {
  const sw = SWORDS[st.sword - 1], f = player.face, swing = player.swing || 0;
  if (swing > 0) { // trace du coup
    const r = swordStats(st.sword).range;
    ctx.save(); ctx.globalAlpha = swing * 2; ctx.strokeStyle = '#fff'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(x, y, r * .8, -1.2, 1.2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, r * .8, Math.PI - 1.2, Math.PI + 1.2); ctx.stroke(); ctx.restore();
  }
  ctx.save();
  ctx.translate(x + f * 36, y + 4);
  ctx.scale(f, 1);
  ctx.rotate(swing > 0 ? (0.3 - swing) * 10 : 0.3);
  drawSprite(sw.k, 0, -18, 58);
  ctx.restore();
}

export function drawPlayer(now) {
  const x = player.x, y = player.y + Math.sin(player.bob) * 3;
  if (player.inv > 0 && Math.floor(now * 10) % 2) return; // clignote après une capture
  drawAura(x, y, now);
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(x, player.y + 36, 26, 8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, 34, 0, 7); ctx.fill(); ctx.stroke();
  // le petit voleur masqué
  ctx.fillStyle = '#2b2140'; ctx.fillRect(x - 24, y - 12, 48, 10);
  ctx.beginPath(); ctx.arc(x - 10, y - 7, 3, 0, 7); ctx.arc(x + 10, y - 7, 3, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.beginPath(); ctx.arc(x, y + 6, 10, .2, Math.PI - .2); ctx.stroke();
  if (st.sword) drawSword(x, y);
  if (st.pick) drawPick(x, y);
  for (const d of player.carry) { // l'œuf porté au-dessus de la tête
    const ey = y - 58 + Math.sin(now * 6) * 3;
    ctx.fillStyle = '#fff'; ctx.strokeStyle = rarCol(d.r, now); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, ey, 18, 0, 7); ctx.fill(); ctx.stroke();
    drawEggIcon(d.k, x, ey, 28);
  }
}

export function drawEffects() {
  for (const p of world.parts) {
    ctx.globalAlpha = Math.min(1, p.t * 2); ctx.fillStyle = p.col;
    ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1; ctx.textAlign = 'center';
  for (const f of world.floats) {
    ctx.globalAlpha = Math.min(1, f.t); ctx.font = 'bold 22px sans-serif'; ctx.lineWidth = 5;
    ctx.strokeStyle = f.col === '#fff' ? '#2b2140' : '#fff'; ctx.strokeText(f.txt, f.x, f.y);
    ctx.fillStyle = f.col; ctx.fillText(f.txt, f.x, f.y);
  }
  ctx.globalAlpha = 1;
}
