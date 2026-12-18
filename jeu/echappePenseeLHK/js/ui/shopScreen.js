// Écran du marchand
//  Monde 1 : auras lumineuses (LK), épées et pioches de Léon (LK)
//  Monde 2 : épées de Kaname (jetons)
// Secret : si on équipe 15 fois le même objet pendant une visite, un œuf de rareté i apparaît dans l'inventaire (une seule fois).
import { $, fmt } from '../utils.js';
import { AURAS, SWORDS, KSWORDS, PICKS, WORLD, INV_SIZE, SECRET_EQUIPS, SECRET_EGG, weapon } from '../config.js';
import { path } from '../assets.js';
import { st, save } from '../state.js';
import { openScreen } from './screens.js';
import { refreshHud } from './hud.js';
import { toast } from './toast.js';

let equips = {}; // compteur d'équipements pendant la visite

function card(img, title, info, current, ...buttons) {
  const el = document.createElement('div');
  el.className = 'card' + (current ? ' cur' : '');
  el.innerHTML = '<img src="' + img + '" alt=""><div class="n">' + title + '</div><div class="p">' + info + '</div>';
  buttons.forEach(b => el.appendChild(b));
  return el;
}
function button(text, disabled, onclick) {
  const b = document.createElement('button');
  b.textContent = text; b.disabled = disabled;
  if (onclick) b.onclick = onclick;
  return b;
}

function equipped(key) {
  equips[key] = (equips[key] || 0) + 1;
  if (equips[key] >= SECRET_EQUIPS && !st.secretDone) {
    st.secretDone = true;
    if (st.inv.length < INV_SIZE) st.inv.push({ ...SECRET_EGG });
    else st.slots.push({ ...SECRET_EGG });
    toast('🤫 Le marchand te fait un clin d\'œil…<br>Un œuf de rareté <b>i</b> est apparu dans ton inventaire !', 4);
  }
}

// ---------- Auras (on peut les porter et les retirer) ----------
function auraCard(a) {
  const own = st.auras.includes(a.k), worn = st.aura === a.k;
  const b = worn ? button('Retirer', false, () => { st.aura = null; done(); })
    : own ? button('Porter', false, () => { st.aura = a.k; equipped(a.k); done(); })
    : button(fmt(a.price) + ' LK', st.money < a.price, () => {
      if (st.money < a.price) return;
      st.money -= a.price; st.auras.push(a.k); st.aura = a.k; toast('✨ ' + a.n + ' !'); done();
    });
  return card(path[a.k], a.n, '+' + fmt(a.bonus) + ' de vitesse', worn, b);
}

// ---------- Épées et pioches de Léon (à acheter dans l'ordre) ----------
function swordCard(s, i) {
  const lv = i + 1;
  const info = 'LV' + lv + ' · repousse<br>' + (s.dmg ? '⚔️ ' + s.dmg + ' dégât' + (s.dmg > 1 ? 's' : '') + ' par coup' : 'Ne peut pas tuer');
  const b = st.sword >= lv ? button(st.sword === lv ? '✔ En main' : '✔ Achetée', true)
    : st.sword === lv - 1 ? button(fmt(s.price) + ' LK', st.money < s.price, () => {
      if (st.money < s.price) return;
      st.money -= s.price; st.sword = lv; toast('⚔️ ' + s.n + ' !'); done();
    })
    : button('🔒 LV' + (lv - 1) + ' d\'abord', true);
  return card(path[s.k], s.n, info, st.sword === lv, b);
}
function pickCard(p, i) {
  const lv = i + 1;
  const b = st.pick >= lv ? button(st.pick === lv ? '✔ En main' : '✔ Achetée', true)
    : st.pick === lv - 1 ? button(fmt(p.price) + ' LK', st.money < p.price, () => {
      if (st.money < p.price) return;
      st.money -= p.price; st.pick = lv; toast('⛏️ ' + p.n + ' !'); done();
    })
    : button('🔒 LV' + (lv - 1) + ' d\'abord', true);
  return card(path[p.k], p.n, 'LV' + lv + ' · ⛏️ ' + p.power + ' coup' + (p.power > 1 ? 's' : '') + ' de pioche', st.pick === lv, b);
}

// ---------- Épées de Kaname (jetons, on peut changer d'épée) ----------
function kswordCard(s, i) {
  const lv = i + 1, own = st.kswords.includes(lv), held = st.ksword === lv;
  const b = held ? button('✔ En main', true)
    : own ? button('Prendre', false, () => { st.ksword = lv; equipped(s.k); done(); })
    : button(s.price + ' 🪙', st.jetons < s.price, () => {
      if (st.jetons < s.price) return;
      st.jetons -= s.price; st.kswords.push(lv); st.ksword = lv; toast('⚔️ ' + s.n + ' !'); done();
    });
  const info = '⚔️ ' + String(s.dmg).replace('.', ',') + ' dégât' + (s.dmg > 1 ? 's' : '') + (s.price ? '' : ' · gratuite');
  return card(path[s.k], s.n, info, held, b);
}

function done() { save(); render(); refreshHud(); }

function render() {
  const m1 = WORLD === 1;
  for (const id of ['secAura', 'secSword', 'secPick']) $(id).style.display = m1 ? 'block' : 'none';
  $('secKsword').style.display = m1 ? 'none' : 'block';
  $('shopWallet').textContent = m1 ? '💰 ' + fmt(st.money) + ' LK' : '🪙 ' + fmt(st.jetons) + ' jetons · 💰 ' + fmt(st.money) + ' LK';
  const fill = (id, list, fn) => { const g = $(id); g.innerHTML = ''; list.forEach((x, i) => g.appendChild(fn(x, i))); };
  if (m1) {
    fill('auraGrid', AURAS, auraCard);
    fill('swordGrid', SWORDS, swordCard);
    fill('pickGrid', PICKS, pickCard);
  } else fill('kswordGrid', KSWORDS, kswordCard);
}

export function openShop() { equips = {}; render(); openScreen('shop'); }
