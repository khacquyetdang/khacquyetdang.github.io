/* Démarrage : branche les boutons, les flèches du clavier, puis affiche le menu. */
(function (J) {
  const { $ } = J;

  J.menu.brancher();
  J.combat.brancher();
  J.fin.brancher();

  // Flèches : → attaque (et STOP), ↑ super, ↓ soin, ← bouclier. Les touches 1 à 4 marchent aussi.
  document.addEventListener('keydown', e => {
    if ($('game').classList.contains('hide') || !$('ov').classList.contains('hide')) return;
    const k = e.key;
    if (e.target.tagName === 'BUTTON' && (k === ' ' || k === 'Enter')) return;
    if (k.startsWith('Arrow')) e.preventDefault();
    if (k === 'ArrowRight' || k === '1' || k === ' ') { e.preventDefault(); J.combat.viser(); }
    else if (k === 'ArrowUp' || k === '2') J.combat.superAttaque();
    else if (k === 'ArrowDown' || k === '3') J.combat.soin();
    else if (k === 'ArrowLeft' || k === '4') J.combat.bouclier();
  });

  J.menu.afficher();
})(window.Jeu);
