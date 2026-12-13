export const $ = id => document.getElementById(id);
export const rnd = (a, b) => a + Math.random() * (b - a);

// 1500 -> "1,5K", 2e12 -> "2T"
export function fmt(n) {
  if (n < 1000) return String(Math.floor(n));
  const u = ['K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc'];
  let i = -1;
  while (n >= 1000 && i < u.length - 1) { n /= 1000; i++; }
  return (n < 10 ? Math.floor(n * 10) / 10 : Math.floor(n)).toString().replace('.', ',') + u[i];
}
