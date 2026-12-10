/* Petits outils partagés par tout le jeu.
   Tout le jeu vit dans un seul objet global : window.Jeu (raccourci « J » dans chaque fichier). */
window.Jeu = window.Jeu || {};
(function (J) {
  J.$ = id => document.getElementById(id);

  // Enveloppe un dessin SVG (personnage, ennemi) dans une balise <svg>
  J.svg = (contenu, vb = '0 0 120 160') => `<svg viewBox="${vb}" aria-hidden="true">${contenu}</svg>`;

  // Nombre au hasard entre a et b
  J.hasard = (a, b) => a + Math.random() * (b - a);

  // Pause « annulable » : si on quitte le combat pendant l'attente, la suite du tour est abandonnée
  J.attendre = ms => new Promise((ok, non) => {
    const combat = J.etat.combat;
    setTimeout(() => (combat && combat.off ? non('off') : ok()), ms);
  });
  window.addEventListener('unhandledrejection', e => { if (e.reason === 'off') e.preventDefault(); });
})(window.Jeu);
