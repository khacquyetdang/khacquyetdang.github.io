// La base : étagère d'œufs, tapis de course, marchand
import { ctx } from './canvas.js';
import { drawEggIcon, rarCol } from './sprites.js';
import { BASEW, WH, SLOTS, TAPIS, SHOP, tapisGain } from '../config.js';
import { st, income } from '../state.js';
import { fmt } from '../utils.js';

function drawShelf(now) {
  ctx.fillStyle = '#a1887f'; ctx.fillRect(40, 90, BASEW - 80, 150);
  ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 4; ctx.strokeRect(40, 90, BASEW - 80, 150);
  for (let i = 0; i < SLOTS; i++) {
    const sx = 100 + (i % 5) * 125, sy = 128 + Math.floor(i / 5) * 72, s = st.slots[i];
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(sx, sy, 27, 0, 7); ctx.fill();
    if (!s) continue;
    ctx.fillStyle = '#fff'; ctx.strokeStyle = rarCol(s.r, now); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(sx, sy, 27, 0, 7); ctx.fill(); ctx.stroke();
    drawEggIcon(s.k, sx, sy, 40);
  }
  ctx.fillStyle = '#2b2140'; ctx.font = 'bold 16px sans-serif';
  ctx.fillText('Œufs de ta base : +' + fmt(income()) + ' LK/s', BASEW / 2, 262);
}

function drawTapis(now) {
  const T = TAPIS;
  ctx.fillStyle = '#555'; ctx.fillRect(T.x, T.y, T.w, T.h); ctx.strokeRect(T.x, T.y, T.w, T.h);
  ctx.fillStyle = '#777';
  const off = (now * (60 + st.lvl * 12)) % 40;
  for (let i = -40; i < T.w; i += 40) {
    const sx = Math.max(0, i + off);
    ctx.fillRect(T.x + sx, T.y + 8, Math.max(0, Math.min(16, T.w - sx)), T.h - 16);
  }
  ctx.fillStyle = '#ffd84d'; ctx.fillRect(T.x + T.w, T.y - 60, 18, T.h + 60); ctx.strokeRect(T.x + T.w, T.y - 60, 18, T.h + 60);
  ctx.fillStyle = '#2b2140'; ctx.font = 'bold 19px sans-serif';
  ctx.fillText('🏃 Tapis de course · niveau ' + st.lvl, T.x + T.w / 2, T.y - 22);
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('+' + fmt(tapisGain(st.lvl)) + ' de vitesse par seconde', T.x + T.w / 2, T.y + T.h + 22);
}

function drawMerchant(now) {
  const mx = SHOP.x, my = SHOP.y + Math.sin(now * 2) * 2;
  ctx.fillStyle = '#8e24aa'; ctx.fillRect(mx - 75, my + 40, 150, 60); ctx.strokeRect(mx - 75, my + 40, 150, 60);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 18px sans-serif'; ctx.fillText('✨ AURAS ✨', mx, my + 70);
  ctx.fillStyle = '#ffcc80'; ctx.beginPath(); ctx.arc(mx, my, 26, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5e35b1'; ctx.beginPath(); ctx.moveTo(mx - 30, my - 14); ctx.lineTo(mx + 30, my - 14); ctx.lineTo(mx + 6, my - 62); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffeb3b'; ctx.beginPath(); ctx.arc(mx + 6, my - 62, 6, 0, 7); ctx.fill();
  ctx.fillStyle = '#2b2140'; ctx.beginPath(); ctx.arc(mx - 9, my - 2, 3, 0, 7); ctx.arc(mx + 9, my - 2, 3, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(mx, my + 7, 8, .2, Math.PI - .2); ctx.stroke();
  ctx.font = 'bold 15px sans-serif'; ctx.fillText('Le marchand', mx, my + 118);
}

export function drawBase(now) {
  ctx.fillStyle = '#ffe9b3'; ctx.fillRect(0, 0, BASEW, WH);
  ctx.fillStyle = '#ffdf8f'; for (let i = 0; i < BASEW; i += 60) ctx.fillRect(i, 0, 30, WH);
  ctx.fillStyle = '#2b2140'; ctx.font = 'bold 34px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('🏠 TA BASE', BASEW / 2, 40);
  drawShelf(now);
  drawTapis(now);
  drawMerchant(now);
}
