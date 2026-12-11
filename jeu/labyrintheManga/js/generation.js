/* Création aléatoire d'un labyrinthe : couloirs, salles, clés, portes, boss, potions, monstres */
function gen(li) {
  const L = LABS[li],
    D = Object.assign({}, DIFF[L.d], {
      minis: LABS[li].minis.length
    }),
    n = D.n,
    T = 2 * n + 1;
  for (let tries = 0; tries < 60; tries++) {
    const g = new Uint8Array(T * T).fill(1),
      at = (x, y) => g[y * T + x],
      set = (x, y) => {
        g[y * T + x] = 0
      };
    // 1. Creuse les couloirs (exploration en profondeur à partir de la case de départ)
    const st = [
      [1, 1]
    ];
    set(1, 1);
    while (st.length) {
      const [x, y] = st[st.length - 1];
      const nb = [
        [2, 0],
        [-2, 0],
        [0, 2],
        [0, -2]
      ].filter(([dx, dy]) => {
        const nx = x + dx,
          ny = y + dy;
        return nx > 0 && ny > 0 && nx < T - 1 && ny < T - 1 && at(nx, ny) === 1
      });
      if (!nb.length) {
        st.pop();
        continue
      }
      const [dx, dy] = nb[R(nb.length)];
      set(x + dx / 2, y + dy / 2);
      set(x + dx, y + dy);
      st.push([x + dx, y + dy])
    }
    // 2. Ouvre quelques grandes salles (3 × 3 cases)
    const rooms = [];
    for (let r = 0; r < D.rooms; r++) {
      const cx = 3 + 2 * R(n - 2),
        cy = 3 + 2 * R(n - 2);
      if (cx < 6 && cy < 6) continue;
      for (let y = cy - 1; y <= cy + 1; y++)
        for (let x = cx - 1; x <= cx + 1; x++) set(x, y);
      rooms.push([cx, cy])
    }
    // 3. Calcule la distance de chaque case depuis le départ
    const dist = new Int16Array(T * T).fill(-1),
      q = [
        [1, 1]
      ];
    dist[T + 1] = 0;
    for (let i = 0; i < q.length; i++) {
      const [x, y] = q[i];
      for (const [dx, dy] of DIRS) {
        const nx = x + dx,
          ny = y + dy;
        if (at(nx, ny) === 0 && dist[ny * T + nx] < 0) {
          dist[ny * T + nx] = dist[y * T + x] + 1;
          q.push([nx, ny])
        }
      }
    }
    const inRoom = (x, y) => rooms.some(([cx, cy]) => Math.abs(x - cx) <= 1 && Math.abs(y - cy) <= 1);
    // 4. Trouve les culs-de-sac : c'est là qu'on cache les boss
    const dead = [];
    for (let y = 1; y < T; y += 2)
      for (let x = 1; x < T; x += 2) {
        if (at(x, y) || (x === 1 && y === 1) || inRoom(x, y)) continue;
        const o = DIRS.filter(([dx, dy]) => at(x + dx, y + dy) === 0);
        if (o.length === 1) dead.push({
          x,
          y,
          d: dist[y * T + x],
          o: o[0]
        })
      }
    if (dead.length < 1 + D.minis || rooms.length + dead.length - 1 - D.minis < D.minis) continue;
    dead.sort((a, b) => b.d - a.d);
    // 5. Place les boss, chacun derrière une porte (porte dorée pour le grand boss, le plus loin)
    const items = new Map(),
      bosses = [],
      used = new Set(['1,1']);
    const addBoss = (e, grand, name, j) => {
      const m = D.mul * (grand ? 1.8 : 1),
        b = {
          x: e.x,
          y: e.y,
          grand,
          name,
          j,
          max: Math.round(50 * m),
          atk: Math.round(7 * D.mul * (grand ? 1.3 : 1))
        };
      b.hp = b.max;
      bosses.push(b);
      items.set(e.x + ',' + e.y, {
        t: 'boss',
        b
      });
      const dx = e.x + e.o[0],
        dy = e.y + e.o[1];
      items.set(dx + ',' + dy, {
        t: grand ? 'gdoor' : 'door'
      });
      used.add(e.x + ',' + e.y);
      used.add(dx + ',' + dy)
    };
    addBoss(dead[0], true, L.grand, D.minis);
    for (let j = 0; j < D.minis; j++) addBoss(dead[1 + j], false, L.minis[j], j);
    // 6. Place une clé par petit boss, dans les salles ou des culs-de-sac libres
    const spots = [...rooms.map(([x, y]) => ({
      x,
      y
    })), ...dead.slice(1 + D.minis)].filter(p => !used.has(p.x + ',' + p.y));
    if (spots.length < D.minis) continue;
    for (let k = 0; k < D.minis; k++) {
      const p = spots.shift();
      items.set(p.x + ',' + p.y, {
        t: 'key'
      });
      used.add(p.x + ',' + p.y)
    }
    // 7. Place les potions et les monstres sur des cases libres
    const free = () => {
      for (let a = 0; a < 400; a++) {
        const x = 1 + 2 * R(n),
          y = 1 + 2 * R(n);
        if (at(x, y) === 0 && !used.has(x + ',' + y) && x + y > 6) {
          used.add(x + ',' + y);
          return {
            x,
            y
          }
        }
      }
      return null
    };
    for (let k = 0; k < D.pot; k++) {
      const p = free();
      if (p) items.set(p.x + ',' + p.y, {
        t: 'pot'
      })
    }
    const mons = [];
    for (let k = 0; k < D.mon; k++) {
      for (let a = 0; a < 100; a++) {
        const c = free();
        if (c && dist[c.y * T + c.x] > 7) {
          mons.push({
            x: c.x,
            y: c.y,
            px: c.x,
            py: c.y
          });
          break
        }
      }
    }
    return {
      T,
      g,
      items,
      bosses,
      mons
    };
  }
  throw new Error('labyrinthe');
}
