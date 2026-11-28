// Carrito / armador de pedido. Se guarda en localStorage y se envía por WhatsApp.
import { $, $$, waLink, abrirWhatsApp, pesos, escapar, toast } from './util.js';

const CLAVE = 'freman-pedido-v1';

function leer() {
  try {
    const v = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(v) ? v : [];
  } catch { return []; }
}
function guardar(items) {
  try { localStorage.setItem(CLAVE, JSON.stringify(items)); } catch { /* modo privado o sin espacio */ }
}

export function initCarrito({ productos, cfg }) {
  const porId = Object.fromEntries(productos.map((p) => [p.id, p]));
  // La unidad de venta es el paquete: las cantidades del pedido son paquetes, no panes sueltos.
  const pack = cfg.panesPorPaquete || 6;
  const nPaquetes = (n) => `${n} ${n === 1 ? 'paquete' : 'paquetes'}`;
  // Descarta productos o tamaños que ya no existen en el JSON
  let items = leer().filter((it) => porId[it.id] && porId[it.id].tamanos.includes(it.tamano) && it.cantidad > 0);

  const panel = $('[data-carrito]');
  const velo = $('[data-velo]');
  const lista = $('[data-carrito-lista]');
  const vacio = $('[data-carrito-vacio]');
  const pie = $('[data-carrito-pie]');
  const totalEl = $('[data-carrito-total]');
  const notaEl = $('[data-carrito-nota]');
  const contador = $('[data-carrito-n]');
  const botonHeader = $('[data-abrir-carrito]');
  const inputNombre = $('[data-c-nombre]');
  let ultimoFoco = null;

  const precio = (it) => porId[it.id]?.precios?.[it.tamano] ?? null;

  function totales() {
    const conPrecio = items.every((it) => typeof precio(it) === 'number');
    const total = conPrecio ? items.reduce((s, it) => s + precio(it) * it.cantidad, 0) : null;
    const paquetes = items.reduce((s, it) => s + it.cantidad, 0);
    return { total, paquetes, panes: paquetes * pack };
  }

  function render() {
    const { total, paquetes, panes } = totales();
    contador.textContent = paquetes;
    contador.hidden = paquetes === 0;
    botonHeader.setAttribute('aria-label', `Abrir pedido, ${nPaquetes(paquetes)}`);

    vacio.hidden = items.length > 0;
    pie.hidden = items.length === 0;
    lista.innerHTML = items.map((it, i) => {
      const p = porId[it.id];
      const pr = precio(it);
      return `<li>
        <img class="carrito__thumb ${p.tipo === 'foto' ? 'carrito__thumb--foto' : ''}" src="${escapar(p.imagen)}" alt="" width="64" height="52" loading="lazy">
        <div>
          <p class="carrito__nombre">${escapar(p.nombre)}</p>
          <p class="carrito__meta">${escapar(it.tamano)} · ${it.cantidad * pack} panes${pr != null ? ` · ${pesos(pr)} el paquete` : ''}</p>
          <div class="carrito__ctrl">
            <div class="cantidad">
              <button type="button" data-menos="${i}" aria-label="Restar un paquete de ${escapar(p.nombre)}">−</button>
              <input type="number" inputmode="numeric" min="1" max="999" value="${it.cantidad}" data-cant="${i}" aria-label="Paquetes de ${escapar(p.nombre)} ${escapar(it.tamano)}">
              <button type="button" data-mas="${i}" aria-label="Sumar un paquete de ${escapar(p.nombre)}">+</button>
            </div>
            <button type="button" class="carrito__quitar" data-quitar="${i}">Quitar</button>
          </div>
        </div>
        <span class="carrito__sub">${pr != null ? pesos(pr * it.cantidad) : ''}</span>
      </li>`;
    }).join('');

    totalEl.textContent = total != null ? pesos(total) : 'A confirmar';
    const resumen = paquetes ? `${nPaquetes(paquetes)} · ${panes} panes. ` : '';
    notaEl.textContent = resumen + (total != null ? 'Precio minorista. El envío se coordina aparte.' : 'Te confirmamos el precio por WhatsApp.');
  }

  function cambiar(i, cantidad) {
    if (!items[i]) return;
    items[i].cantidad = Math.max(1, Math.min(999, Math.round(cantidad) || 1));
    guardar(items); render();
  }

  lista.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.menos != null) cambiar(+b.dataset.menos, items[+b.dataset.menos].cantidad - 1);
    if (b.dataset.mas != null) cambiar(+b.dataset.mas, items[+b.dataset.mas].cantidad + 1);
    if (b.dataset.quitar != null) {
      const p = porId[items[+b.dataset.quitar].id];
      items.splice(+b.dataset.quitar, 1);
      guardar(items); render();
      toast(`Quitaste ${p.nombre}`);
      (lista.querySelector('button') || $('[data-cerrar-carrito]')).focus();
    }
  });
  lista.addEventListener('change', (e) => {
    if (e.target.dataset.cant != null) cambiar(+e.target.dataset.cant, +e.target.value);
  });

  $('[data-vaciar]').addEventListener('click', () => {
    items = []; guardar(items); render();
    $('[data-cerrar-carrito]').focus();
  });

  function mensaje() {
    const { total } = totales();
    const nombre = inputNombre.value.trim();
    const entrega = $('[data-c-entrega]:checked')?.value || '';
    const { panes } = totales();
    const lineas = items.map((it) =>
      `• ${nPaquetes(it.cantidad)} de ${porId[it.id].nombre} (${it.tamano}) — ${it.cantidad * pack} panes`);
    return [
      'Hola Freman! Quiero hacer este pedido:',
      ...lineas,
      `En total: ${panes} panes`,
      `Total estimado: ${total != null ? pesos(total) : 'a confirmar'}`,
      `Nombre: ${nombre}`,
      `Retiro / Envío: ${entrega}`,
    ].join('\n');
  }

  $('[data-enviar-pedido]').addEventListener('click', () => {
    if (!items.length) return;
    abrirWhatsApp(waLink(cfg.contacto.whatsapp, mensaje()));
  });

  // ----- abrir / cerrar con foco atrapado -----
  function enfocables() {
    return $$('a[href], button:not([disabled]), input, select', panel).filter((el) => !el.closest('[hidden]') && el.offsetParent !== null);
  }
  function teclado(e) {
    if (e.key === 'Escape') { cerrar(); return; }
    if (e.key !== 'Tab') return;
    const f = enfocables();
    if (!f.length) return;
    const primero = f[0], ultimo = f[f.length - 1];
    if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  }
  function abrir() {
    ultimoFoco = document.activeElement;
    panel.hidden = false; velo.hidden = false;
    requestAnimationFrame(() => { panel.classList.add('visible'); velo.classList.add('visible'); });
    document.body.classList.add('carrito-abierto');
    document.documentElement.style.overflow = 'hidden';
    window.__lenis?.stop();
    document.addEventListener('keydown', teclado);
    setTimeout(() => $('[data-cerrar-carrito]').focus(), 60);
  }
  function cerrar() {
    panel.classList.remove('visible'); velo.classList.remove('visible');
    document.body.classList.remove('carrito-abierto');
    document.documentElement.style.overflow = '';
    window.__lenis?.start();
    document.removeEventListener('keydown', teclado);
    setTimeout(() => { panel.hidden = true; velo.hidden = true; }, 450);
    if (ultimoFoco && document.contains(ultimoFoco)) ultimoFoco.focus({ preventScroll: true });
  }

  botonHeader.addEventListener('click', abrir);
  velo.addEventListener('click', cerrar);
  $$('[data-cerrar-carrito]').forEach((b) => b.addEventListener('click', cerrar));

  function agregar(id, tamano, cantidad) {
    const p = porId[id];
    if (!p) return;
    const existente = items.find((it) => it.id === id && it.tamano === tamano);
    if (existente) existente.cantidad = Math.min(999, existente.cantidad + cantidad);
    else items.push({ id, tamano, cantidad });
    guardar(items); render();
    botonHeader.classList.remove('salto'); void botonHeader.offsetWidth; botonHeader.classList.add('salto');
    toast(`Sumaste ${nPaquetes(cantidad)} de ${p.nombre} (${tamano})`);
  }

  render();
  return { agregar, abrir };
}
