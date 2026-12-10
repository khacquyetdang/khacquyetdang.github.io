/* Petits outils partagés : raccourcis, navigation entre écrans, messages */
const $ = id => document.getElementById(id);

const R = n => Math.floor(Math.random() * n);

const wait = ms => new Promise(r => setTimeout(r, ms));

const DIRS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1]
];

// Ajoute le HTML d'un écran à la page
function ajouterEcran(html) {
  document.body.insertAdjacentHTML('beforeend', html)
}

// Chaque écran s'enregistre ici avec la fonction qui le dessine quand on l'ouvre
const ECRANS = {};

// Affiche un écran (et cache les autres), puis change la musique
function show(id) {
  for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== id;
  if (id !== 'play') stopPlay();
  if (ECRANS[id]) ECRANS[id]();
  Son.musique(id === 'play' ? 'jeu' : 'accueil');
  window.scrollTo(0, 0)
}

document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) show(g.dataset.go)
});

// Fenêtre de message et notification
ajouterEcran(`<div class="ov" id="msg" hidden><div class="panel"><h2 id="msgT"></h2><div id="msgB"></div><div id="msgBtns"></div></div></div>
<div id="toast"></div>`);

let tT;

// Petite notification en haut de l'écran
function toast(t) {
  const el = $('toast');
  el.textContent = t;
  el.classList.add('on');
  clearTimeout(tT);
  tT = setTimeout(() => el.classList.remove('on'), 1500)
}

// Fenêtre de message avec des boutons ; renvoie la valeur du bouton cliqué
function msg(t, html, btns) {
  return new Promise(res => {
    $('msgT').textContent = t;
    $('msgB').innerHTML = html;
    $('msgBtns').innerHTML = '';
    btns.forEach(([lab, v, cls]) => {
      const b = document.createElement('button');
      b.className = 'btn ' + (cls || '');
      b.textContent = lab;
      b.onclick = () => {
        $('msg').hidden = true;
        res(v)
      };
      $('msgBtns').appendChild(b)
    });
    $('msg').hidden = false
  })
}

const unlockHTML = list => list.length ?
  `<p><b>Nouveau${list.length>1?'x':''} héros débloqué${list.length>1?'s':''} !</b></p><div class="unl">${list.map(h=>`<div>${heroSVG(h)}${h.name}</div>`).join('')}</div>` :
  '';

document.addEventListener('keydown', e => {
  if (!$('msg').hidden && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    $('msgBtns').firstChild && $('msgBtns').firstChild.click()
  }
});
