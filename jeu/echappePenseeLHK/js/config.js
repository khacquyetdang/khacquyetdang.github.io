// Réglages du jeu : tout ce qui vient des dessins (prix, vitesses, œufs, auras) est ici.

export const BASEW = 700;   // largeur de la base
export const ZW = 1100;     // largeur d'une zone
export const WH = 760;      // hauteur du monde
export const SLOTS = 10;    // places pour les œufs dans la base
export const MAXLVL = 40;   // niveau max du tapis de course
export const PASSIVE = 5;   // un œuf dans la base rapporte sa valeur / 5 par seconde

// Raretés : w = chance d'apparition
export const RAR = {
  C:  { name: 'Commun',     col: '#9e9e9e', w: 50 },
  PC: { name: 'Peu commun', col: '#43a047', w: 26 },
  R:  { name: 'Rare',       col: '#1e88e5', w: 14 },
  L:  { name: 'Légendaire', col: '#ff9800', w: 6.5 },
  S:  { name: 'Secret',     col: '#8e24aa', w: 3 },
  E:  { name: 'Exotique',   col: 'rainbow', w: 1 },
  i:  { name: 'Impossible', col: 'gold',    w: 0.4 },
};

// Zones : poursuiveur (chaser), sa vitesse (cs) et les œufs [image, nom, rareté, prix]
const ZONE_DATA = [
  { chaser: 'tortue',   cn: 'Tortue cool',          cs: 50,   bg: '#bfe3a1', dot: '#a3d282',
    eggs: [['e1C','Œuf tout simple','C',3],['e1PC','Caca','PC',10],['e1R','Os','R',15],['e1L','Œuf légendaire','L',50],['e1S','Bombe','S',100]] },
  { chaser: 'poussin',  cn: 'Poussin roquette',     cs: 100,  bg: '#ffd9a8', dot: '#f5c287',
    eggs: [['e2C','Fusée','C',50],['bucket','Seau de poulet','PC',100],['e2R','Œuf de Pâques','R',300],['e2L','Cadeau','L',1000],['e2S','Ballon de foot','S',1500]] },
  { chaser: 'renard',   cn: 'Renard moche',         cs: 1e3,  bg: '#f8c8dc', dot: '#eeb0c9',
    eggs: [['e3C','Champignon','C',500],['e3PC','Œuf fenêtre','PC',1000],['e3R','Burger','R',1800],['surprise','Œuf surprise','L',2200],['e3S','Chat','S',3000]] },
  { chaser: 'gorille',  cn: 'Gorille sans corps',   cs: 1e5,  bg: '#b9c6f5', dot: '#a3b2ee',
    eggs: [['e4C','Chat-monstre','C',2500],['e4PC','Œuf étoilé','PC',3000],['mystery','Boule mystère','R',5000],['e4L','Œuf hérisson','L',8000],['e4S','Œuf ailé','S',10000],['e4E','Œuf royal','E',10500]] },
  { chaser: 'panda',    cn: 'Maître panda',         cs: 1e9,  bg: '#d7ccc8', dot: '#c5b7b2',
    eggs: [['e5C','Œuf fendu','C',2e4],['e5PC','Œuf bizarre','PC',1e5],['e5R','Œuf œil','R',2e5],['e5L','Œuf singe','L',1e6],['e5S','Main mystère','S',5e6],['e5E','Petit chat','E',1e9],['e5i','Œuf qui rigole','i',5e9]] },
  { chaser: 'trounoir', cn: 'Trou noir de la mort', cs: 1e12, bg: '#2a2550', dot: '#3b3570', dark: true,
    eggs: [['e6C','Étoile','C',1e10],['e6PC','Planète','PC',1e11],['e6R','Boule hérissée','R',5e11],['e6L','Œuf smiley','L',9.99e11],['e6S','Pelote cosmique','S',1e12],['e6E','Comète','E',5e13],['e6i','Oiseau cosmique','i',1e14]] },
];
export const ZONES = ZONE_DATA.map((z, i) => ({
  ...z, name: 'Zone ' + (i + 1),
  eggs: z.eggs.map(([k, n, r, v]) => ({ k, n, r, v })),
}));

// Œufs dessinés par le code (pas d'image)
export const CUSTOM_EGGS = ['bucket', 'surprise', 'mystery'];

// Auras du marchand
export const AURAS = [
  { k: 'a1', n: 'Aura rouge',       price: 100,  bonus: 10,   cols: ['#ff5a4e'] },
  { k: 'a2', n: 'Aura bleue',       price: 1e3,  bonus: 100,  cols: ['#3d7bff'] },
  { k: 'a3', n: 'Aura violette',    price: 5e3,  bonus: 500,  cols: ['#8e44ff'] },
  { k: 'a4', n: 'Aura noire',       price: 1e4,  bonus: 1e3,  cols: ['#111111'] },
  { k: 'a5', n: 'Aura électrique',  price: 3e4,  bonus: 3e3,  cols: ['#29b6f6', '#0d47a1'], zap: true },
  { k: 'a6', n: 'Aura de la mort',  price: 1e5,  bonus: 9e3,  cols: ['#111111', '#ff5722', '#5e35b1'] },
  { k: 'a7', n: 'Aura universelle', price: 5e5,  bonus: 11e3, cols: ['#ff3d00', '#111111', '#1e88e5', '#7b1fa2'] },
  { k: 'a8', n: 'Aura multi',       price: 1e6,  bonus: 5e4,  cols: ['#1e88e5', '#e53935', '#ffeb3b', '#00897b', '#f06292', '#8d6e63', '#7b1fa2'] },
  { k: 'a9', n: 'Aura créator',     price: 1e11, bonus: 1e5,  cols: ['#7cb342', '#ff5722', '#111111'], zap: true },
];

// Formules (inventées, à régler)
export const tapisGain = l => 2 * Math.pow(3, l - 1);             // vitesse gagnée par seconde sur le tapis
export const tapisCost = l => Math.round(30 * Math.pow(2.2, l - 1)); // prix pour passer au niveau suivant
export const px = s => Math.min(760, 150 + 45 * Math.log10(1 + s)); // vitesse -> pixels par seconde

// Plan du monde
export const WORLDW = BASEW + ZW * ZONES.length;
export const zoneX = i => BASEW + i * ZW;
export const TAPIS = { x: 70, y: 430, w: 330, h: 120 };
export const SHOP = { x: 235, y: 645 }; // en bas à gauche, loin de l'entrée de la base
export const SPAWN = { x: 250, y: 360 };

// Épées de Léon (vendues par le marchand, à acheter dans l'ordre)
// Chaque coup repousse et étourdit le poursuiveur.
// dmg = dégâts par coup (0 = ne peut pas tuer). Quand ses points de vie tombent à 0, le poursuiveur est KO.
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
export const swordStats = lv => ({
  range: 90 + lv * 14,         // portée du coup
  stun: 0.8 + lv * 0.45,       // secondes où le poursuiveur est étourdi
  push: 160 + lv * 30,         // distance où il est repoussé
  dmg: SWORDS[lv - 1].dmg,     // dégâts
  cooldown: 1.2,               // secondes entre deux coups
});

// Pioches de Léon (vendues par le marchand, à acheter dans l'ordre)
// Une pioche casse les rochers des zones, qui donnent des LK. power = coups enlevés au rocher à chaque frappe.
export const PICKS = [
  { k: 'p1', n: 'Pioche en métal',     price: 1,    power: 1 },
  { k: 'p2', n: 'Pioche en eau',       price: 100,  power: 2 },
  { k: 'p3', n: 'Pioche de diamant',   price: 1e3,  power: 4 },
  { k: 'p4', n: 'Pioche draconique',   price: 1e12, power: 12 },
];
// Rochers : solidité par zone (1 à 6), combien par zone, temps avant qu'un rocher repousse
export const ROCK_HP = [3, 4, 6, 8, 10, 12];
export const ROCKS_PER_ZONE = 4;
export const ROCK_RESPAWN = 20;
export const rockReward = zi => ZONES[zi].eggs[0].v * 5; // 5 fois le prix de l'œuf commun de la zone

// Points de vie des poursuiveurs (zone 1 à 6) et temps avant qu'un poursuiveur KO revienne
export const CHASER_HP = [3, 4, 5, 6, 8, 10];
export const RESPAWN = 10;
