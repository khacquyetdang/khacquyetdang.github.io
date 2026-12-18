/* Écran 1 : menu — choix du héros et du niveau. */
(function (J) {
  const { $ } = J;

  function afficher() {
    const e = J.etat;
    $('heroes').innerHTML = J.HEROS.map((h, i) => {
      // un héros secret reste bloqué tant que son niveau n'est pas débloqué
      const bloque = h.deblocage && e.sauvegarde.un < h.deblocage;
      const dernier = J.NIVEAUX.length;
      const info = !bloque ? h.desc
        : h.deblocage > dernier ? `Gagne le niveau ${dernier} pour le débloquer` : `Débloqué au niveau ${h.deblocage}`;
      return `<button class="hc${i === e.heros ? ' on' : ''}${h.deblocage ? ' secret' : ''}" data-h="${i}"${bloque ? ' disabled' : ''}>${J.svg(J.dessinHeros(h))}<b>${h.name}</b><i>${h.title}</i><small>${info}</small></button>`;
    }).join('');
    $('lvls').innerHTML = J.NIVEAUX.map((l, i) => {
      const bloque = i + 1 > e.sauvegarde.un;
      return `<button class="lv${i === e.niveau ? ' on' : ''}" data-l="${i}" style="background:${l.col}"${bloque ? ' disabled' : ''}><span>${l.n}</span>${bloque ? 'Bloqué' : l.lab}</button>`;
    }).join('');
  }

  // Revenir au menu depuis le combat ou l'écran de fin
  function ouvrir() {
    J.combat.quitter();
    $('ov').classList.add('hide');
    $('game').classList.add('hide');
    $('menu').classList.remove('hide');
    afficher();
  }

  function brancher() {
    $('heroes').onclick = ev => {
      const b = ev.target.closest('[data-h]');
      if (b) { J.etat.heros = +b.dataset.h; J.son(660, .08); afficher(); }
    };
    $('lvls').onclick = ev => {
      const b = ev.target.closest('[data-l]');
      if (b && !b.disabled) { J.etat.niveau = +b.dataset.l; J.son(520, .08); afficher(); }
    };
    $('unlock').onclick = () => { J.etat.sauvegarde.un = J.NIVEAUX.length + 1; J.enregistrer(); afficher(); };
    $('go').onclick = () => J.combat.demarrer();
  }

  J.menu = { afficher, ouvrir, brancher };
})(window.Jeu);
