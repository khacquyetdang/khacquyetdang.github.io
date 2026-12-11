/* Composant : décor de l'arène pour chaque niveau (SVG 800×450).
   Niveaux : 1 forêt, 2 port, 3 désert, 4 volcan, 5 château, 6 arène suprême (dessinée par Harry). */
(function (J) {
  J.decor = function (n) {
 const C=n===7?['#070814','#2b3a5c','#173a5e','#0b1a2a']:[['#1a0b3d','#6a3fb5','#4a3a7a','#2a1d4f'],['#8fd3ff','#e3f8d2','#4c9a4f','#2f6b38'],['#ff9f68','#ffe0a8','#7a5232','#3a2418'],['#ffc861','#fff1cc','#e3ac62','#b97f3d'],['#2a0a18','#c2401f','#3b2420','#1d1210'],['#0e0726','#4b2f8f','#2b1f55','#120a2a']][n%6];
 let g=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset="1" stop-color="${C[1]}"/></linearGradient></defs><rect width="800" height="450" fill="url(#sky)"/>`;
 if(n===1){g+='<circle cx="680" cy="90" r="42" fill="#fff6b0"/>';for(let i=0;i<11;i++){const x=i*80-30,h=130+(i*37%3)*45;g+=`<path d="M${x} 365 L${x+50} ${365-h} L${x+100} 365Z" fill="${C[3]}" opacity="${.55+(i%2)*.25}"/>`}}
 if(n===2){g+='<circle cx="400" cy="270" r="80" fill="#fff3c8" opacity=".9"/><rect y="270" width="800" height="100" fill="#2b86c9"/>';for(let i=0;i<10;i++)g+=`<path d="M${i*90} 300 q22 -12 45 0" stroke="#bfe6ff" stroke-width="4" fill="none" opacity=".7"/>`;g+='<path d="M540 268 L720 268 L695 298 L565 298Z" fill="#3a2418"/><rect x="624" y="150" width="7" height="118" fill="#3a2418"/><path d="M631 160 L690 230 L631 240Z" fill="#f4f1e8"/><path d="M624 162 L575 226 L624 236Z" fill="#e8dcc0"/>'}
 if(n===3){g+='<circle cx="140" cy="95" r="48" fill="#fff8d9"/><path d="M0 330 Q200 250 420 320 T800 300 V370 H0Z" fill="#d89a4f"/>';[[520,180,40],[600,220,34],[680,150,40]].forEach(([x,y,w])=>g+=`<rect x="${x}" y="${y}" width="${w}" height="${370-y}" fill="#c08848"/><rect x="${x-6}" y="${y}" width="${w+12}" height="12" fill="#a8713a"/>`)}
 if(n===4){g+='<path d="M180 370 L360 120 L440 120 L620 370Z" fill="#2a1512"/><path d="M360 120 Q400 80 440 120 L425 180 L405 150 L392 190 L378 150Z" fill="#ff7a1a"/>';for(let i=0;i<14;i++)g+=`<circle cx="${(i*137)%800}" cy="${60+(i*53)%220}" r="${2+i%3}" fill="#ffb347" opacity=".8"/>`}
 if(n===5){for(let i=0;i<40;i++)g+=`<circle cx="${(i*197)%800}" cy="${(i*71)%260}" r="${1+i%2}" fill="#fff" opacity=".8"/>`;g+='<circle cx="650" cy="80" r="36" fill="#e9e3ff"/><circle cx="636" cy="72" r="34" fill="#100830"/><path d="M250 370 V200 h30 v-20 h20 v20 h30 V150 h20 v-30 h10 v30 h20 v50 h30 v-20 h20 v20 h30 V370Z" fill="#120a2a"/><ellipse cx="120" cy="330" rx="140" ry="30" fill="#6b54b8" opacity=".6"/><ellipse cx="700" cy="340" rx="160" ry="34" fill="#6b54b8" opacity=".6"/>'}
 if(n===7){
  // La tempête : éclairs, fumée et tsunami — les trois pouvoirs du monstre du niveau 7
  for(let i=0;i<25;i++)g+=`<circle cx="${(i*233)%800}" cy="${(i*59)%120}" r="1.5" fill="#fff" opacity=".5"/>`;
  [[120,70,90],[330,40,120],[560,80,100],[720,50,80]].forEach(([x,y,r])=>g+=`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.38}" fill="#6b6f80" opacity=".75"/><ellipse cx="${x+r*.3}" cy="${y+12}" rx="${r*.7}" ry="${r*.3}" fill="#8a8ea0" opacity=".7"/>`);
  [[200,95],[470,110],[650,90]].forEach(([x,y])=>g+=`<path d="M${x} ${y} l-22 70 h20 l-28 80 l60 -100 h-22 l22 -50Z" fill="#ffe14a" stroke="#fff6b0" stroke-width="3"/>`);
  for(let i=0;i<9;i++)g+=`<path d="M${i*100-30} 330 q50 -70 100 -20 q-30 -5 -40 30Z" fill="#2b7fd1" opacity=".9"/><path d="M${i*100-20} 332 q40 -48 80 -14" stroke="#bfe6ff" stroke-width="4" fill="none"/>`;
  g+='<rect y="330" width="800" height="40" fill="#1f5fa8"/>';
 }
 if(n===6){
  for(let i=0;i<30;i++)g+=`<circle cx="${(i*211)%800}" cy="${(i*67)%150}" r="${1+i%2}" fill="#fff" opacity=".7"/>`;
  for(let i=0;i<9;i++)g+=`<path d="M400 120 L${i*100-20} 0 L${i*100+30} 0Z" fill="#ffd23f" opacity=".07"/>`;
  [[0,'#3a2670'],[1,'#33215f'],[2,'#2b1b52']].forEach(([k,c])=>{const y=170+k*45;g+=`<rect y="${y}" width="800" height="45" fill="${c}"/>`;for(let x=10+k*13;x<800;x+=26)g+=`<circle cx="${x}" cy="${y+16}" r="8" fill="${['#ff4d5e','#ffd23f','#3ee0d0','#5ee37a','#c77dff'][(x+k)%5]}" opacity=".8"/>`});
  g+='<rect x="285" y="120" width="230" height="44" rx="8" fill="#ffd23f"/><text x="400" y="151" text-anchor="middle" font-family="Bangers,Impact,sans-serif" font-size="28" textLength="200" lengthAdjust="spacingAndGlyphs" fill="#2a1d4f">ARÈNE SUPRÊME</text>';
  g+='<path d="M-40 450 L60 300 L740 300 L840 450Z" fill="#7d68c4"/><path d="M10 450 L95 318 L705 318 L790 450" fill="none" stroke="#ffd23f" stroke-width="6"/><path d="M40 450 L115 332 L685 332 L760 450" fill="none" stroke="#ffd23f" stroke-width="3"/>';
  [60,740].forEach(x=>g+=`<rect x="${x-10}" y="230" width="20" height="80" fill="#2a1d4f"/><path d="M${x} 196 Q${x-14} 218 ${x} 232 Q${x+14} 218 ${x} 196Z" fill="#ff7a1a"/>`);
  return g;
 }
 return g+`<rect y="365" width="800" height="85" fill="${C[2]}"/><rect y="365" width="800" height="7" fill="#000" opacity=".2"/>`;
  };
})(window.Jeu);
