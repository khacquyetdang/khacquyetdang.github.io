// Le monde : joueur, œufs, poursuiveurs, rochers, effets
import { ZONES, RAR, BASEW, ZW, WH, WORLD, zoneX, SPAWN, ROCK_HP, ROCKS_PER_ZONE, CHASERS_PER_ZONE } from './config.js';
import { rnd } from './utils.js';

export const player = { x: SPAWN.x, y: SPAWN.y, carry: [], inv: 0, face: 1, bob: 0 };
export const world = { eggs: [], chasers: [], rocks: [], parts: [], floats: [], shake: 0 };
export let deco = [];

export const zoneOf = x => x < BASEW ? -1 : Math.min(ZONES.length - 1, Math.floor((x - BASEW) / ZW));

function pickEggDef(zi) {
  const list = ZONES[zi].eggs;
  let r = Math.random() * list.reduce((s, e) => s + RAR[e.r].w, 0);
  for (const e of list) { r -= RAR[e.r].w; if (r <= 0) return e; }
  return list[0];
}

export function spawnEgg(zi, at) {
  const p = at || { x: zoneX(zi) + rnd(140, ZW - 60), y: rnd(90, WH - 50) };
  // wait : un œuf relâché ne se laisse pas reprendre tant qu'on ne s'est pas éloigné
  world.eggs.push({ zi, d: at ? at.d : pickEggDef(zi), x: p.x, y: p.y, t: Math.random() * 6, wait: !!at });
}

// (Re)crée le monde en cours : décor, œufs, poursuiveurs, rochers (Monde 1 seulement)
export function initWorld() {
  world.eggs = []; world.chasers = []; world.rocks = []; world.parts = []; world.floats = [];
  deco = ZONES.map((z, i) => Array.from({ length: 40 }, () => ({
    x: zoneX(i) + rnd(20, ZW - 20), y: rnd(60, WH - 20), r: z.dark ? rnd(1.5, 4) : rnd(8, 26),
  })));
  ZONES.forEach((z, i) => {
    for (let j = 0; j < 7; j++) spawnEgg(i);
    if (WORLD === 1) for (let j = 0; j < ROCKS_PER_ZONE; j++) world.rocks.push({
      zi: i, x: zoneX(i) + 160 + j * (ZW - 260) / (ROCKS_PER_ZONE - 1) + rnd(-40, 40), y: rnd(130, WH - 90),
      hp: ROCK_HP[i], dead: 0, shake: 0,
    });
    for (let j = 0; j < CHASERS_PER_ZONE; j++) world.chasers.push({
      zi: i, x: zoneX(i) + rnd(300, ZW - 80), y: rnd(100, WH - 80),
      a: Math.random() * 7, t: 0, chase: false, face: 1, size: 40 + i * 4,
      hp: z.hp, kx: 0, ky: 0, stun: 0, dead: 0,
    });
  });
}

export function resetPlayer() {
  player.carry = []; player.x = SPAWN.x; player.y = SPAWN.y;
}

export function burst(x, y, col, n) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 7, s = rnd(60, 260);
    world.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: rnd(.4, .9), col });
  }
}
export const addFloat = (x, y, txt, col, t = 1.4) => world.floats.push({ x, y, txt, col, t });

export function updateEffects(dt) {
  for (const p of world.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .92; p.vy *= .92; p.t -= dt; }
  world.parts = world.parts.filter(p => p.t > 0);
  for (const f of world.floats) { f.y -= 40 * dt; f.t -= dt; }
  world.floats = world.floats.filter(f => f.t > 0);
  world.shake = Math.max(0, world.shake - dt);
}
