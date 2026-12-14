// Clavier (flèches / ZQSD) et joystick tactile
const keys = {};
let joy = null;

let attackAsked = false; // touche Espace ou bouton ⚔️

export const getJoy = () => joy;
export function consumeAttack() { const a = attackAsked; attackAsked = false; return a; }
export const clearJoy = () => { joy = null; };

export function initInput(cv) {
  addEventListener('keydown', e => {
    keys[e.key.toLowerCase()] = true;
    if (e.key === ' ' && !e.repeat) { attackAsked = true; e.preventDefault(); }
    if (e.key.startsWith('Arrow')) e.preventDefault();
  });
  document.getElementById('bAttack').addEventListener('pointerdown', e => { e.preventDefault(); attackAsked = true; });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  cv.addEventListener('pointerdown', e => { joy = { id: e.pointerId, ox: e.clientX, oy: e.clientY, dx: 0, dy: 0 }; cv.setPointerCapture(e.pointerId); });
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
