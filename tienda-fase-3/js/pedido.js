/* Gloz Coffee · Armado del pedido para WhatsApp
   Lo usan dos lados: la página (js/tienda.js) y el script que la genera (herramientas/armar.mjs),
   que arma con esto el enlace de «Comprar» que funciona aun sin JavaScript.
   Aquí vive el texto del mensaje en español e inglés. */
(function (raiz) {
  'use strict';

  // Separador de miles: punto en español (₡12.500), coma en inglés (₡12,500)
  const miles = (n, lang) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : '.');

  const colones = (n, lang) => `₡${miles(n, lang)}`;
  const dolares = (n, lang, tc) => `US$${miles(n / tc, lang)}`;

  const TEXTOS = {
    es: {
      saludo: 'Hola Gloz Coffee, quiero comprar:',
      total: 'Total',
      aprox: 'aprox.',
      nota: 'Nota',
      cierre: '¿Me confirman el envío y la forma de pago?',
    },
    en: {
      saludo: 'Hi Gloz Coffee, I would like to buy:',
      total: 'Total',
      aprox: 'approx.',
      nota: 'Note',
      cierre: 'Could you confirm shipping and payment?',
    },
  };

  // lineas: [{ cantidad, nombre, detalle, subtotal }]
  const mensaje = (lineas, { lang = 'es', tc, nota = '' } = {}) => {
    const t = TEXTOS[lang] || TEXTOS.es;
    const total = lineas.reduce((s, l) => s + l.subtotal, 0);
    const renglones = [t.saludo];
    lineas.forEach((l) => {
      const detalle = l.detalle ? ` (${l.detalle})` : '';
      renglones.push(`- ${l.cantidad} × ${l.nombre}${detalle}: ${colones(l.subtotal, lang)}`);
    });
    renglones.push(`${t.total}: ${colones(total, lang)} (${t.aprox} ${dolares(total, lang, tc)})`);
    const limpia = String(nota || '').trim().slice(0, 400);
    if (limpia) renglones.push(`${t.nota}: ${limpia}`);
    renglones.push(t.cierre);
    return renglones.join('\n');
  };

  const enlace = (numero, texto) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

  const api = { miles, colones, dolares, mensaje, enlace };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else raiz.GlozPedido = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
