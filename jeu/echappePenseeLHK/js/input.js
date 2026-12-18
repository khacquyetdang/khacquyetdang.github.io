// Clavier, souris et tactile
//  - bouger : flèches / ZQSD, ou glisser le doigt (tactile)
//  - frapper : Espace, E, F, Entrée, clic de souris sur le jeu, ou bouton ⚔️
const keys = {};
let joy = null;

//  - relâcher l'œuf porté : R, ou bouton « Relâcher »
let attackAsked = false, dropAsked = false;
const ATTACK_KEYS = [' ', 'e', 'f', 'enter'];

export const getJoy = () => joy;
export function consumeAttack() { const a = attackAsked; attackAsked = false; return a; }
export function consumeDrop() { const a = dropAsked; dropAsked = false; return a; }
export const clearJoy = () => { joy = null; };

export function initInput(cv) {
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    keys[k] = true;
    if (document.querySelector('.overlay.show')) return; // pas d'attaque derrière un écran ouvert
    if (ATTACK_KEYS.includes(k)) {
      e.preventDefault(); // évite que Espace / Entrée « clique » sur un bouton
      if (!e.repeat) attackAsked = true;
    }
    if (k === 'r' && !e.repeat) dropAsked = true;
    if (e.key.startsWith('Arrow')) e.preventDefault();
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  document.getElementById('bAttack').addEventListener('pointerdown', e => { e.preventDefault(); attackAsked = true; });
  document.getElementById('bDrop').addEventListener('pointerdown', e => { e.preventDefault(); dropAsked = true; });
  cv.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') { attackAsked = true; return; } // ordinateur : un clic = un coup
    joy = { id: e.pointerId, ox: e.clientX, oy: e.clientY, dx: 0, dy: 0 };
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', e => { if (joy && e.pointerId === joy.id) { joy.dx = e.clientX - joy.ox; joy.dy = e.clientY - joy.oy; } });
  const end = e => { if (joy && e.pointerId === joy.id) joy = null; };
  cv.addEventListener('pointerup', end);
  cv.addEventListener('pointercancel', end);
}

// Direction voulue, longueur 0 à 1
export function inputVec() {
  let x = 0, y = 0;
  if (keys['arrowleft'] || keys['q'] || keys['a']) x -= 1;
  if (keys['arrowright'] || keys['d']) x += 1;
  if (keys['arrowup'] || keys['z'] || keys['w']) y -= 1;
  if (keys['arrowdown'] || keys['s']) y += 1;
  if (joy) {
    const l = Math.hypot(joy.dx, joy.dy);
    if (l > 8) { x = joy.dx / Math.max(l, 55); y = joy.dy / Math.max(l, 55); }
  }
  const l = Math.hypot(x, y);
  if (l > 1) { x /= l; y /= l; }
  return { x, y };
}
