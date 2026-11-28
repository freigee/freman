// Movimiento: GSAP + ScrollTrigger + Lenis.
// Un momento firma (el leudado y el viaje del pan) y pocos efectos con motivo.
import { $, $$ } from './util.js';

const fmtNum = new Intl.NumberFormat('es-AR');

export function initAnimaciones() {
  const gsap = window.gsap;
  const ST = window.ScrollTrigger;
  const html = document.documentElement;

  if (!gsap || !ST) {
    html.classList.remove('anim');
    return;
  }
  window.__fremanAnim = true;
  gsap.registerPlugin(ST);

  // ---------- Scroll suave ----------
  let lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.11, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ST.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented) return;
    const id = a.getAttribute('href');
    const destino = id.length > 1 && document.querySelector(id);
    if (!destino) return;
    e.preventDefault();
    const offset = -($('[data-header]').offsetHeight + 8);
    const enfocar = () => {
      if (!destino.hasAttribute('tabindex')) destino.setAttribute('tabindex', '-1');
      destino.focus({ preventScroll: true });
    };
    if (lenis) lenis.scrollTo(destino, { offset, duration: 1.4, onComplete: enfocar });
    else { destino.scrollIntoView(); enfocar(); }
    history.replaceState(null, '', id);
  });

  const intro = hero(gsap);
  viaje(gsap, ST, intro);
  cifras(gsap, ST);
  domos(gsap);
  squeeze(gsap);
  nosotros(gsap);
  galeria(gsap);
  bandeja(gsap);
  final(gsap);
  revelar(gsap, ST);

  document.addEventListener('catalogo:filtrado', () => ST.refresh());
  window.addEventListener('load', () => ST.refresh());
}

/* ---------- El leudado ---------- */
function hero(gsap) {
  const tl = gsap.timeline({ delay: 0.2 });
  // las letras suben una por una desde la línea de base, como si salieran del horno
  gsap.set('.hero__marca', { clipPath: 'inset(-60% -10% 0% -10%)' });
  tl.fromTo('.hero__marca span',
      { opacity: 0, yPercent: 105, rotation: 4, scaleY: 1.12 },
      { opacity: 1, yPercent: 0, rotation: 0, scaleY: 1, duration: 1.1, ease: 'expo.out', stagger: 0.09 })
    .set('.hero__marca', { clipPath: 'none' })
    // la masa sube: crece más de alto que de ancho, lenta
    .fromTo('[data-leudo]',
      { y: 0, yPercent: 100, scaleX: 0.86, scaleY: 0.55 },
      { yPercent: 0, scaleX: 1, scaleY: 1, duration: 1.7, ease: 'power2.inOut' }, 0.55)
    // se pasa un poquito y se asienta
    .to('[data-leudo]', { scaleY: 1.03, scaleX: 0.99, duration: 0.32, ease: 'sine.out' }, '-=.3')
    .to('[data-leudo]', { scaleY: 1, scaleX: 1, duration: 0.6, ease: 'sine.inOut' })
    // gana brillo: un reflejo lo recorre
    .fromTo('[data-brillo]',
      { opacity: 1, backgroundPosition: '160% 0' },
      { backgroundPosition: '-60% 0', duration: 1.3, ease: 'power2.inOut' }, '-=1.15')
    .to('[data-brillo]', { opacity: 0, duration: 0.4 })
    .fromTo('.hero__tagline',
      { opacity: 0, letterSpacing: '1.2em' },
      { opacity: 1, letterSpacing: '0.48em', duration: 1.2, ease: 'power3.out' }, '-=1.4')
    .fromTo('.hero__texto [data-hero-in]',
      { opacity: 0, y: 26 },
      { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.1 }, '-=1')
    .fromTo('.hero__texto', { '--trazo': 0 }, { '--trazo': 1, duration: 1.2, ease: 'power2.inOut' }, '<')
    .fromTo('[data-fab]',
      { scaleY: 0, scaleX: 0.7, transformOrigin: '50% 100%' },
      { scaleY: 1, scaleX: 1, duration: 0.7, ease: 'back.out(2)' }, '-=.5')
    .add(() => { $('[data-hero-slot]').style.clipPath = 'none'; });
  return tl;
}

/* ---------- El pan viaja del hero a su tarjeta ---------- */
function viaje(gsap, ST, intro) {
  const slot = $('[data-hero-slot]');
  const viajero = $('[data-viajero]');
  const destino = $('[data-destino-viaje]');
  if (!slot || !viajero || !destino) return;

  const d = { x: 0, y: 0, s: 1 };
  const medir = () => {
    const a = slot.getBoundingClientRect();
    const b = destino.getBoundingClientRect();
    if (!a.width || !b.width) return;
    // la imagen usa object-fit: contain → ancho real del pan dentro de su caja
    const ar = destino.width / destino.height || 900 / 584;
    const anchoPan = Math.min(b.width, b.height * ar);
    d.x = b.left + b.width / 2 - (a.left + a.width / 2);
    d.y = b.top + b.height / 2 - (a.top + a.height / 2);
    d.s = anchoPan / a.width;
  };
  ST.addEventListener('refreshInit', medir);
  medir();

  gsap.set(destino, { opacity: 0 });
  const visible = () => destino.offsetParent !== null;

  const sync = (p) => {
    if (p > 0.002) {
      if (intro.isActive()) intro.progress(1);
      slot.style.clipPath = 'none';
    }
    if (!visible()) {
      // el Premium está filtrado: el pan se desvanece en el camino
      gsap.set(viajero, { autoAlpha: Math.max(0, Math.min(1, (0.75 - p) / 0.25)) });
      return;
    }
    const llego = p >= 0.995;
    gsap.set(viajero, { autoAlpha: llego ? 0 : 1 });
    gsap.set(destino, { opacity: llego ? 1 : 0 });
  };

  const tl = gsap.timeline({
    scrollTrigger: {
      start: 0,
      endTrigger: destino,
      end: 'center 60%',
      scrub: 0.7,
      invalidateOnRefresh: true,
      onUpdate: (self) => sync(self.progress),
      onRefresh: (self) => sync(self.progress),
    },
  });
  // se achica rápido al principio para no tapar el titular; la posición avanza pareja
  tl.to(viajero, { x: () => d.x, y: () => d.y, ease: 'none', duration: 1 }, 0)
    .fromTo(viajero, { scale: 1 }, { scale: () => Math.min(d.s, 0.62), ease: 'power2.out', duration: 0.3 }, 0)
    .to(viajero, { scale: () => d.s, ease: 'sine.inOut', duration: 0.7 }, 0.3)
    .to(viajero, { rotation: -14, rotationY: 20, duration: 0.5, ease: 'sine.inOut' }, 0)
    .to(viajero, { rotation: 0, rotationY: 0, duration: 0.5, ease: 'sine.inOut' }, 0.5);
}

/* ---------- Contadores ---------- */
function cifras(gsap, ST) {
  // los números crecen desde 0 hasta la cifra real cada vez que la sección entra en pantalla
  $$('[data-contar]').forEach((el) => {
    const fin = +el.dataset.contar;
    const mas = el.hasAttribute('data-sin-mas') ? '' : '+';
    const o = { v: 0 };
    const pintar = () => { el.textContent = mas + fmtNum.format(Math.round(o.v)); };
    pintar();
    const tw = gsap.to(o, {
      v: fin, duration: fin > 100 ? 2.6 : 1.6, ease: 'power3.out', paused: true, onUpdate: pintar,
      onComplete: () => gsap.fromTo(el, { scale: 1.08 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1, .4)' }),
    });
    gsap.set(el, { display: 'inline-block', transformOrigin: '0% 100%' });
    ST.create({
      trigger: el, start: 'top 90%', end: 'bottom top',
      onEnter: () => tw.restart(), onEnterBack: () => tw.restart(),
    });
  });
  // las dos cúpulas 10 / 12 cm suben una después de la otra
  gsap.from('.cifra__domos svg', {
    scaleY: 0, transformOrigin: '50% 100%', duration: 0.9, ease: 'back.out(1.8)', stagger: 0.18,
    scrollTrigger: { trigger: '.cifra__domos', start: 'top 90%', once: true },
  });
}

/* ---------- Separadores en cúpula: suben como masa ---------- */
function domos(gsap) {
  $$('.domo').forEach((el) => {
    gsap.fromTo(el, { '--subida': 0.2 }, {
      '--subida': 1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 50%', scrub: true },
    });
  });
}

/* ---------- Squeeze test: el titular se aprieta con el pan y queda apelmazado ---------- */
function squeeze(gsap) {
  const video = $('[data-squeeze-video]');
  const a = $('[data-sq-a]');
  const b = $('[data-sq-b]');
  if (!video || !a || !b) return;

  gsap.from('.squeeze__marco', {
    yPercent: 14, scale: 0.92, ease: 'none',
    scrollTrigger: { trigger: '.squeeze', start: 'top bottom', end: 'top 30%', scrub: true },
  });

  // tiempos medidos sobre el video (9 s): aprieta ~2 s y el pan queda marcado hasta el final
  const apriete = [[0, 0], [1.9, 0], [2.6, 1], [4.4, 1], [6.2, 0.8], [8.5, 0.75], [8.94, 0]];
  const hundido = [[0, 0], [4.5, 0], [5.6, 1], [8.5, 1], [8.94, 0]];
  const interp = (k, t) => {
    for (let i = 1; i < k.length; i++) {
      if (t <= k[i][0]) {
        const [t0, v0] = k[i - 1], [t1, v1] = k[i];
        const f = (t - t0) / (t1 - t0);
        return v0 + (v1 - v0) * (0.5 - Math.cos(Math.PI * f) / 2);
      }
    }
    return 0;
  };
  let activo = false;
  const loop = () => {
    if (!activo) return;
    const t = video.currentTime;
    const s = interp(apriete, t);
    const r = interp(hundido, t);
    a.style.transform = `scale(${1 + 0.07 * s}, ${1 - 0.3 * s})`;
    b.style.transform = `translateY(${0.03 * r}em) scale(${1 + 0.03 * r}, ${1 - 0.1 * r})`;
    requestAnimationFrame(loop);
  };
  new IntersectionObserver(([e]) => {
    activo = e.isIntersecting;
    if (activo) requestAnimationFrame(loop);
  }).observe(video);
}

/* ---------- Nosotros: parallax suave en las fotos ---------- */
function nosotros(gsap) {
  $$('[data-parallax]').forEach((fig) => {
    const v = +fig.dataset.parallax;
    gsap.fromTo($('img', fig), { yPercent: -v }, {
      yPercent: v, ease: 'none',
      scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

/* ---------- Galería horizontal de fábrica ---------- */
function galeria(gsap) {
  const sec = $('[data-galeria]');
  const pista = $('[data-galeria-pista]');
  if (!sec || !pista) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const distancia = () => Math.max(0, pista.scrollWidth - window.innerWidth);
    // si las fotos entran enteras en la pantalla no hay nada que desplazar: sin pin
    if (distancia() < 40) return;
    sec.classList.add('pineada');
    const tw = gsap.to(pista, {
      x: () => -distancia(), ease: 'none',
      scrollTrigger: {
        trigger: sec, start: 'center center', end: () => '+=' + distancia(),
        pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
      },
    });
    // parallax interno: cada foto se corre un poco dentro de su marco
    return () => { sec.classList.remove('pineada'); tw.scrollTrigger?.kill(); gsap.set(pista, { clearProps: 'transform' }); };
  });
}

/* ---------- Cómo pedir: las ilustraciones caen en la bandeja ---------- */
function bandeja(gsap) {
  const imgs = $$('[data-bandeja] .ilus');
  if (!imgs.length) return;
  gsap.fromTo(imgs,
    { yPercent: -60, opacity: 0, scale: 0.6, rotation: -10 },
    {
      yPercent: 0, opacity: 1, scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(1.7)', stagger: 0.22,
      scrollTrigger: { trigger: '[data-bandeja]', start: 'top 72%', once: true },
    });
}

/* ---------- CTA final: las letras leudan ---------- */
function final(gsap) {
  const h = $('[data-final]');
  if (!h) return;
  const texto = h.textContent.trim();
  h.setAttribute('aria-label', texto);
  h.innerHTML = [...texto].map((c) =>
    `<span class="letra${/[¿?]/.test(c) ? ' signo' : ''}" aria-hidden="true">${c}</span>`).join('');
  gsap.from($$('.letra', h), {
    yPercent: 40, scaleY: 0.4, opacity: 0, transformOrigin: '50% 100%',
    duration: 1.1, ease: 'elastic.out(1, .65)', stagger: 0.05,
    scrollTrigger: { trigger: h, start: 'top 82%', once: true },
  });
}

/* ---------- Entradas del resto de la página ---------- */
function revelar(gsap, ST) {
  // Títulos: cada palabra sube desde atrás de una línea invisible
  $$('.titulo-xl, .nosotros__titulo, .squeeze__titulo .sq').forEach((t) => {
    if (!t.querySelector('.palabra')) {
      const texto = t.textContent.trim();
      const palabras = texto.split(/\s+/).map((w) =>
        `<span class="palabra" aria-hidden="true"><span class="palabra__in">${w}</span></span>`).join(' ');
      // aria-label no vale en un <span> sin rol: ahí el texto para el lector va oculto adentro
      if (t.tagName === 'SPAN') {
        t.innerHTML = `<span class="sr-only">${texto}</span>${palabras}`;
      } else {
        t.setAttribute('aria-label', texto);
        t.innerHTML = palabras;
      }
    }
    gsap.from($$('.palabra__in', t), {
      yPercent: 110, rotation: 3, duration: 1, ease: 'expo.out', stagger: 0.08,
      scrollTrigger: { trigger: t, start: 'top 88%', once: true },
    });
  });

  // Tarjetas del catálogo: leudan al entrar (el Premium solo anima el texto,
  // porque su foto es el destino del pan que viaja desde el hero)
  ST.batch('.card:not([data-id="premium"])', {
    start: 'top 90%', once: true,
    onEnter: (cards) => gsap.from(cards, {
      y: 60, scaleY: 0.92, opacity: 0, transformOrigin: '50% 100%',
      duration: 0.9, ease: 'power3.out', stagger: 0.12, clearProps: 'transform,opacity',
    }),
  });
  gsap.from('.card[data-id="premium"] .card__cuerpo', {
    y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.card[data-id="premium"]', start: 'top 85%', once: true },
  });

  // Listas: aparecen escalonadas
  const escalon = (sel, desde) => ST.batch(sel, {
    start: 'top 90%', once: true,
    onEnter: (els) => gsap.from(els, { ...desde, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
  escalon('.porque__lista li', { y: 40, opacity: 0 });
  escalon('.faq__item', { x: -30, opacity: 0 });
  escalon('.datos > div', { y: 24, opacity: 0 });
  escalon('.footer__in > *', { y: 30, opacity: 0 });
  escalon('.squeeze__p, .squeeze__nota, .nosotros__texto p', { y: 24, opacity: 0 });
  escalon('.bandeja__paso h3, .bandeja__paso p', { y: 16, opacity: 0 });

  // Muestras: el texto y el formulario entran de costado, uno contra el otro
  gsap.from('.muestra__texto', {
    xPercent: -8, opacity: 0, duration: 1.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.muestra', start: 'top 78%', once: true },
  });
  gsap.from('.muestra__form', {
    xPercent: 8, opacity: 0, duration: 1.1, ease: 'power3.out', delay: 0.1,
    scrollTrigger: { trigger: '.muestra', start: 'top 78%', once: true },
  });

  // El mapa se abre de abajo hacia arriba, como una cúpula que crece
  gsap.from('.retiro__mapa', {
    clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0 0)', duration: 1.4, ease: 'power3.inOut',
    scrollTrigger: { trigger: '.retiro__mapa', start: 'top 85%', once: true },
  });

  // "Todo el país" y el aviso mayorista
  gsap.from('.cifra__palabra', {
    letterSpacing: '0.3em', opacity: 0, duration: 1.4, ease: 'power3.out',
    scrollTrigger: { trigger: '.cifra__palabra', start: 'top 90%', once: true },
  });
  gsap.from('.productos__mayor', {
    x: 30, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '.productos__mayor', start: 'top 90%', once: true },
  });
}
