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
      nombre: 'Nombre',
      direccion: 'Dirección de entrega',
      comentario: 'Comentario',
      cierre: '¿Me confirman el envío y la forma de pago?',
    },
    en: {
      saludo: 'Hi Gloz Coffee, I would like to buy:',
      total: 'Total',
      aprox: 'approx.',
      nombre: 'Name',
      direccion: 'Delivery address',
      comentario: 'Comment',
      cierre: 'Could you confirm shipping and payment?',
    },
  };

  // Límite de cada dato de envío (igual al maxlength de los campos del panel)
  const LARGO = { nombre: 80, direccion: 300, comentario: 400 };
  // Un renglón por dato: los saltos de línea que escriba la persona se vuelven comas
  const limpiar = (v, max) => String(v || '').replace(/\s*\n+\s*/g, ', ').replace(/\s+/g, ' ').trim().slice(0, max);

  // lineas: [{ cantidad, nombre, detalle, subtotal }]
  // envio (opcional): { nombre, direccion, comentario }
  const mensaje = (lineas, { lang = 'es', tc, envio = {} } = {}) => {
    const t = TEXTOS[lang] || TEXTOS.es;
    const total = lineas.reduce((s, l) => s + l.subtotal, 0);
    const renglones = [t.saludo];
    lineas.forEach((l) => {
      const detalle = l.detalle ? ` (${l.detalle})` : '';
      renglones.push(`- ${l.cantidad} × ${l.nombre}${detalle}: ${colones(l.subtotal, lang)}`);
    });
    renglones.push(`${t.total}: ${colones(total, lang)} (${t.aprox} ${dolares(total, lang, tc)})`);
    const datos = Object.keys(LARGO)
      .map((k) => [k, limpiar(envio[k], LARGO[k])])
      .filter(([, v]) => v)
      .map(([k, v]) => `${t[k]}: ${v}`);
    if (datos.length) renglones.push('', ...datos, '');
    renglones.push(t.cierre);
    return renglones.join('\n');
  };

  const enlace = (numero, texto) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

  const api = { miles, colones, dolares, mensaje, enlace };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else raiz.GlozPedido = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
