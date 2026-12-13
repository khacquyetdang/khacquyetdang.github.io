// Panneau du tapis de course : visible quand on est dessus
import { $, fmt } from '../utils.js';
import { st, save } from '../state.js';
import { MAXLVL, tapisGain, tapisCost } from '../config.js';
import { player, burst } from '../world.js';
import { toast } from './toast.js';

export function setTapisVisible(show) {
  $('tapisPanel').style.display = show ? 'block' : 'none';
}

export function refreshTapisPanel() {
  const max = st.lvl >= MAXLVL, cost = tapisCost(st.lvl);
  $('tapisTxt').textContent = 'Tapis niveau ' + st.lvl + ' · +' + fmt(tapisGain(st.lvl)) + ' vitesse/s';
  $('bUp').textContent = max ? '🏆 Niveau max' : 'Améliorer le tapis : ' + fmt(cost) + ' LK';
  $('bUp').disabled = max || st.money < cost;
}

function upgrade() {
  const cost = tapisCost(st.lvl);
  if (st.lvl >= MAXLVL || st.money < cost) return;
  st.money -= cost; st.lvl++;
  burst(player.x, player.y, '#1565c0', 20);
  toast('🏃 Tapis niveau ' + st.lvl + ' !');
  save(); refreshTapisPanel();
}

export function initTapisPanel() {
  $('bUp').onclick = upgrade;
}
