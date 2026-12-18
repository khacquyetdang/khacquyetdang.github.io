// Sauvegarde de la partie dans le navigateur (localStorage)
// On sauvegarde : argent, vitesse, niveau du tapis, auras, épée, œufs de la base, collection.
import { AURAS, PASSIVE } from './config.js';

const KEY = 'lkh2-save';
// sword / pick = niveau de la meilleure épée / pioche achetée (0 = aucune)
const fresh = () => ({ money: 0, spd: 0, lvl: 1, auras: [], aura: null, sword: 0, pick: 0, slots: [], seen: {} });

export const st = fresh();
export const saveInfo = { ok: true, resumed: false, last: 0 }; // ok = le navigateur accepte la sauvegarde

try {
  const s = JSON.parse(localStorage.getItem(KEY));
  if (s) { Object.assign(st, s); saveInfo.resumed = true; }
} catch (e) { saveInfo.ok = false; }

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(st));
    saveInfo.ok = true; saveInfo.last = Date.now();
  } catch (e) { saveInfo.ok = false; }
}

// Sauvegarde aussi quand on ferme l'onglet, change d'appli ou met le téléphone en veille
addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });

export function resetSave() {
  for (const k of Object.keys(st)) delete st[k];
  Object.assign(st, fresh());
  save();
}

export const auraDef = () => AURAS.find(a => a.k === st.aura);
export const totalSpd = () => st.spd + (auraDef()?.bonus || 0);
export const income = () => st.slots.reduce((s, e) => s + e.v, 0) / PASSIVE;
