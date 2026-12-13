// Écran du marchand d'auras
import { $, fmt } from '../utils.js';
import { AURAS } from '../config.js';
import { path } from '../assets.js';
import { st, save } from '../state.js';
import { openScreen } from './screens.js';
import { refreshHud } from './hud.js';
import { toast } from './toast.js';

function auraCard(a) {
  const own = st.auras.includes(a.k), worn = st.aura === a.k;
  const card = document.createElement('div');
  card.className = 'card' + (worn ? ' cur' : '');
  card.innerHTML = '<img src="' + path[a.k] + '" alt=""><div class="n">' + a.n + '</div><div class="p">+' + fmt(a.bonus) + ' de vitesse</div>';
  const b = document.createElement('button');
  if (worn) { b.textContent = '✔ Portée'; b.disabled = true; }
  else if (own) { b.textContent = 'Porter'; b.onclick = () => wear(a); }
  else { b.textContent = fmt(a.price) + ' LK'; b.disabled = st.money < a.price; b.onclick = () => buy(a); }
  card.appendChild(b);
  return card;
}

function wear(a) { st.aura = a.k; save(); render(); refreshHud(); }

function buy(a) {
  if (st.money < a.price) return;
  st.money -= a.price; st.auras.push(a.k); st.aura = a.k;
  toast('✨ ' + a.n + ' !');
  save(); render(); refreshHud();
}

function render() {
  const grid = $('auraGrid');
  grid.innerHTML = '';
  AURAS.forEach(a => grid.appendChild(auraCard(a)));
}

export function openShop() { render(); openScreen('shop'); }
