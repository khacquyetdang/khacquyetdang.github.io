// Charge les dessins des enfants (assets/)
import { ZONES1, ZONES2, AURAS, SWORDS, KSWORDS, PICKS, SKINS, CUSTOM_EGGS } from './config.js';

export const IMG = {};
export const path = {};

function load(k, src) {
  const i = new Image();
  i.src = src;
  IMG[k] = i;
  path[k] = src;
}

export function loadAssets() {
  for (const z of [...ZONES1, ...ZONES2]) {
    load(z.chaser, `${z.dir}/persos/${z.chaser}.png`);
    for (const e of z.eggs) if (!CUSTOM_EGGS.includes(e.k)) load(e.k, `${z.dir}/oeufs/${e.k}.png`);
  }
  for (const a of AURAS) load(a.k, `assets/auras/${a.k}.jpg`);
  for (const s of SWORDS) load(s.k, `assets/epees/${s.k}.png`);
  for (const s of KSWORDS) load(s.k, `assets/m2/epees/${s.k}.png`);
  for (const p of PICKS) load(p.k, `assets/pioches/${p.k}.png`);
  for (const s of SKINS) load('skin_' + s.k, `assets/skins/${s.k}.png`);
}
