/* Écran 2 : combat — 3 adversaires par niveau (le 3e est le boss), tour par tour.
   État du combat en cours : J.etat.combat (raccourci « c »). */
(function (J) {
  const { $, hasard, attendre } = J;
  const C = () => J.etat.combat;

  /* ---------- Barre de puissance (bouton Attaque) ---------- */
  const visee = { active: false, pos: 0, sens: 1, raf: 0, dernier: 0 };

  function animerTrait(t) {
    const dt = Math.min(.05, (t - visee.dernier) / 1000);
    visee.dernier = t;
    visee.pos += visee.sens * dt * C().l.spd;
    if (visee.pos > 1) { visee.pos = 1; visee.sens = -1; }
    if (visee.pos < 0) { visee.pos = 0; visee.sens = 1; }
    $('mark').style.left = visee.pos * 100 + '%';
    visee.raf = requestAnimationFrame(animerTrait);
  }

  function boutonAttaque(texte, stop) {
    $('b1').classList.toggle('stop', stop);
    $('b1').querySelector('span').textContent = texte;
  }

  function arreterVisee() {
    visee.active = false;
    cancelAnimationFrame(visee.raf);
    boutonAttaque('Attaque', false);
    $('timing').classList.add('hide');
  }

  // 1er appui : le trait part. 2e appui : STOP, la force dépend de la zone (jaune = coup parfait).
  function viser() {
    const c = C();
    if (!c || (c.busy && !visee.active)) return;
    if (!visee.active) {
      Object.assign(visee, { active: true, pos: 0, sens: 1, dernier: performance.now() });
      c.busy = true;
      $('timing').classList.remove('hide');
      boutonAttaque('STOP !', true);
      dire('Appuie sur STOP (ou flèche →) quand le trait blanc est dans le jaune !');
      J.son(440, .06);
      visee.raf = requestAnimationFrame(animerTrait);
      majAffichage();
      return;
    }
    const ecart = Math.abs(visee.pos - .5);
    const force = ecart < .06 ? 2 : ecart < .2 ? 1.3 : .7;
    visee.active = false;
    cancelAnimationFrame(visee.raf);
    boutonAttaque('Attaque', false);
    majAffichage();
    setTimeout(() => { if (!visee.active) $('timing').classList.add('hide'); }, 500);
    attaque(force);
  }

  /* ---------- Affichage ---------- */
  const dire = t => { $('msg').textContent = t; };

  function majAffichage() {
    const c = C(), pv = c.php / c.pmax, ev = c.ehp / c.emax;
    $('pb').querySelector('i').style.width = pv * 100 + '%';
    $('pb').classList.toggle('low', pv < .3);
    $('eb').querySelector('i').style.width = ev * 100 + '%';
    $('eb').classList.toggle('low', ev < .3);
    $('pc').style.width = Math.min(100, c.charge) + '%';
    $('pn').textContent = `${c.h.name} ${Math.ceil(c.php)}/${c.pmax}`;
    $('en').textContent = `${c.f.name} ${Math.ceil(c.ehp)}`;
    $('b1').disabled = c.busy && !visee.active;
    $('b2').disabled = c.busy || c.charge < 100;
    $('b2').classList.toggle('ready', c.charge >= 100 && !c.busy);
    $('b3').disabled = c.busy || c.pots < 1 || c.php >= c.pmax;
    $('b3').querySelector('em').textContent = c.pots;
    $('b4').disabled = c.busy;
  }

  const flashHeros = h => J.flash(h.fire ? 'fire' : h.zap ? 'zap' : '');

  /* ---------- Début de niveau / de combat ---------- */
  function demarrer() {
    quitter();
    const e = J.etat, h = J.HEROS[e.heros], l = J.NIVEAUX[e.niveau];
    e.combat = { h, l, fi: 0, pmax: h.hp, php: h.hp, charge: 0, busy: true };
    $('ov').classList.add('hide');
    $('menu').classList.add('hide');
    $('game').classList.remove('hide');
    $('scene').innerHTML = J.decor(l.n);
    $('pf').innerHTML = J.combattant(h, true) + '<div class="shield"></div>';
    nouvelAdversaire();
    $('game').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function nouvelAdversaire() {
    const c = C(), l = c.l, f = J.ENNEMIS[l.foes[c.fi]], boss = c.fi === 2;
    Object.assign(c, {
      f, boss,
      emax: Math.round((boss ? 100 : 50) * l.hp),
      eatk: (boss ? 10 : 8) * l.atk,
      pots: l.pots, shield: false, turn: 0, wind: false, busy: false,
    });
    c.ehp = c.emax;
    const ef = $('ef');
    ef.className = 'f idle' + (boss ? ' boss' : '');
    ef.innerHTML = J.combattant(f, false);
    $('pf').className = 'f idle';
    $('tag').textContent = `Niveau ${l.n} · ${l.place} · ${boss ? 'BOSS !' : 'Combat ' + (c.fi + 1) + '/3'}`;
    dire(f.by ? `${boss ? 'BOSS : ' : ''}${f.name}, le monstre dessiné par Harry, arrive !`
      : boss ? `Attention, voici le boss : ${f.name} !`
      : `${f.name} veut se battre ! Appuie sur Attaque (flèche →).`);
    if (boss) { J.banniere('BOSS !'); J.son(110, .5, 'sawtooth', .08, 70); }
    majAffichage();
  }

  // Quitter le combat en cours : les pauses en attente sont annulées (voir J.attendre)
  function quitter() {
    if (C()) C().off = true;
    arreterVisee();
  }

  /* ---------- Actions du héros ---------- */
  async function attaque(force) {
    const c = C(), degats = Math.round(c.h.atk * hasard(.85, 1.15) * force);
    await J.elan('pf');
    J.blesser('ef', degats, force >= 2 ? 'crit' : '');
    if (force >= 2) { J.sfx.critique(); dire(`Coup PARFAIT ! ${degats} dégâts !`); }
    else if (force > 1) { J.sfx.coup(); dire(`Bien joué ! ${degats} dégâts.`); }
    else { J.sfx.coup(); dire(`Raté le jaune… seulement ${degats} dégâts.`); }
    c.charge += c.h.chg * (force >= 2 ? 1.4 : 1);
    c.ehp = Math.max(0, c.ehp - degats);
    majAffichage();
    await apresAttaque();
  }

  async function superAttaque() {
    const c = C();
    if (!c || c.busy || c.charge < 100) return;
    c.busy = true; c.charge = 0; majAffichage();
    J.sfx.super(); J.banniere(c.h.sup + ' !'); flashHeros(c.h);
    await attendre(800);
    const degats = Math.round(c.h.atk * 3 * hasard(.95, 1.1));
    await J.elan('pf');
    flashHeros(c.h);
    J.blesser('ef', degats, 'crit');
    J.sfx.critique();
    dire(`${c.h.sup} ! ${degats} dégâts !`);
    c.ehp = Math.max(0, c.ehp - degats);
    majAffichage();
    await apresAttaque();
  }

  async function soin() {
    const c = C();
    if (!c || c.busy || c.pots < 1 || c.php >= c.pmax) return;
    c.busy = true; c.pots--;
    const v = Math.round(Math.min(c.h.heal, c.pmax - c.php));
    c.php += v;
    J.sfx.soin(); J.chiffre('pf', '+' + v, 'heal');
    dire(`${c.h.name} boit une potion : +${v} de vie !`);
    majAffichage();
    await attendre(600);
    await tourEnnemi();
  }

  async function bouclier() {
    const c = C();
    if (!c || c.busy) return;
    c.busy = true; c.shield = true; c.charge += 20;
    $('pf').classList.add('sh'); J.sfx.bouclier();
    dire(`${c.h.name} lève son bouclier !`);
    majAffichage();
    await attendre(600);
    await tourEnnemi();
  }

  async function apresAttaque() {
    await attendre(500);
    if (C().ehp <= 0) return adversaireKO();
    await tourEnnemi();
  }

  /* ---------- Tour de l'ennemi ---------- */
  function toucherHeros(d) {
    const c = C();
    if (c.shield) d = Math.round(d * (c.h.shield || .3));
    c.php = Math.max(0, c.php - d);
    c.charge += 10;
    J.blesser('pf', d, '');
    J.sfx.coup();
    return d;
  }

  async function tourEnnemi() {
    await attendre(300);
    const c = C(), n = c.f.name;
    c.turn++;
    // un monstre peut avoir plusieurs pouvoirs (listes fx / verb) : il en change à chaque tour
    const attaqueCeTour = c.wind || !((c.boss || c.l.n >= 3) && c.turn % 3 === 0);
    if (attaqueCeTour) c.nbAttaques = (c.nbAttaques || 0) + 1;
    const choisir = v => (Array.isArray(v) ? v[((c.nbAttaques || 1) - 1) % v.length] : v);
    const verbe = choisir(c.f.verb) || 'attaque', fx = choisir(c.f.fx);
    if (c.wind) {
      // l'attaque terrible annoncée au tour d'avant
      c.wind = false;
      J.flash(fx);
      await J.elan('ef');
      const d = toucherHeros(Math.round(c.eatk * 2.2 * hasard(.9, 1.1)));
      dire(c.shield ? `Super ! Le bouclier a bloqué l'attaque terrible : seulement ${d} dégâts.` : `Attaque terrible de ${n} ! ${d} dégâts !`);
    } else if ((c.boss || c.l.n >= 3) && c.turn % 3 === 0) {
      // tous les 3 tours : l'ennemi prépare une attaque terrible (il faut mettre le bouclier)
      c.wind = true;
      J.banniere('Attention !');
      J.son(150, .5, 'sawtooth', .07, 80);
      dire(`${n} prépare une attaque terrible… Vite, utilise le Bouclier (flèche ←) !`);
    } else {
      if (fx) J.flash(fx);
      await J.elan('ef');
      const d = toucherHeros(Math.round(c.eatk * hasard(.8, 1.2)));
      dire(c.shield ? `Bouclier ! ${n} ${verbe}, mais ne fait que ${d} dégâts.` : `${n} ${verbe} : ${d} dégâts.`);
    }
    c.shield = false;
    $('pf').classList.remove('sh');
    majAffichage();
    if (c.php <= 0) {
      $('pf').className = 'f ko';
      await attendre(900);
      return J.fin.defaite(c);
    }
    c.busy = false;
    majAffichage();
  }

  async function adversaireKO() {
    const c = C();
    $('ef').className = 'f ko' + (c.boss ? ' boss' : '');
    J.sfx.victoire();
    dire(`${c.f.name} est K.O. !`);
    await attendre(1100);
    if (c.fi < 2) {
      c.fi++;
      c.php = Math.min(c.pmax, c.php + c.pmax * c.l.full);
      J.banniere('Victoire !');
      await attendre(1000);
      nouvelAdversaire();
    } else {
      J.fin.victoire(c);
    }
  }

  function brancher() {
    $('b1').onclick = viser;
    $('b2').onclick = superAttaque;
    $('b3').onclick = soin;
    $('b4').onclick = bouclier;
    $('quit').onclick = () => J.menu.ouvrir();
  }

  J.combat = { demarrer, quitter, viser, superAttaque, soin, bouclier, brancher };
})(window.Jeu);
