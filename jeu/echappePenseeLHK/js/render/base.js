// La base : étagère d'œufs, tapis de course, marchand, portail
import { ctx } from './canvas.js';
import { drawEggIcon, rarCol } from './sprites.js';
import { BASEW, WH, TAPIS, SHOP, PORTAL, WORLD, tapisGain } from '../config.js';
import { st, income, shelfCap } from '../state.js';
import { fmt } from '../utils.js';

// L'étagère s'agrandit avec son niveau (4 à 30 œufs)
function drawShelf(now) {
  const X = 40, Y = 90, Wd = BASEW - 80, Hd = 150, n = shelfCap();
  ctx.fillStyle = '#a1887f'; ctx.fillRect(X, Y, Wd, Hd);
  ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 4; ctx.strokeRect(X, Y, Wd, Hd);
  const cols = Math.min(n, 10), rows = Math.ceil(n / cols), cw = Wd / cols, ch = Hd / rows;
  const r = Math.min(cw, ch) * .4;
  for (let i = 0; i < n; i++) {
    const sx = X + cw * (i % cols + .5), sy = Y + ch * (Math.floor(i / cols) + .5), s = st.slots[i];
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(sx, sy, r, 0, 7); ctx.fill();
    if (!s) continue;
    ctx.fillStyle = '#fff'; ctx.strokeStyle = rarCol(s.r, now); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(sx, sy, r, 0, 7); ctx.fill(); ctx.stroke();
    drawEggIcon(s.k, sx, sy, r * 1.5);
  }
  ctx.fillStyle = '#2b2140'; ctx.font = 'bold 16px sans-serif';
  ctx.fillText('Étagère niveau ' + st.shelf + ' · ' + st.slots.length + '/' + n + ' œufs · +' + fmt(income()) + ' LK/s', BASEW / 2, 262);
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
  ctx.fillStyle = WORLD === 2 ? '#c62828' : '#8e24aa';
  ctx.fillRect(mx - 75, my + 40, 150, 60); ctx.strokeRect(mx - 75, my + 40, 150, 60);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 18px sans-serif';
  ctx.fillText(WORLD === 2 ? '⚔️ ÉPÉES ⚔️' : '✨ BOUTIQUE ✨', mx, my + 70);
  ctx.fillStyle = '#ffcc80'; ctx.beginPath(); ctx.arc(mx, my, 26, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5e35b1'; ctx.beginPath(); ctx.moveTo(mx - 30, my - 14); ctx.lineTo(mx + 30, my - 14); ctx.lineTo(mx + 6, my - 62); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffeb3b'; ctx.beginPath(); ctx.arc(mx + 6, my - 62, 6, 0, 7); ctx.fill();
  ctx.fillStyle = '#2b2140'; ctx.beginPath(); ctx.arc(mx - 9, my - 2, 3, 0, 7); ctx.arc(mx + 9, my - 2, 3, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(mx, my + 7, 8, .2, Math.PI - .2); ctx.stroke();
  ctx.font = 'bold 15px sans-serif'; ctx.fillText('Le marchand', mx, my + 112);
}

// Le portail vers le Monde 2 (ouvert par le bouton de la zone 6)
function drawPortal(now) {
  if (WORLD !== 1 || !st.portal) return;
  const { x, y } = PORTAL;
  for (let i = 5; i > 0; i--) {
    ctx.fillStyle = `hsla(${(now * 80 + i * 40) % 360},80%,${40 + i * 7}%,.9)`;
    ctx.beginPath(); ctx.ellipse(x, y, 14 * i, 20 * i, 0, 0, 7); ctx.fill();
  }
  ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y, 70, 100, 0, 0, 7); ctx.stroke();
  ctx.fillStyle = '#2b2140'; ctx.font = 'bold 16px sans-serif'; ctx.fillText('🌀 Monde 2', x, y + 118);
}

export function drawBase(now) {
  ctx.fillStyle = WORLD === 2 ? '#e1d5f5' : '#ffe9b3'; ctx.fillRect(0, 0, BASEW, WH);
  ctx.fillStyle = WORLD === 2 ? '#d4c4ee' : '#ffdf8f'; for (let i = 0; i < BASEW; i += 60) ctx.fillRect(i, 0, 30, WH);
  ctx.fillStyle = '#2b2140'; ctx.font = 'bold 34px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('🏠 TA BASE · Monde ' + WORLD, BASEW / 2, 40);
  drawShelf(now);
  drawTapis(now);
  drawMerchant(now);
  drawPortal(now);
}
