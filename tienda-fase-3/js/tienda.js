/* Gloz Coffee · Tienda
   1. Cimientos (GSAP, Lenis, menos movimiento)   6. Firma de la portada
   2. Controles de cada producto                  7. El vapor como línea de vuelo
   3. El pedido (boleta) y WhatsApp               8. Estante, perfil y perforados
   4. La boleta abierta y la barra flotante       9. Cómo chorrear, paso a paso
   5. Scroll suave                                10. Caja de regalo y pausa de animaciones
   Sin JavaScript la página se ve completa y «Comprar» funciona con 1 unidad. */
(() => {
  'use strict';

  // ---------- 1. Cimientos ----------
  const d = document;
  const html = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const safe = (fn) => { try { return fn(); } catch (e) { console.warn('[tienda]', e); return null; } };
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const P = window.GlozPedido;
  const nodoCatalogo = $('#catalogo');
  const C = nodoCatalogo ? safe(() => JSON.parse(nodoCatalogo.textContent)) : null;

  // Sin el armado del pedido no hay carrito: la página queda como sin JavaScript
  if (!P || !C) { html.classList.remove('js'); html.classList.add('no-js'); return; }

  if (hasGSAP) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  // ---------- Cambio de idioma: misma sección y sin repetir la entrada ----------
  const LLAVE_IDIOMA = 'gloz-idioma';
  const topeBarra = () => { const b = $('[data-barra]'); return b ? b.offsetHeight : 0; };
  const vieneDeIdioma = safe(() => {
    const v = sessionStorage.getItem(LLAVE_IDIOMA);
    sessionStorage.removeItem(LLAVE_IDIOMA);
    return v ? JSON.parse(v) : null;
  });
  safe(() => {
    const enlace = $('.barra__idioma');
    if (!enlace) return;
    // Guarda en qué sección va la persona y cuánto avanzó en ella (las dos páginas miden distinto)
    enlace.addEventListener('click', () => safe(() => {
      const y = window.scrollY + topeBarra();
      const secs = $$('main > section[id]');
      const arriba = (s) => s.getBoundingClientRect().top + window.scrollY;
      const sec = secs.filter((s) => arriba(s) <= y).pop() || secs[0];
      const frac = Math.min(1, Math.max(0, (y - arriba(sec)) / sec.offsetHeight));
      sessionStorage.setItem(LLAVE_IDIOMA, JSON.stringify({ id: sec.id, frac }));
    }));
  });
  if (vieneDeIdioma) safe(() => {
    const sec = d.getElementById(vieneDeIdioma.id);
    if (!sec) return;
    const ir = () => window.scrollTo(0, sec.getBoundingClientRect().top + window.scrollY + vieneDeIdioma.frac * sec.offsetHeight - topeBarra());
    ir();
    if (d.fonts) d.fonts.ready.then(() => safe(ir));
  });

  // Movimiento de la marca (pareja de --ease en tienda.css)
  const M = { ease: 'power3.out', easeIO: 'power3.inOut', pop: 'back.out(1.4)', dur: 0.9, stagger: 0.06, dist: 24, lerp: 0.09 };

  const lang = C.lang;
  const T = C.textos;
  const MAX = 20;
  const cantidadValida = (n) => Math.min(MAX, Math.max(1, Math.round(Number(n) || 1)));
  const usd = (n) => `${T.aprox} ${P.dolares(n, lang, C.tc)}`;
  const detalleDe = (id, opcion, molienda) => {
    const p = C.productos[id];
    return [p.opciones[opcion].detalle, p.molienda && molienda ? C.moliendas[molienda] : ''].filter(Boolean).join(', ');
  };
  const lineaMensaje = (it) => {
    const p = C.productos[it.id];
    return { cantidad: it.cant, nombre: p.nombre, detalle: detalleDe(it.id, it.opcion, it.molienda), subtotal: p.opciones[it.opcion].precio * it.cant };
  };
  const avisar = (txt) => { const a = $('[data-aviso]'); if (a) { a.textContent = ''; setTimeout(() => { a.textContent = txt; }, 30); } };
  // Da vuelta una bolsa (true: reverso) y deja de frente las demás; el botón de su etiqueta dice qué hará
  // En celular el giro es plano para que el sello no se pixele (ver .giro-plano en tienda.css):
  // la bolsa se cierra (.is-girando, 0,26 s), cambia de cara y se abre (.is-abriendo, 0,36 s)
  const giroPlano = matchMedia('(hover: none)').matches;
  if (giroPlano) html.classList.add('giro-plano');
  const relojes = new WeakMap();
  const girar = (art, reverso) => {
    clearTimeout(relojes.get(art));
    if (!giroPlano || RM || !art.classList.contains('producto--cafe')) {
      art.classList.remove('is-girando', 'is-abriendo');
      art.classList.toggle('is-vuelta', reverso);
      return;
    }
    art.classList.remove('is-abriendo');
    art.classList.add('is-girando');
    relojes.set(art, setTimeout(() => {
      art.classList.toggle('is-vuelta', reverso);
      art.classList.replace('is-girando', 'is-abriendo');
      relojes.set(art, setTimeout(() => art.classList.remove('is-abriendo'), 380));
    }, 270));
  };
  // cara que se está mostrando o hacia la que va la bolsa (data-reverso), aunque el giro no haya terminado
  const enReverso = (art) => art.dataset.reverso === '1';
  const voltear = (art, reverso) => {
    if (reverso) $$('.producto[data-reverso="1"]').forEach((o) => { if (o !== art) voltear(o, false); });
    if (enReverso(art) !== reverso) { art.dataset.reverso = reverso ? '1' : '0'; girar(art, reverso); }
    const b = $('[data-vuelta]', art);
    if (!b) return;
    b.setAttribute('aria-pressed', String(reverso));
    $('span', b).textContent = reverso ? b.dataset.txtFrente : b.dataset.txtReverso;
  };

  // ---------- 3. El pedido: estado guardado en este navegador ----------
  const LLAVE = 'gloz-coffee-pedido-v1';
  const leer = () => {
    try {
      const datos = JSON.parse(localStorage.getItem(LLAVE) || '[]');
      return Array.isArray(datos) ? datos.filter((it) => C.productos[it.id] && C.productos[it.id].opciones[it.opcion]).map((it) => ({ ...it, cant: cantidadValida(it.cant) })) : [];
    } catch { return []; }
  };
  let pedido = leer();
  const guardar = () => { try { localStorage.setItem(LLAVE, JSON.stringify(pedido)); } catch { /* modo privado: el pedido vive solo en esta visita */ } };
  const llave = (it) => `${it.id}|${it.opcion}|${it.molienda || ''}`;

  const agregar = (it) => {
    const k = llave(it);
    const ya = pedido.find((x) => llave(x) === k);
    if (ya) ya.cant = cantidadValida(ya.cant + it.cant);
    else pedido.push({ ...it, cant: cantidadValida(it.cant) });
    guardar();
    pintarPedido();
  };

  // ---------- 2a. Selector de molienda propio ----------
  // El menú nativo del <select> lo dibuja el sistema: en el celular se abre más ancho que la bolsa y, con
  // letra menor a 16 px, iOS acerca la página al tocarlo. Esta lista se abre dentro del ancho del selector.
  // El <select> queda oculto como fuente del valor; sin JavaScript se usa el nativo.
  const cerradores = new Set();
  const cerrarSelectores = (salvo) => cerradores.forEach((c) => { if (c !== salvo) c(); });
  d.addEventListener('click', (ev) => { if (!ev.target.closest('.selector')) cerrarSelectores(); });
  $$('.selector').forEach((caja, n) => safe(() => {
    const sel = $('select', caja);
    if (!sel) return;
    const etq = caja.closest('.campo') && $('.sr-only, .campo__etq', caja.closest('.campo'));
    if (etq && !etq.id) etq.id = `selector-etq-${n}`;
    const boton = d.createElement('button');
    boton.type = 'button';
    boton.className = 'selector__boton';
    boton.setAttribute('aria-haspopup', 'listbox');
    boton.setAttribute('aria-expanded', 'false');
    const valor = d.createElement('span');
    valor.id = `selector-valor-${n}`;
    boton.append(valor);
    if (etq) boton.setAttribute('aria-labelledby', `${etq.id} ${valor.id}`);
    const lista = d.createElement('ul');
    lista.className = 'selector__lista';
    lista.id = `selector-lista-${n}`;
    lista.setAttribute('role', 'listbox');
    if (etq) lista.setAttribute('aria-labelledby', etq.id);
    lista.hidden = true;
    boton.setAttribute('aria-controls', lista.id);
    const opciones = [...sel.options].map((o) => {
      const li = d.createElement('li');
      li.setAttribute('role', 'option');
      li.tabIndex = -1;
      li.dataset.valor = o.value;
      li.textContent = o.textContent;
      lista.append(li);
      return li;
    });
    const pintar = () => {
      valor.textContent = sel.options[sel.selectedIndex].textContent;
      opciones.forEach((li) => li.setAttribute('aria-selected', String(li.dataset.valor === sel.value)));
    };
    const abierta = () => !lista.hidden;
    const cerrar = (devolverFoco) => {
      if (!abierta()) return;
      lista.hidden = true;
      boton.setAttribute('aria-expanded', 'false');
      caja.classList.remove('is-abierto');
      if (devolverFoco) boton.focus();
    };
    const abrirLista = (foco) => {
      cerrarSelectores(cerrarEste);
      lista.hidden = false;
      boton.setAttribute('aria-expanded', 'true');
      caja.classList.add('is-abierto');
      const i = foco === 'ultima' ? opciones.length - 1 : Math.max(0, sel.selectedIndex);
      opciones[i].focus({ preventScroll: true });
    };
    const cerrarEste = () => cerrar(false);
    cerradores.add(cerrarEste);
    const elegir = (li) => {
      if (sel.value !== li.dataset.valor) {
        sel.value = li.dataset.valor;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
      pintar();
      cerrar(true);
    };

    boton.addEventListener('click', () => (abierta() ? cerrar(false) : abrirLista()));
    boton.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); abrirLista(ev.key === 'ArrowUp' ? 'ultima' : null); }
    });
    // la lista vive dentro del <label>: sin preventDefault, el toque también «hace clic» en el botón y la reabre
    lista.addEventListener('click', (ev) => {
      ev.preventDefault();
      const li = ev.target.closest('[role="option"]');
      if (li) elegir(li);
    });
    lista.addEventListener('keydown', (ev) => {
      const i = opciones.indexOf(d.activeElement);
      const ir = (j) => { ev.preventDefault(); opciones[(j + opciones.length) % opciones.length].focus(); };
      if (ev.key === 'ArrowDown') ir(i + 1);
      else if (ev.key === 'ArrowUp') ir(i - 1);
      else if (ev.key === 'Home') ir(0);
      else if (ev.key === 'End') ir(opciones.length - 1);
      else if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); if (i >= 0) elegir(opciones[i]); }
      else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); cerrar(true); }
      else if (ev.key === 'Tab') cerrar(false);
    });
    sel.addEventListener('change', pintar);

    // el botón va antes del <select> para que el <label> lo nombre y un toque en su texto lo abra
    sel.before(boton);
    caja.append(lista);
    sel.tabIndex = -1;
    sel.setAttribute('aria-hidden', 'true');
    caja.classList.add('is-propio');
    pintar();
  }));

  // ---------- 2. Controles de cada producto ----------
  $$('[data-producto]').forEach((art) => safe(() => {
    const id = art.dataset.producto;
    const prod = C.productos[id];
    if (!prod) return;
    const radios = $$('[data-opcion]', art);
    const molienda = $('[data-molienda]', art);
    const cant = $('[data-cant]', art);
    const precio = $('[data-precio]', art);
    const precioUsd = $('[data-usd]', art);
    const pesos = $('[data-peso]', art); // frente y reverso de la bolsa
    const botones = $$('[data-agregar]', art);

    const estado = () => ({
      id,
      opcion: (radios.find((r) => r.checked) || { value: Object.keys(prod.opciones)[0] }).value,
      molienda: prod.molienda && molienda ? molienda.value : '',
      cant: cantidadValida(cant ? cant.value : 1),
    });
    const actualizar = () => {
      const e = estado();
      const op = prod.opciones[e.opcion];
      if (precio) precio.textContent = P.colones(op.precio, lang);
      if (precioUsd) precioUsd.textContent = usd(op.precio);
      if (op.etiqueta) pesos.forEach((s) => { s.textContent = op.etiqueta; });
      if (radios.length) art.dataset.gramos = e.opcion;
    };

    radios.forEach((r) => r.addEventListener('change', actualizar));
    if (molienda) molienda.addEventListener('change', actualizar);
    if (cant) {
      cant.addEventListener('change', () => { cant.value = cantidadValida(cant.value); actualizar(); });
      $('[data-menos]', art).addEventListener('click', () => { cant.value = cantidadValida(+cant.value - 1); actualizar(); });
      $('[data-mas]', art).addEventListener('click', () => { cant.value = cantidadValida(+cant.value + 1); actualizar(); });
    }
    // «Compra rápida» y «Agregar al pedido»: suman al pedido y lo abren a un costado
    botones.forEach((boton) => boton.addEventListener('click', () => {
      const e = estado();
      agregar(e);
      avisar(`${T.agregado}: ${e.cant} × ${prod.nombre}${detalleDe(e.id, e.opcion, e.molienda) ? ` (${detalleDe(e.id, e.opcion, e.molienda)})` : ''}`);
      voltear(art, false);
      if (hasGSAP && !RM) {
        gsap.fromTo('[data-cuenta]', { scale: 1.6 }, { scale: 1, duration: 0.5, ease: M.pop });
        gsap.fromTo($('.etiqueta__matasellos', art), { scale: 1.5, opacity: 0 }, { scale: 1, opacity: 0.8, duration: 0.24, ease: 'power4.in', clearProps: 'opacity' });
      }
      abrir();
    }));
    // Sin hover (pantalla táctil) un toque en la bolsa, o el botón «Ver el reverso», le da la vuelta
    const bolsa = $('[data-bolsa]', art);
    if (bolsa && matchMedia('(hover: none)').matches) {
      bolsa.addEventListener('click', (ev) => {
        if (ev.target.closest('a, button, input, select, label')) return;
        voltear(art, !enReverso(art));
      });
    }
    const vuelta = $('[data-vuelta]', art);
    if (vuelta) vuelta.addEventListener('click', () => voltear(art, !enReverso(art)));
    actualizar();
  }));

  // Un toque fuera de las bolsas las devuelve de frente
  d.addEventListener('click', (ev) => { if (!ev.target.closest('.producto')) $$('.producto[data-reverso="1"]').forEach((o) => voltear(o, false)); });

  // ---------- 3b. Pintar la boleta ----------
  const boleta = $('#boleta');
  const lista = $('[data-lineas]');
  const vacia = $('[data-vacia]');
  const conItems = $('[data-con-items]');
  const total = $('[data-total]');
  const totalUsd = $('[data-total-usd]');
  const enviar = $('[data-enviar]');
  // Datos para el envío: nombre y dirección son obligatorios; el comentario, opcional
  const campos = Object.fromEntries($$('[data-envio]').map((c) => [c.dataset.envio, c]));
  const datosEnvio = () => Object.fromEntries(Object.entries(campos).map(([k, c]) => [k, c.value]));
  const enviado = $('[data-enviado]');
  const flotante = $('[data-flotante]');
  let enContacto = false;

  const crear = (tag, clase, txt) => { const n = d.createElement(tag); if (clase) n.className = clase; if (txt != null) n.textContent = txt; return n; };
  const icono = (id) => { const s = d.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'ico'); s.setAttribute('aria-hidden', 'true'); const u = d.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', `#${id}`); s.append(u); return s; };

  const actualizarEnlace = () => {
    if (!enviar) return;
    enviar.href = pedido.length ? P.enlace(C.whatsapp, P.mensaje(pedido.map(lineaMensaje), { lang, tc: C.tc, envio: datosEnvio() })) : '#';
  };
  // Marca o limpia el error de un campo obligatorio; devuelve si está bien
  const revisarCampo = (c) => {
    const bien = !c.required || c.value.trim() !== '';
    if (bien) c.removeAttribute('aria-invalid'); else c.setAttribute('aria-invalid', 'true');
    const error = $(`[data-error="${c.dataset.envio}"]`);
    if (error) error.hidden = bien;
    return bien;
  };

  const pintarFlotante = () => {
    if (!flotante) return;
    const n = pedido.reduce((s, it) => s + it.cant, 0);
    const suma = pedido.reduce((s, it) => s + lineaMensaje(it).subtotal, 0);
    $('[data-flotante-cuenta]', flotante).textContent = n;
    $('[data-flotante-txt]', flotante).textContent = T.articulos[n === 1 ? 0 : 1];
    $('[data-flotante-total]', flotante).textContent = P.colones(suma, lang);
    flotante.hidden = !(n > 0 && !(boleta && boleta.open) && !enContacto);
  };

  function pintarPedido() {
    const n = pedido.reduce((s, it) => s + it.cant, 0);
    $$('[data-cuenta]').forEach((c) => { c.textContent = n; c.toggleAttribute('data-vacio', n === 0); });
    $$('[data-producto]').forEach((a) => a.classList.toggle('is-sellada', pedido.some((it) => it.id === a.dataset.producto)));
    if (!lista) return;
    lista.replaceChildren(...pedido.map((it, i) => {
      const p = C.productos[it.id];
      const l = lineaMensaje(it);
      const li = crear('li', 'linea');
      li.style.setProperty('--banda', `var(${p.banda})`);
      const nombre = crear('p', 'linea__nombre', p.nombre);
      if (l.detalle) nombre.append(crear('span', 'linea__detalle', l.detalle));
      const sub = crear('p', 'linea__subtotal', P.colones(l.subtotal, lang));
      const control = crear('div', 'linea__control');
      const caja = crear('div', 'cantidad cantidad--chica');
      const menos = crear('button', 'cantidad__btn'); menos.type = 'button'; menos.setAttribute('aria-label', `${T.menos}: ${p.nombre}`); menos.append(icono('ico-menos'));
      const input = crear('input'); input.type = 'number'; input.min = '1'; input.max = String(MAX); input.inputMode = 'numeric'; input.value = it.cant; input.setAttribute('aria-label', `${T.cantidad}: ${p.nombre}`);
      const mas = crear('button', 'cantidad__btn'); mas.type = 'button'; mas.setAttribute('aria-label', `${T.mas}: ${p.nombre}`); mas.append(icono('ico-mas'));
      const cambiar = (v) => { it.cant = cantidadValida(v); guardar(); pintarPedido(); };
      menos.addEventListener('click', () => { if (it.cant <= 1) quitar(i); else cambiar(it.cant - 1); });
      mas.addEventListener('click', () => cambiar(it.cant + 1));
      input.addEventListener('change', () => cambiar(input.value));
      caja.append(menos, input, mas);
      const fuera = crear('button', 'linea__quitar', T.quitar); fuera.type = 'button';
      fuera.addEventListener('click', () => quitar(i));
      control.append(caja, fuera);
      const sello = crear('span', 'linea__sello perforado'); sello.setAttribute('aria-hidden', 'true');
      li.append(sello, nombre, sub, control);
      return li;
    }));
    const suma = pedido.reduce((s, it) => s + lineaMensaje(it).subtotal, 0);
    if (total) total.textContent = P.colones(suma, lang);
    if (totalUsd) totalUsd.textContent = usd(suma);
    if (vacia) vacia.hidden = pedido.length > 0;
    if (conItems) conItems.hidden = pedido.length === 0;
    actualizarEnlace();
    pintarFlotante();
  }

  function quitar(i) {
    pedido.splice(i, 1);
    guardar();
    pintarPedido();
    const primero = lista && $('button', lista);
    if (primero) primero.focus(); else if ($('[data-cerrar-pedido]')) $('[data-cerrar-pedido]').focus();
  }

  Object.values(campos).forEach((c) => c.addEventListener('input', () => {
    // el error se quita en cuanto la persona escribe; no aparece mientras teclea por primera vez
    if (c.hasAttribute('aria-invalid')) revisarCampo(c);
    actualizarEnlace();
  }));

  // ---------- 4. La boleta abierta ----------
  let lenis = null;
  const abrir = () => {
    if (!boleta) return;
    boleta.classList.remove('is-enviada');
    if (enviado) enviado.hidden = true;
    // la página de atrás no se desplaza mientras el panel está abierto (una sola barra de scroll);
    // el hueco de la barra que desaparece se compensa para que nada salte
    html.style.setProperty('--hueco', `${Math.max(0, window.innerWidth - html.clientWidth)}px`);
    html.classList.add('sin-scroll');
    if (typeof boleta.showModal === 'function') boleta.showModal(); else boleta.setAttribute('open', '');
    if (lenis) lenis.stop();
    pintarFlotante();
  };
  const cerrar = () => { if (boleta && boleta.open) { if (typeof boleta.close === 'function') boleta.close(); else { boleta.removeAttribute('open'); alCerrar(); } } };
  function alCerrar() {
    html.classList.remove('sin-scroll');
    html.style.removeProperty('--hueco');
    if (lenis) lenis.start();
    pintarFlotante();
  }
  $$('[data-abrir-pedido]').forEach((b) => b.addEventListener('click', abrir));
  $$('[data-cerrar-pedido]').forEach((b) => b.addEventListener('click', cerrar));
  if (boleta) {
    boleta.addEventListener('close', alCerrar);
    // un toque fuera del papel cierra la boleta
    boleta.addEventListener('click', (e) => { if (e.target === boleta) cerrar(); });
  }
  if (enviar) enviar.addEventListener('click', (e) => {
    if (!pedido.length) { e.preventDefault(); return; }
    // sin nombre o dirección no se abre WhatsApp: se marca el campo y se lleva el foco ahí
    const faltan = Object.values(campos).filter((c) => !revisarCampo(c));
    if (faltan.length) { e.preventDefault(); faltan[0].focus(); return; }
    actualizarEnlace();
    // cae el matasellos sobre la boleta mientras WhatsApp se abre en otra pestaña
    boleta.classList.add('is-enviada');
    if (enviado) enviado.hidden = false;
    if (hasGSAP && !RM) gsap.fromTo('[data-boleta-matasellos]', { scale: 1.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 0.8, duration: 0.24, ease: 'power4.in', clearProps: 'all' });
  });
  const vaciar = $('[data-vaciar]');
  if (vaciar) vaciar.addEventListener('click', () => {
    // se vacían los productos y el comentario; nombre y dirección se quedan para el próximo pedido
    pedido = []; guardar(); if (campos.comentario) campos.comentario.value = '';
    boleta.classList.remove('is-enviada'); if (enviado) enviado.hidden = true;
    pintarPedido();
    $('[data-cerrar-pedido]').focus();
  });

  // la barra flotante se esconde al llegar al contacto
  safe(() => {
    const contacto = $('#contacto');
    if (!contacto || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(([e]) => { enContacto = e.isIntersecting; pintarFlotante(); }, { threshold: 0.2 }).observe(contacto);
  });
  // el pedido se mantiene igual en las dos pestañas o idiomas abiertos
  window.addEventListener('storage', (e) => { if (e.key === LLAVE) { pedido = leer(); pintarPedido(); } });

  pintarPedido();

  // ---------- 8b. Perforado de cada sección (sin GSAP también) ----------
  safe(() => {
    const secs = $$('.sec');
    if (RM || !('IntersectionObserver' in window)) { secs.forEach((s) => s.classList.add('sec--abierta')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('sec--abierta'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    secs.forEach((s) => io.observe(s));
  });

  // ---------- 9. Cómo chorrear: el dibujo sigue al paso que se lee ----------
  safe(() => {
    const ritual = $('.ritual');
    const dibujo = $('[data-ritual] .chorreador');
    const pasos = $$('.paso');
    if (!ritual || !dibujo || !pasos.length || !('IntersectionObserver' in window)) return;
    ritual.classList.add('is-activo');
    const marcar = (paso) => {
      pasos.forEach((p) => p.classList.toggle('is-actual', p === paso));
      dibujo.setAttribute('data-paso', paso.dataset.paso);
    };
    marcar(pasos[0]);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) marcar(e.target); }), { rootMargin: '-48% 0px -48% 0px' });
    pasos.forEach((p) => io.observe(p));
  });

  // ---------- 10. Caja de regalo ----------
  safe(() => {
    const boton = $('[data-abrir-caja]');
    const escena = $('[data-caja]');
    if (!boton || !escena) return;
    boton.addEventListener('click', () => {
      const abierta = escena.classList.toggle('caja-abierta');
      boton.setAttribute('aria-pressed', String(abierta));
      boton.textContent = abierta ? boton.dataset.txtCerrar : boton.dataset.txtAbrir;
    });
  });

  // ---------- 10b. Las animaciones que no paran se pausan fuera de la vista ----------
  safe(() => {
    if (RM || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('en-pausa', !e.isIntersecting)));
    $$('.portada__escena, .ritual__marco, .producto__objeto--chorreador').forEach((n) => { n.classList.add('en-pausa'); io.observe(n); });
  });

  // ---------- 7. El vapor como línea de vuelo, del chorreador al botón ----------
  const trazarCamino = () => {
    const portada = $('[data-portada]');
    const svg = portada && $('.camino', portada);
    const desde = $('[data-camino-desde]');
    const hasta = $('[data-camino-hasta]');
    if (!svg || !desde || !hasta || window.innerWidth < 900) return null;
    const h = portada.getBoundingClientRect();
    const a = desde.getBoundingClientRect();
    const b = hasta.getBoundingClientRect();
    const path = $('path', svg);
    svg.setAttribute('viewBox', `0 0 ${h.width} ${h.height}`);
    // sale del vapor de la taza (en el dibujo: x 188/420, y 385/580), pasa por detrás de la bolsa
    // y baja sobre el borde de arriba del botón, sin cruzar el enlace de al lado
    const x1 = a.left - h.left + a.width * (188 / 420);
    const y1 = a.top - h.top + a.height * (385 / 580);
    const x2 = b.left - h.left + b.width * 0.72;
    const y2 = b.top - h.top;
    const yh = Math.min(y2 - 16, y1 - 12);
    path.setAttribute('d', `M${x1} ${y1}C${x1 - 10} ${y1 - 8} ${x1 + 8} ${yh + 6} ${x1 - 6} ${yh}H${x2 + 16}L${x2} ${y2}`);
    return path;
  };
  const caminoQuieto = () => safe(() => { const p = trazarCamino(); if (p) { p.style.strokeDasharray = 'none'; p.style.strokeDashoffset = '0'; } });
  let ancho = window.innerWidth;
  let rz;
  window.addEventListener('resize', () => {
    if (window.innerWidth === ancho) return;
    ancho = window.innerWidth;
    clearTimeout(rz);
    rz = setTimeout(caminoQuieto, 200);
  });

  if (!hasGSAP || RM) { caminoQuieto(); return; }

  // ---------- 5. Scroll suave ----------
  safe(() => {
    if (!window.Lenis) return;
    lenis = new Lenis({ lerp: M.lerp });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      // el enlace de WhatsApp nace con href="#" y luego cambia: solo se desliza si sigue siendo un ancla
      const dest = id.startsWith('#') && id.length > 1 && $(id);
      if (!dest) return;
      e.preventDefault();
      lenis.scrollTo(dest, { offset: id === '#inicio' ? 0 : -($('[data-barra]').offsetHeight + 8), duration: 1.4 });
    }));
  });

  // ---------- 6. Firma: cae el agua, la tela se oscurece, gotea, sube el café y el vapor lleva al botón ----------
  let tl = null;
  const firma = () => {
    const portada = $('[data-portada]');
    const ch = $('.escena__chorreador', portada);
    const chorro = $('.ch-chorro', ch);
    const mancha = $$('.ch-mancha path', ch);
    const goteo = $$('.ch-hilo, .ch-gota', ch);
    const cafe = $('.ch-cafe', ch);
    const vapor = $('.ch-vapor', ch);
    const molido = $('.ch-molido', ch);
    const bolsa = $('.bolsa--escena', portada);
    const rama = $('.escena__rama', portada);
    const granos = $('.granos', portada);
    const simbolo = $('[data-trazo]', portada);
    const titulo = $('.marca__nombre', portada);
    const textos = $$('[data-pieza-texto]', portada);
    const boton = $('[data-camino-hasta]', portada);
    const camino = trazarCamino();

    const largo = (el) => { const L = el.getTotalLength(); el.style.strokeDasharray = `${L} ${L}`; return L; };
    mancha.forEach((p) => { p._L = largo(p); });
    const Ls = largo(simbolo);
    const Lch = largo(chorro);
    const Lc = camino ? largo(camino) : 0;
    const split = window.SplitText ? new SplitText(titulo, { type: 'lines,words,chars', mask: 'lines', linesClass: 'titulo-linea', wordsClass: 'palabra' }) : null;

    const hay = (x) => (Array.isArray(x) ? x.length > 0 : !!x);
    const t = gsap.timeline({ defaults: { ease: M.ease } });
    // envoltura que salta lo que no existe (en celular no hay línea de vuelo)
    const api = {
      fromTo: (o, f, to, p) => { if (hay(o)) t.fromTo(o, f, to, p); return api; },
      to: (o, v, p) => { if (hay(o)) t.to(o, v, p); return api; },
    };
    api
      .fromTo(ch, { autoAlpha: 0, y: M.dist }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0)
      .fromTo(bolsa, { autoAlpha: 0, y: -46, rotation: -4 }, { autoAlpha: 1, y: 0, rotation: 0, duration: 0.8, ease: 'back.out(1.5)' }, 0.15)
      .fromTo(rama, { autoAlpha: 0, rotation: 10 }, { autoAlpha: 1, rotation: 0, duration: 1.4 }, 0.1)
      .fromTo(granos, { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: M.pop }, 0.55)
      .fromTo(simbolo, { strokeDashoffset: Ls }, { strokeDashoffset: 0, duration: 0.9, ease: M.easeIO }, 0.25)
      .fromTo(split ? split.chars : titulo, { yPercent: 110, autoAlpha: split ? 1 : 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.035 }, 0.45)
      .fromTo(textos, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }, 1.0)
      // el agua cae en la bolsa
      .fromTo(chorro, { autoAlpha: 1, strokeDashoffset: Lch }, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.in' }, 0.7)
      .fromTo(molido, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.7)
      // la tela se oscurece línea por línea, de arriba abajo
      .fromTo(mancha, { strokeDashoffset: (i, el) => el._L }, { strokeDashoffset: 0, duration: 0.4, ease: 'power1.out', stagger: { amount: 1.1 } }, 1.0)
      .fromTo(goteo, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 1.75)
      .fromTo(cafe, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 1, ease: M.easeIO }, 1.9)
      .to(chorro, { autoAlpha: 0, duration: 0.5 }, 2.1)
      .fromTo(vapor, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 2.4)
      // el vapor sigue como línea de vuelo hasta el botón
      .fromTo(camino, { strokeDashoffset: Lc }, { strokeDashoffset: 0, duration: 1, ease: M.easeIO }, 2.55)
      .fromTo(boton, { scale: 0.94 }, { scale: 1, duration: 0.5, ease: M.pop }, 3.4);
    return t;
  };

  safe(() => {
    // Al cambiar de idioma la portada ya se vio: queda quieta y completa
    if (vieneDeIdioma) { caminoQuieto(); return; }
    const portada = $('[data-portada]');
    const letras = d.fonts ? Promise.all(['400 1em "Castoro Titling"', 'italic 400 1em "Castoro"'].map((f) => d.fonts.load(f))).then(() => d.fonts.ready) : Promise.resolve();
    Promise.race([letras.catch(() => null), new Promise((r) => setTimeout(r, 2500))]).then(() => safe(() => {
      tl = firma();
      setTimeout(() => { if (tl && tl.progress() < 1 && !tl.isActive()) tl.progress(1); }, 7000);
    }));
    const saltar = () => { if (tl && tl.isActive()) tl.progress(1); };
    portada.addEventListener('pointerdown', saltar);
    d.addEventListener('keydown', saltar, { once: true });
  });

  // ---------- 8. Las bolsas se acomodan en el estante y las etiquetas se mecen ----------
  safe(() => {
    $$('[data-estante]').forEach((estante) => {
      const objetos = $$('.producto__objeto > *', estante);
      const etiquetas = $$('.etiqueta', estante);
      gsap.timeline({ scrollTrigger: { trigger: estante, start: 'top 78%', once: true } })
        // al terminar se borran los estilos de GSAP: si no, su «scale: none» impedía que la bolsa se achicara con 125 g
        .from(objetos, { autoAlpha: 0, y: -60, duration: 0.8, ease: 'back.out(1.3)', stagger: 0.13, clearProps: 'transform,translate,rotate,scale,opacity,visibility' })
        .from(etiquetas, { autoAlpha: 0, y: -14, rotation: -9, transformOrigin: '50% -1.6rem', duration: 1.5, ease: 'elastic.out(1, 0.45)', stagger: 0.13 }, 0.35);
    });
    const regalo = $('.producto--regalo .etiqueta');
    if (regalo) gsap.from(regalo, { autoAlpha: 0, y: M.dist, duration: M.dur, scrollTrigger: { trigger: regalo, start: 'top 85%', once: true } });
    const caja = $('.caja');
    if (caja) gsap.from(caja, { autoAlpha: 0, y: M.dist * 1.5, rotation: -2, duration: 1, scrollTrigger: { trigger: caja, start: 'top 85%', once: true } });
  });

  // ---------- 8c. La cordillera se graba al llegar ----------
  safe(() => {
    const perfil = $('[data-perfil]');
    if (!perfil) return;
    const cresta = $('[data-cresta]', perfil);
    const trama = $$('[data-trama] path', perfil);
    const cotas = $$('[data-cota]', perfil);
    const etiquetas = $$('.perfil__cotas li', perfil);
    const Lc = cresta.getTotalLength();
    cresta.style.strokeDasharray = `${Lc} ${Lc}`;
    trama.forEach((p) => { p._L = p.getTotalLength(); p.style.strokeDasharray = `${p._L} ${p._L}`; });
    gsap.timeline({ scrollTrigger: { trigger: perfil, start: 'top 75%', once: true } })
      .fromTo(cresta, { strokeDashoffset: Lc }, { strokeDashoffset: 0, duration: 1.6, ease: M.easeIO }, 0)
      .fromTo(trama, { strokeDashoffset: (i, el) => el._L }, { strokeDashoffset: 0, duration: 0.9, ease: 'power1.out', stagger: { amount: 1.2 } }, 0.3)
      .from(cotas, { autoAlpha: 0, y: -16, duration: 0.5, ease: M.pop, stagger: 0.15 }, 1.2)
      .from(etiquetas, { autoAlpha: 0, y: 10, duration: 0.6, stagger: 0.15 }, 1.3);
  });
})();
