// Réglages du jeu : tout ce qui vient des dessins (prix, vitesses, œufs, auras, épées) est ici.
// Monde 1 : idées de L et K (et épées / pioches de Léon). Monde 2 : idées de Kaname.

export const BASEW = 700;   // largeur de la base
export const ZW = 1100;     // largeur d'une zone
export const WH = 760;      // hauteur du monde
export const MAXLVL = 40;   // niveau max du tapis de course
export const PASSIVE = 5;   // un œuf dans la base rapporte sa valeur / 5 par seconde
export const CHASERS_PER_ZONE = 2; // « il y a 2 poursuiveurs par zone »
export const INV_SIZE = 10; // cases de l'inventaire
export const RESPAWN = 10;  // secondes avant qu'un poursuiveur KO revienne

// Raretés : w = chance d'apparition (C, PC, R faciles ; L moyennement ; S et E durs ; i méga dur)
export const RAR = {
  C:  { name: 'Commun',     col: '#9e9e9e', w: 34 },
  PC: { name: 'Peu commun', col: '#43a047', w: 30 },
  R:  { name: 'Rare',       col: '#1e88e5', w: 24 },
  L:  { name: 'Légendaire', col: '#ff9800', w: 8 },
  S:  { name: 'Secret',     col: '#8e24aa', w: 2.5 },
  E:  { name: 'Exotique',   col: 'rainbow', w: 1.5 },
  i:  { name: 'Impossible', col: 'gold',    w: 0.4 },
};

// Une zone : poursuiveur (chaser + dossier de l'image), sa vitesse (cs), ses points de vie (hp),
// les jetons qu'il donne quand on le tue (jet), et les œufs [image, nom, rareté, prix en LK]
const zones = (list, dir) => list.map((z, i) => ({
  ...z, dir, num: i + 1, label: 'Zone ' + (i + 1),
  eggs: z.eggs.map(([k, n, r, v]) => ({ k, n, r, v })),
}));

// ---------- Monde 1 ----------
export const ZONES1 = zones([
  { name: 'Le marais des muscles',  chaser: 'tortue',   cn: 'Tortue cool',          cs: 50,   hp: 3,  jet: 0, bg: '#bfe3a1', dot: '#a3d282',
    eggs: [['e1C','Œuf tout simple','C',3],['e1PC','Caca','PC',10],['e1R','Os','R',15],['e1L','Œuf légendaire','L',50],['e1S','Bombe','S',100]] },
  { name: 'La plaine des roquettes', chaser: 'poussin', cn: 'Poussin roquette',     cs: 100,  hp: 4,  jet: 0, bg: '#ffd9a8', dot: '#f5c287',
    eggs: [['e2C','Fusée','C',50],['bucket','Seau de poulet','PC',100],['e2R','Œuf de Pâques','R',300],['e2L','Cadeau','L',1000],['e2S','Ballon de foot','S',1500]] },
  { name: 'La forêt moche',         chaser: 'renard',   cn: 'Renard moche',         cs: 1e3,  hp: 5,  jet: 0, bg: '#f8c8dc', dot: '#eeb0c9',
    eggs: [['e3C','Champignon','C',500],['e3PC','Œuf fenêtre','PC',1000],['e3R','Burger','R',1800],['surprise','Œuf surprise','L',2200],['e3S','Chat','S',3000]] },
  { name: 'La cabane du gorille',   chaser: 'gorille',  cn: 'Gorille sans corps',   cs: 1e5,  hp: 6,  jet: 0, bg: '#b9c6f5', dot: '#a3b2ee',
    eggs: [['e4C','Chat-monstre','C',2500],['e4PC','Œuf étoilé','PC',3000],['mystery','Boule mystère','R',5000],['e4L','Œuf hérisson','L',8000],['e4S','Œuf ailé','S',10000],['e4E','Œuf royal','E',10500]] },
  { name: 'La jungle du maître',    chaser: 'panda',    cn: 'Maître panda',         cs: 1e9,  hp: 8,  jet: 0, bg: '#c5e1a5', dot: '#aed581',
    eggs: [['e5C','Œuf fendu','C',2e4],['e5PC','Œuf bizarre','PC',1e5],['e5R','Œuf œil','R',2e5],['e5L','Œuf singe','L',1e6],['e5S','Main mystère','S',5e6],['e5E','Petit chat','E',1e9],['e5i','Œuf qui rigole','i',5e9]] },
  { name: 'L\'espace-temps',        chaser: 'trounoir', cn: 'Trou noir de la mort', cs: 1e12, hp: 10, jet: 0, bg: '#2a2550', dot: '#3b3570', dark: true,
    eggs: [['e6C','Étoile','C',1e10],['e6PC','Planète','PC',1e11],['e6R','Boule hérissée','R',5e11],['e6L','Œuf smiley','L',9.99e11],['e6S','Pelote cosmique','S',1e12],['e6E','Comète','E',5e13],['e6i','Oiseau cosmique','i',1e14]] },
], 'assets');

// ---------- Monde 2 (Kaname) : les poursuiveurs ont des PV et donnent des jetons ----------
export const ZONES2 = zones([
  { name: 'La télé des jeux',        chaser: 'console',   cn: 'La console méchante',    cs: 100,    hp: 15,  jet: 1,  bg: '#cfd8dc', dot: '#b0bec5',
    eggs: [['m1C','Œuf lune','C',1],['m1PC','Œuf tacheté','PC',5],['m1R','Œuf bouton','R',10],['m1L','Œuf triangle','L',20],['m1S','Œuf nuage','S',25]] },
  { name: 'L\'île des gros',          chaser: 'serpent',   cn: 'Le gros serpent',        cs: 500,    hp: 20,  jet: 5,  bg: '#ffe082', dot: '#ffd54f',
    eggs: [['m2C','Œuf bonhomme','C',7],['m2PC','Œuf boîte','PC',12],['m2R','Œuf coussin','R',15],['m2L','Œuf grillagé','L',26],['m2S','Œuf qui crie','S',30]] },
  { name: 'La rue des pauvres',      chaser: 'inconnu',   cn: 'L\'inconnu',             cs: 1e4,    hp: 50,  jet: 10, bg: '#bcaaa4', dot: '#a1887f',
    eggs: [['m3C','Œuf sac','C',10],['m3PC','Œuf rond','PC',16],['m3R','Œuf poubelle','R',20],['m3L','Œuf caillou','L',30],['m3S','Œuf rayé','S',40]] },
  { name: 'Le monde des morts',      chaser: 'squelette', cn: 'Le squelette sans corps', cs: 5e5,   hp: 99,  jet: 15, bg: '#4a4458', dot: '#5c5470', dark: true,
    eggs: [['m4C','Œuf spirale','C',15],['m4PC','Œuf ver','PC',18],['m4R','Œuf pomme','R',25],['m4L','Œuf noir','L',30],['m4S','Œuf crâne','S',45],['m4E','Œuf zombie','E',60]] },
  { name: 'Les robots sombres',      chaser: 'robot',     cn: 'Robot Tombo',            cs: 1.5e10, hp: 200, jet: 30, bg: '#37474f', dot: '#455a64', dark: true,
    eggs: [['m5C','Œuf écrou','C',60],['m5PC','Œuf pneu','PC',70],['m5R','Œuf tuyau','R',80],['m5L','Œuf pierre tombale','L',100],['m5S','Œuf petit robot','S',200],['m5E','Œuf clé','E',400]] },
  { name: 'Le banquet des esprits',  chaser: 'esprit',    cn: 'L\'esprit',              cs: 1e13,   hp: 600, jet: 50, bg: '#311b92', dot: '#4527a0', dark: true,
    eggs: [['m6C','Œuf sourire','C',100],['m6PC','Œuf fantôme','PC',500],['m6R','Œuf couronne','R',1000],['m6L','Œuf tente','L',9000],['m6S','Œuf hibou','S',12000],['m6E','Œuf diable','E',100000]] },
], 'assets/m2');

// Nom d'un œuf à partir de sa clé (pour les anciennes sauvegardes)
export const eggName = k => [...ZONES1, ...ZONES2].flatMap(z => z.eggs).find(e => e.k === k)?.n || 'Œuf';

// Le monde en cours (change quand on passe le portail). Les autres fichiers lisent ZONES.
export let ZONES = ZONES1;
export let WORLD = 1;
export function setWorld(w) { WORLD = w; ZONES = w === 2 ? ZONES2 : ZONES1; }

// Œufs dessinés par le code (pas d'image)
export const CUSTOM_EGGS = ['bucket', 'surprise', 'mystery'];

// Auras du marchand (Monde 1)
export const AURAS = [
  { k: 'a1',  n: 'Aura rouge',       price: 100,  bonus: 10,   cols: ['#ff5a4e'] },
  { k: 'a2',  n: 'Aura bleue',       price: 1e3,  bonus: 100,  cols: ['#3d7bff'] },
  { k: 'a3',  n: 'Aura violette',    price: 5e3,  bonus: 500,  cols: ['#8e44ff'] },
  { k: 'a4',  n: 'Aura noire',       price: 1e4,  bonus: 1e3,  cols: ['#111111'] },
  { k: 'a5',  n: 'Aura électrique',  price: 3e4,  bonus: 3e3,  cols: ['#29b6f6', '#0d47a1'], zap: true },
  { k: 'a6',  n: 'Aura de la mort',  price: 1e5,  bonus: 9e3,  cols: ['#111111', '#ff5722', '#5e35b1'] },
  { k: 'a7',  n: 'Aura universelle', price: 5e5,  bonus: 11e3, cols: ['#ff3d00', '#111111', '#1e88e5', '#7b1fa2'] },
  { k: 'a8',  n: 'Aura multi',       price: 1e6,  bonus: 5e4,  cols: ['#1e88e5', '#e53935', '#ffeb3b', '#00897b', '#f06292', '#8d6e63', '#7b1fa2'] },
  { k: 'a9',  n: 'Aura créator',     price: 1e11, bonus: 1e5,  cols: ['#7cb342', '#ff5722', '#111111'], zap: true },
  { k: 'a10', n: 'Aura farmeur',     price: 1e15, bonus: 9e5,  cols: ['#212121', '#ff5722'] },
  { k: 'a11', n: 'Aura lumière',     price: 1e18, bonus: 1e6,  cols: ['#ffeb3b', '#ff7043', '#fff59d'], zap: true },
  { k: 'a12', n: 'Aura LK',          price: 1e24, bonus: 1e8,  cols: ['#e53935', '#212121', '#ffeb3b'], zap: true },
];

// Tapis de course : le niveau 1 donne 1 de vitesse par seconde, puis ça double à chaque niveau.
// Prix d'un niveau (inventé) : moins cher dans le Monde 2, où les œufs valent moins.
export const tapisGain = l => Math.pow(2, l - 1);
export const tapisCost = l => WORLD === 2 ? Math.ceil(Math.pow(1.5, l - 1)) : Math.round(30 * Math.pow(1.7, l - 1));
export const px = s => Math.min(780, 150 + 45 * Math.log10(1 + s)); // vitesse -> pixels par seconde

// Étagère de la base : nombre d'œufs par niveau et prix pour y passer
export const SHELF = [
  { cap: 4,  price: 0 },
  { cap: 8,  price: 1e3 },
  { cap: 12, price: 1e4 },
  { cap: 20, price: 1e5 },
  { cap: 25, price: 1e6 },
  { cap: 30, price: 1e11 },
];

// Skins gratuits (tous pareils, sans pouvoir)
export const SKINS = [
  ['voleur', 'Petit voleur'], ['ouga', 'Ouga bouga'], ['magicien', 'Magicien'], ['noel', 'Papa Noël'],
  ['feu', 'Esprit de feu'], ['globi', 'Globiboulga'], ['ange', 'Ange'], ['demon', 'Démon'],
  ['angedemon', 'Ange démon'], ['faucheuse', 'La faucheuse'], ['caca', 'Caca'], ['slime', 'Slime'],
].map(([k, n]) => ({ k, n }));

// Plan du monde
export const WORLDW = BASEW + ZW * 6;
export const zoneX = i => BASEW + i * ZW;
export const TAPIS = { x: 70, y: 430, w: 330, h: 120 };
export const SHOP = { x: 235, y: 645 };       // le marchand, en bas à gauche
export const PORTAL = { x: 570, y: 600 };     // le portail vers le Monde 2, en bas à droite de la base
export const PORTAL_BTN = { x: zoneX(5) + ZW - 170, y: WH / 2 }; // le bouton dans la zone 6 du Monde 1
export const SPAWN = { x: 250, y: 360 };

// ---------- Épées de Léon (Monde 1, payées en LK, à acheter dans l'ordre) ----------
// Chaque coup repousse et étourdit. dmg = dégâts (0 = ne peut pas tuer).
export const SWORDS = [
  { k: 's1',  n: 'Épée de bois',                 price: 1,       dmg: 0 },
  { k: 's2',  n: 'Poignard en glace',            price: 100,     dmg: 0 },
  { k: 's3',  n: 'Épée son',                     price: 500,     dmg: 0 },
  { k: 's4',  n: 'Épée vent',                    price: 1e3,     dmg: 1 },
  { k: 's5',  n: 'Épée du tremblement',          price: 5e3,     dmg: 1 },
  { k: 's6',  n: 'Épée lasso',                   price: 5e5,     dmg: 2 },
  { k: 's7',  n: 'Le 3ᵉ sabre maudit',           price: 1e9,     dmg: 3 },
  { k: 's8',  n: 'Sabre de l\'éclair',           price: 5e11,    dmg: 4 },
  { k: 's9',  n: 'Katana du soleil',             price: 9.99e11, dmg: 5 },
  { k: 's10', n: 'Le glaive de feu et de rubis', price: 1e12,    dmg: 10 },
];

// ---------- Épées de Kaname (Monde 2, payées en jetons) ----------
export const KSWORDS = [
  ['Épée en bois', 1, 0], ['Épée en pierre', 1.5, 1], ['Épée de glace', 2, 3], ['Sabre du son', 3, 6],
  ['Sabre de l\'éclair', 4, 10], ['Sabre du feu', 6, 15], ['Sabre du vent', 9, 20], ['Sabre de l\'eau', 12, 23],
  ['Sabre du serpent', 15, 29], ['Sabre de l\'insecte', 18, 32], ['Sabre sauvage', 22, 35], ['Sabre de l\'ombre', 25, 39],
  ['Sabre de lumière', 29, 42], ['Sabre lune', 35, 50], ['Sabre lune amélioré', 46, 60], ['Sabre du soleil', 100, 500],
].map(([n, dmg, price], i) => ({ k: 'k' + (i + 1), n, dmg, price }));

// L'épée en main dans le monde en cours (ou null)
export function weapon(st) {
  if (WORLD === 2) {
    const lv = st.ksword, s = KSWORDS[lv - 1];
    return { k: s.k, dmg: s.dmg, range: 100 + lv * 6, stun: .6 + lv * .15, push: 160 + lv * 15, cooldown: .7 };
  }
  if (!st.sword) return null;
  const lv = st.sword;
  return { k: SWORDS[lv - 1].k, dmg: SWORDS[lv - 1].dmg, range: 90 + lv * 14, stun: .8 + lv * .45, push: 160 + lv * 30, cooldown: 1.2 };
}

// ---------- Pioches de Léon (Monde 1) : cassent les rochers, qui donnent des LK ----------
export const PICKS = [
  { k: 'p1', n: 'Pioche en métal',     price: 1,    power: 1 },
  { k: 'p2', n: 'Pioche en eau',       price: 100,  power: 2 },
  { k: 'p3', n: 'Pioche de diamant',   price: 1e3,  power: 4 },
  { k: 'p4', n: 'Pioche draconique',   price: 1e12, power: 12 },
];
export const ROCK_HP = [3, 4, 6, 8, 10, 12];
export const ROCKS_PER_ZONE = 4;
export const ROCK_RESPAWN = 20;
export const rockReward = zi => ZONES1[zi].eggs[0].v * 5;

// Le secret du marchand : équiper 15 fois le même objet donne un œuf de rareté i (une seule fois)
export const SECRET_EQUIPS = 15;
export const SECRET_EGG = { k: 'e5i', n: 'Œuf qui rigole', r: 'i', v: 5e9 };
