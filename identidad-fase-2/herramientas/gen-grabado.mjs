// Genera el sello grabado de la portada: cordillera de Los Santos en trama de línea.
// Uso: node gen-grabado.mjs <salida.svg.html>
// Salida: un <svg> listo para meter dentro del sello (viewBox 480 x 600) en x=40, y=110.
import { writeFileSync } from 'node:fs';

const out = process.argv[2];
const W = 400, H = 300;           // viñeta
const STEP = 5;                   // resolución horizontal de cada línea
const r1 = (n) => Math.round(n * 10) / 10;

// Ruido determinista
const wobble = (x, seed, amp) =>
  amp * (Math.sin(x * 0.031 + seed) * 0.55 + Math.sin(x * 0.083 + seed * 2.1) * 0.3 + Math.sin(x * 0.19 + seed * 3.7) * 0.15);

// Catmull-Rom sobre puntos clave -> función y(x)
const spline = (pts) => (x) => {
  if (x <= pts[0][0]) return pts[0][1];
  if (x >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
  let i = 0;
  while (pts[i + 1][0] < x) i++;
  const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
  const t = (x - p1[0]) / (p2[0] - p1[0]);
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
};

// Capas de atrás hacia adelante
const layers = [
  { id: 'c0', prof: (x) => 132 + wobble(x, 1.3, 16), base: 150, gap: 5.6, w: 0.38, n: 22, taper: 0.8 },
  { id: 'c1', prof: (x) => 164 + wobble(x, 4.2, 20), base: 180, gap: 4.5, w: 0.5, n: 26, taper: 0.8 },
  // la cresta principal: los mismos picos que el símbolo de Vía Alta
  { id: 'c2', main: true, prof: spline([[-10, 236], [40, 216], [73, 198], [100, 210], [128, 186], [167, 146], [200, 184], [213, 194], [240, 182], [262, 196], [290, 212], [340, 220], [410, 228]]), base: 215, gap: 3.0, w: 0.78, n: 34, taper: 0.85 },
  { id: 'c3', front: true, prof: (x) => 258 + wobble(x, 7.7, 8) + (x - 140) * (x - 140) * 0.0002, base: 262, gap: 4.2, w: 0.7, n: 12, taper: -0.9 },
];

const line = (fn) => {
  let d = '';
  for (let x = -STEP; x <= W + STEP; x += STEP) d += `${d ? 'L' : 'M'}${r1(x)} ${r1(fn(x))}`;
  return d;
};

let defs = '', body = '';

// Cielo: líneas horizontales finas; el sol y la neblina son huecos (máscara)
defs += `<mask id="cielo-m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/><circle cx="104" cy="66" r="21" fill="#000"/><ellipse cx="250" cy="104" rx="96" ry="5" fill="#000"/><ellipse cx="120" cy="126" rx="70" ry="3.5" fill="#000"/><ellipse cx="60" cy="150" rx="70" ry="4" fill="#000"/></mask>`;
let sky = '';
for (let y = 8; y < 170; y += 3.9) {
  const w = r1(0.16 + (y / 170) * 0.2);
  sky += `<path d="M0 ${r1(y)}H${W}" stroke-width="${w}"/>`;
}
body += `<g class="grab-cielo" mask="url(#cielo-m)" data-trama>${sky}</g>`;
// Aro del sol: un solo trazo fino
body += `<circle class="grab-sol" cx="104" cy="66" r="14" fill="none" stroke-width="0.7"/>`;

for (const L of layers) {
  // región de la capa (para tapar lo de atrás y recortar su trama)
  const top = line(L.prof);
  const region = `${top}L${W + STEP} ${H + 10}L${-STEP} ${H + 10}Z`;
  defs += `<clipPath id="${L.id}-r"><path d="${region}"/></clipPath>`;
  body += `<path class="grab-papel" fill="#EDE3CC" stroke="none" d="${region}"/>`;
  let g = '';
  for (let k = 1; k <= L.n; k++) {
    const t = k / L.n;
    const fn = (x) => L.base + (L.prof(x) - L.base) * (1 - t * 0.72) + k * L.gap;
    const w = r1(Math.max(0.18, L.w * (1 - t * L.taper)));
    g += `<path d="${line(fn)}" stroke-width="${w}"${L.front ? ' stroke-dasharray="1.4 2.3" data-punteado' : ''}/>`;
  }
  body += `<g clip-path="url(#${L.id}-r)" data-trama>${g}</g>`;
  // la cresta
  body += `<path class="${L.main ? 'grab-cresta' : 'grab-borde'}" d="${top}" stroke-width="${L.main ? 1.9 : 0.9}"${L.main ? ' data-cresta' : ''}/>`;
}

// La cota de la cumbre la pone cada sello, porque cada lote tiene su altura.

// fill y stroke van como atributos: las copias con <use> no reciben los estilos de la página,
// pero sí heredan color (currentColor) del sello que las usa.
const svg = `<svg class="grabado" id="grabado" fill="none" stroke="currentColor" x="40" y="110" width="400" height="300" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false"><defs>${defs}</defs>${body}</svg>`;
writeFileSync(out, svg);
console.log('bytes', svg.length);
