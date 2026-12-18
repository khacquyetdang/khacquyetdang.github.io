// Écran du portail : partir au Monde 2 (on perd tout sauf les skins et la collection)
import { $ } from '../utils.js';
import { goWorld2 } from '../state.js';
import { initWorld, resetPlayer } from '../world.js';
import { openScreen, closeScreens } from './screens.js';
import { refreshHud } from './hud.js';
import { toast } from './toast.js';
import { initTitleScreen } from './titleScreen.js';

export function openPortalScreen() { openScreen('portal'); }

export function initPortalScreen() {
  $('bPortalNo').onclick = closeScreens;
  $('bPortalGo').onclick = () => {
    goWorld2();
    initWorld(); resetPlayer();
    initTitleScreen();
    closeScreens(); refreshHud();
    toast('🌀 Bienvenue dans le Monde 2 !<br>Tue les monstres pour gagner des jetons 🪙', 4);
  };
}
