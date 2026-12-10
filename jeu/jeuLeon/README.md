# Échapper au Labyrinthe des Mangas

Jeu de navigateur pour Léon. Ouvrir `index.html` (double-clic) pour jouer.

## Organisation des fichiers

```
index.html              → la page : charge les styles et les scripts, dans l'ordre
css/
  commun.css            → couleurs, polices, boutons (partagé par tous les écrans)
  accueil.css           → écran d'accueil
  labyrinthes.css       → écran « choisir un labyrinthe »
  heros.css             → écran « choisir un héros »
  jeu.css               → écran de jeu (labyrinthe, vie, croix de direction)
  combat.css            → écran de combat
  messages.css          → fenêtres de message et notifications
  sons.css              → bouton pour couper le son
img/
  perso-leon.png        → Luffy, dessiné par Léon (découpé)
  dieu-soleil.png       → le Dieu du Soleil, dessiné par Léon
js/
  outils.js             → raccourcis, navigation entre écrans (show), messages, toast
  donnees.js            → sauvegarde, difficultés, 8 labyrinthes, 24 héros, règles de déblocage
  sons.js               → bruitages et musiques (fabriqués par le navigateur, sans fichier audio)
  dessins.js            → dessins SVG des héros, boss et icônes
  dessin-perso.js       → les personnages dessinés par Léon (images en texte, pour marcher sans serveur)
  generation.js         → création aléatoire d'un labyrinthe
  ecrans/
    accueil.js          → HTML + affichage de l'accueil
    labyrinthes.js      → HTML + liste des labyrinthes
    heros.js            → HTML + liste des héros
    jeu.js              → HTML + déplacement, monstres, dessin du labyrinthe, commandes
    combat.js           → HTML + combat (jauge d'attaque, pouvoir, potion, parade)
  main.js               → démarre le jeu sur l'écran d'accueil
```

## Comment ajouter ou changer quelque chose

- **Un nouveau héros** : ajouter son nom dans `NAMES` et son nombre de trophées dans `NEED` (`js/donnees.js`).
- **Un nouveau labyrinthe** : ajouter une entrée dans `LABS` (`js/donnees.js`), avec autant de noms dans `minis` que de petits boss voulus.
- **Rendre un niveau plus facile ou plus dur** : changer les valeurs de `DIFF` (`js/donnees.js`).
- **Un nouvel écran** : créer `css/mon-ecran.css` et `js/ecrans/mon-ecran.js`, appeler `ajouterEcran(...)` avec une `<section id="..." class="screen" hidden>`, enregistrer `ECRANS["..."] = function(){...}`, puis ajouter les deux fichiers dans `index.html`. Un bouton avec `data-go="..."` y mène.

Les scripts sont des `<script>` classiques (pas des modules) pour que le jeu marche aussi en double-cliquant sur le fichier, sans serveur.
La progression est sauvegardée dans le navigateur (`localStorage`, clé `leon-labyrinthe-v1`).

## Ajouter un personnage dessiné

Mettre l'image (PNG détouré) dans `img/`, la convertir en texte base64 dans `js/dessin-perso.js`,
puis ajouter une ligne `H.push({...})` dans `js/donnees.js` (nom, PV, attaque, pouvoir, `img`).

## Mise en forme du code

Le code est formaté (indentation de 2 espaces) avec js-beautify. Pour reformater après une modification :
`npx prettier --write "js/**/*.js" "css/*.css"`
