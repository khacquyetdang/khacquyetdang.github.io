/* ÉCRAN DE JEU : se déplacer dans le labyrinthe */
ajouterEcran(`<section id="play" class="screen" hidden>
  <div class="hud">
    <button class="btn sm red" id="quit">Quitter</button>
    <div class="nm" id="hudName"></div>
    <div class="hpw"><div class="hp"><i id="hpBar"></i></div><span id="hpT"></span></div>
    <div class="items" id="hudItems"></div>
  </div>
  <div id="cvWrap"><canvas id="cv" width="400" height="400" aria-label="Labyrinthe"></canvas></div>
  <p class="goal" id="goal"></p>
  <div class="pad"><button data-d="u" aria-label="Haut">▲</button><button data-d="l" aria-label="Gauche">◀</button><button data-d="d" aria-label="Bas">▼</button><button data-d="r" aria-label="Droite">▶</button></div>
</section>`);

/* ---------- partie ---------- */
let P = null,
  monT = null,
  busy = false;

// Commence une partie dans le labyrinthe numéro li avec le héros choisi
function start(li) {
  const hero = H[S.hero],
    L = LABS[li];
  P = {
    li,
    L,
    D: DIFF[L.d],
    m: gen(li),
    hero,
    x: 1,
    y: 1,
    hp: hero.hp,
    max: hero.hp,
    keys: 0,
    pots: 1,
    inv: 0,
    seen: new Set(),
    fight: false
  };
  show('play');
  reveal();
  sizeCanvas();
  hud();
  draw();
  clearInterval(monT);
  if (P.m.mons.length) monT = setInterval(tickMon, P.D.ms);
  toast(L.n)
}

// Arrête les monstres quand on quitte l'écran de jeu
function stopPlay() {
  clearInterval(monT);
  monT = null
}

// Brouillard : marque comme « vues » les cases proches du héros
function reveal() {
  const f = P.D.fog;
  if (!f) return;
  for (let dy = -f; dy <= f; dy++)
    for (let dx = -f; dx <= f; dx++)
      if (Math.abs(dx) + Math.abs(dy) <= f) P.seen.add((P.x + dx) + ',' + (P.y + dy))
}

// Met à jour la barre du haut : nom, vie, clés, potions, trophées et objectif
function hud() {
  const {
    m,
    hero
  } = P, minis = m.bosses.filter(b => !b.grand), bt = minis.filter(b => b.beaten).length;
  $('hudName').innerHTML = `${hero.name}<small>${P.L.n} · ${P.D.l}</small>`;
  $('hpBar').style.width = Math.max(0, P.hp / P.max * 100) + '%';
  $('hpBar').style.background = P.hp / P.max < .3 ? '#ef4444' : '#22c55e';
  $('hpT').textContent = `${Math.max(0,P.hp)} / ${P.max} PV`;
  $('hudItems').innerHTML =
    `<span class="pill" title="Clés">${keyIco}${P.keys}</span><span class="pill" title="Potions">${potIco}${P.pots}</span><span class="pill" title="Trophées">${trophy}${S.tr}</span>`;
  $('goal').textContent = bt < minis.length ?
    `Boss battus : ${bt} / ${minis.length}. Trouve les clés pour ouvrir les portes marron.` :
    'Tous les boss sont battus : la porte dorée est ouverte, va affronter ' + P.L.grand + ' !'
}

// Vrai si un monstre peut marcher sur cette case (pas de mur, de porte ni de boss)
function walkable(x, y) {
  const {
    m
  } = P;
  if (m.g[y * m.T + x]) return false;
  const it = m.items.get(x + ',' + y);
  return !it || it.t === 'key' || it.t === 'pot'
}

// Déplace le héros d'une case et gère ce qu'il y a dessus : clé, potion, porte ou boss
function move(dx, dy) {
  if (!P || P.fight || busy) return;
  const {
    m
  } = P, nx = P.x + dx, ny = P.y + dy;
  if (m.g[ny * m.T + nx]) return;
  const k = nx + ',' + ny,
    it = m.items.get(k);
  if (it) {
    if (it.t === 'door') {
      if (!P.keys) {
        Son.jouer('bloque');
        toast('Il te faut une clé !');
        return
      }
      P.keys--;
      m.items.delete(k);
      Son.jouer('porte');
      toast('Porte ouverte !')
    } else if (it.t === 'gdoor') {
      const left = m.bosses.filter(b => !b.grand && !b.beaten).length;
      if (left) {
        Son.jouer('bloque');
        toast(`Porte dorée : bats encore ${left} boss`);
        return
      }
      m.items.delete(k);
      Son.jouer('porteDoree');
      toast('La porte dorée s’ouvre !')
    } else if (it.t === 'key') {
      P.keys++;
      m.items.delete(k);
      Son.jouer('cle');
      toast('Clé trouvée !')
    } else if (it.t === 'pot') {
      P.pots++;
      m.items.delete(k);
      Son.jouer('potion');
      toast('Potion trouvée !')
    } else if (it.t === 'boss') {
      const px = P.x,
        py = P.y;
      P.x = nx;
      P.y = ny;
      reveal();
      draw();
      battle(it.b, px, py);
      return
    }
  }
  P.x = nx;
  P.y = ny;
  Son.jouer('pas');
  reveal();
  hitMon();
  hud();
  draw()
}

// Si un monstre touche le héros, il perd de la vie (avec un court moment d'invincibilité)
function hitMon() {
  if (!P || P.fight || busy || Date.now() < P.inv) return;
  if (!P.m.mons.some(mo => mo.x === P.x && mo.y === P.y)) return;
  const d = Math.round(6 * P.D.mul);
  P.hp -= d;
  P.inv = Date.now() + 1300;
  Son.jouer('morsure');
  toast(`Un monstre te mord : -${d} PV`);
  const fl = setInterval(draw, 120);
  setTimeout(() => {
    clearInterval(fl);
    draw()
  }, 1350);
  hud();
  if (P.hp <= 0) ko()
}

// Fait bouger tous les monstres d'une case (ils se rapprochent parfois du héros)
function tickMon() {
  if (!P || P.fight || busy) return;
  for (const mo of P.m.mons) {
    let o = DIRS.map(([dx, dy]) => [mo.x + dx, mo.y + dy]).filter(([x, y]) => walkable(x, y));
    if (o.length > 1) o = o.filter(([x, y]) => !(x === mo.px && y === mo.py));
    if (!o.length) continue;
    const near = Math.abs(mo.x - P.x) + Math.abs(mo.y - P.y) < 6 && Math.random() < .5;
    let c = o[R(o.length)];
    if (near) c = o.reduce((a, b) => Math.abs(b[0] - P.x) + Math.abs(b[1] - P.y) < Math.abs(a[0] - P.x) + Math
      .abs(a[1] - P.y) ? b : a);
    mo.px = mo.x;
    mo.py = mo.y;
    [mo.x, mo.y] = c
  }
  hitMon();
  draw()
}

// Le héros n'a plus de vie : retour au départ avec toute sa vie
async function ko() {
  busy = true;
  Son.jouer('ko');
  await msg('K.O. !',
    '<p>Tu retournes au départ avec toute ta vie. Tes clés et les boss déjà battus restent.</p>', [
      ['Repartir', 'go']
    ]);
  P.x = 1;
  P.y = 1;
  P.hp = P.max;
  P.inv = Date.now() + 1500;
  busy = false;
  reveal();
  hud();
  draw()
}

// Lance un combat contre un boss puis gère le résultat : victoire, fuite ou défaite
async function battle(b, px, py) {
  P.fight = true;
  Son.musique('combat');
  Son.jouer('boss');
  const r = await fight(b);
  P.fight = false;
  Son.musique('jeu');
  const {
    m
  } = P;
  if (r === 'win') {
    b.beaten = true;
    m.items.delete(b.x + ',' + b.y);
    const gain = b.grand ? 3 : 1,
      nu = award(gain);
    P.hp = Math.min(P.max, P.hp + Math.round(P.max * .3));
    hud();
    draw();
    Son.jouer(b.grand ? 'fin' : 'victoire');
    if (nu.length) setTimeout(() => Son.jouer('heros'), 1300);
    if (b.grand) {
      const was = LABS.map((_, i) => labOpen(i));
      S.done[P.li] = true;
      save();
      const newly = LABS.filter((_, i) => labOpen(i) && !was[i]);
      busy = true;
      const v = await msg('Labyrinthe terminé !',
        `<p>Tu as battu <b>${b.name}</b> et gagné <b>${gain} trophées</b>. Total : ${S.tr}.</p>${newly.length?`<p>Nouveau labyrinthe ouvert : <b>${newly.map(l=>l.n).join(', ')}</b> !</p>`:''}${unlockHTML(nu)}`,
        [
          ['Labyrinthes', 'labs'],
          ['Choisir un héros', 'heroes', 'alt']
        ]);
      busy = false;
      show(v);
      return
    }
    busy = true;
    await msg('Victoire !',
      `<p>${b.name} est battu ! +1 trophée (total ${S.tr}). Tu récupères un peu de vie.</p>${unlockHTML(nu)}`,
      [
        ['Continuer', 'go']
      ]);
    busy = false;
    hud();
    return
  }
  b.hp = b.max;
  if (r === 'flee') {
    P.x = px;
    P.y = py;
    hud();
    draw();
    return
  }
  P.x = px;
  P.y = py;
  ko()
}

/* ---------- dessin du labyrinthe ---------- */
const cache = {};

// Dessine une image SVG sur le canvas (gardée en mémoire après le premier chargement)
function img(x, key, fn, px, py, sz) {
  let im = cache[key];
  if (!im) {
    im = cache[key] = new Image();
    im.onload = () => draw();
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(fn())
  }
  if (im.complete && im.naturalWidth) x.drawImage(im, px, py, sz, sz)
}

// Adapte la taille du labyrinthe à l'écran (ordinateur, tablette ou téléphone)
function sizeCanvas() {
  if (!P) return;
  const c = $('cv'),
    w = $('cvWrap').clientWidth,
    s = Math.floor(Math.max(260, Math.min(w - 8, 640, window.innerHeight - 250))),
    dpr = window.devicePixelRatio || 1;
  c.style.width = c.style.height = s + 'px';
  c.width = c.height = Math.round(s * dpr);
  draw()
}

// Dessine un objet sur une case : clé, potion, porte, porte dorée ou boss
function drawItem(x, it, px, py, s, li) {
  x.lineWidth = Math.max(1, s * .07);
  x.strokeStyle = '#111';
  if (it.t === 'key') {
    x.fillStyle = '#facc15';
    x.beginPath();
    x.arc(px + s * .33, py + s * .5, s * .17, 0, 7);
    x.fill();
    x.stroke();
    x.fillRect(px + s * .45, py + s * .44, s * .4, s * .12);
    x.strokeRect(px + s * .45, py + s * .44, s * .4, s * .12);
    x.fillRect(px + s * .7, py + s * .5, s * .1, s * .18)
  } else if (it.t === 'pot') {
    x.fillStyle = '#ef4444';
    x.beginPath();
    x.arc(px + s * .5, py + s * .6, s * .25, 0, 7);
    x.fill();
    x.stroke();
    x.fillRect(px + s * .42, py + s * .15, s * .16, s * .25);
    x.strokeRect(px + s * .42, py + s * .15, s * .16, s * .25);
    x.fillStyle = '#fff';
    x.fillRect(px + s * .38, py + s * .5, s * .07, s * .12)
  } else if (it.t === 'door') {
    x.fillStyle = '#7c4a1e';
    x.fillRect(px + s * .06, py + s * .06, s * .88, s * .88);
    x.strokeRect(px + s * .06, py + s * .06, s * .88, s * .88);
    x.fillStyle = '#facc15';
    x.beginPath();
    x.arc(px + s * .5, py + s * .45, s * .12, 0, 7);
    x.fill();
    x.fillRect(px + s * .45, py + s * .5, s * .1, s * .2)
  } else if (it.t === 'gdoor') {
    x.fillStyle = '#facc15';
    x.fillRect(px + s * .04, py + s * .04, s * .92, s * .92);
    x.strokeRect(px + s * .04, py + s * .04, s * .92, s * .92);
    x.fillStyle = '#b45309';
    x.font = `${s*.7}px Bangers,Impact`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText('★', px + s * .5, py + s * .55)
  } else if (it.t === 'boss') {
    const b = it.b,
      sz = s * (b.grand ? 1.5 : 1.25);
    img(x, 'b' + li + '-' + b.j + (b.grand ? 'g' : ''), () => bossSVG(bossLook(li, b)), px + s / 2 - sz / 2,
      py + s / 2 - sz / 2, sz)
  }
}

// Redessine tout le labyrinthe : murs, objets, monstres, brouillard et héros
function draw() {
  if (!P) return;
  const c = $('cv'),
    x = c.getContext('2d'),
    {
      m,
      L,
      D
    } = P,
    T = m.T,
    s = c.width / T,
    now = Date.now();
  x.fillStyle = '#0b0b0b';
  x.fillRect(0, 0, c.width, c.height);
  const vis = (tx, ty) => !D.fog || Math.abs(tx - P.x) + Math.abs(ty - P.y) <= D.fog;
  for (let ty = 0; ty < T; ty++)
    for (let tx = 0; tx < T; tx++) {
      const k = tx + ',' + ty;
      if (D.fog && !P.seen.has(k)) continue;
      const w = m.g[ty * T + tx];
      x.fillStyle = w ? L.wall : L.floor;
      x.fillRect(tx * s, ty * s, s + .6, s + .6);
      if (w) {
        x.fillStyle = 'rgba(255,255,255,.13)';
        x.fillRect(tx * s, ty * s, s + .6, s * .2)
      }
    }
  if (!D.fog || P.seen.has('1,1')) {
    x.strokeStyle = L.acc;
    x.lineWidth = s * .1;
    x.strokeRect(s * 1.15, s * 1.15, s * .7, s * .7)
  }
  for (const [k, it] of m.items) {
    const [tx, ty] = k.split(',').map(Number);
    if (D.fog && !P.seen.has(k)) continue;
    drawItem(x, it, tx * s, ty * s, s, P.li)
  }
  for (const mo of m.mons) {
    if (!vis(mo.x, mo.y)) continue;
    img(x, 'mon', () => bossSVG({
      col: '#52525b',
      horns: 2,
      eyes: 1
    }), mo.x * s - s * .1, mo.y * s - s * .1, s * 1.2)
  }
  if (D.fog)
    for (let ty = 0; ty < T; ty++)
      for (let tx = 0; tx < T; tx++)
        if (P.seen.has(tx + ',' + ty) && !vis(tx, ty)) {
          x.fillStyle = 'rgba(0,0,0,.55)';
          x.fillRect(tx * s, ty * s, s + .6, s + .6)
        }
  if (now < P.inv && Math.floor(now / 120) % 2) x.globalAlpha = .35;
  {
    const z = P.hero.img ? 2.1 : 1.6;
    if (P.hero.img) {
      x.shadowColor = '#fff';
      x.shadowBlur = s * .35
    }
    img(x, 'h' + P.hero.i, () => heroSVG(P.hero), P.x * s + s / 2 - s * z / 2, P.y * s + s * .7 - s * z, s *
      z);
    x.shadowBlur = 0
  }
  x.globalAlpha = 1
}

/* ---------- commandes ---------- */
const KEYS = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  z: [0, -1],
  w: [0, -1],
  s: [0, 1],
  q: [-1, 0],
  a: [-1, 0],
  d: [1, 0]
};

let lastK = 0;

document.addEventListener('keydown', e => {
  if ($('play').hidden || !$('msg').hidden || !$('fight').hidden) return;
  const v = KEYS[e.key] || KEYS[e.key.toLowerCase()];
  if (!v) return;
  e.preventDefault();
  const t = Date.now();
  if (t - lastK < 85) return;
  lastK = t;
  move(v[0], v[1])
});

const PD = {
  u: [0, -1],
  d: [0, 1],
  l: [-1, 0],
  r: [1, 0]
};

let rep = null;

for (const b of document.querySelectorAll('.pad button')) {
  const v = PD[b.dataset.d];
  b.addEventListener('pointerdown', e => {
    e.preventDefault();
    move(...v);
    clearInterval(rep);
    rep = setInterval(() => move(...v), 170)
  });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => clearInterval(
    rep))
}

let sw = null;

const cv = $('cv');
cv.addEventListener('pointerdown', e => {
  sw = [e.clientX, e.clientY]
});
cv.addEventListener('pointerup', e => {
  if (!sw) return;
  const dx = e.clientX - sw[0],
    dy = e.clientY - sw[1];
  sw = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
  if (Math.abs(dx) > Math.abs(dy)) move(Math.sign(dx), 0);
  else move(0, Math.sign(dy))
});
$('quit').addEventListener('click', async () => {
  busy = true;
  const v = await msg('Quitter ?',
    '<p>Tu perdras ta progression dans ce labyrinthe (les trophées gagnés restent).</p>', [
      ['Continuer', 'no'],
      ['Quitter', 'yes', 'red']
    ]);
  busy = false;
  if (v === 'yes') {
    P = null;
    show('labs')
  }
});

const ro = new ResizeObserver(() => {
  if (!$('play').hidden) sizeCanvas()
});
ro.observe($('cvWrap'));
