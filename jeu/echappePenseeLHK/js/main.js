// Point d'entrée : prépare tout et lance la boucle du jeu
import { loadAssets } from './assets.js';
import { cv, resize } from './render/canvas.js';
import { draw } from './render/index.js';
import { initInput } from './input.js';
import { initWorld } from './world.js';
import { update, idle } from './game.js';
import { initScreens, screenOpen } from './ui/screens.js';
import { initTitleScreen } from './ui/titleScreen.js';
import { initMenuScreen } from './ui/menuScreen.js';
import { initTapisPanel } from './ui/tapisPanel.js';
import { initInventory } from './ui/inventoryScreen.js';
import { initPortalScreen } from './ui/portalScreen.js';
import { refreshHud } from './ui/hud.js';
import { updateToast } from './ui/toast.js';

loadAssets();
resize();
addEventListener('resize', resize);
initInput(cv);
initWorld();
initScreens();
initTitleScreen();
initMenuScreen();
initTapisPanel();
initInventory();
initPortalScreen();
refreshHud();

let last = performance.now(), hudT = 0;
function loop(t) {
  const dt = Math.min(.05, (t - last) / 1000);
  last = t;
  if (screenOpen()) idle(dt); else update(dt, t / 1000);
  updateToast(dt);
  draw(t / 1000);
  hudT -= dt;
  if (hudT <= 0) { hudT = .2; refreshHud(); }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
