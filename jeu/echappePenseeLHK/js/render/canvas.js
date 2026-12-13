// Le canvas et le zoom selon la taille de l'écran
export const cv = document.getElementById('c');
export const ctx = cv.getContext('2d');
export const view = { W: 0, H: 0, DPR: 1, SC: 1 };

export function resize() {
  view.DPR = Math.min(window.devicePixelRatio || 1, 2);
  view.W = innerWidth; view.H = innerHeight;
  cv.width = view.W * view.DPR; cv.height = view.H * view.DPR;
  cv.style.width = view.W + 'px'; cv.style.height = view.H + 'px';
  view.SC = Math.min(1.3, Math.max(0.45, Math.min(view.H / 640, view.W / 560)));
}
