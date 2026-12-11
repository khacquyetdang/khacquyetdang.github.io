/* Données : les ennemis.
   m1 à m5 = monstres dessinés par Harry (img), les autres sont dessinés en SVG (d).
   verb = ce que fait le monstre quand il attaque ; fx = couleur du flash ('fire', 'water', 'zap'). */
(function (J) {
  J.ENNEMIS = {
    m7:{name:'Monstre des trois pouvoirs',img:'dessins/monstre-niveau7.png',fx:['zap','water','smoke'],verb:['lance des éclairs','crée un tsunami','souffle sa fumée'],by:'Harry'},
    fu:{name:'Démon de la fumée',img:'dessins/demon-fumee.png',fx:'smoke',verb:'souffle sa fumée',by:'Harry'},
    m1:{name:'Dragon Crache-Feu',img:'dessins/monstre-niveau1.png',fx:'fire',verb:'crache du feu',by:'Harry'},
    m2:{name:'Serpent à la queue-fouet',img:'dessins/monstre-niveau2.png',verb:'donne un coup de queue',by:'Harry'},
    m4:{name:'Monstre Tsunami',img:'dessins/monstre-niveau4.png',fx:'water',verb:'fonce et crée un tsunami',by:'Harry'},
    m5:{name:'Monstre Éclair',img:'dessins/monstre-niveau5.png',fx:'zap',verb:'fonce et lance des éclairs',by:'Harry'},
    m3:{name:'Dragon à piques',img:'dessins/monstre-niveau3.png',verb:'attaque avec ses griffes',by:'Harry'},
    gob:{name:'Gobelin moussu',d:{skin:'#7cc36b',hair:'#3d5a2a',hs:'short',top:'#6b4a2b',pants:'#4a3420',eyes:'mean',eyeC:'#e0a800',acc:['ears','club']}},
    gobK:{name:'Roi Gobelin',d:{skin:'#5fae4f',top:'#8e2c48',pants:'#4a3420',belt:'#f4c430',eyes:'mean',eyeC:'#e0a800',acc:['cape','ears','crown','club'],capeC:'#5b1a2e'}},
    sk:{name:'Pirate squelette',d:{skin:'#efe9dc',top:'#3b3b58',pants:'#22223b',eyes:'skull',acc:['tricorne','hook']}},
    skB:{name:'Capitaine Os-Crochu',d:{skin:'#efe9dc',top:'#8b1e2d',pants:'#22223b',belt:'#c9a227',eyes:'skull',acc:['cape','tricorne','hook'],capeC:'#2a1d14'}},
    rob:{name:'Robot rouillé',d:{skin:'#b0b8c0',top:'#8a6a4a',pants:'#5c646c',eyes:'robot',acc:['helm']}},
    robB:{name:'Méga-Robot X9',d:{skin:'#c8d0d8',top:'#c0392b',pants:'#3d4650',belt:'#ffd23f',eyes:'robot',acc:['helm','star','orb'],orbC:'#ff3b3b'}},
    nin:{name:"Ninja de l'ombre",d:{skin:'#f0c8a0',top:'#2d1b4e',pants:'#1b1030',eyes:'mean',eyeC:'#b04cff',acc:['mask','claws'],maskC:'#1b1030'}},
    dem:{name:'Démon du volcan',d:{skin:'#e0523a',hair:'#1b1b1b',hs:'spiky',top:'#2b1b1b',pants:'#1b1010',belt:'#ff7a1a',eyes:'mean',eyeC:'#ffd23f',acc:['cape','horns','claws'],capeC:'#ff7a1a',hornC:'#2b1b1b'}},
    emp:{name:'Empereur des Ténèbres',d:{skin:'#6c5b9b',hair:'#e9ecf5',hs:'bob',top:'#1b1030',pants:'#0d0820',belt:'#b04cff',eyes:'mean',eyeC:'#ff3b3b',acc:['cape','horns','crown','orb'],capeC:'#b04cff',orbC:'#b04cff'}},
  };
})(window.Jeu);
