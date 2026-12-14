// Sauvegarde de la partie (dans le navigateur)
import { AURAS, PASSIVE } from './config.js';

const KEY = 'lkh2-save';
// sword = niveau de la meilleure épée achetée (0 = pas d'épée)
const fresh = () => ({ money: 0, spd: 0, lvl: 1, auras: [], aura: null, sword: 0, slots: [], seen: {} });

export const st = fresh();
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) Object.assign(st, s); } catch (e) {}

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
}
export function resetSave() {
  for (const k of Object.keys(st)) delete st[k];
  Object.assign(st, fresh());
  save();
}

export const auraDef = () => AURAS.find(a => a.k === st.aura);
export const totalSpd = () => st.spd + (auraDef()?.bonus || 0);
export const income = () => st.slots.reduce((s, e) => s + e.v, 0) / PASSIVE;
