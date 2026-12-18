/* Écran 3 : fin de niveau — victoire ou défaite. */
(function (J) {
  const { $ } = J;

  function afficher(dessin, titre, texte, bouton) {
    $('ovpic').innerHTML = J.svg(dessin);
    $('ovt').textContent = titre;
    $('ovp').textContent = texte;
    $('ovb').textContent = bouton;
    $('ov').classList.remove('hide');
    $('ovb').focus();
  }

  function victoire(c) {
    const e = J.etat, n = c.l.n, dernier = J.NIVEAUX.length;
    e.sauvegarde.wins++;
    if (e.sauvegarde.un < n + 1) e.sauvegarde.un = n + 1; // après le dernier niveau : un = 8 (héros secrets)
    J.enregistrer();
    if (n < dernier) e.niveau = n; // le bouton passe au niveau suivant
    J.sfx.victoire();
    afficher(
      J.dessinHeros(c.h),
      n < dernier ? 'Bravo !' : 'Champion !',
      n < dernier
        ? `Tu as battu ${c.f.name} ! Le niveau ${n + 1} (${J.NIVEAUX[n].lab}) est débloqué.`
        : `Tu as vaincu ${c.f.name} dans ${c.l.place.toLowerCase()} ! Tu es le CHAMPION SUPRÊME du tournoi !`,
      n < dernier ? 'Niveau suivant' : 'Rejouer'
    );
  }

  function defaite(c) {
    J.sfx.defaite();
    afficher(
      J.dessinEnnemi(c.f),
      'Perdu…',
      `${c.f.name} a gagné cette fois. Astuce : arrête la barre dans le jaune, et mets le Bouclier quand l'ennemi prépare une attaque terrible !`,
      'Réessayer'
    );
  }

  function brancher() {
    $('ovb').onclick = () => J.combat.demarrer();
    $('ovq').onclick = () => J.menu.ouvrir();
  }

  J.fin = { victoire, defaite, brancher };
})(window.Jeu);
