/* ÉCRAN : CHOISIR UN HÉROS */
ajouterEcran(`<section id="heroes" class="screen" hidden>
  <div class="bar"><button class="btn sm alt" data-go="home">← Accueil</button><h2>Personnages</h2><span class="pill" id="heroTr"></span><button class="btn sm" data-go="labs">Jouer →</button></div>
  <div class="grid" id="heroGrid"></div>
</section>`);

// Affiche la liste des héros, débloqués ou non
function renderHeroes() {
  $('heroTr').innerHTML = trophy + ' ' + S.tr;
  $('heroGrid').innerHTML = ordreHeros().map(h => {
    const o = owned(h);
    return `<button class="hcard${o?'':' locked'}${h.i===S.hero?' sel':''}" data-hero="${h.i}">${heroSVG(h,!o)}<b>${o?h.name:'???'}</b><div class="st">${o?`${h.hp} PV · ${h.atk} ATQ<br>Pouvoir : ${h.pow}<br><span class="sm">${KTXT[h.kind]}</span>`:`Il faut ${h.need} trophées`}</div></button>`
  }).join('')
}

ECRANS.heroes = renderHeroes;

document.addEventListener('click', e => {
  const h = e.target.closest('[data-hero]');
  if (!h) return;
  const c = H[+h.dataset.hero];
  if (owned(c)) {
    S.hero = c.i;
    save();
    renderHeroes();
    toast(c.name + ' est choisi !')
  } else toast(`Encore ${c.need-S.tr} trophées`)
});
