# Le Tournoi des Héros — le jeu de Harry

Jeu de combat au tour par tour, dans le navigateur. Pour jouer, double-cliquez sur `index.html` : il n'y a pas de serveur ni d'installation.

## Organisation

```
index.html              Le squelette HTML des 3 écrans, puis le chargement des CSS et des scripts
css/
  base.css              Couleurs, polices, boutons, en-tête
  menu.css              Écran 1 : choix du héros et du niveau
  combat.css            Écran 2 : arène, combattants, effets, boutons d'action
  fin.css               Écran 3 : victoire / défaite
js/
  utils.js              Outils partagés ($, svg, hasard, attendre)
  components/
    sons.js             Sons (Web Audio, sans fichier)
    personnage.js       Dessins SVG des personnages + images des dessins de Harry
    decor.js            Décor de chaque niveau
    effets.js           Flash, grand texte, chiffres de dégâts, secousse, élan
  data/
    heros.js            Liste des héros (vie, force, super attaque…)
    ennemis.js          Liste des ennemis et des monstres de Harry
    niveaux.js          Les 6 niveaux (adversaires, difficulté)
  etat.js               Sauvegarde (niveaux débloqués) et choix en cours
  screens/
    menu.js             Écran 1
    combat.js           Écran 2 : barre de puissance, actions, tour de l'ennemi
    fin.js              Écran 3
  main.js               Démarrage : boutons, flèches du clavier, affichage du menu
dessins/                Les dessins de Harry, détourés (PNG)
```

Tout le code est rangé dans un seul objet global, `window.Jeu`. Les scripts sont des scripts classiques, et non des modules ES, parce que les navigateurs bloquent les modules quand on ouvre un fichier en local (`file://`). Leur ordre de chargement dans `index.html` compte.

## Ajouter un personnage

- **Un héros :** ajoutez une ligne dans `js/data/heros.js`. Pour un dessin de Harry, mettez l'image dans `dessins/` et indiquez `img: 'dessins/nom.png'`.
- **Un monstre :** ajoutez-le dans `js/data/ennemis.js`, puis mettez sa clé dans la liste `foes` d'un niveau, dans `js/data/niveaux.js`. Le 3e adversaire de la liste est le boss.
