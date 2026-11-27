// Plantilla de la tienda. Devuelve el HTML completo de un idioma.
// Cada sección va entre comentarios INICIO / FIN para encontrarla rápido.
import { selloLote, sprite, chorreador, rama, granosSueltos, bolsasTela, perfil } from './dibujos.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const icono = (id, clase = '') => `<svg class="ico ${clase}" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;

export function pagina({ t, lang, raiz, otra, sitioUrl, version, productos, lotes, moliendas, catalogo, enlaceInicial, P, logoStudio }) {
  const tp = t.producto;
  const ruta = (p) => `${raiz}${p}`;
  const canon = sitioUrl ? `${sitioUrl}${lang === 'en' ? 'en/' : ''}` : '';
  const og = sitioUrl ? `${sitioUrl}img/og-gloz-coffee.jpg` : ruta('img/og-gloz-coffee.jpg');
  const precioTxt = (n) => P.colones(n, lang);
  const usdTxt = (n) => `${tp.aprox} ${P.dolares(n, lang, catalogo.tc)}`;

  // --- controles comunes de compra (presentación, molienda, cantidad, botones) ---
  const compra = (p, { claro = false } = {}) => {
    const op = p.opciones[0];
    const varias = p.opciones.length > 1;
    const presentaciones = varias ? `<fieldset class="opciones">
        <legend class="campo__etq">${tp.presentacion}</legend>
        ${p.opciones.map((o, i) => `<label class="opcion"><input type="radio" name="op-${p.id}" value="${o.id}" data-opcion${i === 0 ? ' checked' : ''}><span>${o.gramos} g</span></label>`).join('')}
      </fieldset>` : '';
    const molienda = p.molienda ? `<label class="campo">
        <span class="campo__etq">${tp.molienda}</span>
        <span class="selector"><select data-molienda>${moliendas.map((m) => `<option value="${m.id}">${esc(m[lang])}</option>`).join('')}</select></span>
      </label>` : '';
    return `${presentaciones}${molienda}
      <p class="precio"><b data-precio>${precioTxt(op.precio)}</b> <span data-usd>${usdTxt(op.precio)}</span></p>
      <div class="compra">
        <div class="cantidad" data-cantidad>
          <button type="button" class="cantidad__btn" data-menos aria-label="${tp.menos}">${icono('ico-menos')}</button>
          <input type="number" inputmode="numeric" min="1" max="20" value="1" aria-label="${tp.cantidad}" data-cant>
          <button type="button" class="cantidad__btn" data-mas aria-label="${tp.mas}">${icono('ico-mas')}</button>
        </div>
        <a class="boton boton--comprar" href="${esc(enlaceInicial(p))}" target="_blank" rel="noopener" data-comprar>${tp.comprar}${icono('ico-whatsapp')}</a>
      </div>
      <button type="button" class="agregar" data-agregar>${icono('ico-mas')}<span>${tp.agregar}</span></button>`;
  };

  // --- un café: la bolsa de pie en el estante y su etiqueta colgando ---
  const cafe = (p, i) => {
    const l = p.lote;
    return `<article class="producto" id="${p.id}" data-producto="${p.id}" style="--banda:var(${l.banda});--giro:${[-1.4, 1, -0.6][i % 3]}deg" aria-labelledby="n-${p.id}">
    <div class="producto__objeto">
      <figure class="bolsa" data-bolsa>
        <div class="bolsa__cara">
          <span class="bolsa__sellado" aria-hidden="true"></span>
          <span class="bolsa__valvula" aria-hidden="true"></span>
          <div class="bolsa__etiqueta">${selloLote(l, lang)}</div>
          <p class="bolsa__peso"><span data-peso>${p.opciones[0].gramos} g</span> · ${tp.grano}</p>
          <span class="bolsa__banda" aria-hidden="true"></span>
        </div>
      </figure>
    </div>
    <div class="etiqueta">
      <svg class="etiqueta__matasellos" viewBox="0 0 270 150" aria-hidden="true" focusable="false"><use href="#matasellos"/></svg>
      <h3 class="etiqueta__nombre" id="n-${p.id}">${esc(p.nombre[lang])}</h3>
      <p class="etiqueta__datos">${tp.lote} ${l.id} · ${esc(l.proceso[lang])} · ${P.miles(l.altitud, lang)} ${tp.msnm}</p>
      <p class="etiqueta__notas">${esc(l.notas[lang])}</p>
      <dl class="etiqueta__ficha">
        <div><dt>${tp.variedad}</dt><dd>${l.variedad}</dd></div>
        <div><dt>${tp.tueste}</dt><dd>${esc(l.tueste[lang])}</dd></div>
      </dl>
      ${compra(p)}
    </div>
  </article>`;
  };

  // --- equipo para chorrear: el objeto dibujado y su etiqueta ---
  const equipo = (p, i) => {
    const dibujo = p.id === 'chorreador' ? chorreador({ id: `eq-${lang}`, paso: 1 }) : bolsasTela();
    return `<article class="producto producto--equipo" id="${p.id}" data-producto="${p.id}" style="--giro:${[1.1, -0.8][i % 2]}deg" aria-labelledby="n-${p.id}">
    <div class="producto__objeto producto__objeto--${p.id}">${dibujo}</div>
    <div class="etiqueta">
      <svg class="etiqueta__matasellos" viewBox="0 0 270 150" aria-hidden="true" focusable="false"><use href="#matasellos"/></svg>
      <h3 class="etiqueta__nombre" id="n-${p.id}">${esc(p.nombre[lang])}</h3>
      <p class="etiqueta__desc">${esc(p.descripcion[lang])}</p>
      ${compra(p)}
    </div>
  </article>`;
  };

  const cafes = productos.filter((p) => p.tipo === 'cafe');
  const equipos = productos.filter((p) => p.tipo === 'equipo');
  const caja = productos.find((p) => p.tipo === 'regalo');
  const l1 = lotes.find((l) => l.id === '01');
  const l3 = lotes.find((l) => l.id === '03');
  const pf = perfil(lotes);
  const wa = (texto) => P.enlace(catalogo.whatsapp, texto);

  return `<!doctype html>
<html lang="${lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.titulo)}</title>
<meta name="description" content="${esc(t.descripcion)}">
<meta name="theme-color" content="#2B4592">
<meta name="robots" content="noindex">
${canon ? `<link rel="canonical" href="${canon}">` : ''}
<link rel="alternate" hreflang="${lang}" href="${canon || './'}">
<link rel="alternate" hreflang="${lang === 'en' ? 'es' : 'en'}" href="${sitioUrl ? `${sitioUrl}${lang === 'en' ? '' : 'en/'}` : otra.href}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${t.locale}">
<meta property="og:title" content="${esc(t.titulo)}">
<meta property="og:description" content="${esc(t.descripcion)}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${ruta('img/favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${ruta('img/apple-touch-icon.png')}">
<link rel="preload" href="${ruta('fonts/castoro-titling.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${ruta('fonts/archivo-var.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${ruta(`css/tienda.css?v=${version}`)}">
<script>document.documentElement.classList.replace('no-js','js')</script>
</head>
<body>
${sprite()}
<a class="saltar" href="#cafes">${t.saltar}</a>

<!-- ============ INICIO: BARRA ============ -->
<header class="barra" data-barra>
  <a class="barra__marca" href="#inicio">${icono('sim-via')}<span>Gloz Coffee</span></a>
  <nav class="barra__nav" aria-label="${lang === 'en' ? 'Sections' : 'Secciones'}">
    <a href="#cafes">${t.nav.cafes}</a><a href="#chorrear">${t.nav.chorrear}</a><a href="#regalo">${t.nav.regalo}</a><a href="#origen">${t.nav.origen}</a>
  </nav>
  <a class="barra__idioma" href="${otra.href}" hreflang="${otra.lang}" lang="${otra.lang}" aria-label="${t.otroIdioma.aria}">${t.otroIdioma.corto}</a>
  <button type="button" class="barra__pedido" data-abrir-pedido aria-haspopup="dialog" aria-controls="boleta" aria-label="${t.pedidoAria}">
    ${icono('ico-boleta')}<span class="barra__pedido-txt">${t.pedido}</span><b class="barra__cuenta" data-cuenta>0</b>
  </button>
</header>
<!-- ============ FIN: BARRA ============ -->

<main id="contenido">

<!-- ============ INICIO: PORTADA ============ -->
<section class="portada" id="inicio" data-portada aria-labelledby="t-portada">
  <div class="portada__texto">
    <h1 class="marca" id="t-portada">
      <svg class="marca__simbolo" viewBox="0 0 124 60" aria-hidden="true" focusable="false"><path d="M4 50 24 30 34 38 52 10 66 32 74 25 86 37H120" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linejoin="miter" data-trazo/></svg>
      <span class="marca__nombre">Gloz Coffee</span>
    </h1>
    <p class="portada__frase" data-pieza-texto>${esc(t.portada.frase)}</p>
    <p class="portada__parrafo" data-pieza-texto>${esc(t.portada.texto)}</p>
    <div class="portada__acciones" data-pieza-texto>
      <a class="boton" href="#cafes" data-camino-hasta>${t.portada.boton}${icono('flecha-abajo')}</a>
      <a class="enlace" href="#chorrear">${t.portada.secundario}</a>
    </div>
    <p class="portada__aviso" data-pieza-texto>${esc(t.portada.aviso)}</p>
  </div>
  <div class="portada__escena" role="img" aria-label="${esc(t.portada.escena)}">
    ${rama({ clase: 'escena__rama' })}
    <figure class="bolsa bolsa--escena" aria-hidden="true">
      <div class="bolsa__cara">
        <span class="bolsa__sellado"></span><span class="bolsa__valvula"></span>
        <div class="bolsa__etiqueta">${selloLote(l1, lang).replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"')}</div>
        <p class="bolsa__peso">250 g · ${tp.grano}</p>
        <span class="bolsa__banda" style="--banda:var(${l1.banda})"></span>
      </div>
    </figure>
    <div class="escena__chorreador" data-camino-desde>${chorreador({ id: `portada-${lang}`, paso: 4 })}</div>
    ${granosSueltos()}
  </div>
  <div class="mostrador" aria-hidden="true"></div>
  <svg class="camino" aria-hidden="true" focusable="false"><path/></svg>
</section>
<!-- ============ FIN: PORTADA ============ -->

<!-- ============ INICIO: CAFÉS ============ -->
<section class="sec cafes" id="cafes" aria-labelledby="t-cafes">
  <h2 class="sec__titulo" id="t-cafes">${t.cafes.titulo}</h2>
  <p class="sec__intro">${esc(t.cafes.intro)}</p>
  <div class="estante" data-estante>
    ${cafes.map(cafe).join('\n')}
  </div>
</section>
<!-- ============ FIN: CAFÉS ============ -->

<!-- ============ INICIO: CÓMO CHORREAR ============ -->
<section class="sec chorrear" id="chorrear" aria-labelledby="t-chorrear">
  <h2 class="sec__titulo" id="t-chorrear">${t.chorrear.titulo}</h2>
  <p class="sec__intro">${esc(t.chorrear.intro)}</p>
  <div class="ritual">
    <figure class="ritual__dibujo">
      <div class="ritual__marco" data-ritual>${chorreador({ id: `ritual-${lang}`, paso: 4, aria: t.chorrear.ilustracion })}</div>
    </figure>
    <ol class="ritual__pasos">
      ${t.chorrear.pasos.map((p, i) => `<li class="paso" data-paso="${i + 1}"><span class="paso__n perforado" aria-hidden="true">${i + 1}</span><h3 class="paso__titulo">${esc(p.t)}</h3><p>${esc(p.d)}</p></li>`).join('\n      ')}
    </ol>
  </div>
  <div class="equipo">
    <h3 class="equipo__titulo">${t.chorrear.equipo}</h3>
    <p class="equipo__intro">${esc(t.chorrear.equipoIntro)}</p>
    <div class="estante estante--equipo" data-estante>
      ${equipos.map(equipo).join('\n')}
    </div>
  </div>
</section>
<!-- ============ FIN: CÓMO CHORREAR ============ -->

<!-- ============ INICIO: REGALO ============ -->
<section class="regalo" id="regalo" data-tema="cafetal" aria-labelledby="t-regalo">
  <div class="borde-aereo" aria-hidden="true"></div>
  <div class="sec regalo__sec">
    <h2 class="sec__titulo" id="t-regalo">${t.regalo.titulo}</h2>
    <p class="sec__intro">${esc(t.regalo.intro)}</p>
    <div class="regalo__grid">
      <div class="regalo__escena" data-caja>
        <div class="caja">
          <div class="caja__base">
            <div class="caja__dentro">
              <div class="mini-bolsa" style="--banda:var(${l1.banda})"><span>${tp.lote} 01</span></div>
              <div class="mini-bolsa" style="--banda:var(${l3.banda})"><span>${tp.lote} 03</span></div>
              <div class="postal">
                <div class="postal__sello">${selloLote(l3, lang).replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"')}</div>
                <svg class="postal__matasellos" viewBox="0 0 270 150" aria-hidden="true" focusable="false"><use href="#matasellos" transform="rotate(-10 135 75)"/></svg>
                <p class="postal__frase">${esc(t.regalo.postal)}<span lang="en">${esc(t.regalo.postalEn)}</span></p>
              </div>
            </div>
          </div>
          <div class="caja__tapa" aria-hidden="true">
            <div class="caja__borde"><div class="caja__cara">
              <svg class="caja__sello" viewBox="0 0 120 120"><use href="#sello-redondo"/></svg>
              <p class="caja__nombre">GLOZ COFFEE</p>
              <p class="caja__lema">${esc(t.regalo.tapaLema)}<span lang="en">${esc(t.regalo.tapaLemaEn)}</span></p>
              <p class="caja__contiene">${esc(t.regalo.tapaContiene)} · <span lang="en">${esc(t.regalo.tapaContieneEn)}</span></p>
            </div></div>
          </div>
        </div>
        <button type="button" class="chip" data-abrir-caja aria-pressed="false" data-txt-abrir="${t.regalo.abrir}" data-txt-cerrar="${t.regalo.cerrar}">${t.regalo.abrir}</button>
      </div>
      <article class="producto producto--regalo" id="${caja.id}" data-producto="${caja.id}" aria-labelledby="n-${caja.id}">
        <div class="etiqueta etiqueta--plana">
          <svg class="etiqueta__matasellos" viewBox="0 0 270 150" aria-hidden="true" focusable="false"><use href="#matasellos"/></svg>
          <h3 class="etiqueta__nombre" id="n-${caja.id}">${esc(caja.nombre[lang])}</h3>
          <p class="etiqueta__desc">${esc(caja.descripcion[lang])}</p>
          ${compra(caja)}
        </div>
      </article>
    </div>
  </div>
</section>
<!-- ============ FIN: REGALO ============ -->

<!-- ============ INICIO: ORIGEN ============ -->
<section class="sec origen" id="origen" aria-labelledby="t-origen">
  <h2 class="sec__titulo" id="t-origen">${t.origen.titulo}</h2>
  <p class="sec__intro">${esc(t.origen.intro)}</p>
  <figure class="perfil" data-perfil>
    <div class="perfil__lamina" role="img" aria-label="${esc(t.origen.perfil)}">${pf.svg}</div>
    <ul class="perfil__cotas" aria-hidden="true">
      ${pf.picos.map((p) => `<li style="--x:${p.pct}%"><b>${P.miles(p.l.altitud, lang)}</b> ${tp.msnm}<span>${esc(p.l.finca)} · ${esc(p.l.lugar)}</span></li>`).join('\n      ')}
    </ul>
    <figcaption class="perfil__nota">${esc(t.origen.ficticio)}</figcaption>
  </figure>
  <div class="origen__dato">
    ${rama({ clase: 'origen__rama' })}
    <p class="origen__frase">${esc(t.origen.dato)}</p>
    <p class="origen__fuente">${esc(t.origen.fuente)}</p>
  </div>
</section>
<!-- ============ FIN: ORIGEN ============ -->

<!-- ============ INICIO: PREGUNTAS ============ -->
<section class="sec preguntas" id="preguntas" aria-labelledby="t-preguntas">
  <h2 class="sec__titulo" id="t-preguntas">${t.preguntas.titulo}</h2>
  <div class="preguntas__lista">
    ${t.preguntas.lista.map((q) => `<details class="pregunta"><summary>${esc(q.p)}${icono('ico-mas', 'pregunta__ico')}</summary><p>${esc(q.r)}</p></details>`).join('\n    ')}
  </div>
</section>
<!-- ============ FIN: PREGUNTAS ============ -->

<!-- ============ INICIO: CIERRE ============ -->
<section class="sec cierre" id="contacto" aria-labelledby="t-cierre">
  <div class="cierre__placa">
    <h2 class="sec__titulo" id="t-cierre">${t.cierre.titulo}</h2>
    <p>${esc(t.cierre.texto)}</p>
    <div class="cierre__accion">
      <a class="boton" href="${esc(wa(t.cierre.mensaje))}" target="_blank" rel="noopener">${t.cierre.boton}${icono('flecha')}</a>
    </div>
    <ul class="cierre__otros">
      <li><a href="mailto:holaagloz@gmail.com">holaagloz@gmail.com</a></li>
      <li><a href="https://www.instagram.com/studiogloz" target="_blank" rel="noopener">Instagram @studiogloz</a></li>
      <li><a href="https://www.studiogloz.com/" target="_blank" rel="noopener">studiogloz.com</a></li>
    </ul>
  </div>
</section>
<!-- ============ FIN: CIERRE ============ -->
</main>

<footer class="pie">
  ${logoStudio.replace('<svg ', `<svg class="pie__logo" role="img" aria-label="${t.cierre.logo}" `).replace(' aria-hidden="true"', '')}
  <p>${esc(t.pie.ficticio)}</p>
  <p>${t.pie.fase}</p>
</footer>

<!-- ============ INICIO: PEDIDO ============ -->
<div class="flotante" data-flotante hidden>
  <p class="flotante__resumen"><b data-flotante-cuenta>0</b> <span data-flotante-txt></span> · <span data-flotante-total></span></p>
  <button type="button" class="boton boton--chico" data-abrir-pedido aria-haspopup="dialog" aria-controls="boleta">${t.boleta.verPedido}${icono('flecha')}</button>
</div>

<dialog class="boleta" id="boleta" aria-labelledby="t-boleta">
  <div class="boleta__papel">
    <div class="boleta__cabeza">
      <h2 class="boleta__titulo" id="t-boleta">${t.boleta.titulo}</h2>
      <button type="button" class="boleta__cerrar" autofocus data-cerrar-pedido aria-label="${t.boleta.cerrar}">${icono('ico-cerrar')}</button>
    </div>
    <ul class="boleta__lineas" data-lineas></ul>
    <p class="boleta__vacia" data-vacia>${esc(t.boleta.vacia)}</p>
    <div class="boleta__pie" data-con-items>
      <p class="boleta__total"><span>${t.boleta.total}</span><b data-total>₡0</b><span class="boleta__usd" data-total-usd></span></p>
      <label class="campo campo--nota"><span class="campo__etq">${t.boleta.nota}</span><textarea rows="2" maxlength="400" data-nota placeholder="${esc(t.boleta.notaAyuda)}"></textarea></label>
      <a class="boton boton--ancho" href="#" target="_blank" rel="noopener" data-enviar>${t.boleta.enviar}${icono('ico-whatsapp')}</a>
      <p class="boleta__aviso">${esc(t.boleta.aviso)}</p>
      <p class="boleta__enviado" data-enviado hidden>${esc(t.boleta.enviado)}</p>
      <button type="button" class="boleta__vaciar" data-vaciar>${t.boleta.vaciar}</button>
    </div>
    <svg class="boleta__matasellos" viewBox="0 0 270 150" aria-hidden="true" focusable="false" data-boleta-matasellos><use href="#matasellos" transform="rotate(-12 135 75)"/></svg>
  </div>
</dialog>
<p class="sr-only" aria-live="polite" data-aviso></p>
<!-- ============ FIN: PEDIDO ============ -->

<script type="application/json" id="catalogo">${JSON.stringify(catalogo).replace(/</g, '\\u003c')}</script>
<script src="${ruta('vendor/gsap.min.js')}" defer></script>
<script src="${ruta('vendor/ScrollTrigger.min.js')}" defer></script>
<script src="${ruta('vendor/SplitText.min.js')}" defer></script>
<script src="${ruta('vendor/lenis.min.js')}" defer></script>
<script src="${ruta(`js/pedido.js?v=${version}`)}" defer></script>
<script src="${ruta(`js/tienda.js?v=${version}`)}" defer></script>
</body>
</html>
`;
}
