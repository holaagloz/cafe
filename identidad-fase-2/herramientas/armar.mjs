// Arma las páginas de la fase 2 a partir de sus plantillas.
// Uso (desde identidad-fase-2/): node herramientas/armar.mjs
//
// Marcadores que entiende:
//   <!--INCLUIR:nombre-->  pega herramientas/partes/nombre.html
//   <!--INDICE-->          el índice de la portada de cada página
//   <!--GRABADO-->         el grabado de la cordillera (gen-grabado.mjs)
//   <!--PERFORACION-->     los agujeros del dentado del sello
//   <!--LOTE:01:clase-->   el sello de un lote (lotes.mjs)
//   <!--QR-->              el QR de muestra
//   {{variable}}           valores de cada página (abajo, en PAGINAS)
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { LOTES, selloLote, qrMuestra } from './lotes.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..');

const PAGINAS = [
  { plantilla: 'direccion-de-arte.plantilla.html', salida: 'direccion-de-arte.html', indice: 'indice-muestra', vars: { abrir: '#nombres' } },
  { plantilla: 'libro.plantilla.html', salida: 'libro-de-marca/index.html', indice: 'indice-libro', vars: { abrir: '#idea' } },
];

// Grabado generado una sola vez
const tmp = join(mkdtempSync(join(tmpdir(), 'grabado-')), 'grabado.svg.html');
execFileSync(process.execPath, [join(aqui, 'gen-grabado.mjs'), tmp], { stdio: 'inherit' });
const grabado = readFileSync(tmp, 'utf8');

// Dentado: agujeros sobre las cuatro orillas del sello (480 x 600)
const R = 9, PASO = 24;
let agujeros = '';
for (let x = PASO / 2; x < 480; x += PASO) agujeros += `<circle cx="${x}" cy="0" r="${R}"/><circle cx="${x}" cy="600" r="${R}"/>`;
for (let y = PASO / 2; y < 600; y += PASO) agujeros += `<circle cx="0" cy="${y}" r="${R}"/><circle cx="480" cy="${y}" r="${R}"/>`;
agujeros = `<g fill="#000">${agujeros}</g>`;

const parte = (nombre) => readFileSync(join(aqui, 'partes', `${nombre}.html`), 'utf8');

for (const p of PAGINAS) {
  let html = readFileSync(join(aqui, p.plantilla), 'utf8');
  html = html.replace(/<!--INCLUIR:([a-z0-9-]+)-->/g, (_, n) => parte(n));
  html = html.replace('<!--INDICE-->', parte(p.indice));
  html = html.replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (!(k in p.vars)) throw new Error(`${p.plantilla}: falta la variable ${k}`);
    return p.vars[k];
  });
  if (!html.includes('<!--GRABADO-->') || !html.includes('<!--PERFORACION-->')) throw new Error(`${p.plantilla}: faltan marcadores del sello`);
  html = html.replace('<!--GRABADO-->', grabado).replace('<!--PERFORACION-->', agujeros);
  html = html.replace(/<!--LOTE:(\d+)(?::([a-z0-9 _-]+))?-->/g, (_, id, clase) => {
    const l = LOTES.find((x) => x.id === id);
    if (!l) throw new Error(`no existe el lote ${id}`);
    return selloLote(l, { clase: clase || '' });
  });
  html = html.replace(/<!--QR-->/g, () => qrMuestra());
  if (/<!--(INCLUIR|INDICE|GRABADO|PERFORACION|LOTE|QR)/.test(html) || /\{\{\w+\}\}/.test(html)) throw new Error(`${p.plantilla}: quedaron marcadores sin resolver`);
  const destino = join(raiz, p.salida);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, html);
  console.log(p.salida, html.length, 'bytes');
}
