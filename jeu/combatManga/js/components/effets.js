/* Composant : effets visuels dans l'arène
   (grand texte, flash de couleur, chiffres de dégâts, secousse, élan vers l'adversaire). */
(function (J) {
  const { $ } = J;

  // Ajoute un élément temporaire dans l'arène
  J.effet = function (classe, texte, duree) {
    const d = document.createElement('div');
    d.className = classe;
    if (texte) d.textContent = texte;
    $('arena').appendChild(d);
    setTimeout(() => d.remove(), duree);
  };

  // Grand texte au milieu (« BOSS ! », « Victoire ! »…)
  J.banniere = t => J.effet('big', t, 1100);

  // Flash : blanc par défaut, ou 'fire' (orange), 'water' (bleu), 'zap' (jaune)
  J.flash = type => J.effet(type ? 'flash ' + type : 'flash', '', 450);

  // Chiffre qui s'envole au-dessus d'un combattant (dégâts, soin)
  J.chiffre = function (id, texte, classe) {
    const el = $(id), arene = $('arena');
    const r = el.getBoundingClientRect(), ar = arene.getBoundingClientRect();
    const p = document.createElement('div');
    p.className = 'pop ' + (classe || '');
    p.textContent = texte;
    p.style.left = (r.left - ar.left + r.width / 2) + 'px';
    p.style.top = (r.top - ar.top + r.height * .1) + 'px';
    arene.appendChild(p);
    setTimeout(() => p.remove(), 1000);
  };

  // Le combattant clignote et tremble, puis on affiche les dégâts
  J.blesser = function (id, degats, classe) {
    const el = $(id);
    el.classList.remove('idle');
    el.classList.add('hit');
    setTimeout(() => {
      el.classList.remove('hit');
      if (!el.classList.contains('ko')) el.classList.add('idle');
    }, 350);
    J.chiffre(id, '-' + degats, classe);
  };

  // Le combattant fonce vers l'adversaire puis revient
  J.elan = async function (id) {
    const el = $(id);
    el.classList.remove('idle');
    el.classList.add('lunge');
    await J.attendre(220);
    el.classList.remove('lunge');
    await J.attendre(140);
    el.classList.add('idle');
  };
})(window.Jeu);
