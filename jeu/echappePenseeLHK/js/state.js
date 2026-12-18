// Sauvegarde de la partie dans le navigateur (localStorage)
import { AURAS, PASSIVE, SHELF, setWorld } from './config.js';

const KEY = 'lkh2-save';
const fresh = () => ({
  world: 1,          // 1 ou 2
  money: 0,          // LK
  spd: 0, lvl: 1,    // vitesse entraînée, niveau du tapis
  spdOff: false,     // vitesse rangée
  auras: [], aura: null,
  sword: 0, pick: 0, // épée et pioche de Léon (Monde 1)
  jetons: 0, kswords: [1], ksword: 1, // Monde 2 : jetons, épées de Kaname possédées, épée en main
  slots: [], shelf: 1, // œufs de la base, niveau de l'étagère
  inv: [],           // inventaire (10 cases)
  skin: 'voleur',
  portal: false,     // portail ouvert dans la base (Monde 1)
  secretDone: false, // œuf secret du marchand déjà donné
  seen: {},          // collection
});

export const st = fresh();
export const saveInfo = { ok: true, resumed: false, last: 0 };

try {
  const s = JSON.parse(localStorage.getItem(KEY));
  if (s) {
    // anciennes sauvegardes : l'étagère doit pouvoir contenir les œufs déjà posés
    if (s.shelf === undefined) s.shelf = Math.max(1, SHELF.findIndex(l => l.cap >= (s.slots || []).length) + 1);
    Object.assign(st, s);
    saveInfo.resumed = true;
  }
} catch (e) { saveInfo.ok = false; }
setWorld(st.world);

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(st));
    saveInfo.ok = true; saveInfo.last = Date.now();
  } catch (e) { saveInfo.ok = false; }
}
addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });

export function resetSave() {
  for (const k of Object.keys(st)) delete st[k];
  Object.assign(st, fresh());
  setWorld(1);
  save();
}

// Passage au Monde 2 : on perd tout sauf les skins et la collection
export function goWorld2() {
  const keep = { skin: st.skin, seen: st.seen, secretDone: st.secretDone };
  for (const k of Object.keys(st)) delete st[k];
  Object.assign(st, fresh(), keep, { world: 2 });
  setWorld(2);
  save();
}

export const auraDef = () => AURAS.find(a => a.k === st.aura);
export const shelfCap = () => SHELF[st.shelf - 1].cap;
// vitesse utilisée pour courir (0 si elle est rangée)
export const totalSpd = () => st.spdOff ? 0 : st.spd + (auraDef()?.bonus || 0);
export const income = () => st.slots.reduce((s, e) => s + e.v, 0) / PASSIVE;
