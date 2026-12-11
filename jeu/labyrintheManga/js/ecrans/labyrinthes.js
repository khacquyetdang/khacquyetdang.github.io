/* ÉCRAN : CHOISIR UN LABYRINTHE */
ajouterEcran(`<section id="labs" class="screen" hidden>
  <div class="bar"><button class="btn sm alt" data-go="home">← Accueil</button><h2>Les labyrinthes</h2><span class="pill" id="labsTr"></span><button class="btn sm alt" data-go="heroes" id="labsHero"></button></div>
  <div class="grid" id="labGrid"></div>
  <p class="sm" style="margin-top:18px">Pour ouvrir un nouveau labyrinthe : finis le précédent, ou débloque tous ses personnages avec tes trophées. Tu peux rejouer un labyrinthe pour regagner des trophées.</p>
</section>`);

ECRANS.labs = function () {
  $('labsTr').innerHTML = trophy + ' ' + S.tr;
  $('labsHero').textContent = 'Héros : ' + H[S.hero].name;
  $('labGrid').innerHTML = LABS.map((L, i) => {
    const open = labOpen(i),
      D = DIFF[L.d];
    const lk = open ? '' :
      `<p class="lock">Verrouillé : finis « ${LABS[i-1].n} » ou débloque ${H.filter(h=>h.lab===i-1).map(h=>h.name).join(', ')}.</p>`;
    return `<button class="lab${open?'':' locked'}" data-lab="${i}" style="--w:${L.wall};--f:${L.floor};--a:${L.acc}"><span class="diff" style="--d:${D.col}">${D.l}</span><div class="lpic">${bossSVG(bossLook(i,{grand:true,j:L.minis.length}))}</div><b>${i+1}. ${L.n}</b><span class="sub">${L.minis.length} boss, puis ${L.grand}</span>${S.done[i]?'<span class="done">Terminé ★</span>':''}${lk}</button>`
  }).join('')
};

document.addEventListener('click', e => {
  const l = e.target.closest('[data-lab]');
  if (!l) return;
  const i = +l.dataset.lab;
  if (labOpen(i)) start(i);
  else toast('Labyrinthe verrouillé')
});
