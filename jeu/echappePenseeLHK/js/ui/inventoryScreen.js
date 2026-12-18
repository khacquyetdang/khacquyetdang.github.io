// Écran inventaire (10 cases) : reprendre les œufs de la base, les remettre, les jeter à la poubelle.
// On y agrandit aussi l'étagère de la base.
import { $, fmt } from '../utils.js';
import { RAR, INV_SIZE, SHELF, eggName } from '../config.js';
import { path } from '../assets.js';
import { st, save, shelfCap } from '../state.js';
import { openScreen } from './screens.js';
import { refreshHud } from './hud.js';
import { toast } from './toast.js';

function eggCell(e, buttons) {
  const el = document.createElement('div');
  el.className = 'egg';
  const img = path[e.k] ? '<img src="' + path[e.k] + '" alt="">' : '<div class="noimg">🥚</div>';
  el.innerHTML = img + '<div class="n">' + (e.n || eggName(e.k)) + '</div><div class="r" data-r="' + e.r + '">' + RAR[e.r].name + ' · ' + fmt(e.v) + ' LK</div>';
  for (const [txt, fn, dis] of buttons) {
    const b = document.createElement('button');
    b.textContent = txt; b.disabled = !!dis; b.onclick = () => { fn(); done(); };
    el.appendChild(b);
  }
  return el;
}

function emptyCell() {
  const el = document.createElement('div');
  el.className = 'egg empty'; el.textContent = 'vide';
  return el;
}

function done() { save(); render(); refreshHud(); }

function upgradeShelf() {
  const next = SHELF[st.shelf];
  if (!next || st.money < next.price) return;
  st.money -= next.price; st.shelf++;
  toast('🧺 Étagère niveau ' + st.shelf + ' : ' + next.cap + ' œufs !');
}

function render() {
  // la base
  const base = $('invBase'); base.innerHTML = '';
  const full = st.inv.length >= INV_SIZE;
  st.slots.forEach((e, i) => base.appendChild(eggCell(e, [
    ['🎒 Prendre', () => st.inv.push(st.slots.splice(i, 1)[0]), full],
  ])));
  $('invBaseTitle').textContent = '🧺 Ta base : ' + st.slots.length + ' / ' + shelfCap() + ' œufs';
  // l'étagère
  const next = SHELF[st.shelf];
  $('bShelf').textContent = next ? 'Agrandir l\'étagère (' + next.cap + ' œufs) : ' + fmt(next.price) + ' LK' : '🏆 Étagère au maximum';
  $('bShelf').disabled = !next || st.money < next.price;
  // l'inventaire
  const inv = $('invBag'); inv.innerHTML = '';
  const baseFull = st.slots.length >= shelfCap();
  for (let i = 0; i < INV_SIZE; i++) {
    const e = st.inv[i];
    inv.appendChild(e ? eggCell(e, [
      ['🧺 Base', () => st.slots.push(st.inv.splice(i, 1)[0]), baseFull],
      ['🗑️', () => { const x = st.inv.splice(i, 1)[0]; toast('🗑️ ' + (x.n || eggName(x.k)) + ' jeté à la poubelle'); }],
    ]) : emptyCell());
  }
  $('invBagTitle').textContent = '🎒 Inventaire : ' + st.inv.length + ' / ' + INV_SIZE;
}

export function openInventory() { render(); openScreen('inv'); }

export function initInventory() {
  $('bInv').onclick = openInventory;
  $('bShelf').onclick = () => { upgradeShelf(); done(); };
}
