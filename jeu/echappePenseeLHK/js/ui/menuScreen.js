// Écran menu : collection d'œufs, règles, recommencer
import { $, fmt } from '../utils.js';
import { ZONES, RAR } from '../config.js';
import { st, save, saveInfo, resetSave } from '../state.js';
import { resetPlayer } from '../world.js';
import { openScreen, closeScreens } from './screens.js';
import { refreshHud } from './hud.js';

function renderCollection() {
  let html = '<b>📖 Ta collection d\'œufs</b><br>';
  for (const z of ZONES) {
    html += '<br><u>' + z.name + ' · ' + z.cn + '</u><br>' + z.eggs.map(e =>
      (st.seen[e.k] ? '✅ ' + e.n : '❔ ???') + ' <span class="small">(' + RAR[e.r].name + ', ' + fmt(e.v) + ' LK)</span>').join('<br>');
  }
  $('collection').innerHTML = html;
}

function reset() {
  const b = $('bReset');
  if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Sûr ? Clique encore'; return; }
  delete b.dataset.sure; b.textContent = '🗑 Recommencer à zéro';
  resetSave(); resetPlayer(); closeScreens(); refreshHud();
}

function renderSaveLine() {
  save();
  $('menuSave').textContent = saveInfo.ok
    ? '💾 Partie sauvegardée automatiquement dans ce navigateur. Tu peux fermer et revenir quand tu veux.'
    : '⚠️ Ce navigateur ne garde pas la sauvegarde (navigation privée ?)';
}

export function initMenuScreen() {
  $('bMenu').onclick = () => { renderSaveLine(); renderCollection(); openScreen('menu'); };
  $('bHelp').onclick = () => openScreen('title');
  $('bReset').onclick = reset;
}
