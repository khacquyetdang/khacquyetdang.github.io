// Écran titre : le défilé des poursuiveurs et les règles
import { $ } from '../utils.js';
import { ZONES } from '../config.js';
import { path } from '../assets.js';
import { closeScreens } from './screens.js';

export function initTitleScreen() {
  $('parade').innerHTML = ZONES.map(z => '<img src="' + path[z.chaser] + '" alt="' + z.cn + '">').join('');
  $('bPlay').onclick = closeScreens;
}
