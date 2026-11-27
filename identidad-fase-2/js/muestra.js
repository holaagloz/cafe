/* Hoja de muestra · Correo de altura
   Firma: la cresta se dibuja, la trama se llena por densidad, cae el matasellos
   y la línea de vuelo lleva hasta el botón. */
(() => {
  'use strict';

  // 1. Ayudantes y banderas
  const d = document;
  const html = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const safe = (fn) => { try { return fn(); } catch (e) { console.warn('[muestra]', e); return null; } };

  if (!hasGSAP) html.classList.remove('js');
  else {
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  // Movimiento de la marca: preciso, táctil, pausado
  const M = {
    ease: 'power3.out',
    easeIO: 'power3.inOut',
    pop: 'back.out(1.4)',
    dur: 0.9,
    stagger: 0.06,
    dist: 24,
    lerp: 0.09,
  };

  // 2. Fondo y letra (funcionan siempre, con o sin GSAP)
  const FONDOS = { azul: '#2B4592', cafetal: '#1A5226' };
  const LETRAS = {
    grabado: ['400 1em "Castoro Titling"', 'italic 400 1em "Castoro"'],
    didona: ['400 1em "Bodoni Moda"', 'italic 400 1em "Bodoni Moda"'],
  };
  const tema = $('meta[name="theme-color"]');
  const marcar = (attr, k) => $$(`[data-${attr}-op]`).forEach((o) => o.setAttribute('aria-pressed', String(o.dataset[`${attr}Op`] === k)));
  const ponerFondo = (k) => {
    if (!FONDOS[k]) return false;
    html.dataset.fondo = k;
    if (tema) tema.setAttribute('content', FONDOS[k]);
    marcar('fondo', k);
    return true;
  };
  const ponerLetra = (k) => {
    if (!LETRAS[k]) return false;
    html.dataset.letra = k;
    marcar('letra', k);
    return true;
  };
  // ?fondo=cafetal&letra=didona en la dirección abre la hoja directo en esa versión
  const q = new URLSearchParams(location.search);
  ponerFondo(q.get('fondo'));
  ponerLetra(q.get('letra'));
  $$('[data-fondo-op]').forEach((b) => b.addEventListener('click', () => {
    html.classList.add('fondo-anim');
    ponerFondo(b.dataset.fondoOp);
  }));
  $$('[data-letra-op]').forEach((b) => b.addEventListener('click', () => {
    if (ponerLetra(b.dataset.letraOp)) rehacerPortada();
  }));

  // 3. Línea de vuelo: del sello al botón, con las posiciones reales
  const trazarCamino = () => {
    const portada = $('[data-portada]');
    const svg = $('.camino', portada);
    const desde = $('[data-camino-desde]');
    const hasta = $('[data-camino-hasta]');
    if (!svg || !desde || !hasta) return null;
    const h = portada.getBoundingClientRect();
    const a = desde.getBoundingClientRect();
    const b = hasta.getBoundingClientRect();
    const path = $('path', svg);
    svg.setAttribute('viewBox', `0 0 ${h.width} ${h.height}`);
    const y2 = b.top + b.height / 2 - h.top;
    const x2 = b.left - h.left - 10;
    let dPath;
    if (window.innerWidth >= 900) {
      // escritorio: sale del costado del sello a la altura de la cresta, baja en diagonal y entra al botón
      const x1 = a.right - h.left + 8;
      const y1 = a.top + a.height * 0.62 - h.top;
      const mid = x1 + Math.max(18, (x2 - x1) * 0.28);
      const xd = Math.min(x2 - 18, mid + Math.abs(y2 - y1));
      dPath = `M${x1} ${y1}H${mid}L${xd} ${y2}H${x2}`;
    } else {
      // celular: corre por el margen izquierdo, como una guía del álbum
      const x1 = a.left - h.left - 8;
      const y1 = a.top + a.height * 0.62 - h.top;
      const gx = Math.max(6, (b.left - h.left) * 0.45);
      dPath = `M${x1} ${y1}H${gx}V${y2}H${x2}`;
    }
    path.setAttribute('d', dPath);
    return path;
  };

  let tl = null;
  let split = null;

  // 4. La firma de la portada (la misma función que usará el libro)
  const firmaPortada = () => {
    const portada = $('[data-portada]');
    const sello = $('.sello', portada);
    const cresta = $('[data-cresta]', portada);
    const tramas = $$('[data-trama] path:not([data-punteado])', portada);
    const punteado = $$('[data-punteado]', portada);
    const fijos = $$('[data-sello-fijo]', portada);
    const detalles = $$('.grab-sol, .grab-cota', portada);
    const matasellos = $('[data-matasellos]', portada);
    const titulo = $('.marca__nombre', portada);
    const simbolo = $$('.marca__simbolo [data-trazo]', portada);
    const textos = $$('[data-pieza-texto]', portada);
    const boton = $('[data-pieza-boton]', portada);
    const camino = trazarCamino();

    const largo = (el) => { const L = el.getTotalLength(); el.style.strokeDasharray = `${L} ${L}`; return L; };
    tramas.forEach((p) => { p._L = largo(p); });
    simbolo.forEach((p) => { p._L = largo(p); });
    const Lc = cresta ? largo(cresta) : 0;
    const Lcam = camino ? largo(camino) : 0;

    split = window.SplitText ? new SplitText(titulo, { type: 'lines,words,chars', mask: 'lines', linesClass: 'linea', wordsClass: 'palabra' }) : null;

    const t = gsap.timeline({ defaults: { ease: M.ease } });
    t.fromTo(sello, { autoAlpha: 0, y: M.dist }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0)
      .fromTo(cresta, { strokeDashoffset: Lc }, { strokeDashoffset: 0, duration: 1.1, ease: M.easeIO }, 0.25)
      .fromTo(tramas, { strokeDashoffset: (i, el) => el._L }, { strokeDashoffset: 0, duration: 0.5, ease: 'power1.out', stagger: { amount: 1.15 } }, 0.55)
      .fromTo(punteado, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, stagger: 0.03 }, 1.35)
      .fromTo(fijos, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.05 }, 0.75)
      .fromTo(detalles, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 1.4)
      .fromTo(simbolo, { strokeDashoffset: (i, el) => el._L }, { strokeDashoffset: 0, duration: 0.9, ease: M.easeIO, stagger: 0.12 }, 1.1)
      .fromTo(split ? split.chars : titulo, { yPercent: 110, autoAlpha: split ? 1 : 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.035 }, 1.3)
      .fromTo(textos, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.07 }, 1.75)
      // el golpe del matasellos
      .fromTo(matasellos, { autoAlpha: 0, scale: 1.45 }, { autoAlpha: 1, scale: 1, duration: 0.24, ease: 'power4.in' }, 2.05)
      .to(sello, { scale: 0.982, duration: 0.07, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 2.29)
      .fromTo(camino, { strokeDashoffset: Lcam }, { strokeDashoffset: 0, duration: 0.9, ease: M.easeIO }, 2.35)
      .fromTo(boton, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: M.pop }, 2.85);
    return t;
  };

  // Al cambiar la letra, el titular cambia de ancho: se rehace la portada en su estado final,
  // sin repetir la firma, cuando la letra nueva ya cargó.
  function rehacerPortada() {
    const caras = LETRAS[html.dataset.letra] || [];
    const listo = d.fonts ? Promise.all(caras.map((f) => d.fonts.load(f))).catch(() => null) : Promise.resolve();
    listo.then(() => safe(() => {
      if (hasGSAP && !RM && tl) {
        tl.progress(1);
        tl.kill();
        tl = null;
        if (split) { split.revert(); split = null; }
        tl = firmaPortada();
        tl.progress(1);
      } else {
        const p = trazarCamino();
        if (p) { p.style.strokeDasharray = 'none'; p.style.strokeDashoffset = '0'; }
      }
      if (hasGSAP) ScrollTrigger.refresh();
    }));
  }

  // La línea de vuelo se ve siempre completa y se recalcula si cambia el ancho
  safe(trazarCamino);
  let ancho = window.innerWidth;
  let rCamino;
  window.addEventListener('resize', () => {
    if (window.innerWidth === ancho) return;
    ancho = window.innerWidth;
    clearTimeout(rCamino);
    rCamino = setTimeout(() => safe(() => {
      const p = trazarCamino();
      if (p) { p.style.strokeDasharray = 'none'; p.style.strokeDashoffset = '0'; }
    }), 200);
  });

  const repetir = $('[data-ver-de-nuevo]');
  const aviso = $('[data-aviso-rm]');
  const golpe = $('[data-golpe]');

  if (!hasGSAP) {
    if (repetir) repetir.hidden = true;
    if (golpe) golpe.hidden = true;
    return;
  }

  // 6. Menos movimiento: nada corre solo; «Ver de nuevo» solo funde
  if (RM) {
    if (aviso) aviso.hidden = false;
    if (repetir) repetir.addEventListener('click', () => {
      gsap.fromTo('[data-portada] [data-pieza], [data-portada] [data-pieza-texto], [data-portada] [data-pieza-boton], [data-matasellos]',
        { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, stagger: 0.08, ease: 'none' });
    });
    if (golpe) golpe.addEventListener('click', () => {
      gsap.fromTo('[data-mini-matasellos] svg', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'none' });
    });
    return;
  }

  // 7. Scroll suave
  safe(() => {
    if (!window.Lenis) return;
    const lenis = new Lenis({ lerp: M.lerp });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const dest = id.length > 1 && $(id);
      if (!dest) return;
      e.preventDefault();
      lenis.scrollTo(dest, { offset: -8, duration: 1.4 });
    }));
  });

  // 8. Revelados al bajar: un solo gesto, sobrio
  safe(() => {
    $$('[data-reveal]').forEach((el) => {
      gsap.from(el, { autoAlpha: 0, y: M.dist, duration: M.dur, ease: M.ease, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    $$('[data-draw] path').forEach((p) => {
      const L = p.getTotalLength();
      gsap.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.4, ease: M.easeIO, scrollTrigger: { trigger: p, start: 'top 85%', once: true } });
    });
  });

  // El matasellos de la sección de piezas
  safe(() => {
    if (!golpe) return;
    const mini = $('[data-mini-matasellos]');
    const svg = $('svg', mini);
    golpe.addEventListener('click', () => {
      gsap.timeline()
        .fromTo(svg, { autoAlpha: 0, scale: 1.5 }, { autoAlpha: 1, scale: 1, duration: 0.24, ease: 'power4.in' })
        .to(mini, { scale: 0.97, duration: 0.07, yoyo: true, repeat: 1, ease: 'power1.inOut' });
    });
  });

  // 9. Arranque de la firma: espera las letras (máximo 1,2 s)
  safe(() => {
    const portada = $('[data-portada]');
    // espera la letra del titular antes de medirlo (máximo 2,5 s); si no, SplitText corta mal las líneas
    const letrasTitulo = d.fonts ? Promise.all((LETRAS[html.dataset.letra] || []).map((f) => d.fonts.load(f))).then(() => d.fonts.ready) : Promise.resolve();
    Promise.race([letrasTitulo.catch(() => null), new Promise((r) => setTimeout(r, 2500))])
      .then(() => safe(() => {
        tl = firmaPortada();
        // respaldo: si algo se detiene, la portada queda completa
        setTimeout(() => { if (tl && tl.progress() < 1 && !tl.isActive()) tl.progress(1); }, 7000);
      }));
    // un toque salta la firma
    const saltar = () => { if (tl && tl.isActive()) tl.progress(1); };
    portada.addEventListener('pointerdown', saltar);
    d.addEventListener('keydown', saltar, { once: true });
    if (repetir) repetir.addEventListener('click', () => {
      if (!tl) return;
      window.scrollTo({ top: 0 });
      tl.restart();
    });
  });
})();
