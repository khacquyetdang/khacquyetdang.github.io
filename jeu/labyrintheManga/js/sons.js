/* Sons et musique du jeu.
   Tout est fabriqué par le navigateur (Web Audio) : aucun fichier audio à télécharger.
   Utilisation : Son.jouer('cle')  ·  Son.musique('combat')  ·  Son.basculer() pour couper/remettre */

const Son = (() => {
  let ctx = null,
    master = null,
    musicGain = null;
  let on = S.son !== false; // le choix est gardé dans la sauvegarde
  let musique = null,
    timer = null,
    step = 0,
    nextT = 0;

  // Le navigateur n'autorise le son qu'après un premier clic ou une touche
  function init() {
    if (ctx) return;
    try {
      ctx = new(window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = on ? 0.5 : 0;
      master.connect(ctx.destination);
      musicGain = ctx.createGain();
      musicGain.gain.value = 0.22;
      musicGain.connect(master);
    } catch (e) {
      ctx = null
    }
  }

  // Débloque le son au premier clic ou à la première touche
  function reveil() {
    init();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    if (musique && !timer) lancer();
  }
  document.addEventListener('pointerdown', reveil, {
    capture: true
  });
  document.addEventListener('keydown', reveil, {
    capture: true
  });

  // ---- Briques de base : une note, un bruit ----
  function note(f, d, {
    type = 'square',
    vol = 0.3,
    t = 0,
    slide = 0,
    dest
  } = {}) {
    if (!ctx || !on) return;
    const t0 = ctx.currentTime + t,
      o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f * slide), t0 + d);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + d);
    o.connect(g);
    g.connect(dest || master);
    o.start(t0);
    o.stop(t0 + d + 0.05);
  }

  // Joue un bruit (souffle, choc…) pendant d secondes
  function bruit(d, {
    vol = 0.3,
    t = 0,
    freq = 1200
  } = {}) {
    if (!ctx || !on) return;
    const t0 = ctx.currentTime + t,
      len = Math.floor(ctx.sampleRate * d);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate),
      a = buf.getChannelData(0);
    for (let i = 0; i < len; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = ctx.createBufferSource(),
      f = ctx.createBiquadFilter(),
      g = ctx.createGain();
    s.buffer = buf;
    f.type = 'lowpass';
    f.frequency.value = freq;
    g.gain.value = vol;
    s.connect(f);
    f.connect(g);
    g.connect(master);
    s.start(t0);
  }
  const suite = (notes, dur, opt) => notes.forEach((f, i) => f && note(f, dur * 1.1, {
    ...opt,
    t: i * dur
  }));

  // ---- Bruitages ----
  const SFX = {
    pas: () => note(180, 0.04, {
      type: 'triangle',
      vol: 0.07
    }),
    clic: () => note(660, 0.05, {
      vol: 0.1
    }),
    cle: () => suite([988, 1319, 1760], 0.07, {
      vol: 0.18
    }),
    potion: () => suite([523, 659, 784, 1047], 0.06, {
      type: 'triangle',
      vol: 0.25
    }),
    porte: () => {
      bruit(0.25, {
        vol: 0.3,
        freq: 500
      });
      note(110, 0.3, {
        type: 'sawtooth',
        vol: 0.15,
        slide: 0.6
      })
    },
    porteDoree: () => suite([523, 659, 784, 1047, 1319], 0.08, {
      vol: 0.18
    }),
    bloque: () => note(140, 0.15, {
      vol: 0.2,
      slide: 0.7
    }),
    morsure: () => {
      bruit(0.12, {
        vol: 0.4,
        freq: 2500
      });
      note(220, 0.15, {
        type: 'sawtooth',
        vol: 0.2,
        slide: 0.5
      })
    },
    boss: () => {
      note(90, 0.7, {
        type: 'sawtooth',
        vol: 0.3,
        slide: 0.5
      });
      bruit(0.6, {
        vol: 0.25,
        freq: 400
      })
    },
    parfait: () => {
      bruit(0.1, {
        vol: 0.4,
        freq: 4000
      });
      suite([784, 1568], 0.06, {
        vol: 0.2
      })
    },
    coup: () => {
      bruit(0.12, {
        vol: 0.4,
        freq: 1800
      });
      note(200, 0.12, {
        vol: 0.2,
        slide: 0.5
      })
    },
    rate: () => note(300, 0.25, {
      type: 'triangle',
      vol: 0.2,
      slide: 0.4
    }),
    pouvoir: () => {
      note(220, 0.5, {
        type: 'sawtooth',
        vol: 0.25,
        slide: 4
      });
      bruit(0.5, {
        vol: 0.3,
        t: 0.15,
        freq: 3000
      })
    },
    soin: () => suite([659, 784, 988, 1319], 0.08, {
      type: 'sine',
      vol: 0.3
    }),
    alerte: () => note(880, 0.12, {
      vol: 0.25
    }),
    pare: () => {
      note(1500, 0.25, {
        type: 'triangle',
        vol: 0.3
      });
      bruit(0.08, {
        vol: 0.3,
        freq: 6000
      })
    },
    aie: () => {
      bruit(0.18, {
        vol: 0.4,
        freq: 900
      });
      note(160, 0.25, {
        type: 'sawtooth',
        vol: 0.25,
        slide: 0.5
      })
    },
    victoire: () => suite([523, 659, 784, 1047, 0, 784, 1047], 0.11, {
      vol: 0.2
    }),
    fin: () => suite([523, 523, 523, 698, 880, 0, 784, 880, 1047, 1319], 0.12, {
      vol: 0.2
    }),
    ko: () => suite([392, 370, 349, 330, 262], 0.16, {
      type: 'triangle',
      vol: 0.3
    }),
    heros: () => suite([784, 988, 1175, 1568, 1976], 0.07, {
      vol: 0.15
    }),
  };

  // ---- Musiques en boucle (notes MIDI : 60 = do, 0 = silence) ----
  const N = x => 440 * Math.pow(2, (x - 69) / 12);
  const MUS = {
    accueil: {
      bpm: 112,
      mel: [72, 0, 76, 79, 77, 76, 74, 0, 72, 74, 76, 72, 69, 0, 71, 0],
      bas: [48, 48, 55, 55, 53, 53, 55, 55]
    },
    jeu: {
      bpm: 128,
      mel: [69, 72, 76, 72, 74, 0, 71, 74, 69, 72, 76, 79, 77, 76, 74, 0],
      bas: [45, 45, 52, 52, 50, 50, 52, 52]
    },
    combat: {
      bpm: 160,
      mel: [64, 64, 71, 64, 72, 64, 71, 67, 64, 64, 71, 64, 74, 72, 71, 67],
      bas: [40, 40, 40, 40, 43, 43, 38, 38]
    },
  };

  // Démarre la musique choisie
  function lancer() {
    if (!ctx) return;
    clearInterval(timer);
    step = 0;
    nextT = ctx.currentTime + 0.05;
    timer = setInterval(planifier, 50);
  }

  // Programme les prochaines notes de la musique (appelé toutes les 50 ms)
  function planifier() {
    const m = MUS[musique];
    if (!m || !ctx) return;
    const dt = 60 / m.bpm / 2;
    while (nextT < ctx.currentTime + 0.2) {
      const t = Math.max(0, nextT - ctx.currentTime),
        mi = m.mel[step % m.mel.length];
      if (mi) note(N(mi), dt * 0.9, {
        vol: 0.12,
        t,
        dest: musicGain
      });
      if (step % 2 === 0) note(N(m.bas[(step / 2) % m.bas.length]), dt * 1.8, {
        type: 'triangle',
        vol: 0.35,
        t,
        dest: musicGain
      });
      step++;
      nextT += dt;
    }
  }

  // ---- Bouton pour couper / remettre le son ----
  const ICONE_ON =
    '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8q3 4 0 8M18.5 5.5q5 6.5 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const ICONE_OFF =
    '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  ajouterEcran('<button id="sonBtn" aria-label="Couper ou remettre le son"></button>');
  const btn = $('sonBtn');
  const majBouton = () => {
    btn.innerHTML = on ? ICONE_ON : ICONE_OFF;
    btn.classList.toggle('off', !on)
  };
  majBouton();
  btn.addEventListener('click', () => {
    on = !on;
    S.son = on;
    save();
    if (master) master.gain.value = on ? 0.5 : 0;
    majBouton();
    toast(on ? 'Son activé' : 'Son coupé');
  });
  // touche M = couper / remettre
  document.addEventListener('keydown', e => {
    if (e.key === 'm' || e.key === 'M') btn.click()
  });

  // petit clic sur les boutons du jeu (sauf la croix de direction)
  document.addEventListener('click', e => {
    if (e.target.closest('.btn,.lab,.hcard') && !e.target.closest('.pad')) SFX.clic();
  });

  return {
    jouer(n) {
      if (SFX[n]) SFX[n]()
    },
    musique(n) {
      if (n === musique) return;
      musique = n;
      clearInterval(timer);
      timer = null;
      if (ctx) lancer()
    },
  };
})();
