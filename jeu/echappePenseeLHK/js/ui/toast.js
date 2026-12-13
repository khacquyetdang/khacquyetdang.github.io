// Petits messages en haut de l'écran
import { $ } from '../utils.js';

let timeLeft = 0;

export function toast(msg, duration = 1.8) {
  const el = $('toast');
  el.innerHTML = msg;
  el.style.display = 'block';
  timeLeft = duration;
}

export function updateToast(dt) {
  if (timeLeft <= 0) return;
  timeLeft -= dt;
  if (timeLeft <= 0) $('toast').style.display = 'none';
}
