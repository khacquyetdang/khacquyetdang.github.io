// HUD : argent, vitesse, revenus
import { $, fmt } from '../utils.js';
import { st, auraDef, totalSpd, income } from '../state.js';
import { refreshTapisPanel } from './tapisPanel.js';

export function refreshHud() {
  const a = auraDef();
  $('money').textContent = '💰 ' + fmt(st.money) + ' LK';
  $('spd').textContent = '⚡ Vitesse ' + fmt(totalSpd()) + (a ? ' (' + a.n + ')' : '');
  $('rate').textContent = '+' + fmt(income()) + ' LK/s';
  $('bAttack').style.display = st.sword || st.pick ? 'block' : 'none'; // bouton ⚔️ dès la première épée
  refreshTapisPanel();
}
