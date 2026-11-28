// Utilidades compartidas

export const $ = (sel, ctx = document) => ctx.querySelector(sel);
export const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];


// Un dato está "completo" cuando existe y no dice [COMPLETAR]
export const completo = (v) => typeof v === 'string' ? v.trim() !== '' && !v.includes('[COMPLETAR]') : v != null;

export function waLink(numero, texto) {
  return `https://wa.me/${numero}` + (texto ? `?text=${encodeURIComponent(texto)}` : '');
}

// Abre WhatsApp en otra pestaña; si el navegador lo bloquea, navega en la misma
export function abrirWhatsApp(url) {
  const w = window.open(url, '_blank');
  if (w) w.opener = null;
  else window.location.href = url;
}

const formato = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });
export const pesos = (n) => formato.format(n);

export const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let toastTimer;
export function toast(msg) {
  const el = $('[data-toast]');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'), 2600);
}

export const domoSVG = (clase = '') =>
  `<svg class="${clase}" viewBox="0 0 24 14" aria-hidden="true"><use href="#i-cupula"/></svg>`;
