// Écran menu : skins, collection d'œufs des deux mondes, règles, recommencer
import { $, fmt } from '../utils.js';
import { ZONES1, ZONES2, RAR, SKINS, setWorld } from '../config.js';
import { path } from '../assets.js';
import { st, save, saveInfo, resetSave } from '../state.js';
import { initWorld, resetPlayer } from '../world.js';
import { openScreen, closeScreens } from './screens.js';
import { refreshHud } from './hud.js';
import { initTitleScreen } from './titleScreen.js';

// Skins gratuits : tous pareils, sans pouvoir particulier
function renderSkins() {
  const g = $('skinGrid'); g.innerHTML = '';
  for (const s of SKINS) {
    const b = document.createElement('button');
    b.className = 'skin' + (st.skin === s.k ? ' cur' : '');
    b.innerHTML = '<img src="' + path['skin_' + s.k] + '" alt=""><span>' + s.n + '</span>';
    b.onclick = () => { st.skin = s.k; save(); renderSkins(); };
    g.appendChild(b);
  }
}

function renderCollection() {
  let html = '<b>📖 Ta collection d\'œufs</b>';
  [['Monde 1', ZONES1], ['Monde 2', ZONES2]].forEach(([title, zones]) => {
    html += '<h4>' + title + '</h4>';
    for (const z of zones) {
      html += '<u>' + z.label + ' · ' + z.name + '</u><br>' + z.eggs.map(e =>
        (st.seen[e.k] ? '✅ ' + e.n : '❔ ???') + ' <span class="small">(' + RAR[e.r].name + ', ' + fmt(e.v) + ' LK)</span>').join('<br>') + '<br>';
    }
  });
  $('collection').innerHTML = html;
}

function reset() {
  const b = $('bReset');
  if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Sûr ? Clique encore'; return; }
  delete b.dataset.sure; b.textContent = '🗑 Recommencer à zéro';
  resetSave(); setWorld(1); initWorld(); resetPlayer(); initTitleScreen(); closeScreens(); refreshHud();
}

function renderSaveLine() {
  save();
  $('menuSave').textContent = saveInfo.ok
    ? '💾 Partie sauvegardée automatiquement dans ce navigateur. Tu peux fermer et revenir quand tu veux.'
    : '⚠️ Ce navigateur ne garde pas la sauvegarde (navigation privée ?)';
}

export function initMenuScreen() {
  $('bMenu').onclick = () => { renderSaveLine(); renderSkins(); renderCollection(); openScreen('menu'); };
  $('bHelp').onclick = () => openScreen('title');
  $('bReset').onclick = reset;
  $('bSpd').onclick = () => { st.spdOff = !st.spdOff; save(); refreshHud(); }; // ranger / remettre la vitesse
}
