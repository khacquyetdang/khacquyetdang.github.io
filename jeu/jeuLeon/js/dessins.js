/* Dessins SVG des héros, des boss et des icônes */
const NS = 'xmlns="http://www.w3.org/2000/svg"';

// Dessine un héros en SVG (ou affiche son dessin s'il a été dessiné à la main)
function heroSVG(c, locked) {
  // héros dessiné à la main : on affiche son image
  if (c.img)
  return `<svg ${NS} viewBox="0 0 64 64"><image href="${c.img}" x="0" y="2" width="64" height="62" preserveAspectRatio="xMidYMax meet"${locked?' style="filter:brightness(0)"':''}/></svg>`;
  const k = 'stroke="#111" stroke-width="1.6" stroke-linejoin="round"';
  const hr = locked ? '#2a2a2a' : c.hair,
    o = locked ? '#333' : c.outfit,
    sk = locked ? '#3a3a3a' : c.skin,
    ac = locked ? '#444' : c.accC;
  const bob = 'M12 34 Q10 10 32 9 Q54 10 52 34 L48 34 Q47 20 32 19 Q17 20 16 34 Z';
  const hair = [
    'M14 30 L11 13 L20 19 L22 5 L30 15 L34 2 L38 15 L46 5 L44 19 L53 13 L50 30 Q48 20 32 19 Q16 20 14 30 Z',
    bob, bob,
    'M15 28 Q16 12 32 11 Q48 12 49 28 Q44 19 32 19 Q20 19 15 28 Z M27 13 L30 -1 L34 7 L38 0 L37 13 Z',
    bob + ' M50 20 Q64 28 57 48 Q55 34 47 29 Z'
  ][c.style];
  let s = `<svg ${NS} viewBox="0 0 64 64">`;
  if (c.style === 2) s += `<path d="M12 30 Q11 58 22 58 L42 58 Q53 58 52 30 Z" fill="${hr}" ${k}/>`;
  s +=
    `<path d="M13 64 Q13 46 32 46 Q51 46 51 64 Z" fill="${o}" ${k}/><circle cx="32" cy="31" r="17" fill="${sk}" ${k}/>`;
  if (!locked) s +=
    `<ellipse cx="25" cy="33" rx="3.3" ry="4.4" fill="#111"/><ellipse cx="39" cy="33" rx="3.3" ry="4.4" fill="#111"/><circle cx="26.2" cy="31.4" r="1.3" fill="#fff"/><circle cx="40.2" cy="31.4" r="1.3" fill="#fff"/><path d="M28 41 Q32 44 36 41" fill="none" stroke="#111" stroke-width="1.6" stroke-linecap="round"/>`;
  s += `<path d="${hair}" fill="${hr}" ${k}/>`;
  if (c.acc === 1) s +=
    `<rect x="14" y="21" width="36" height="5" rx="2" fill="${ac}" ${k}/><path d="M50 23 L60 19 L58 27 Z" fill="${ac}" ${k}/>`;
  if (c.acc === 2) s += `<path d="M17 47 Q32 55 47 47 L47 52 Q32 59 17 52 Z" fill="${ac}" ${k}/>`;
  if (c.acc === 3 && !locked) s +=
    `<path d="M19 38 l3 -1 M42 37 l3 1" stroke="#e11d48" stroke-width="2" stroke-linecap="round"/>`;
  if (c.acc === 4 && !locked) s +=
    `<path d="M43 25 l2 4 4 .5 -3 2.8 .8 4 -3.8 -2 -3.8 2 .8 -4 -3 -2.8 4 -.5 Z" fill="${ac}" stroke="#111" stroke-width="1"/>`;
  if (locked) s +=
    `<text x="32" y="38" font-family="Bangers,Impact" font-size="20" fill="#bbb" text-anchor="middle">?</text>`;
  return s + '</svg>';
}

// Dessine un boss en SVG à partir de sa couleur, ses cornes, ses yeux et sa couronne
function bossSVG(b) {
  const k = 'stroke="#111" stroke-width="2" stroke-linejoin="round"';
  let s = `<svg ${NS} viewBox="0 0 64 64">`;
  const hx = [
    [],
    [32],
    [20, 44],
    [16, 32, 48]
  ][b.horns];
  for (const x of hx) s += `<path d="M${x-5} 20 L${x} 4 L${x+5} 20 Z" fill="#f5f5f4" ${k}/>`;
  s += `<path d="M7 57 Q3 22 32 13 Q61 22 57 57 Q45 63 32 58 Q19 63 7 57 Z" fill="${b.col}" ${k}/>`;
  s +=
    `<path d="M14 26 Q20 18 30 17" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>`;
  const ex = [
    [],
    [
      [32, 32, 9]
    ],
    [
      [23, 32, 6.5],
      [41, 32, 6.5]
    ],
    [
      [19, 33, 5],
      [32, 29, 5.5],
      [45, 33, 5]
    ]
  ][b.eyes];
  for (const [x, y, r] of ex) s +=
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${k}/><circle cx="${x}" cy="${y+1}" r="${r*.45}" fill="#111"/><path d="M${x-r} ${y-r-1} L${x+r} ${y-r+2}" stroke="#111" stroke-width="2.2"/>`;
  s +=
    `<path d="M19 45 Q32 54 45 45 Z" fill="#111" ${k}/><path d="M23 46.5 l2.5 4 2.5 -3.2 M34 48.5 l2.5 -2 2.5 1" fill="#fff"/><path d="M24 46.8 L26 50 L28 47.6 Z M36 47.6 L38 50 L40 46.8 Z" fill="#fff"/>`;
  if (b.crown) s += `<path d="M20 15 L22 3 L28 10 L32 1 L36 10 L42 3 L44 15 Z" fill="#facc15" ${k}/>`;
  return s + '</svg>';
}

const trophy =
  `<svg ${NS} viewBox="0 0 32 32"><path d="M9 4h14v7a7 7 0 0 1-14 0Z" fill="#facc15" stroke="#111" stroke-width="2"/><path d="M9 7H4q0 6 6 7M23 7h5q0 6-6 7" fill="none" stroke="#111" stroke-width="2"/><path d="M14 18h4v5h-4zM10 23h12v5H10z" fill="#facc15" stroke="#111" stroke-width="2"/></svg>`;

const keyIco =
  `<svg ${NS} viewBox="0 0 32 32"><circle cx="10" cy="16" r="6" fill="#facc15" stroke="#111" stroke-width="2"/><path d="M16 14h12v4h-3v4h-3v-4h-6z" fill="#facc15" stroke="#111" stroke-width="2"/></svg>`;

const potIco =
  `<svg ${NS} viewBox="0 0 32 32"><path d="M13 4h6v7l6 6a8 8 0 1 1-18 0l6-6z" fill="#ef4444" stroke="#111" stroke-width="2"/></svg>`;

// Choisit l'apparence d'un boss selon le labyrinthe et sa place
function bossLook(li, b) {
  const L = LABS[li],
    cols = ['#64748b', '#db2777', '#0891b2', '#65a30d', L.wall];
  return {
    col: b.grand ? L.acc : cols[(b.j + li) % 5],
    horns: (li + b.j) % 4,
    eyes: 1 + (li * 2 + b.j) % 3,
    crown: !!b.grand
  }
}
