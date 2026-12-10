/* Composant : sons du jeu, fabriqués avec la Web Audio API (aucun fichier son). */
(function (J) {
  let ctx;
  J.son = function (freq, duree = .12, type = 'square', volume = .06, glisse = 0) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (glisse) o.frequency.exponentialRampToValueAtTime(glisse, t + duree);
      g.gain.setValueAtTime(volume, t);
      g.gain.exponentialRampToValueAtTime(.001, t + duree);
      o.connect(g).connect(ctx.destination);
      o.start(); o.stop(t + duree);
    } catch (e) { /* pas de son disponible : on continue sans */ }
  };

  const son = J.son;
  J.sfx = {
    coup: () => son(180, .15, 'square', .08, 60),
    critique: () => { son(600, .1); setTimeout(() => son(900, .15), 80); },
    soin: () => { son(500, .1, 'sine', .1); setTimeout(() => son(750, .15, 'sine', .1), 90); },
    bouclier: () => son(300, .2, 'triangle', .1, 600),
    super: () => son(200, .6, 'sawtooth', .07, 1200),
    victoire: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => son(f, .18, 'square', .06), i * 120)),
    defaite: () => [400, 300, 200].forEach((f, i) => setTimeout(() => son(f, .25, 'triangle', .1), i * 180)),
  };
})(window.Jeu);
