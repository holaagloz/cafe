// Dibujos de la tienda, todos en código y en grabado de línea: el tono sale de juntar más líneas.
// El grabado de la cordillera, el sello del lote y el matasellos vienen de la fase 2
// (identidad-fase-2/herramientas), copiados aquí para que esta carpeta se publique sola.

const r1 = (n) => Math.round(n * 10) / 10;
const miles = (n, lang = 'es') => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : '.');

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

const trazo = (fn, x0, x1, paso) => {
  let d = '';
  for (let x = x0; x <= x1; x += paso) d += `${d ? 'L' : 'M'}${r1(x)} ${r1(fn(x))}`;
  return d;
};

// ---------------------------------------------------------------------------
// 1. Grabado de la cordillera para el sello del lote (fase 2, sin cambios de forma)
export const grabado = () => {
  const W = 400, H = 300, STEP = 5;
  const layers = [
    { id: 'c0', prof: (x) => 132 + wobble(x, 1.3, 16), base: 150, gap: 5.6, w: 0.38, n: 22, taper: 0.8 },
    { id: 'c1', prof: (x) => 164 + wobble(x, 4.2, 20), base: 180, gap: 4.5, w: 0.5, n: 26, taper: 0.8 },
    { id: 'c2', main: true, prof: spline([[-10, 236], [40, 216], [73, 198], [100, 210], [128, 186], [167, 146], [200, 184], [213, 194], [240, 182], [262, 196], [290, 212], [340, 220], [410, 228]]), base: 215, gap: 3.0, w: 0.78, n: 34, taper: 0.85 },
    { id: 'c3', front: true, prof: (x) => 258 + wobble(x, 7.7, 8) + (x - 140) * (x - 140) * 0.0002, base: 262, gap: 4.2, w: 0.7, n: 12, taper: -0.9 },
  ];
  let defs = '', body = '';
  defs += `<mask id="cielo-m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/><circle cx="104" cy="66" r="21" fill="#000"/><ellipse cx="250" cy="104" rx="96" ry="5" fill="#000"/><ellipse cx="120" cy="126" rx="70" ry="3.5" fill="#000"/><ellipse cx="60" cy="150" rx="70" ry="4" fill="#000"/></mask>`;
  let sky = '';
  for (let y = 8; y < 170; y += 3.9) sky += `<path d="M0 ${r1(y)}H${W}" stroke-width="${r1(0.16 + (y / 170) * 0.2)}"/>`;
  body += `<g mask="url(#cielo-m)">${sky}</g><circle cx="104" cy="66" r="14" fill="none" stroke-width="0.7"/>`;
  for (const L of layers) {
    const top = trazo(L.prof, -STEP, W + STEP, STEP);
    const region = `${top}L${W + STEP} ${H + 10}L${-STEP} ${H + 10}Z`;
    defs += `<clipPath id="${L.id}-r"><path d="${region}"/></clipPath>`;
    body += `<path fill="#EDE3CC" stroke="none" d="${region}"/>`;
    let g = '';
    for (let k = 1; k <= L.n; k++) {
      const t = k / L.n;
      const fn = (x) => L.base + (L.prof(x) - L.base) * (1 - t * 0.72) + k * L.gap;
      g += `<path d="${trazo(fn, -STEP, W + STEP, STEP)}" stroke-width="${r1(Math.max(0.18, L.w * (1 - t * L.taper)))}"${L.front ? ' stroke-dasharray="1.4 2.3"' : ''}/>`;
    }
    body += `<g clip-path="url(#${L.id}-r)">${g}</g><path d="${top}" stroke-width="${L.main ? 1.9 : 0.9}"/>`;
  }
  return `<svg id="grabado" fill="none" stroke="currentColor" x="40" y="110" width="400" height="300" viewBox="0 0 ${W} ${H}"><defs>${defs}</defs>${body}</svg>`;
};

// Dentado del sello: agujeros sobre las cuatro orillas (480 x 600)
const perforacion = () => {
  const R = 9, PASO = 24;
  let a = '';
  for (let x = PASO / 2; x < 480; x += PASO) a += `<circle cx="${x}" cy="0" r="${R}"/><circle cx="${x}" cy="600" r="${R}"/>`;
  for (let y = PASO / 2; y < 600; y += PASO) a += `<circle cx="0" cy="${y}" r="${R}"/><circle cx="480" cy="${y}" r="${R}"/>`;
  return `<g fill="#000">${a}</g>`;
};

// ---------------------------------------------------------------------------
// 2. Sello de un lote (480 x 600). Usa #grabado y #dentado-sello del sprite.
export const selloLote = (l, lang) => {
  const aria = lang === 'en'
    ? `Lot ${l.id} stamp: ${l.proceso.en.toLowerCase()}, ${l.finca} farm, ${miles(l.altitud, 'en')} meters`
    : `Sello del lote ${l.id}: ${l.proceso.es.toLowerCase()}, finca ${l.finca}, ${miles(l.altitud)} metros`;
  return `<svg class="sello__svg" viewBox="0 0 480 600" role="img" aria-label="${aria}" style="--grabado:var(${l.tinta})">
  <rect class="sello__papel" width="480" height="600" mask="url(#dentado-sello)"/>
  <rect class="sello__marco" x="22" y="22" width="436" height="556" stroke-width="1.6"/>
  <rect class="sello__marco" x="28" y="28" width="424" height="544" stroke-width=".6"/>
  <text class="sello__marca" x="240" y="74" text-anchor="middle">GLOZ COFFEE</text>
  <text class="sello__sub" x="240" y="96" text-anchor="middle">CAFÉ DE MICROLOTE · COSTA RICA</text>
  <use href="#grabado"/>
  <rect class="sello__marco" x="40" y="110" width="400" height="300" stroke-width=".9"/>
  <rect x="40" y="416" width="400" height="8" style="fill:var(${l.banda})"/>
  <text class="sello__dato" x="44" y="462">${l.region}</text>
  <text class="sello__dato" x="44" y="484">LOTE ${l.id}</text>
  <text class="sello__dato" x="44" y="506">${l.proceso.es.toUpperCase()}</text>
  <text class="sello__dato" x="44" y="528">COSECHA 2026/27</text>
  <text class="sello__valor" x="438" y="532" text-anchor="end">${l.altitud}</text>
  <text class="sello__unidad" x="436" y="556" text-anchor="end">MSNM</text>
</svg>`;
};

// ---------------------------------------------------------------------------
// 3. Piezas compartidas: símbolo, sello redondo, matasellos, dentado y grabado
export const sprite = () => `<svg class="sprite" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <filter id="tinta-rugosa" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="ruido"/>
      <feDisplacementMap in="SourceGraphic" in2="ruido" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="movido"/>
      <feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="3" result="manchas"/>
      <feColorMatrix in="manchas" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.1" result="tapa"/>
      <feComposite in="movido" in2="tapa" operator="in"/>
    </filter>
    <mask id="dentado-sello" maskUnits="userSpaceOnUse" x="0" y="0" width="480" height="600"><rect width="480" height="600" fill="#fff"/>${perforacion()}</mask>
    ${grabado()}
    <symbol id="sim-via" viewBox="0 0 124 60"><path d="M4 50 24 30 34 38 52 10 66 32 74 25 86 37H120" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linejoin="miter"/></symbol>
    <symbol id="sello-redondo" viewBox="0 0 120 120"><defs><path id="sr-arco" d="M14 60a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><g fill="none" stroke="currentColor"><circle cx="60" cy="60" r="57" stroke-width="4" stroke-linecap="round" stroke-dasharray=".01 6.27"/><circle cx="60" cy="60" r="51" stroke-width="1.4"/><circle cx="60" cy="60" r="35" stroke-width=".8"/><path d="M33 67 44 56 49 60 58 45 65 57 69 53 75 60H90" stroke-width="2.4"/></g><text class="sr-texto" fill="currentColor" font-family="Castoro Titling, Castoro, serif" font-size="10.5" letter-spacing="2"><textPath href="#sr-arco" textLength="284" lengthAdjust="spacing">GLOZ COFFEE · COSTA RICA · 1850 MSNM ·</textPath></text></symbol>
    <symbol id="matasellos" viewBox="0 0 270 150" overflow="visible">
      <defs><path id="mt-arco" d="M22 75a53 53 0 1 1 106 0a53 53 0 1 1-106 0"/></defs>
      <g filter="url(#tinta-rugosa)">
        <g fill="none" stroke="currentColor">
          <circle cx="75" cy="75" r="62" stroke-width="2.6"/>
          <circle cx="75" cy="75" r="44" stroke-width="1.3"/>
          <path d="M44 79h62" stroke-width="1"/>
          <path d="M150 41q14-9 28 0t28 0 28 0 28 0M150 58q14-9 28 0t28 0 28 0 28 0M150 75q14-9 28 0t28 0 28 0 28 0M150 92q14-9 28 0t28 0 28 0 28 0M150 109q14-9 28 0t28 0 28 0 28 0" stroke-width="2.4"/>
        </g>
        <g fill="currentColor" font-family="Archivo, sans-serif" font-stretch="78%" font-weight="600">
          <text font-size="11.5" letter-spacing="1.6"><textPath href="#mt-arco" textLength="326" lengthAdjust="spacing">TARRAZÚ · LOS SANTOS · COSTA RICA ·</textPath></text>
          <text x="75" y="72" text-anchor="middle" font-size="17" letter-spacing="1.5">27 XI 26</text>
          <text x="75" y="96" text-anchor="middle" font-size="12" letter-spacing="2.4">PEDIDO</text>
        </g>
      </g>
    </symbol>
    <symbol id="flecha" viewBox="0 0 20 20"><path d="M2 10h15M12 4.5 17.5 10 12 15.5" fill="none" stroke="currentColor" stroke-width="1.8"/></symbol>
    <symbol id="flecha-abajo" viewBox="0 0 20 20"><path d="M10 2v15M4.5 12 10 17.5 15.5 12" fill="none" stroke="currentColor" stroke-width="1.8"/></symbol>
    <symbol id="ico-boleta" viewBox="0 0 24 24"><path d="M5 3.5h14v17l-2.33-1.5-2.34 1.5L12 19l-2.33 1.5L7.33 19 5 20.5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 8h7M8.5 11.5h7M8.5 15h4" fill="none" stroke="currentColor" stroke-width="1.6"/></symbol>
    <symbol id="ico-whatsapp" viewBox="0 0 24 24"><path d="M4 20l1.2-3.9A8 8 0 1 1 8.3 19z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.3 0 .5-.1.7l-.5.6c.6 1.2 1.5 2 2.7 2.6l.6-.6c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.6v.5c0 .4-.2.7-.6.9-.6.3-1.6.4-3-.2-1.7-.8-3.2-2.3-4-4-.6-1.3-.4-2.4-.2-2.9z" fill="currentColor"/></symbol>
    <symbol id="ico-carrito" viewBox="0 0 24 24"><path d="M3 4h2.6l2.2 11h9.9l1.9-8H6.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="9.4" cy="19.2" r="1.4" fill="currentColor"/><circle cx="16.6" cy="19.2" r="1.4" fill="currentColor"/></symbol>
    <symbol id="ico-girar" viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 0 1 13-5.1M19.5 12a7.5 7.5 0 0 1-13 5.1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M18 3.2v4.2h-4.2M6 20.8v-4.2h4.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-cerrar"viewBox="0 0 20 20"><path d="M4 4l12 12M16 4 4 16" fill="none" stroke="currentColor" stroke-width="1.8"/></symbol>
    <symbol id="ico-menos" viewBox="0 0 20 20"><path d="M4 10h12" fill="none" stroke="currentColor" stroke-width="1.8"/></symbol>
    <symbol id="ico-mas" viewBox="0 0 20 20"><path d="M4 10h12M10 4v12" fill="none" stroke="currentColor" stroke-width="1.8"/></symbol>
  </defs>
</svg>`;

// ---------------------------------------------------------------------------
// 4. El chorreador: soporte de pino, bolsa de tela manchada por densidad de trama y taza roja de peltre.
// viewBox 420 x 580. `id` hace únicos los recortes; `paso` fija el estado inicial (1 a 5; 4 = chorreando).
export const chorreador = ({ id, paso = 4, aria = '' }) => {
  const clip = `ch-bolsa-${id}`;
  const vetaLinea = (x0a, x0b, x1a, x1b, k, n, seed) => {
    // líneas a lo largo de una pata, de abajo (y=532) a arriba (y=60)
    let g = '';
    for (let i = 1; i <= n; i++) {
      const f = i / (n + 1);
      const bx = x0a + (x0b - x0a) * f, tx = x1a + (x1b - x1a) * f;
      const mx = (bx + tx) / 2 + Math.sin(seed + i * 1.7) * 2.2;
      g += `<path d="M${r1(bx)} 530Q${r1(mx)} 296 ${r1(tx)} 62" stroke-width="${r1(0.5 + (i % 2) * 0.25)}"/>`;
    }
    return g;
  };
  const vetaTabla = (x0, x1, ys, seed) => ys.map((y, i) => `<path d="${trazo((x) => y + Math.sin(x * 0.045 + seed + i) * 1.1 + Math.sin(x * 0.11 + i * 2) * 0.5, x0, x1, 6)}" stroke-width="${i % 2 ? 0.55 : 0.8}"/>`).join('');

  // Mancha del café en la tela: más abajo, líneas más juntas y más gruesas
  let mancha = '';
  for (let y = 128, i = 0; y < 374; i++) {
    const t = (y - 128) / 246;
    const w = r1(0.35 + t * 0.95);
    mancha += `<path d="M128 ${r1(y)}Q210 ${r1(y + Math.sin(i * 1.3) * 2.2)} 292 ${r1(y)}" stroke-width="${w}"/>`;
    y += 5.6 - 3.9 * Math.pow(t, 0.8);
  }

  // Sombreado de la taza: trama vertical más densa hacia los bordes
  let tramaTaza = '';
  for (let x = 155; x <= 172; x += 2.6) tramaTaza += `<path d="M${r1(x)} 437V${r1(526 - (x - 155) * 0.4)}" stroke-width="${r1(0.95 - (x - 155) * 0.035)}"/>`;
  for (let x = 265; x >= 244; x -= 2.4) tramaTaza += `<path d="M${r1(x)} 437V${r1(526 - (265 - x) * 0.3)}" stroke-width="${r1(1.05 - (265 - x) * 0.035)}"/>`;

  return `<svg class="chorreador" viewBox="0 0 420 580" data-paso="${paso}"${aria ? ` role="img" aria-label="${aria}"` : ' aria-hidden="true" focusable="false"'}>
  <defs><clipPath id="${clip}"><path d="M146 76C142 160 156 262 198 352Q210 370 222 352C264 262 278 160 274 76Z"/></clipPath>
  <clipPath id="${clip}-pi"><path d="M38 534h26L124 58h-22Z"/></clipPath><clipPath id="${clip}-pd"><path d="M356 534h26L318 58h-22Z"/></clipPath></defs>
  <path class="ch-chorro" d="M210 -30V48"/>
  <g class="ch-madera">
    <path d="M38 534h26L124 58h-22Z"/><path d="M356 534h26L318 58h-22Z"/>
  </g>
  <g class="ch-veta"><g clip-path="url(#${clip}-pi)">${vetaLinea(38, 64, 102, 124, 0, 3, 1)}</g><g clip-path="url(#${clip}-pd)">${vetaLinea(356, 382, 296, 318, 0, 3, 4)}</g></g>
  <g class="ch-tela">
    <path class="ch-tela__cuerpo" d="M146 76C142 160 156 262 198 352Q210 370 222 352C264 262 278 160 274 76Z"/>
    <g class="ch-mancha" clip-path="url(#${clip})">${mancha}<path class="ch-mancha__borde" d="M136 132C166 120 186 138 210 127S252 119 286 131"/></g>
    <g class="ch-pliegues"><path d="M178 84C173 170 185 270 204 344"/><path d="M244 84C249 170 237 270 216 344"/><path d="M210 82V356"/></g>
  </g>
  <g class="ch-madera">
    <path d="M96 58h228l-10-14H106Z" class="ch-madera__cara"/><path d="M96 58h228v22H96Z"/>
    <path d="M26 540h368l-12-14H38Z" class="ch-madera__cara"/><path d="M26 540h368v30H26Z"/>
  </g>
  <g class="ch-veta">${vetaTabla(98, 322, [64, 69.5, 75], 0.4)}${vetaTabla(28, 392, [546, 551.5, 557, 563.5], 2.1)}<ellipse cx="318" cy="555" rx="11" ry="3.6" stroke-width=".7"/><ellipse cx="318" cy="555" rx="5" ry="1.6" stroke-width=".6"/></g>
  <g class="ch-aro">
    <path class="ch-asa" d="M276 49C292 49 300 41 312 39C321 38 325 44 318 48"/>
    <ellipse class="ch-boca" cx="210" cy="50" rx="68" ry="9"/>
    <ellipse class="ch-hueco" cx="210" cy="50.5" rx="57" ry="5.4"/>
    <ellipse class="ch-molido" cx="210" cy="51" rx="52" ry="4.2"/>
    <path class="ch-pliegues" d="M160 45l4 8M188 42l2 9M232 42l-2 9M260 45l-4 8"/>
  </g>
  <path class="ch-hilo" d="M210 371V431"/>
  <g class="ch-taza">
    <path class="ch-taza__asa-borde" d="M266 452C302 452 306 508 266 510"/>
    <path class="ch-taza__asa" d="M266 452C302 452 306 508 266 510"/>
    <path class="ch-taza__cuerpo" d="M152 428V518Q152 532 166 532H254Q268 532 268 518V428Z"/>
    <g class="ch-taza__trama">${tramaTaza}</g>
    <path class="ch-taza__brillo" d="M184 444V512"/><path class="ch-taza__brillo ch-taza__brillo--fino" d="M193 448V474"/>
    <ellipse class="ch-taza__boca" cx="210" cy="428" rx="58" ry="10"/>
    <ellipse class="ch-cafe" cx="210" cy="430.5" rx="50" ry="6.4"/>
  </g>
  <g class="ch-vapor"><path d="M188 414c-9-10 7-17-2-29s6-17 0-26"/><path d="M233 416c9-10-6-18 2-30"/></g>
  <path class="ch-gota" d="M210 371c-3 5-5 8-5 11a5 5 0 0 0 10 0c0-3-2-6-5-11z"/>
</svg>`;
};

// ---------------------------------------------------------------------------
// 5. Rama de cafeto: hojas verde cafeto con vena clara y cerezas madura y pintona.
const bezier = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  const pt = (k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k];
  const dt = (k) => 3 * u * u * (p1[k] - p0[k]) + 6 * u * t * (p2[k] - p1[k]) + 3 * t * t * (p3[k] - p2[k]);
  return { x: pt(0), y: pt(1), ang: Math.atan2(dt(1), dt(0)) * 180 / Math.PI };
};

const hoja = (L) => {
  const W = L * 0.36;
  let venas = '';
  for (let i = 1; i <= 5; i++) {
    const x = L * (0.1 + 0.15 * i);
    const s = Math.sin(Math.PI * (x / L)) * W * 0.36;
    venas += `M${r1(x)} 0L${r1(x + L * 0.11)} ${r1(-s)}M${r1(x)} 0L${r1(x + L * 0.11)} ${r1(s)}`;
  }
  return `<path class="hoja" d="M0 0C${r1(L * 0.25)} ${r1(-W * 0.62)} ${r1(L * 0.7)} ${r1(-W * 0.6)} ${L} 0C${r1(L * 0.7)} ${r1(W * 0.58)} ${r1(L * 0.25)} ${r1(W * 0.6)} 0 0Z"/><path class="hoja__vena" d="M0 0Q${r1(L * 0.5)} ${r1(-W * 0.06)} ${r1(L * 0.97)} 0${venas}"/>`;
};

const COLORES_CEREZA = ['cereza--madura', 'cereza--madura', 'cereza--pintona', 'cereza--madura', 'cereza--verde', 'cereza--pintona'];
const racimo = (x, y, n, seed) => {
  const pos = [[-7, 9], [6, 11], [0, 19], [-13, 18], [11, 21], [-4, 28]];
  let g = '';
  for (let i = 0; i < n; i++) {
    const [dx, dy] = pos[i];
    const c = COLORES_CEREZA[(i + seed) % COLORES_CEREZA.length];
    g += `<g class="cereza ${c}"><circle cx="${r1(x + dx)}" cy="${r1(y + dy)}" r="7.6"/><circle class="cereza__brillo" cx="${r1(x + dx - 2.6)}" cy="${r1(y + dy - 2.8)}" r="1.9"/></g>`;
  }
  return g;
};

export const rama = ({ clase = '' } = {}) => {
  const S1 = [[350, 0], [330, 110], [292, 200], [230, 290]];
  const S2 = [[230, 290], [170, 376], [96, 452], [20, 560]];
  const nodos = [
    { s: S1, t: 0.32, L: [118, 104], c: 0 },
    { s: S1, t: 0.78, L: [132, 112], c: 5 },
    { s: S2, t: 0.26, L: [126, 118], c: 4 },
    { s: S2, t: 0.6, L: [112, 98], c: 3 },
    { s: S2, t: 0.9, L: [90, 78], c: 0 },
  ];
  let hojas = '', cerezas = '';
  nodos.forEach((n, i) => {
    const p = bezier(...n.s, n.t);
    const a = p.ang;
    hojas += `<g transform="translate(${r1(p.x)} ${r1(p.y)}) rotate(${r1(a - 62 - i * 3)})">${hoja(n.L[0])}</g>`;
    hojas += `<g transform="translate(${r1(p.x)} ${r1(p.y)}) rotate(${r1(a + 70 + i * 2)})">${hoja(n.L[1])}</g>`;
    if (n.c) cerezas += racimo(p.x, p.y, n.c, i);
  });
  const tallo = `M${S1[0]}C${S1[1]} ${S1[2]} ${S1[3]}C${S2[1]} ${S2[2]} ${S2[3]}`;
  return `<svg class="rama ${clase}" viewBox="0 0 360 600" aria-hidden="true" focusable="false"><path class="rama__tallo" d="${tallo}"/>${hojas}${cerezas}</svg>`;
};

// ---------------------------------------------------------------------------
// 6. Granos tostados grabados, sueltos sobre el mostrador
const grano = (x, y, rot, s = 1) => `<g class="grano" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><ellipse rx="9" ry="13"/><path class="grano__trama" d="M-7.6-4.5C-8.8 0-8.5 4.5-6.6 8M-5.4-9C-7.6-3-7.4 3-4.8 10M-3-11C-5.2-4-5 4-2.4 11.4M7.4 4.5C8.6 0 8.3-4.5 6.4-8M5.2 9C7.4 3 7.2-3 4.6-10"/><path class="grano__surco" d="M0.5-11C-5-4 5 4-0.5 11"/></g>`;

export const granosSueltos = () => `<svg class="granos" viewBox="0 0 150 46" aria-hidden="true" focusable="false">${grano(18, 30, 72)}${grano(44, 34, 104, 0.95)}${grano(70, 28, 58)}${grano(96, 36, 132, 0.9)}${grano(124, 31, 86, 0.95)}${grano(58, 13, 20, 0.85)}</svg>`;

// Textura de granos para el fondo: se repite sin costura (los granos no tocan las orillas)
export const texturaGranos = () => {
  const pos = [[40, 46, 30], [128, 30, 110], [204, 70, 64], [86, 112, 150], [176, 150, 20], [36, 178, 96], [120, 206, 40], [212, 214, 128]];
  const g = pos.map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="9" ry="13"/><path d="M0.5-11C-5-4 5 4-0.5 11"/></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><g fill="none" stroke="#EDE3CC" stroke-opacity=".11" stroke-width="1.1">${g}</g></svg>`;
};

// Veta de pino para el mostrador y los estantes: se repite sin costura a lo ancho
export const texturaVeta = () => {
  const W = 480, H = 60;
  let g = '';
  for (let i = 0; i < 9; i++) {
    const base = 4 + i * 6.6, f1 = i * 1.3, f2 = i * 0.7, a = 1.2 + (i % 3) * 0.6;
    const fn = (x) => base + a * Math.sin((2 * Math.PI * x) / W + f1) + 0.8 * Math.sin((4 * Math.PI * x) / W + f2) + 0.4 * Math.sin((6 * Math.PI * x) / W + i);
    g += `<path d="${trazo(fn, 0, W, 8)}" stroke-width="${i % 3 === 1 ? 1.1 : 0.7}"/>`;
  }
  g += `<ellipse cx="350" cy="31" rx="13" ry="3.4" stroke-width=".8"/><ellipse cx="350" cy="31" rx="6" ry="1.4" stroke-width=".7"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><g fill="none" stroke="#C9842B" stroke-opacity=".5">${g}</g></svg>`;
};

// ---------------------------------------------------------------------------
// 7. Bolsas de tela de repuesto, colgadas de su aro
export const bolsasTela = () => {
  const una = (x, rot) => `<g transform="translate(${x} 24) rotate(${rot})"><path class="ch-tela__cuerpo" d="M-44 14C-46 70-34 140-4 196Q0 204 4 196C34 140 46 70 44 14Z"/><g class="ch-pliegues"><path d="M-20 22C-22 80-12 150-2 190"/><path d="M20 22C22 80 12 150 2 190"/></g><ellipse class="ch-boca" cx="0" cy="12" rx="48" ry="7"/><ellipse class="ch-hueco" cx="0" cy="12.5" rx="40" ry="4"/><path class="ch-asa" d="M48 11C60 11 66 4 76 3C82 2 85 7 80 10"/></g>`;
  return `<svg class="tela-repuesto" viewBox="0 0 240 240" aria-hidden="true" focusable="false">${una(84, -4)}${una(150, 5)}</svg>`;
};

// ---------------------------------------------------------------------------
// 8. Perfil de la cordillera con los tres lotes clavados en su altura (1200 x 330)
export const perfil = (lotes) => {
  const W = 1200, H = 330, STEP = 8, BASE = 330;
  const yAlt = (alt) => 300 - (alt - 1350) * 0.42;
  const [l2, l1, l3] = [lotes.find((l) => l.id === '02'), lotes.find((l) => l.id === '01'), lotes.find((l) => l.id === '03')];
  const picos = [{ x: 240, l: l2 }, { x: 600, l: l1 }, { x: 960, l: l3 }];
  const prof = spline([[-20, 256], [70, 240], [150, 204], [240, yAlt(l2.altitud)], [320, 210], [400, 196], [470, 168], [540, 140], [600, yAlt(l1.altitud)], [670, 150], [740, 176], [820, 150], [890, 104], [960, yAlt(l3.altitud)], [1030, 110], [1110, 176], [1220, 214]]);
  const atras = (x) => 150 + wobble(x, 2.4, 26) - Math.sin(x / 260) * 18;
  let defs = '', body = '';
  // cielo con huecos de neblina
  defs += `<mask id="pf-cielo" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/><ellipse cx="420" cy="120" rx="230" ry="7" fill="#000"/><ellipse cx="860" cy="74" rx="190" ry="6" fill="#000"/><ellipse cx="180" cy="168" rx="170" ry="6" fill="#000"/><ellipse cx="1060" cy="160" rx="150" ry="5" fill="#000"/></mask>`;
  let cielo = '';
  for (let y = 10; y < 230; y += 4.6) cielo += `<path d="M0 ${r1(y)}H${W}" stroke-width="${r1(0.18 + (y / 230) * 0.22)}"/>`;
  body += `<g class="pf-cielo" mask="url(#pf-cielo)">${cielo}</g>`;
  const capa = (fn, n, gap, w, taper, id, cresta) => {
    const top = trazo(fn, -STEP, W + STEP, STEP);
    const region = `${top}L${W + STEP} ${H + 10}L${-STEP} ${H + 10}Z`;
    defs += `<clipPath id="${id}"><path d="${region}"/></clipPath>`;
    let g = '';
    for (let k = 1; k <= n; k++) {
      const t = k / n;
      const f = (x) => BASE + (fn(x) - BASE) * (1 - t * 0.78) + k * gap * 0.15;
      g += `<path d="${trazo(f, -STEP, W + STEP, STEP)}" stroke-width="${r1(Math.max(0.2, w * (1 - t * taper)))}"/>`;
    }
    return `<path class="pf-tapa" d="${region}"/><g clip-path="url(#${id})" data-trama>${g}</g><path class="${cresta ? 'pf-cresta' : 'pf-borde'}" d="${top}"${cresta ? ' data-cresta' : ''}/>`;
  };
  body += capa(atras, 16, 4, 0.45, 0.6, 'pf-c0', false);
  body += capa(prof, 30, 3, 0.95, 0.75, 'pf-c1', true);
  // cotas: línea punteada de la cumbre a la base y un punto ámbar
  body += picos.map((p) => `<g class="pf-cota" data-cota><path d="M${p.x} ${r1(yAlt(p.l.altitud) + 6)}V${H}" stroke-dasharray="2 4"/><circle cx="${p.x}" cy="${r1(yAlt(p.l.altitud))}" r="5"/></g>`).join('');
  return { svg: `<svg class="perfil__svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><defs>${defs}</defs>${body}</svg>`, picos: picos.map((p) => ({ pct: (p.x / W) * 100, l: p.l })) };
};
