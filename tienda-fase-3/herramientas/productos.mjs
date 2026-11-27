// Catálogo de la tienda de Gloz Coffee. Es la única fuente de precios, nombres y opciones:
// de aquí salen las dos páginas (español e inglés) y el catálogo que usa el carrito.
//
// TODO ES DE EJEMPLO: fincas, productores, lotes y precios son ficticios.
// Regiones, altitudes, procesos y el rango de precio (₡4.000 a ₡5.500 por 100 g)
// salen de la investigación de la fase 1.

// WhatsApp de Gloz Studio (studiogloz.com, leído el 27 nov 2026): solo dígitos, con el 506 de Costa Rica.
export const WHATSAPP = '50662652841';

// Colones por dólar, solo para mostrar un precio aproximado al turista. Actualízalo antes de publicar.
export const TIPO_CAMBIO = 505;

// Molienda: se elige en cada café.
export const MOLIENDAS = [
  { id: 'grano', es: 'Grano entero', en: 'Whole bean' },
  { id: 'chorreador', es: 'Molido para chorreador', en: 'Ground for chorreador' },
  { id: 'filtro', es: 'Molido para filtro (V60, Chemex)', en: 'Ground for pour-over (V60, Chemex)' },
  { id: 'espresso', es: 'Molido para espresso', en: 'Ground for espresso' },
];

// Los tres lotes de la fase 2 (mismas fincas, alturas, procesos y notas).
export const LOTES = [
  {
    id: '01', finca: 'Quebrada Fría', lugar: 'Santa María de Dota', region: 'TARRAZÚ · DOTA', altitud: 1850,
    variedad: 'Catuaí',
    proceso: { es: 'Honey amarillo', en: 'Yellow honey' },
    notas: { es: 'durazno, panela y flor de naranjo', en: 'peach, panela and orange blossom' },
    tueste: { es: 'Filtro, claro-medio', en: 'Filter, light-medium' },
    banda: '--p-amarillo', bandaTexto: '--correo', tinta: '--aereo',
  },
  {
    id: '02', finca: 'Los Cipreses', lugar: 'San Marcos de Tarrazú', region: 'TARRAZÚ · SAN MARCOS', altitud: 1720,
    variedad: 'Caturra',
    proceso: { es: 'Natural', en: 'Natural' },
    notas: { es: 'fresa, cacao y vino tinto', en: 'strawberry, cacao and red wine' },
    tueste: { es: 'Chorreador y espresso, medio', en: 'Chorreador and espresso, medium' },
    banda: '--p-natural', bandaTexto: '--papel-luz', tinta: '--p-natural',
  },
  {
    id: '03', finca: 'La Cumbrera', lugar: 'San Pablo de León Cortés', region: 'LEÓN CORTÉS', altitud: 1960,
    variedad: 'Geisha',
    proceso: { es: 'Anaeróbico', en: 'Anaerobic' },
    notas: { es: 'jazmín, mandarina y miel', en: 'jasmine, mandarin and honey' },
    tueste: { es: 'Filtro, claro', en: 'Filter, light' },
    banda: '--p-anaerobico', bandaTexto: '--papel-luz', tinta: '--p-anaerobico',
  },
];

const lote = (id) => LOTES.find((l) => l.id === id);

// Precios de ejemplo, en colones.
// banda: color de la base de la bolsa (o del objeto); pinta el botón del carrito y la línea del pedido.
// bandaTexto: color de la letra sobre esa banda, con contraste AA.
export const PRODUCTOS = [
  {
    id: 'lote-01', tipo: 'cafe', lote: lote('01'), molienda: true,
    nombre: { es: 'Quebrada Fría', en: 'Quebrada Fría' },
    opciones: [
      { id: '250', gramos: 250, precio: 12500 },
      { id: '125', gramos: 125, precio: 6900 },
    ],
  },
  {
    id: 'lote-02', tipo: 'cafe', lote: lote('02'), molienda: true,
    nombre: { es: 'Los Cipreses', en: 'Los Cipreses' },
    opciones: [
      { id: '250', gramos: 250, precio: 11500 },
      { id: '125', gramos: 125, precio: 6300 },
    ],
  },
  {
    id: 'lote-03', tipo: 'cafe', lote: lote('03'), molienda: true,
    nombre: { es: 'La Cumbrera', en: 'La Cumbrera' },
    opciones: [
      { id: '250', gramos: 250, precio: 13750 },
      { id: '125', gramos: 125, precio: 7500 },
    ],
  },
  {
    id: 'chorreador', tipo: 'equipo', molienda: false,
    banda: '--cereza-madura', bandaTexto: '--papel-luz', // la taza roja
    nombre: { es: 'Chorreador de madera con bolsa de tela', en: 'Wooden chorreador with cloth filter' },
    descripcion: {
      es: 'Soporte de pino y una bolsa de tela de algodón. Para una a tres tazas.',
      en: 'Pine stand and a cotton cloth filter. Makes one to three cups.',
    },
    opciones: [{ id: 'unico', precio: 12000 }],
  },
  {
    id: 'bolsas-tela', tipo: 'equipo', molienda: false,
    banda: '--honey', bandaTexto: '--correo', // la madera del chorreador
    nombre: { es: 'Bolsas de tela de repuesto', en: 'Spare cloth filters' },
    descripcion: {
      es: 'Dos bolsas de algodón con su aro de alambre. Se lavan solo con agua.',
      en: 'Two cotton filters on a wire ring. Rinse them with water only.',
    },
    opciones: [{ id: 'par', unidades: 2, precio: 3500 }],
  },
  {
    id: 'caja-viajeros', tipo: 'regalo', molienda: true,
    banda: '--aereo', bandaTexto: '--papel-luz', // la base azul de la caja
    nombre: { es: 'Caja para viajeros', en: 'Travelers’ gift box' },
    descripcion: {
      es: 'El lote 01 y el lote 03 en bolsas de 125 g, con una postal para escribir. En español e inglés.',
      en: 'Lot 01 and lot 03 in 125 g bags, with a postcard to write on. In Spanish and English.',
    },
    opciones: [{ id: 'caja', precio: 16500 }],
  },
];
