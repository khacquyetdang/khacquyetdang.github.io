/* Données : les héros jouables.
   hp = vie, atk = force, chg = vitesse de la super attaque, heal = soin d'une potion, sup = nom de la super attaque.
   d = dessin SVG (voir components/personnage.js) ; img = dessin de Harry ; by:1 = dessiné par Harry.
   fire / zap = couleur du flash de la super attaque ; shield = part des dégâts gardée avec le bouclier. */
(function (J) {
  J.HEROS = [
    {name:'Harry',title:'Maître des deux sabres',desc:'Deux sabres : fort et rapide',hp:110,atk:18,chg:32,heal:40,sup:'Tornade des deux sabres',d:{skin:'#f6d1b1',hair:'#2b1b14',hs:'spiky',top:'#159aa8',pants:'#1b2a6b',belt:'#ffd23f',acc:['band','sabres'],bandC:'#ff4d5e'}},
    {name:'Titan',title:'Poings de tonnerre',desc:'Coups de poing géants',hp:120,atk:20,chg:25,heal:35,sup:'Poing du Titan',d:{skin:'#d9a07a',hair:'#e85d2a',hs:'short',top:'#3d405b',pants:'#22223b',belt:'#ffd23f',acc:['band','gloves'],bandC:'#ffd23f',gloveC:'#e63946'}},
    {name:'Dragonik',title:'Le sabre et le dragon',desc:'Son dragon crache du feu',hp:115,atk:18,chg:32,heal:40,sup:'Feu du dragon compagnon',img:'dessins/dragonik.png',fire:1,by:1},
    {name:'Sacha',title:'Le bâton tête de mort',desc:'Bâton magique',hp:105,atk:17,chg:30,heal:45,sup:'Malédiction de la tête de mort',img:'dessins/sacha.png',by:1},
    {name:'Gasparo',title:'Le sabre rose',desc:'Attaque au sabre',hp:110,atk:19,chg:28,heal:40,sup:'Tempête de sabres',img:'dessins/gasparo.png',by:1},
    {name:'Jean',title:'Les sabres de feu',desc:'Sabres en feu',hp:105,atk:19,chg:30,heal:35,sup:'Double sabre de feu',img:'dessins/jean.png',fire:1,by:1},
    {name:'Jaunathan',title:'Le sabre laser de feu',desc:'Sabre laser en feu',hp:110,atk:20,chg:28,heal:35,sup:'Sabre laser de feu',img:'dessins/jaunathan.png',fire:1,by:1},
    {name:'Fedor',title:'Le sabre éclair',desc:'Sabre qui lance des éclairs',hp:105,atk:18,chg:34,heal:40,sup:'Sabre éclair',img:'dessins/fedor.png',zap:1,by:1},
    {name:'Camille',title:'Les grands sabres bleus',desc:'Deux sabres géants',hp:110,atk:19,chg:30,heal:40,sup:'Double sabre bleu',img:'dessins/camille.png',by:1},
    {name:'Lucas',title:'Le combattant au chignon',desc:'Rapide et costaud',hp:115,atk:18,chg:30,heal:40,sup:'Attaque de Lucas',img:'dessins/lucas.png',by:1},
    {name:'Kenji',title:'Lame de feu',desc:'Attaque très forte',hp:100,atk:19,chg:25,heal:35,sup:'Danse des flammes',d:{skin:'#f6d1b1',hair:'#1b1b2f',hs:'spiky',top:'#c0392b',pants:'#2c2c54',belt:'#f4f1e8',acc:['band','katana'],bandC:'#f4f1e8'}},
    {name:'Mara',title:'Capitaine des vagues',desc:'Beaucoup de vie',hp:125,atk:15,chg:25,heal:35,sup:'Tempête marine',d:{skin:'#e8b48f',hair:'#2b1b14',hs:'tail',top:'#1e6fb8',pants:'#f4f1e8',belt:'#7a4a22',acc:['tricorne','anchor']}},
    {name:'Zap',title:'Guerrier des étoiles',desc:'Super attaque rapide',hp:100,atk:15,chg:36,heal:35,sup:'Météore géant',d:{skin:'#f6d1b1',hair:'#e9ecf5',hs:'short',top:'#2a5bd7',pants:'#1b2a6b',belt:'#3ee0d0',acc:['scarf','orb'],scarfC:'#3ee0d0',orbC:'#3ee0d0'}},
    {name:'Nova',title:'Super-héroïne',desc:'Soin très puissant',hp:105,atk:16,chg:25,heal:55,sup:'Éclair héroïque',d:{skin:'#c98d63',hair:'#1b1b2f',hs:'bob',top:'#7b2cbf',pants:'#7b2cbf',belt:'#ffd23f',acc:['cape','star'],capeC:'#ff4d5e'}},
    {name:'Nuagi',title:'Dragon des nuages',desc:'Bouclier géant',hp:110,atk:15,chg:30,heal:40,sup:'Souffle de tonnerre',blob:1,shield:.12},
    // Héros secrets : il faut avoir débloqué le niveau indiqué (deblocage) pour les choisir
    {name:'Tortue à sac',title:'Les mains tourbillon',desc:'1000 PV · attaque 300',hp:1000,atk:300,chg:25,heal:250,sup:'Mains tourbillon',img:'dessins/tortue-a-sac.png',by:1,deblocage:5},
    {name:'Génie des clés',title:'Un gentil génie',desc:'1000 PV · attaque 400',hp:1000,atk:400,chg:25,heal:250,sup:'Clés magiques',img:'dessins/genie-des-cles.png',by:1,deblocage:6},
    // deblocage:8 = il faut avoir GAGNÉ le niveau 7 (le dernier)
    {name:'Fantôme à la canne à pêche',title:'La canne à pêche',desc:'2000 PV · attaque 600',hp:2000,atk:600,chg:25,heal:500,sup:'Grand coup de canne à pêche',img:'dessins/fantome-canne-a-peche.png',by:1,deblocage:8},
  ];
})(window.Jeu);
