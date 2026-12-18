// Charge les dessins des enfants (assets/)
import { ZONES, AURAS, SWORDS, PICKS, CUSTOM_EGGS } from './config.js';

export const IMG = {};
export const path = {};

function load(k, src) {
  const i = new Image();
  i.src = src;
  IMG[k] = i;
  path[k] = src;
}

export function loadAssets() {
  for (const z of ZONES) {
    load(z.chaser, `assets/persos/${z.chaser}.png`);
    for (const e of z.eggs) if (!CUSTOM_EGGS.includes(e.k)) load(e.k, `assets/oeufs/${e.k}.png`);
  }
  for (const a of AURAS) load(a.k, `assets/auras/${a.k}.jpg`);
  for (const s of SWORDS) load(s.k, `assets/epees/${s.k}.png`);
  for (const p of PICKS) load(p.k, `assets/pioches/${p.k}.png`);
}
