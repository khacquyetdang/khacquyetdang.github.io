// Les 6 zones, le bouton du portail (zone 6 du Monde 1) et la mini-carte
import { ctx, view } from './canvas.js';
import { ZONES, ZW, WH, BASEW, WORLDW, WORLD, PORTAL_BTN, zoneX } from '../config.js';
import { st, totalSpd } from '../state.js';
import { deco, player } from '../world.js';
import { fmt } from '../utils.js';

function drawPortalButton(now) {
  if (WORLD !== 1) return;
  const { x, y } = PORTAL_BTN, press = st.portal ? 8 : 0;
  ctx.fillStyle = '#616161'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(x, y + 18, 60, 22, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = st.portal ? '#9575cd' : `hsl(0,85%,${45 + 8 * Math.sin(now * 4)}%)`;
  ctx.beginPath(); ctx.ellipse(x, y + press, 44, 18, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillRect(x - 44, y + press, 88, 18 - press); ctx.beginPath(); ctx.ellipse(x, y + 18, 44, 16, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(st.portal ? 'Portail ouvert 🌀' : 'Donne un œuf i', x, y + 62);
}

export function drawZones(now) {
  ZONES.forEach((z, i) => {
    const x0 = zoneX(i), ok = totalSpd() >= z.cs;
    ctx.fillStyle = z.bg; ctx.fillRect(x0, 0, ZW, WH);
    ctx.fillStyle = z.dark ? '#fff' : z.dot;
    for (const d of deco[i]) { ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill(); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = z.dark ? '#fff' : 'rgba(43,33,64,.85)'; ctx.font = 'bold 28px sans-serif';
    ctx.fillText(z.label + ' · ' + z.name, x0 + ZW / 2, 32);
    ctx.font = 'bold 18px sans-serif'; ctx.fillStyle = ok ? (z.dark ? '#9cff9c' : '#2e7d32') : (z.dark ? '#ff8a80' : '#e53935');
    ctx.fillText(z.cn + ' · vitesse ' + fmt(z.cs) + (z.jet ? ' · ' + z.hp + ' PV · ' + z.jet + ' 🪙' : '') +
      (ok ? '  ✅' : '  ⚠️ plus rapide que toi'), x0 + ZW / 2, 62);
    ctx.strokeStyle = i === 0 ? '#2b2140' : 'rgba(43,33,64,.35)'; ctx.lineWidth = i === 0 ? 6 : 4;
    ctx.setLineDash(i === 0 ? [] : [14, 12]);
    ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0, WH); ctx.stroke(); ctx.setLineDash([]);
  });
  drawPortalButton(now);
}

// Barre en bas de l'écran : rouge = zone trop rapide pour toi
export function drawMinimap() {
  const { W, H } = view;
  const mw = Math.min(W - 24, 440), mh = 16, mx = (W - mw) / 2, my = H - mh - 14;
  ctx.fillStyle = '#ffe9b3'; ctx.fillRect(mx, my, mw * BASEW / WORLDW, mh);
  ZONES.forEach((z, i) => {
    ctx.fillStyle = totalSpd() >= z.cs ? z.bg : '#e57373';
    ctx.fillRect(mx + mw * zoneX(i) / WORLDW, my, mw * ZW / WORLDW, mh);
  });
  ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 2; ctx.strokeRect(mx, my, mw, mh);
  ctx.fillStyle = '#ffd84d'; ctx.beginPath(); ctx.arc(mx + mw * player.x / WORLDW, my + mh / 2, 7, 0, 7); ctx.fill(); ctx.stroke();
}
