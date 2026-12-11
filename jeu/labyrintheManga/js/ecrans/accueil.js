/* ÉCRAN D'ACCUEIL */
ajouterEcran(`<section id="home" class="screen">
  <header class="top">
    <h1>Échapper au<br><span>Labyrinthe des Mangas</span></h1>
    <p>Explore les salles, trouve les clés, ouvre les portes des boss et bats-les pour gagner des trophées. Plus tu as de trophées, plus tu débloques de héros !</p>
  </header>
  <div class="homeGrid">
    <div class="heroCard" id="homeHero"></div>
    <div class="homeBtns">
      <div class="trophyBig" id="homeTr"></div>
      <button class="btn" data-go="labs">Jouer</button>
      <button class="btn alt" data-go="heroes">Personnages</button>
      <p class="sm">Ordinateur : flèches ou ZQSD pour bouger, Espace pour frapper et parer.<br>Tablette : croix de direction ou glisse le doigt sur le labyrinthe.</p>
    </div>
  </div>
  <div class="strip" id="strip"></div>
</section>`);

ECRANS.home = function () {
  const h = H[S.hero];
  $('homeHero').innerHTML = heroSVG(h) + `<b>${h.name}</b>`;
  $('homeTr').innerHTML = trophy + ` ${S.tr} trophée${S.tr>1?'s':''}`;
  $('strip').innerHTML = ordreHeros().map(h =>
    `<div>${heroSVG(h,!owned(h))}${owned(h)?h.name.split(' ')[0]:h.need}</div>`).join('')
};
