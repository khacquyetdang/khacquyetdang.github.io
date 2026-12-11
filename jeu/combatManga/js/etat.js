/* État du jeu : sauvegarde (niveaux débloqués, dans le navigateur) et choix en cours. */
(function (J) {
  const CLE = 'tournoi-harry';

  const sauvegarde = { un: 1, wins: 0 }; // un = nombre de niveaux débloqués
  try { Object.assign(sauvegarde, JSON.parse(localStorage.getItem(CLE) || '{}')); } catch (e) {}

  J.enregistrer = () => { try { localStorage.setItem(CLE, JSON.stringify(sauvegarde)); } catch (e) {} };

  J.etat = {
    sauvegarde,
    heros: 0,                                                 // héros choisi (index dans J.HEROS)
    niveau: Math.max(0, Math.min(J.NIVEAUX.length - 1, sauvegarde.un - 1)), // niveau choisi
    combat: null,                                             // combat en cours (voir screens/combat.js)
  };
})(window.Jeu);
