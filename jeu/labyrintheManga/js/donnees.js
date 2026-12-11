/* Données du jeu : niveaux de difficulté, labyrinthes, héros, et sauvegarde */

// ---- Sauvegarde (trophées, labyrinthes finis, héros choisi) ----
const K = 'leon-labyrinthe-v1';

let S = {
  tr: 0,
  done: [],
  hero: 0
};
try {
  const v = JSON.parse(localStorage.getItem(K));
  if (v && typeof v.tr === 'number') S = Object.assign(S, v)
} catch (e) {}

const save = () => {
  try {
    localStorage.setItem(K, JSON.stringify(S))
  } catch (e) {}
};

// ---- Niveaux de difficulté ----
// n = taille, rooms = salles, mon = monstres, fog = brouillard, mul = force des boss,
// zone = taille de la zone verte, spd = vitesse du curseur, react = temps pour parer (ms)
const DIFF = {
  F: {
    l: 'Facile',
    n: 6,
    rooms: 2,
    mon: 0,
    fog: 0,
    mul: 1,
    zone: .30,
    spd: 1.0,
    react: 1000,
    pot: 2,
    ms: 9999,
    col: '#16a34a'
  },
  M: {
    l: 'Moyen',
    n: 8,
    rooms: 3,
    mon: 1,
    fog: 0,
    mul: 1.5,
    zone: .22,
    spd: 1.4,
    react: 800,
    pot: 2,
    ms: 650,
    col: '#ca8a04'
  },
  D: {
    l: 'Difficile',
    n: 10,
    rooms: 3,
    mon: 2,
    fog: 0,
    mul: 2.1,
    zone: .17,
    spd: 1.8,
    react: 650,
    pot: 3,
    ms: 550,
    col: '#ea580c'
  },
  T: {
    l: 'Très difficile',
    n: 11,
    rooms: 4,
    mon: 3,
    fog: 5,
    mul: 2.8,
    zone: .13,
    spd: 2.3,
    react: 520,
    pot: 3,
    ms: 460,
    col: '#dc2626'
  },
  I: {
    l: 'Impossible',
    n: 12,
    rooms: 4,
    mon: 4,
    fog: 4,
    mul: 3.6,
    zone: .10,
    spd: 2.8,
    react: 420,
    pot: 3,
    ms: 390,
    col: '#111'
  }
};

// ---- Les 8 labyrinthes ----
const LABS = [{
  n: 'Le Temple Maudit',
  d: 'F',
  wall: '#2d1b45',
  floor: '#efe7f7',
  acc: '#8b5cf6',
  minis: ['Ombre Gluante'],
  grand: "L'Esprit du Temple"
}, {
  n: 'Les Montagnes du Tonnerre',
  d: 'M',
  wall: '#9a3412',
  floor: '#fdecd2',
  acc: '#f59e0b',
  minis: ['Nuage Grognon', 'Faucon Électrique'],
  grand: 'Le Grand Tonnerre'
}, {
  n: 'Les Ruines des Golems',
  d: 'M',
  wall: '#44403c',
  floor: '#e9e4da',
  acc: '#a16207',
  minis: ['Golem Moussu', 'Gargouille Rieuse'],
  grand: 'Le Roi Golem'
}, {
  n: "L'Usine Rouillée",
  d: 'D',
  wall: '#7f1d1d',
  floor: '#f3dcd3',
  acc: '#ef4444',
  minis: ['Scie Folle', 'Robot Grinçant', 'Chaudron Hurlant'],
  grand: 'La Machine Infernale'
}, {
  n: "L'Académie des Héros Masqués",
  d: 'T',
  wall: '#1e3a8a',
  floor: '#dde8fb',
  acc: '#facc15',
  minis: ['Docteur Néon', 'Ombre Copieuse', 'Capitaine Brouillard'],
  grand: 'Professeur Chaos'
}, {
  n: 'La Forêt des Lanternes',
  d: 'I',
  wall: '#14532d',
  floor: '#d8ebda',
  acc: '#f97316',
  minis: ['Renard aux Lanternes', 'Araignée de Brume', 'Hibou Sans-Visage'],
  grand: 'La Reine de la Nuit'
}, {
  n: 'Le Stade Infini',
  d: 'I',
  wall: '#0f766e',
  floor: '#dff3ef',
  acc: '#e11d48',
  minis: ['Gardien Mur-de-Fer', 'Frappeur Fantôme', 'Arbitre Sévère'],
  grand: 'Le Capitaine Éclipse'
}, {
  n: "L'Archipel des Tempêtes",
  d: 'I',
  wall: '#0c4a6e',
  floor: '#fbf0c9',
  acc: '#0ea5e9',
  minis: ['Crabe Canon', 'Pirate Squelette', 'Sirène Grinçante'],
  grand: 'Le Roi des Marées'
}];

// ---- Les 24 héros ----
const NAMES = ['Kenta', 'Mika', 'Ryo', 'Sora', 'Hana', 'Daiki', 'Yuna', 'Taro', 'Aiko', 'Riku', 'Emi',
  'Botan', 'Kaito', 'Suzu', 'Haruto', 'Akari', 'Jin', 'Momo', 'Shin', 'Rina', 'Kota', 'Hikari', 'Ren',
  'Léon le Légendaire'
];

const NEED = [0, 0, 3, 5, 7, 9, 11, 13, 15, 17, 20, 23, 26, 29, 32, 36, 40, 44, 48, 53, 58, 64, 72, 80];

const KINDS = ['feu', 'vitesse', 'soin', 'bouclier'];

const KTXT = {
  feu: 'gros dégâts',
  vitesse: 'double frappe',
  soin: 'frappe + soin',
  bouclier: 'frappe + bouclier'
};

const POW = {
  feu: ['Poing de Feu', 'Flamme Solaire', 'Volcan Rugissant', 'Braise du Dragon', 'Soleil Écarlate',
    'Phénix Final'
  ],
  vitesse: ['Double Éclair', 'Vent Rasoir', 'Comète Jumelle', 'Tempête Filante', 'Mille Pas',
    'Éclair Absolu'
  ],
  soin: ['Souffle Vert', 'Fleur de Lune', 'Pluie Douce', 'Lotus Lumineux', 'Source Sacrée',
    'Aube Éternelle'],
  bouclier: ["Mur d'Acier", 'Carapace', 'Dôme de Cristal', 'Rempart', 'Armure Étoile',
    'Coup Droit Légendaire'
  ]
};

const HAIR = ['#111', '#d97706', '#2563eb', '#dc2626', '#f5f5f4', '#7c3aed', '#16a34a', '#ec4899', '#78350f',
  '#facc15', '#0891b2', '#475569'
];

const OUT = ['#ef4444', '#1d4ed8', '#16a34a', '#111827', '#f97316', '#7c3aed', '#0d9488', '#eab308'];

const SKIN = ['#ffe0c2', '#f5c9a0', '#e0a878', '#b9814f'];

const H = NAMES.map((name, i) => {
  const kind = KINDS[i % 4];
  return {
    name,
    i,
    need: NEED[i],
    lab: Math.floor(i / 3),
    kind,
    pow: POW[kind][Math.floor(i / 4)],
    hp: 100 + i * 10,
    atk: 12 + i * 2,
    hair: HAIR[i % 12],
    style: i % 5,
    outfit: OUT[(i * 3) % 8],
    skin: SKIN[i % 4],
    acc: i % 5,
    accC: OUT[(i * 5 + 2) % 8]
  }
});

// ---- Les héros dessinés par Léon (débloqués dès le début) ----
H.push({
  name: 'Luffy',
  i: H.length,
  need: 0,
  lab: -1,
  kind: 'feu',
  pow: 'Tornade Masquée',
  hp: 150,
  atk: 20,
  img: DESSIN_PERSO
});
H.push({
  name: 'Dieu du Soleil',
  i: H.length,
  need: 0,
  lab: -1,
  kind: 'feu',
  pow: 'Éclat Solaire',
  hp: 1000,
  atk: 400,
  img: DESSIN_DIEU_SOLEIL
});

// ---- Règles de déblocage ----
const owned = h => S.tr >= h.need;
if (!owned(H[S.hero] || H[0])) S.hero = 0;

const labOpen = i => i === 0 || !!S.done[i - 1] || H.filter(h => h.lab === i - 1).every(owned);
// Les héros dans l'ordre d'affichage : les héros dessinés à la main en premier
const ordreHeros = () => [...H.filter(h => h.img), ...H.filter(h => !h.img)];

// Ajoute des trophées et renvoie les héros qui viennent d'être débloqués
function award(n) {
  const avant = H.filter(owned);
  S.tr += n;
  save();
  return H.filter(h => owned(h) && !avant.includes(h))
}
