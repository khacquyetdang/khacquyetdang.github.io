/* Données : les 6 niveaux.
   foes = les 3 adversaires (le 3e est le boss) ; hp / atk = multiplicateurs de vie et de force des ennemis ;
   spd = vitesse du trait de la barre d'attaque ; full = part de vie rendue entre deux combats ; pots = potions par combat. */
(function (J) {
  J.NIVEAUX = [
    {n:1,lab:'Facile',col:'#5ee37a',place:'La forêt enchantée',foes:['gob','gobK','m1'],hp:1,atk:1,spd:.7,full:1,pots:3},
    {n:2,lab:'Moyen',col:'#c4ec5a',place:'Le port des pirates',foes:['sk','skB','m2'],hp:1.3,atk:1.2,spd:.9,full:1,pots:2},
    {n:3,lab:'Dur',col:'#ffd23f',place:'Les ruines du désert',foes:['rob','robB','m3'],hp:1.6,atk:1.45,spd:1.1,full:.5,pots:2},
    {n:4,lab:'Très dur',col:'#ff9a3d',place:'Le volcan rugissant',foes:['nin','dem','m4'],hp:2,atk:1.7,spd:1.35,full:.5,pots:2},
    {n:5,lab:'Ultra dur',col:'#ff4d5e',place:'Le château des nuages noirs',foes:['dem','emp','m5'],hp:2.4,atk:2,spd:1.65,full:.4,pots:2},
    {n:6,lab:'Arène suprême',col:'#c77dff',place:"L'Arène suprême",foes:['m4','m5','fu'],hp:2.8,atk:2.25,spd:1.9,full:.4,pots:2},
    {n:7,lab:'La tempête',col:'#5ec8ff',place:'La tempête finale',foes:['m5','fu','m7'],hp:3.2,atk:2.5,spd:2.1,full:.4,pots:2},
  ];
})(window.Jeu);
