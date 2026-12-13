// Dessiner les images des enfants et les œufs faits en code
import { ctx } from './canvas.js';
import { IMG } from '../assets.js';
import { RAR } from '../config.js';

// Couleur de la rareté (l'exotique change de couleur, l'impossible brille)
export function rarCol(r, t) {
  const c = RAR[r].col;
  if (c === 'rainbow') return 'hsl(' + ((t * 200) % 360) + ',90%,55%)';
  if (c === 'gold') return 'hsl(48,100%,' + (45 + 15 * Math.sin(t * 6)) + '%)';
  return c;
}

export function drawSprite(k, x, y, size) {
  const im = IMG[k];
  if (!im || !im.complete || !im.naturalWidth) return;
  const s = size / Math.max(im.naturalWidth, im.naturalHeight);
  ctx.drawImage(im, x - im.naturalWidth * s / 2, y - im.naturalHeight * s / 2, im.naturalWidth * s, im.naturalHeight * s);
}

function eggShape(x, y, r) { ctx.beginPath(); ctx.ellipse(x, y, r * .78, r, 0, 0, 7); }

// Seau de poulet, œuf surprise, boule mystère
function drawCustom(k, x, y, r) {
  ctx.lineWidth = 2.5; ctx.strokeStyle = '#2b2140';
  if (k === 'bucket') {
    ctx.fillStyle = '#8d5524';
    for (const o of [-8, 0, 8]) { ctx.beginPath(); ctx.arc(x + o, y - r * .55, 7, 0, 7); ctx.fill(); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x - r * .8, y - r * .45); ctx.lineTo(x + r * .8, y - r * .45); ctx.lineTo(x + r * .55, y + r * .8); ctx.lineTo(x - r * .55, y + r * .8); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = '#e53935';
    for (let i = -3; i <= 3; i += 2) ctx.fillRect(x + i * r * .2, y - r, r * .2, r * 2);
    ctx.restore(); ctx.stroke();
  } else if (k === 'surprise') {
    eggShape(x, y, r); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = '#ff9800'; ctx.fillRect(x - r, y, r * 2, r); ctx.restore(); ctx.stroke();
    ctx.fillStyle = '#2b2140'; ctx.font = 'bold ' + r + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', x, y - r * .25);
  } else if (k === 'mystery') {
    eggShape(x, y, r); ctx.fillStyle = '#7e57c2'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); for (let i = 0; i <= 6; i++) ctx.lineTo(x - r * .75 + i * r * .25, y + (i % 2 ? -5 : 5));
    ctx.strokeStyle = '#ffeb3b'; ctx.lineWidth = 4; ctx.stroke();
  }
}

export const drawEggIcon = (k, x, y, size) => IMG[k] ? drawSprite(k, x, y, size) : drawCustom(k, x, y, size * .42);
