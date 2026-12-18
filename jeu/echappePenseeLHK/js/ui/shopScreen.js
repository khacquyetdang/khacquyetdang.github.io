// Écran du marchand : auras lumineuses et épées
import { $, fmt } from '../utils.js';
import { AURAS, SWORDS, PICKS, swordStats } from '../config.js';
import { path } from '../assets.js';
import { st, save } from '../state.js';
import { openScreen } from './screens.js';
import { refreshHud } from './hud.js';
import { toast } from './toast.js';

function card(img, title, info, current, button) {
  const el = document.createElement('div');
  el.className = 'card' + (current ? ' cur' : '');
  el.innerHTML = '<img src="' + img + '" alt=""><div class="n">' + title + '</div><div class="p">' + info + '</div>';
  el.appendChild(button);
  return el;
}

function button(text, disabled, onclick) {
  const b = document.createElement('button');
  b.textContent = text; b.disabled = disabled;
  if (onclick) b.onclick = onclick;
  return b;
}

// ---------- Auras ----------
function auraCard(a) {
  const own = st.auras.includes(a.k), worn = st.aura === a.k;
  const b = worn ? button('✔ Portée', true)
    : own ? button('Porter', false, () => { st.aura = a.k; done(); })
    : button(fmt(a.price) + ' LK', st.money < a.price, () => buyAura(a));
  return card(path[a.k], a.n, '+' + fmt(a.bonus) + ' de vitesse', worn, b);
}

function buyAura(a) {
  if (st.money < a.price) return;
  st.money -= a.price; st.auras.push(a.k); st.aura = a.k;
  toast('✨ ' + a.n + ' !');
  done();
}

// ---------- Épées (à acheter dans l'ordre, LV1 puis LV2...) ----------
function swordCard(s, i) {
  const lv = i + 1, stats = swordStats(lv);
  const info = 'LV' + lv + ' · repousse · étourdit ' + stats.stun.toFixed(1).replace('.', ',') + ' s<br>' +
    (stats.dmg ? '⚔️ ' + stats.dmg + ' dégât' + (stats.dmg > 1 ? 's' : '') + ' par coup' : 'Ne peut pas tuer');
  const b = st.sword >= lv ? button(st.sword === lv ? '✔ En main' : '✔ Achetée', true)
    : st.sword === lv - 1 ? button(fmt(s.price) + ' LK', st.money < s.price, () => buySword(s, lv))
    : button('🔒 LV' + (lv - 1) + ' d\'abord', true);
  return card(path[s.k], s.n, info, st.sword === lv, b);
}

function buySword(s, lv) {
  if (st.money < s.price || st.sword !== lv - 1) return;
  st.money -= s.price; st.sword = lv;
  toast('⚔️ ' + s.n + ' !<br>Espace ou ⚔️ pour frapper');
  done();
}

// ---------- Pioches (à acheter dans l'ordre) ----------
function pickCard(p, i) {
  const lv = i + 1;
  const info = 'LV' + lv + ' · ⛏️ ' + p.power + ' coup' + (p.power > 1 ? 's' : '') + ' de pioche par frappe';
  const b = st.pick >= lv ? button(st.pick === lv ? '✔ En main' : '✔ Achetée', true)
    : st.pick === lv - 1 ? button(fmt(p.price) + ' LK', st.money < p.price, () => buyPick(p, lv))
    : button('🔒 LV' + (lv - 1) + ' d\'abord', true);
  return card(path[p.k], p.n, info, st.pick === lv, b);
}

function buyPick(p, lv) {
  if (st.money < p.price || st.pick !== lv - 1) return;
  st.money -= p.price; st.pick = lv;
  toast('⛏️ ' + p.n + ' !<br>Va casser les rochers des zones');
  done();
}

function done() { save(); render(); refreshHud(); }

function render() {
  const grids = { aura: $('auraGrid'), sword: $('swordGrid'), pick: $('pickGrid') };
  for (const g of Object.values(grids)) g.innerHTML = '';
  AURAS.forEach(a => grids.aura.appendChild(auraCard(a)));
  SWORDS.forEach((s, i) => grids.sword.appendChild(swordCard(s, i)));
  PICKS.forEach((p, i) => grids.pick.appendChild(pickCard(p, i)));
}

export function openShop() { render(); openScreen('shop'); }
