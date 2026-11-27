// Lotes de demostración de Gloz Coffee.
// Fincas y productores son FICTICIOS. Regiones, altitudes y procesos salen de la investigación de la fase 1.
export const LOTES = [
  {
    id: '01', proceso: 'Honey amarillo', finca: 'Quebrada Fría', lugar: 'Santa María de Dota', region: 'TARRAZÚ · DOTA',
    altitud: 1850, variedad: 'Catuaí', notas: 'durazno, panela y flor de naranjo', notasEn: 'peach, panela and orange blossom',
    tueste: 'Filtro, claro-medio', metodo: 'Chemex o V60', banda: '--p-amarillo', tinta: '--aereo',
  },
  {
    id: '02', proceso: 'Natural', finca: 'Los Cipreses', lugar: 'San Marcos de Tarrazú', region: 'TARRAZÚ · SAN MARCOS',
    altitud: 1720, variedad: 'Caturra', notas: 'fresa, cacao y vino tinto', notasEn: 'strawberry, cacao and red wine',
    tueste: 'Chorreador y espresso, medio', metodo: 'Chorreador o espresso', banda: '--p-natural', tinta: '--p-natural',
  },
  {
    id: '03', proceso: 'Anaeróbico', finca: 'La Cumbrera', lugar: 'San Pablo de León Cortés', region: 'LEÓN CORTÉS',
    altitud: 1960, variedad: 'Geisha', notas: 'jazmín, mandarina y miel', notasEn: 'jasmine, mandarin and honey',
    tueste: 'Filtro, claro', metodo: 'V60 o Kalita', banda: '--p-anaerobico', tinta: '--p-anaerobico',
  },
];

const miles = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// Sello de un lote (480 x 600). Reutiliza el grabado de la portada con <use href="#grabado">
// y la máscara del dentado #dentado-sello, así que la página debe incluir la portada.
export const selloLote = (l, { clase = '' } = {}) => `<svg class="sello__svg ${clase}" viewBox="0 0 480 600" role="img" aria-label="Sello del lote ${l.id}, ${l.proceso.toLowerCase()}, finca ${l.finca}, ${miles(l.altitud)} metros" style="--grabado:var(${l.tinta})">
  <rect class="sello__papel" width="480" height="600" mask="url(#dentado-sello)"/>
  <rect class="sello__marco" x="22" y="22" width="436" height="556" stroke-width="1.6"/>
  <rect class="sello__marco" x="28" y="28" width="424" height="544" stroke-width=".6"/>
  <text class="sello__marca" x="240" y="74" text-anchor="middle">GLOZ COFFEE</text>
  <text class="sello__sub" x="240" y="96" text-anchor="middle">CAFÉ DE MICROLOTE · COSTA RICA</text>
  <use href="#grabado"/>
  <g class="grab-cota" transform="translate(40 110)"><path d="M167 140v-12" stroke-width="0.7"/><circle cx="167" cy="146" r="1.8"/><text x="171" y="132">${miles(l.altitud)}</text></g>
  <rect class="sello__marco" x="40" y="110" width="400" height="300" stroke-width=".9"/>
  <rect x="40" y="416" width="400" height="8" style="fill:var(${l.banda})"/>
  <text class="sello__dato" x="44" y="462">${l.region}</text>
  <text class="sello__dato" x="44" y="484">LOTE ${l.id}</text>
  <text class="sello__dato" x="44" y="506">${l.proceso.toUpperCase()}</text>
  <text class="sello__dato" x="44" y="528">COSECHA 2026/27</text>
  <text class="sello__valor" x="438" y="532" text-anchor="end">${l.altitud}</text>
  <text class="sello__unidad" x="436" y="556" text-anchor="end">MSNM</text>
</svg>`;

// QR DE MUESTRA: patrón con las tres esquinas de un QR, pero no codifica nada.
export const qrMuestra = (semilla = 7) => {
  const N = 25;
  let s = semilla;
  const azar = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const m = Array.from({ length: N }, () => Array(N).fill(false));
  const esquina = (x0, y0) => {
    for (let y = -1; y <= 7; y++) for (let x = -1; x <= 7; x++) {
      const X = x0 + x, Y = y0 + y;
      if (X < 0 || Y < 0 || X >= N || Y >= N) continue;
      const borde = x === 0 || x === 6 || y === 0 || y === 6;
      const centro = x >= 2 && x <= 4 && y >= 2 && y <= 4;
      m[Y][X] = x >= 0 && x <= 6 && y >= 0 && y <= 6 && (borde || centro);
      m[Y][X] = m[Y][X] ? 1 : 2; // 2 = reservado en blanco
    }
  };
  esquina(0, 0); esquina(N - 7, 0); esquina(0, N - 7);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    if (m[y][x] === 1 || m[y][x] === 2) continue;
    m[y][x] = y === 6 || x === 6 ? ((x + y) % 2 === 0 ? 1 : 0) : (azar() > 0.52 ? 1 : 0);
  }
  let d = '';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (m[y][x] === 1) d += `M${x} ${y}h1v1h-1z`;
  return `<svg class="qr" viewBox="-2 -2 29 29" role="img" aria-label="Código QR de muestra, no lleva a ninguna página"><rect x="-2" y="-2" width="29" height="29" fill="#EDE3CC"/><path d="${d}" fill="currentColor"/></svg>`;
};
