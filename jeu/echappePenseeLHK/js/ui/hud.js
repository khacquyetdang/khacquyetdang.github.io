// HUD : argent, jetons, vitesse, revenus, et les boutons qui apparaissent selon la situation
import { $, fmt } from '../utils.js';
import { WORLD } from '../config.js';
import { st, auraDef, totalSpd, income } from '../state.js';
import { player } from '../world.js';
import { refreshTapisPanel } from './tapisPanel.js';

export function refreshHud() {
  const a = auraDef();
  $('money').textContent = '💰 ' + fmt(st.money) + ' LK' + (WORLD === 2 ? '  🪙 ' + fmt(st.jetons) : '');
  $('spd').textContent = st.spdOff ? '⚡ Vitesse rangée' : '⚡ Vitesse ' + fmt(totalSpd()) + (a ? ' (' + a.n + ')' : '');
  $('rate').textContent = 'Monde ' + WORLD + ' · +' + fmt(income()) + ' LK/s';
  $('bSpd').textContent = st.spdOff ? '⚡ Remettre' : '⚡ Ranger';
  $('bAttack').style.display = WORLD === 2 || st.sword || st.pick ? 'block' : 'none';
  $('bDrop').style.display = player.carry.length ? 'block' : 'none';
  refreshTapisPanel();
}
