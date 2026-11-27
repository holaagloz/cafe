// Arma la tienda: index.html (español), en/index.html (inglés) y las texturas de img/.
// Uso, desde la carpeta tienda-fase-3:  node herramientas/armar.mjs
//
// Qué editar:
//   precios, productos, WhatsApp y tipo de cambio -> herramientas/productos.mjs
//   textos de la página                             -> herramientas/textos.mjs
//   mensaje de WhatsApp                             -> js/pedido.js
//   estructura de las secciones                     -> herramientas/pagina.mjs
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { PRODUCTOS, LOTES, MOLIENDAS, WHATSAPP, TIPO_CAMBIO } from './productos.mjs';
import { TEXTOS } from './textos.mjs';
import { pagina } from './pagina.mjs';
import { texturaGranos, texturaVeta } from './dibujos.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..');
const P = createRequire(import.meta.url)('../js/pedido.js');
const logoStudio = readFileSync(join(raiz, 'img/logo-gloz-studio.svg'), 'utf8').replace(' xmlns="http://www.w3.org/2000/svg"', '');

// Dirección pública del sitio, con / al final (ej. https://usuario.github.io/gloz-coffee/).
// En GitHub Pages la pone sola el flujo .github/workflows/pages.yml (variable SITIO_URL).
// Si queda vacía, la imagen para compartir usa una ruta relativa.
const sitioDeEntorno = (process.env.SITIO_URL || '').trim();
const SITIO_URL = sitioDeEntorno ? sitioDeEntorno.replace(/\/*$/, '/') : '';

// Súbelo cada vez que cambies CSS o JS, para que el navegador no use la versión vieja.
const VERSION = '20261127r';

const primeraMinuscula = (s) => s.charAt(0).toLowerCase() + s.slice(1);

// Texto de detalle de una opción, sin la molienda: «lote 01, 250 g»
const detalleOpcion = (p, o, lang) => {
  const t = TEXTOS[lang].producto;
  if (p.tipo === 'cafe') return `${t.lote.toLowerCase()} ${p.lote.id}, ${o.gramos} g`;
  if (o.unidades) return `${o.unidades} ${lang === 'en' ? 'filters' : 'bolsas'}`;
  return '';
};

// Catálogo que lee el carrito en la página (todo ya traducido al idioma de la página)
const catalogoDe = (lang) => {
  const t = TEXTOS[lang];
  return {
    lang,
    whatsapp: WHATSAPP,
    tc: TIPO_CAMBIO,
    moliendas: Object.fromEntries(MOLIENDAS.map((m) => [m.id, primeraMinuscula(m[lang])])),
    productos: Object.fromEntries(PRODUCTOS.map((p) => [p.id, {
      nombre: p.nombre[lang],
      molienda: p.molienda,
      banda: (p.lote || p).banda || '--honey',
      opciones: Object.fromEntries(p.opciones.map((o) => [o.id, {
        precio: o.precio,
        etiqueta: o.gramos ? `${o.gramos} g` : '',
        detalle: detalleOpcion(p, o, lang),
      }])),
    }])),
    textos: {
      quitar: t.boleta.quitar,
      menos: t.producto.menos,
      mas: t.producto.mas,
      cantidad: t.producto.cantidad,
      aprox: t.producto.aprox,
      articulos: t.boleta.articulos,
      agregado: t.boleta.agregado,
    },
  };
};

for (const lang of ['es', 'en']) {
  const t = TEXTOS[lang];
  const catalogo = catalogoDe(lang);
  // Enlace de «Comprar» sin JavaScript: 1 unidad, primera presentación, grano entero
  const enlaceInicial = (p) => {
    const o = p.opciones[0];
    const c = catalogo.productos[p.id];
    const detalle = [c.opciones[o.id].detalle, p.molienda ? catalogo.moliendas.grano : ''].filter(Boolean).join(', ');
    return P.enlace(WHATSAPP, P.mensaje([{ cantidad: 1, nombre: c.nombre, detalle, subtotal: o.precio }], { lang, tc: TIPO_CAMBIO }));
  };
  const html = pagina({
    t, lang,
    raiz: lang === 'en' ? '../' : '',
    // Con el archivo explícito: abierta con doble clic, una carpeta muestra su listado de archivos
    otra: lang === 'en' ? { href: '../index.html', lang: 'es' } : { href: 'en/index.html', lang: 'en' },
    sitioUrl: SITIO_URL,
    version: VERSION,
    productos: PRODUCTOS, lotes: LOTES, moliendas: MOLIENDAS,
    catalogo, enlaceInicial, P, logoStudio,
  });
  const destino = join(raiz, lang === 'en' ? 'en/index.html' : 'index.html');
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, html);
  console.log(lang === 'en' ? 'en/index.html' : 'index.html', html.length, 'bytes');
}

// Texturas y favicon
mkdirSync(join(raiz, 'img'), { recursive: true });
writeFileSync(join(raiz, 'img/granos.svg'), texturaGranos());
writeFileSync(join(raiz, 'img/veta.svg'), texturaVeta());
writeFileSync(join(raiz, 'img/favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="6" fill="#2B4592"/><path d="M6 44 16 34 21 38 30 22 37 34 41 30 47 37H58" fill="none" stroke="#DDA04F" stroke-width="4" stroke-linejoin="miter"/></svg>`);
console.log('img/granos.svg, img/veta.svg, img/favicon.svg');
