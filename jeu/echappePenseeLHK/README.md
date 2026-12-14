Jeu créer par Léon/Kanamé et Harry

# Échappe aux pensées de LKH

Jeu imaginé et dessiné par trois enfants (L, K et H) : voler les œufs, échapper aux poursuiveurs, s'entraîner sur le tapis de course et acheter des auras.

## Lancer en local

Les modules JavaScript ne marchent pas en ouvrant `index.html` directement (`file://`). Il faut un petit serveur :

```
cd jeu/echappePenseeLHK
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000. Sur GitHub Pages, ça marche tel quel.

## Organisation

```
index.html            les écrans (HTML) : jeu, HUD, titre, marchand, menu
css/style.css         le style
assets/
  persos/             les 6 poursuiveurs dessinés
  oeufs/              les œufs dessinés
  auras/              les auras coloriées
  epees/              les 10 épées de Léon (s1 = LV1 ... s10 = LV10)
js/
  main.js             point d'entrée + boucle du jeu
  config.js           TOUS les réglages : zones, œufs, prix, auras, formules du tapis
  state.js            la sauvegarde (argent, vitesse, niveau du tapis, auras, base)
  assets.js           chargement des images
  input.js            clavier + joystick tactile
  world.js            joueur, œufs, poursuiveurs, effets
  game.js             les règles : tapis, marchand, ramassage, base, poursuites
  utils.js            petits outils (format des nombres...)
  render/
    canvas.js         le canvas et le zoom
    index.js          dessine une image (caméra + tout le reste)
    base.js           la base : étagère, tapis, marchand
    zones.js          les 6 zones + mini-carte
    entities.js       œufs, poursuiveurs, joueur, aura, effets
    sprites.js        dessins des images et des œufs faits en code
  ui/
    screens.js        ouvrir / fermer les écrans
    titleScreen.js    écran titre
    shopScreen.js     écran du marchand d'auras
    menuScreen.js     écran menu (collection, règles, recommencer)
    tapisPanel.js     panneau du tapis de course
    hud.js            argent / vitesse / revenus
    toast.js          petits messages
```

Pour changer un prix, une vitesse ou ajouter un œuf : tout est dans `js/config.js`.
Pour un nouvel œuf dessiné, ajouter l'image dans `assets/oeufs/` avec le même nom que dans `config.js`.
