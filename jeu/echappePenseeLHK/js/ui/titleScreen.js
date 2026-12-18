// Écran titre : le défilé des poursuiveurs du monde en cours, les règles et la partie sauvegardée
import { $, fmt } from '../utils.js';
import { ZONES, WORLD } from '../config.js';
import { path } from '../assets.js';
import { st, saveInfo, totalSpd } from '../state.js';
import { closeScreens } from './screens.js';

export function initTitleScreen() {
  $('parade').innerHTML = ZONES.map(z => '<img src="' + path[z.chaser] + '" alt="' + z.cn + '">').join('');
  $('worldLine').textContent = WORLD === 2 ? '🌀 Monde 2' : '';
  $('bPlay').onclick = closeScreens;
  if (saveInfo.resumed || WORLD === 2) {
    $('bPlay').textContent = '▶ Continuer';
    $('saveLine').textContent = '💾 Ta partie est sauvegardée : Monde ' + WORLD + ' · ' + fmt(st.money) + ' LK · vitesse ' + fmt(totalSpd()) + ' · tapis niveau ' + st.lvl;
  } else if (!saveInfo.ok) {
    $('saveLine').textContent = '⚠️ Ce navigateur ne garde pas la sauvegarde (navigation privée ?)';
  }
}
