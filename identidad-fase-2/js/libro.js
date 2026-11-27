/* Gloz Coffee · Libro de marca
   Lo propio del libro. La portada, el scroll suave y los revelados viven en muestra.js. */
(() => {
  'use strict';
  const d = document;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const safe = (fn) => { try { return fn(); } catch (e) { console.warn('[libro]', e); return null; } };

  // 1. Barra fija: aparece al dejar la portada y se esconde en el contacto (funciona sin GSAP)
  safe(() => {
    const barra = $('[data-barra]');
    const portada = $('[data-portada]');
    const contacto = $('#contacto');
    if (!barra || !portada || !('IntersectionObserver' in window)) return;
    let enPortada = true;
    let enContacto = false;
    const pintar = () => barra.classList.toggle('barra--visible', !enPortada && !enContacto);
    new IntersectionObserver(([e]) => { enPortada = e.isIntersecting; pintar(); }, { rootMargin: '-35% 0px 0px 0px' }).observe(portada);
    if (contacto) new IntersectionObserver(([e]) => { enContacto = e.isIntersecting; pintar(); }, { threshold: 0.25 }).observe(contacto);
  });

  // 2. La bolsa gira de frente a reverso
  safe(() => {
    const boton = $('[data-voltear]');
    const bolsas = $('[data-bolsas]');
    if (!boton || !bolsas) return;
    boton.addEventListener('click', () => {
      const reverso = bolsas.classList.toggle('is-reverso');
      boton.setAttribute('aria-pressed', String(reverso));
      boton.textContent = reverso ? 'Ver el frente' : 'Ver el reverso';
    });
  });

  // 3. La caja de regalo se abre
  safe(() => {
    const boton = $('[data-abrir-caja]');
    const escena = $('[data-caja]');
    if (!boton || !escena) return;
    boton.addEventListener('click', () => {
      const abierta = escena.classList.toggle('caja-abierta');
      boton.setAttribute('aria-pressed', String(abierta));
      boton.textContent = abierta ? 'Cerrar la caja' : 'Abrir la caja';
    });
  });

  // 4. La fila de perforación de cada sección se dibuja al llegar a ella
  safe(() => {
    const secciones = $$('main > .sec:not(.contacto)');
    if (RM || !('IntersectionObserver' in window)) { secciones.forEach((s) => s.classList.add('sec--abierta')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('sec--abierta'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -15% 0px' });
    secciones.forEach((s) => io.observe(s));
  });

  if (!hasGSAP || RM) return;

  // 5. Cada dato de «La idea» cae como un matasellos
  safe(() => {
    $$('[data-matasello-in] .dato__sello').forEach((sello) => {
      gsap.fromTo(sello, { autoAlpha: 0, scale: 1.45, rotation: -12 }, {
        autoAlpha: 1, scale: 1, rotation: 0, duration: 0.3, ease: 'power4.in',
        scrollTrigger: { trigger: sello, start: 'top 82%', once: true },
      });
    });
  });

  // 6. La barra del reparto y la banda de proceso se llenan
  safe(() => {
    const reparto = $$('[data-reparto] span');
    if (reparto.length) gsap.from(reparto, { width: 0, duration: 1.1, ease: 'power3.inOut', stagger: 0.08, scrollTrigger: { trigger: '[data-reparto]', start: 'top 85%', once: true } });
    const banda = $$('[data-banda] li');
    if (banda.length) gsap.from(banda, { autoAlpha: 0, y: 14, duration: 0.6, ease: 'power3.out', stagger: 0.06, scrollTrigger: { trigger: '[data-banda]', start: 'top 88%', once: true } });
  });

  // 7. Los sellos de los lotes se acomodan en el álbum, uno por uno
  safe(() => {
    const lotes = $$('[data-lote] .lote__sello');
    if (lotes.length) gsap.from(lotes, { autoAlpha: 0, y: 28, rotation: (i) => [-4, 3, -2][i % 3], duration: 0.8, ease: 'power3.out', stagger: 0.14, scrollTrigger: { trigger: '.album', start: 'top 80%', once: true } });
  });

  // 8. El último matasellos cae sobre el botón de contacto
  safe(() => {
    const final = $('[data-matasellos-final]');
    if (!final) return;
    gsap.fromTo(final, { autoAlpha: 0, scale: 1.5 }, { autoAlpha: 1, scale: 1, duration: 0.26, ease: 'power4.in', scrollTrigger: { trigger: '[data-final]', start: 'top 85%', once: true } });
  });
})();
