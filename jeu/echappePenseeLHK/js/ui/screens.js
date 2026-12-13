// Ouvrir / fermer les écrans (titre, marchand, menu)
import { clearJoy } from '../input.js';

export function openScreen(id) {
  closeScreens();
  document.getElementById(id).classList.add('show');
  clearJoy();
}

export function closeScreens() {
  document.querySelectorAll('.overlay').forEach(o => o.classList.remove('show'));
}

export const screenOpen = () => !!document.querySelector('.overlay.show');

export function initScreens() {
  document.querySelectorAll('[data-close]').forEach(b => { b.onclick = closeScreens; });
}
