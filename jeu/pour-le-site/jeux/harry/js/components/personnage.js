/* Composant : dessins des personnages en SVG (héros et ennemis « faits main »),
   et images des dessins de Harry (dossier dessins/).
   Un personnage SVG est décrit par un objet « d » : peau, cheveux, habits, accessoires (acc). */
(function (J) {
  function dessinPersonnage(o) {
 const s=o.skin,t=o.top,p=o.pants||'#2b2d42',a=o.acc||[];
 let g='<ellipse cx="60" cy="154" rx="36" ry="6" fill="#000" opacity=".3"/>';
 if(a.includes('cape'))g+=`<path d="M38 78 L16 150 L104 150 L82 78Z" fill="${o.capeC}"/>`;
 g+=`<rect x="44" y="118" width="13" height="30" rx="5" fill="${p}"/><rect x="63" y="118" width="13" height="30" rx="5" fill="${p}"/>
 <rect x="40" y="142" width="19" height="9" rx="4" fill="#1a1a1a"/><rect x="61" y="142" width="19" height="9" rx="4" fill="#1a1a1a"/>
 <rect x="26" y="80" width="13" height="34" rx="6" fill="${t}"/><circle cx="32" cy="116" r="7" fill="${s}"/>${a.includes('sabres')?'<g transform="rotate(-25 32 116)"><path d="M29 116 V56 Q32 46 35 56 V116Z" fill="#e8eef5"/><path d="M30.5 112 V58" stroke="#3ec5ff" stroke-width="2"/><rect x="24" y="113" width="16" height="5" rx="2" fill="#c9a227"/><rect x="29" y="118" width="6" height="16" rx="2" fill="#1b1b2f"/></g><circle cx="32" cy="116" r="7" fill="'+s+'"/>':''}${a.includes('gloves')?'<circle cx="32" cy="116" r="12" fill="'+o.gloveC+'"/><circle cx="28" cy="111" r="4" fill="#fff" opacity=".35"/>':''}
 <rect x="37" y="76" width="46" height="48" rx="14" fill="${t}"/><rect x="42" y="81" width="9" height="34" rx="4" fill="#fff" opacity=".2"/>
 <rect x="37" y="106" width="46" height="7" fill="${o.belt||'#1d1d1d'}"/>`;
 if(a.includes('star'))g+='<path d="M60 83 L64 93 L74 93 L66 99 L69 109 L60 103 L51 109 L54 99 L46 93 L56 93Z" fill="#ffd23f"/>';
 if(a.includes('scarf'))g+=`<path d="M38 76 Q60 88 82 76 L82 85 Q60 97 38 85Z" fill="${o.scarfC}"/><path d="M44 84 L34 106 L48 100Z" fill="${o.scarfC}"/>`;
 if(a.includes('ears'))g+=`<path d="M33 44 L6 32 L34 60Z M87 44 L114 32 L86 60Z" fill="${s}"/>`;
 g+=`<circle cx="60" cy="48" r="30" fill="${s}"/>`;
 const e=o.eyes||'hero';
 if(e==='hero')g+='<ellipse cx="49" cy="52" rx="5.5" ry="7.5" fill="#1b1b2f"/><ellipse cx="71" cy="52" rx="5.5" ry="7.5" fill="#1b1b2f"/><circle cx="51" cy="49" r="2.4" fill="#fff"/><circle cx="73" cy="49" r="2.4" fill="#fff"/><circle cx="41" cy="62" r="4" fill="#ff7b8a" opacity=".5"/><circle cx="79" cy="62" r="4" fill="#ff7b8a" opacity=".5"/><path d="M54 66 Q60 71 66 66" stroke="#7a2e2e" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
 else if(e==='mean')g+=`<ellipse cx="49" cy="53" rx="5.5" ry="6" fill="#fff"/><ellipse cx="71" cy="53" rx="5.5" ry="6" fill="#fff"/><circle cx="50" cy="54" r="3" fill="${o.eyeC||'#d00'}"/><circle cx="70" cy="54" r="3" fill="${o.eyeC||'#d00'}"/><path d="M41 43 L56 48 M79 43 L64 48" stroke="#111" stroke-width="4" stroke-linecap="round"/><path d="M50 67 L54 63 L58 67 L62 63 L66 67 L70 63" stroke="#111" stroke-width="2.5" fill="none" stroke-linejoin="round"/>`;
 else if(e==='skull')g+='<circle cx="49" cy="51" r="8" fill="#111"/><circle cx="71" cy="51" r="8" fill="#111"/><circle cx="49" cy="51" r="2.6" fill="#ff3b3b"/><circle cx="71" cy="51" r="2.6" fill="#ff3b3b"/><path d="M57 61 L60 56 L63 61Z" fill="#111"/><path d="M48 68 H72 M52 65 V71 M58 65 V71 M64 65 V71 M70 65 V71" stroke="#111" stroke-width="2"/>';
 else if(e==='robot')g+='<rect x="36" y="44" width="48" height="16" rx="8" fill="#111"/><rect x="44" y="49" width="32" height="6" rx="3" fill="#ff3b3b"/><rect x="50" y="66" width="20" height="5" rx="2" fill="#333"/>';
 const h=o.hair,top='<path d="M30 46 Q30 15 60 15 Q90 15 90 46 Q78 30 60 33 Q42 30 30 46Z" fill="'+h+'"/>';
 if(o.hs==='spiky')g+=`<path d="M30 48 Q26 14 60 13 Q94 14 90 48 L84 36 L80 46 L73 30 L67 42 L60 26 L53 42 L47 30 L40 46 L36 36Z" fill="${h}"/>`;
 if(o.hs==='bob')g+=`<path d="M28 60 Q24 14 60 15 Q96 14 92 60 L86 60 Q86 36 72 31 Q60 42 40 35 Q34 42 34 60Z" fill="${h}"/>`;
 if(o.hs==='short')g+=top;
 if(o.hs==='tail')g+=`<path d="M86 30 Q114 40 104 76 Q98 52 84 44Z" fill="${h}"/>`+top;
 if(a.includes('band'))g+=`<rect x="30" y="33" width="60" height="7" rx="3" fill="${o.bandC}"/><path d="M31 36 L12 28 L16 44Z" fill="${o.bandC}"/>`;
 if(a.includes('mask'))g+=`<path d="M29 50 Q28 16 60 16 Q92 16 91 50 Q84 40 60 40 Q36 40 29 50Z" fill="${o.maskC}"/><rect x="32" y="59" width="56" height="18" rx="9" fill="${o.maskC}"/>`;
 if(a.includes('tricorne'))g+='<path d="M20 34 Q60 0 100 34 Q60 24 20 34Z" fill="#2a1d14"/><path d="M40 27 Q60 6 80 27Z" fill="#3d2b1e"/><path d="M24 33 Q60 23 96 33" stroke="#c9a227" stroke-width="2.5" fill="none"/>';
 if(a.includes('horns'))g+=`<path d="M38 27 L26 0 L50 21Z M82 27 L94 0 L70 21Z" fill="${o.hornC||'#f4e3c1'}"/>`;
 if(a.includes('crown'))g+='<path d="M40 24 L43 6 L52 17 L60 1 L68 17 L77 6 L80 24Z" fill="#f4c430" stroke="#a87b00" stroke-width="2"/><circle cx="60" cy="16" r="3" fill="#ff3b3b"/>';
 if(a.includes('helm'))g+='<path d="M30 42 Q30 14 60 14 Q90 14 90 42Z" fill="#8a939c"/><path d="M60 14 V2" stroke="#8a939c" stroke-width="4"/><circle cx="60" cy="2" r="5" fill="#ff3b3b"/><circle cx="40" cy="34" r="2.5" fill="#555"/><circle cx="80" cy="34" r="2.5" fill="#555"/>';
 g+=`<rect x="81" y="80" width="13" height="34" rx="6" fill="${t}"/>`;
 if(a.includes('katana'))g+='<g transform="rotate(40 88 116)"><path d="M85 116 V58 Q88 48 91 58 V116Z" fill="#e8eef5"/><path d="M86.5 112 V60" stroke="#ff7a1a" stroke-width="2"/><path d="M88 56 Q78 40 88 26 Q98 42 88 56Z" fill="#ff7a1a" opacity=".85"/><rect x="80" y="113" width="16" height="5" rx="2" fill="#c9a227"/><rect x="85" y="118" width="6" height="16" rx="2" fill="#5a2a1a"/></g>';
 if(a.includes('sabres'))g+='<g transform="rotate(40 88 116)"><path d="M85 116 V54 Q88 44 91 54 V116Z" fill="#e8eef5"/><path d="M86.5 112 V56" stroke="#3ec5ff" stroke-width="2"/><path d="M88 52 Q80 38 88 26 Q96 38 88 52Z" fill="#3ec5ff" opacity=".8"/><rect x="80" y="113" width="16" height="5" rx="2" fill="#c9a227"/><rect x="85" y="118" width="6" height="16" rx="2" fill="#1b1b2f"/></g>';
 if(a.includes('anchor'))g+='<g transform="rotate(35 88 116)"><rect x="85" y="62" width="6" height="56" rx="2" fill="#9aa5b1"/><circle cx="88" cy="124" r="6" fill="none" stroke="#9aa5b1" stroke-width="4"/><rect x="77" y="104" width="22" height="5" rx="2" fill="#9aa5b1"/><path d="M72 58 Q88 78 104 58" stroke="#9aa5b1" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
 if(a.includes('club'))g+='<g transform="rotate(30 88 116)"><path d="M85 120 L83 72 Q88 54 97 70 L92 120Z" fill="#8b5a2b"/><circle cx="87" cy="76" r="2.2" fill="#5a3a1a"/><circle cx="91" cy="88" r="2" fill="#5a3a1a"/></g>';
 if(a.includes('hook'))g+='<path d="M90 112 V96 Q90 84 100 86 Q106 90 102 97" stroke="#d6d6d6" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
 if(a.includes('orb'))g+=`<circle cx="98" cy="110" r="18" fill="${o.orbC}" opacity=".3"/><circle cx="98" cy="110" r="12" fill="${o.orbC}" opacity=".85"/><circle cx="98" cy="110" r="6" fill="#fff"/>`;
 g+=`<circle cx="88" cy="116" r="7" fill="${s}"/>`;
 if(a.includes('gloves'))g+=`<circle cx="91" cy="114" r="14" fill="${o.gloveC}"/><circle cx="86" cy="108" r="4.5" fill="#fff" opacity=".35"/><rect x="80" y="122" width="20" height="6" rx="3" fill="#1b1b2f"/><path d="M108 100 l8 -6 M110 112 l10 0 M108 124 l8 6" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/>`;
 if(a.includes('claws'))g+='<path d="M93 120 l7 6 M89 122 l3 9 M84 122 l0 9" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
 return g;
}

  function dessinNuagi() {
    return `<ellipse cx="60" cy="154" rx="38" ry="6" fill="#000" opacity=".3"/>
<path d="M96 122 Q124 120 116 96 Q112 110 98 110Z" fill="#7ec8f2"/>
<path d="M22 96 Q0 76 8 114 Q16 106 26 108Z" fill="#cdeefe"/><path d="M98 96 Q120 76 112 114 Q104 106 94 108Z" fill="#cdeefe"/>
<circle cx="34" cy="60" r="13" fill="#cdeefe"/><circle cx="86" cy="60" r="13" fill="#cdeefe"/><circle cx="60" cy="52" r="14" fill="#cdeefe"/>
<ellipse cx="60" cy="102" rx="42" ry="46" fill="#7ec8f2"/><ellipse cx="60" cy="118" rx="26" ry="25" fill="#eaf8ff"/>
<ellipse cx="44" cy="150" rx="12" ry="6" fill="#5aa9d6"/><ellipse cx="76" cy="150" rx="12" ry="6" fill="#5aa9d6"/>
<ellipse cx="46" cy="88" rx="7" ry="9" fill="#1b1b2f"/><ellipse cx="74" cy="88" rx="7" ry="9" fill="#1b1b2f"/><circle cx="48.5" cy="84.5" r="3" fill="#fff"/><circle cx="76.5" cy="84.5" r="3" fill="#fff"/>
<circle cx="35" cy="100" r="5" fill="#ff7b8a" opacity=".5"/><circle cx="85" cy="100" r="5" fill="#ff7b8a" opacity=".5"/>
<path d="M54 102 Q60 108 66 102" stroke="#1b1b2f" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path d="M60 62 L67 74 L53 74Z" fill="#ffd23f"/>`;
  }

  // Contenu SVG d'un héros (carte du menu, écran de fin)
  function dessinHeros(h) {
    if (h.img) return `<image href="${h.img}" x="-25" y="0" width="170" height="158" preserveAspectRatio="xMidYMax meet"/>`;
    return h.blob ? dessinNuagi() : dessinPersonnage(h.d);
  }

  // Contenu SVG d'un ennemi (écran de défaite)
  function dessinEnnemi(f) {
    if (f.img) return `<image href="${f.img}" x="0" y="10" width="120" height="140" preserveAspectRatio="xMidYMax meet"/>`;
    return dessinPersonnage(f.d);
  }

  // HTML d'un combattant dans l'arène : image du dessin, ou SVG
  function combattant(p, estHeros) {
    if (p.img) return `<img src="${p.img}" alt="${p.name}">`;
    return J.svg(estHeros ? dessinHeros(p) : dessinPersonnage(p.d));
  }

  Object.assign(J, { dessinPersonnage, dessinNuagi, dessinHeros, dessinEnnemi, combattant });
})(window.Jeu);
