// Punto de entrada: carga los JSON, completa la página y arranca todo.
import { $, $$, completo, waLink, abrirWhatsApp, escapar, domoSVG, toast } from './util.js';
import { initCarrito } from './carrito.js';
import { initCatalogo } from './catalogo.js';
import { initAnimaciones } from './animaciones.js';

async function cargarJSON(url) {
  const r = await fetch(url, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.json();
}

// Datos mínimos por si config.json no carga
const CONFIG_BASE = {
  contacto: {
    whatsapp: '5491167595053', whatsappVisible: '11 6759-5053', instagram: 'freman.arg',
    mail: 'freigi22fn@gmail.com', direccion: 'Río Turbio 3769', localidad: 'Florencio Varela, Buenos Aires',
  },
  horariosRetiro: '[COMPLETAR]', panesPorPaquete: 6, marquesina: [], faq: [],
};

function aplicarConfig(cfg) {
  const c = cfg.contacto;
  const valores = { ...c, instagramVisible: '@' + c.instagram };
  $$('[data-cfg]').forEach((el) => { if (completo(valores[el.dataset.cfg])) el.textContent = valores[el.dataset.cfg]; });
  $$('[data-wa]').forEach((a) => { a.href = waLink(c.whatsapp, a.dataset.waTexto); });
  $$('[data-ig]').forEach((a) => { a.href = `https://instagram.com/${c.instagram}`; });
  $$('[data-mail]').forEach((a) => { a.href = `mailto:${c.mail}`; });
  if (c.comoLlegarUrl) $$('[data-maps]').forEach((a) => { a.href = c.comoLlegarUrl; });
  const mapa = $('[data-mapa]');
  if (mapa && c.mapaUrl && mapa.src !== c.mapaUrl) mapa.src = c.mapaUrl;
  if (completo(cfg.horariosRetiro)) $('[data-horarios]').textContent = cfg.horariosRetiro;
  const pack = cfg.panesPorPaquete || 6;
  $$('[data-pack-aviso]').forEach((el) => { el.textContent = `Los panes se venden en paquetes de ${pack}.`; });
}

function marquesina(items) {
  const pista = $('[data-marquesina]');
  const grupo = $('.marquesina__grupo', pista);
  if (items?.length) grupo.innerHTML = items.map((t) => `<li>${escapar(t)}</li>`).join('');
  // Repite el grupo para que el loop no tenga cortes, aunque la pantalla sea muy ancha
  const copias = Math.max(1, Math.ceil((window.innerWidth * 1.2) / Math.max(1, grupo.scrollWidth)));
  for (let i = 0; i < copias; i++) grupo.after(grupo.cloneNode(true));
  const total = $$('.marquesina__grupo', pista);
  total.slice(1).forEach((g) => g.setAttribute('aria-hidden', 'true'));
  // la animación mueve -50%: hace falta una cantidad par de grupos
  if (total.length % 2) { const extra = grupo.cloneNode(true); extra.setAttribute('aria-hidden', 'true'); pista.append(extra); }
}

function preguntas(faq) {
  const cont = $('[data-faq]');
  const visibles = (faq || []).filter((f) => completo(f.pregunta) && completo(f.respuesta));
  cont.innerHTML = visibles.map((f) => `
    <details class="faq__item">
      <summary>${escapar(f.pregunta)}<span class="faq__ind">${domoSVG()}</span></summary>
      <div class="faq__resp"><p>${escapar(f.respuesta)}</p></div>
    </details>`).join('');
}

function menu() {
  const btn = $('[data-abrir-menu]');
  const panel = $('[data-menu]');
  let abierto = false;
  const cerrar = (devolverFoco = true) => {
    if (!abierto) return;
    abierto = false;
    panel.classList.remove('abierto');
    document.body.classList.remove('menu-abierto');
    btn.setAttribute('aria-expanded', 'false');
    btn.querySelector('.sr-only').textContent = 'Abrir menú';
    document.documentElement.style.overflow = '';
    window.__lenis?.start();
    setTimeout(() => { if (!abierto) panel.hidden = true; }, 600);
    if (devolverFoco) btn.focus();
  };
  const abrir = () => {
    abierto = true;
    panel.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add('abierto')));
    document.body.classList.add('menu-abierto');
    btn.setAttribute('aria-expanded', 'true');
    btn.querySelector('.sr-only').textContent = 'Cerrar menú';
    document.documentElement.style.overflow = 'hidden';
    window.__lenis?.stop();
    setTimeout(() => $('a', panel)?.focus(), 250);
  };
  btn.addEventListener('click', () => (abierto ? cerrar() : abrir()));
  panel.addEventListener('click', (e) => { if (e.target.closest('a')) cerrar(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });
  window.matchMedia('(min-width: 1000px)').addEventListener('change', (e) => { if (e.matches) cerrar(false); });
}

function header() {
  const h = $('[data-header]');
  const marcar = () => h.toggleAttribute('data-scrolled', window.scrollY > 40);
  marcar();
  window.addEventListener('scroll', marcar, { passive: true });

  // Marca la sección activa en la navegación
  const links = $$('.nav a');
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => {
        if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((a) => { const s = $(a.getAttribute('href')); if (s) io.observe(s); });
}

function video() {
  const v = $('[data-squeeze-video]');
  const btn = $('[data-squeeze-pausa]');
  if (!v) return;
  let pausadoPorUsuario = false;
  const etiqueta = () => {
    btn.textContent = v.paused ? 'Reproducir video' : 'Pausar video';
    btn.setAttribute('aria-pressed', String(v.paused));
  };
  btn.addEventListener('click', () => {
    if (v.paused) { pausadoPorUsuario = false; v.play().catch(() => {}); }
    else { pausadoPorUsuario = true; v.pause(); }
  });
  v.addEventListener('play', etiqueta);
  v.addEventListener('pause', etiqueta);
  etiqueta();
  // Solo se reproduce cuando está en pantalla
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !pausadoPorUsuario) v.play().catch(() => {});
    else if (!e.isIntersecting) v.pause();
  }, { threshold: 0.25 }).observe(v);
}

function formularioMuestra(cfg) {
  const form = $('[data-form-muestra]');
  if (!form) return;
  const reglas = {
    nombre: (v) => v.length >= 2 || 'Contanos tu nombre así sabemos con quién hablamos.',
    local: (v) => v.length >= 2 || '¿Cómo se llama tu local?',
    zona: (v) => v.length >= 2 || 'Decinos en qué zona está el local.',
    instagram: (v) => !v || /^@?[A-Za-z0-9._]{1,30}$/.test(v) || 'Revisá el usuario: solo letras, números, puntos y guiones bajos.',
    consumo: (v) => !!v || 'Elegí un consumo aproximado, aunque sea a ojo.',
  };
  let intentado = false;
  const validar = (campo) => {
    const ok = reglas[campo.name](campo.value.trim());
    const err = $(`#${campo.getAttribute('aria-describedby')}`);
    if (ok === true) { campo.removeAttribute('aria-invalid'); err.textContent = ''; return true; }
    campo.setAttribute('aria-invalid', 'true'); err.textContent = ok; return false;
  };
  const campos = $$('input, select', form);
  campos.forEach((c) => {
    c.addEventListener('blur', () => { if (intentado || c.value) validar(c); });
    c.addEventListener('input', () => { if (c.hasAttribute('aria-invalid')) validar(c); });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    intentado = true;
    const malos = campos.filter((c) => !validar(c));
    if (malos.length) { malos[0].focus(); return; }
    const d = Object.fromEntries(new FormData(form));
    const ig = d.instagram.trim() ? '@' + d.instagram.trim().replace(/^@/, '') : '';
    const msg = [
      'Hola Freman! Tengo un local y quiero pedir una muestra sin cargo.',
      '',
      `• Nombre: ${d.nombre.trim()}`,
      `• Local: ${d.local.trim()}`,
      `• Zona: ${d.zona.trim()}`,
      ig ? `• Instagram: ${ig}` : null,
      `• Consumo semanal aprox.: ${d.consumo}`,
    ].filter((l) => l !== null).join('\n');
    abrirWhatsApp(waLink(cfg.contacto.whatsapp, msg));
    toast('Abrimos WhatsApp con tu pedido de muestra');
  });
}

// Las ilustraciones de "Cómo pedir" solo se animan cuando están en pantalla
function bandejaViva() {
  const b = $('[data-bandeja]');
  if (!b) return;
  b.classList.add('quieta');
  new IntersectionObserver(([e]) => b.classList.toggle('quieta', !e.isIntersecting)).observe(b);
}

async function iniciar() {
  const [rCfg, rProd] = await Promise.allSettled([cargarJSON('data/config.json'), cargarJSON('data/productos.json')]);
  const cfg = rCfg.status === 'fulfilled' ? rCfg.value : CONFIG_BASE;

  aplicarConfig(cfg);
  marquesina(cfg.marquesina);
  preguntas(cfg.faq);
  menu();
  header();
  video();
  formularioMuestra(cfg);
  bandejaViva();

  if (rProd.status === 'fulfilled') {
    const { productos, categorias } = rProd.value;
    const carrito = initCarrito({ productos, cfg });
    initCatalogo({ productos, categorias, carrito, cfg });
  } else {
    console.error(rProd.reason);
    $('[data-catalogo-error]').hidden = false;
  }

  // Espera las fuentes (máx. 1 s) para que el wordmark no salte durante la animación
  await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1000))]);
  initAnimaciones();
}

iniciar();
