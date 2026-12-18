// Dessine une image complète : caméra, monde, puis interface sur le canvas
import { ctx, view } from './canvas.js';
import { drawBase } from './base.js';
import { drawZones, drawMinimap } from './zones.js';
import { drawEgg, drawChaser, drawPlayer, drawEffects, drawRock } from './entities.js';
import { WORLDW, WH } from '../config.js';
import { player, world } from '../world.js';
import { getJoy } from '../input.js';
import { rnd } from '../utils.js';

function drawJoystick() {
  const joy = getJoy();
  if (!joy) return;
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(joy.ox, joy.oy, 55, 0, 7); ctx.stroke();
  const l = Math.hypot(joy.dx, joy.dy), k = l > 55 ? 55 / l : 1;
  ctx.fillStyle = 'rgba(255,255,255,.7)';
  ctx.beginPath(); ctx.arc(joy.ox + joy.dx * k, joy.oy + joy.dy * k, 22, 0, 7); ctx.fill();
}

export function draw(now) {
  const { W, H, DPR, SC } = view;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.fillStyle = '#2b2140'; ctx.fillRect(0, 0, W, H);

  // caméra qui suit le joueur
  const vw = W / SC, vh = H / SC;
  const cx = vw >= WORLDW ? (WORLDW - vw) / 2 : Math.max(0, Math.min(WORLDW - vw, player.x - vw / 2));
  const cy = vh >= WH ? (WH - vh) / 2 : Math.max(0, Math.min(WH - vh, player.y - vh / 2));
  const sk = world.shake > 0 ? rnd(-8, 8) : 0;
  ctx.setTransform(DPR * SC, 0, 0, DPR * SC, DPR * (-cx * SC + sk), DPR * (-cy * SC));

  drawBase(now);
  drawZones(now);
  for (const r of world.rocks) drawRock(r);
  for (const e of world.eggs) drawEgg(e, now);
  for (const c of world.chasers) drawChaser(c, now);
  drawPlayer(now);
  drawEffects();

  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  drawJoystick();
  drawMinimap();
}
