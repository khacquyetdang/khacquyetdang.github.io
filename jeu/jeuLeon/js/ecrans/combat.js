/* ÉCRAN DE COMBAT : attaque (jauge), pouvoir, potion, parade */
ajouterEcran(`<div class="ov" id="fight" hidden><div class="panel">
  <div class="arena">
    <div class="side"><div class="pt" id="fHero"></div><b id="fHeroN"></b><div class="fhp"><i id="fHeroHp"></i></div><small id="fHeroT"></small></div>
    <div class="vs">VS</div>
    <div class="side"><div class="pt" id="fBoss"></div><b id="fBossN"></b><div class="fhp"><i id="fBossHp"></i></div><small id="fBossT"></small></div>
  </div>
  <p class="log" id="fLog"></p>
  <div class="en">Énergie du pouvoir <span id="fEn" style="display:flex;gap:4px"></span></div>
  <div class="acts" id="fActs">
    <button class="btn" data-a="atk">Attaque</button>
    <button class="btn red" data-a="pow" id="aPow">Pouvoir</button>
    <button class="btn alt" data-a="pot" id="aPot">Potion</button>
    <button class="btn alt" data-a="run" style="flex:0 1 90px">Fuir</button>
  </div>
  <div id="fTiming" hidden><div class="tbar"><b id="tGood"></b><b id="tPerf"></b><i id="tCur"></i></div><button class="btn" id="hitBtn">Frappe !</button></div>
  <div id="fParry" hidden><button class="btn" id="parryBtn">Attention…</button></div>
</div></div>
`);

let onAct = null,
  onHit = null,
  onParry = null;

// Écrit une phrase dans la bulle du combat
function log(t) {
  $('fLog').textContent = t
}

// Fait apparaître un chiffre (dégâts ou soin) au-dessus d'un personnage
function pop(id, t, cls) {
  const el = document.createElement('span');
  el.className = 'pop ' + (cls || '');
  el.textContent = t;
  $(id).appendChild(el);
  setTimeout(() => el.remove(), 900)
}

// Fait trembler un personnage quand il est touché
function shake(id) {
  const el = $(id);
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake')
}

// Attend que le joueur choisisse une action : attaque, pouvoir, potion ou fuite
function choose() {
  $('fActs').hidden = false;
  return new Promise(res => {
    onAct = a => {
      onAct = null;
      $('fActs').hidden = true;
      res(a)
    }
  })
}

// Jauge d'attaque : le curseur va et vient, il faut l'arrêter dans la zone verte
function timing() {
  return new Promise(res => {
    const D = P.D,
      box = $('fTiming'),
      c = .2 + Math.random() * .6,
      z = D.zone;
    box.hidden = false;
    $('tPerf').style.cssText = `left:${(c-z/2)*100}%;width:${z*100}%`;
    $('tGood').style.cssText = `left:${(c-z*1.2)*100}%;width:${z*240}%`;
    let pos = 0,
      dir = 1,
      last = performance.now(),
      raf;
    const cur = $('tCur');
    const step = t => {
      const dt = Math.min(.05, (t - last) / 1000);
      last = t;
      pos += dir * D.spd * dt;
      if (pos > 1) {
        pos = 2 - pos;
        dir = -1
      }
      if (pos < 0) {
        pos = -pos;
        dir = 1
      }
      cur.style.left = pos * 100 + '%';
      raf = requestAnimationFrame(step)
    };
    raf = requestAnimationFrame(step);
    onHit = () => {
      cancelAnimationFrame(raf);
      onHit = null;
      const d = Math.abs(pos - c),
        r = d <= z / 2 ? {
          m: 2,
          txt: 'PARFAIT !'
        } : d <= z * 1.2 ? {
          m: 1,
          txt: 'Bien !'
        } : {
          m: .3,
          txt: 'Raté…'
        };
      Son.jouer(r.m === 2 ? 'parfait' : r.m === 1 ? 'coup' : 'rate');
      setTimeout(() => {
        box.hidden = true;
        res(r)
      }, 350)
    }
  })
}

// Parade : il faut appuyer quand le bouton devient rouge, ni trop tôt ni trop tard
function parry() {
  return new Promise(res => {
    const box = $('fParry'),
      btn = $('parryBtn');
    box.hidden = false;
    btn.className = 'btn wait';
    btn.textContent = 'Attention…';
    let st = 'wait',
      t2;
    const done = (ok, txt) => {
      if (st === 'done') return;
      st = 'done';
      clearTimeout(t1);
      clearTimeout(t2);
      onParry = null;
      setTimeout(() => {
        box.hidden = true;
        res({
          ok,
          txt
        })
      }, 250)
    };
    const t1 = setTimeout(() => {
      st = 'go';
      btn.className = 'btn go';
      Son.jouer('alerte');
      btn.textContent = 'PARE !';
      t2 = setTimeout(() => done(false, 'Trop lent !'), P.D.react)
    }, 600 + Math.random() * 1500);
    onParry = () => {
      if (st === 'wait') {
        btn.textContent = 'Trop tôt !';
        done(false, 'Trop tôt !')
      } else if (st === 'go') {
        btn.textContent = 'Paré !';
        done(true, 'Paré !')
      }
    }
  })
}
$('hitBtn').addEventListener('pointerdown', e => {
  e.preventDefault();
  onHit && onHit()
});
$('parryBtn').addEventListener('pointerdown', e => {
  e.preventDefault();
  onParry && onParry()
});

// Boucle du combat : tour du héros, puis tour du boss, jusqu'à ce que l'un des deux tombe
async function fight(b) {
  const F = $('fight'),
    h = P.hero;
  F.hidden = false;
  $('fHero').innerHTML = heroSVG(h);
  $('fBoss').innerHTML = bossSVG(bossLook(P.li, b));
  $('fHeroN').textContent = h.name;
  $('fBossN').textContent = b.name;
  $('fTiming').hidden = true;
  $('fParry').hidden = true;
  let en = 0,
    shield = false;
  log(`${b.name} te barre la route ! Choisis une action.`);
  const upd = () => {
    $('fHeroHp').style.width = Math.max(0, P.hp / P.max * 100) + '%';
    $('fBossHp').style.width = Math.max(0, b.hp / b.max * 100) + '%';
    $('fHeroT').textContent = `${Math.max(0,P.hp)} / ${P.max} PV`;
    $('fBossT').textContent = `${Math.max(0,b.hp)} / ${b.max} PV`;
    $('fEn').innerHTML = [0, 1, 2].map(i => `<i class="${i<en?'on':''}"></i>`).join('');
    $('aPow').disabled = en < 3;
    $('aPow').textContent = h.pow;
    $('aPot').disabled = !P.pots || P.hp >= P.max;
    $('aPot').textContent = `Potion (${P.pots})`
  };
  upd();
  while (true) {
    const a = await choose();
    if (a === 'run') {
      F.hidden = true;
      toast('Tu as fui… le boss reprend des forces');
      return 'flee'
    }
    if (a === 'pot') {
      P.pots--;
      const g = Math.round(P.max * .5);
      P.hp = Math.min(P.max, P.hp + g);
      log(`Potion : +${g} PV.`);
      Son.jouer('soin');
      pop('fHero', '+' + g, 'heal')
    } else {
      log(a === 'pow' ? 'Pouvoir ! Arrête le curseur sur le vert !' : 'Arrête le curseur sur le vert !');
      const r = await timing();
      let dmg;
      if (a === 'pow') {
        en = 0;
        Son.jouer('pouvoir');
        const mult = {
          feu: 3,
          vitesse: 3,
          soin: 2,
          bouclier: 2
        } [h.kind];
        dmg = Math.round(h.atk * mult * Math.max(r.m, .6));
        let extra = '';
        if (h.kind === 'soin') {
          const g = Math.round(P.max * .3);
          P.hp = Math.min(P.max, P.hp + g);
          extra = ` Tu récupères ${g} PV.`;
          pop('fHero', '+' + g, 'heal')
        }
        if (h.kind === 'bouclier') {
          shield = true;
          extra = ' Un bouclier te protège de la prochaine attaque.'
        }
        log(`${r.txt} ${h.pow} : ${dmg} dégâts !${extra}`)
      } else {
        dmg = Math.round(h.atk * r.m * (.9 + Math.random() * .2));
        if (r.m >= 1) en = Math.min(3, en + 1);
        log(`${r.txt} ${dmg} dégâts.${r.m>=1&&en===3?' Ton pouvoir est prêt !':''}`)
      }
      b.hp -= dmg;
      pop('fBoss', '-' + dmg);
      shake('fBoss')
    }
    upd();
    if (b.hp <= 0) {
      log(`${b.name} est K.O. !`);
      await wait(900);
      F.hidden = true;
      return 'win'
    }
    await wait(800);
    if (shield) {
      shield = false;
      log('Le boss attaque… ton bouclier bloque tout !');
      Son.jouer('pare');
      await wait(1000);
      continue
    }
    log(`${b.name} prépare une attaque… appuie sur PARE quand il devient rouge !`);
    const p = await parry();
    Son.jouer(p.ok ? 'pare' : 'aie');
    let dmg = Math.round(b.atk * (.8 + Math.random() * .4));
    if (p.ok) dmg = Math.round(dmg * .15);
    P.hp -= dmg;
    pop('fHero', '-' + dmg);
    shake('fHero');
    log(`${p.txt} Tu perds ${dmg} PV.`);
    upd();
    if (P.hp <= 0) {
      await wait(900);
      F.hidden = true;
      return 'lose'
    }
    await wait(400)
  }
}

document.addEventListener('click', e => {
  const a = e.target.closest('[data-a]');
  if (a && onAct && !a.disabled) onAct(a.dataset.a)
});

document.addEventListener('keydown', e => {
  if ($('fight').hidden || !$('msg').hidden) return;
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    if (onHit) onHit();
    else if (onParry) onParry()
  } else if (onAct && ['1', '2', '3', '4'].includes(e.key)) {
    const a = ['atk', 'pow', 'pot', 'run'][+e.key - 1],
      b = document.querySelector(`[data-a="${a}"]`);
    if (!b.disabled) onAct(a)
  }
});
