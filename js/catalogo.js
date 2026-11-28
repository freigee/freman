// Catálogo: tarjetas, filtros, selector de tamaño, cantidad y giro 3D del pan.
import { $, $$, waLink, pesos, escapar, domoSVG } from './util.js';

const placeholder = () => `
  <div class="placeholder" role="img" aria-label="Foto próximamente">
    ${domoSVG()}
    <span>Foto próximamente</span>
  </div>`;

function media(p) {
  if (!p.imagen) return placeholder();
  const dims = `width="${p.ancho || 800}" height="${p.alto || 600}"`;
  const img = `<img class="card__img" src="${escapar(p.imagen)}" ${dims} alt="${escapar(p.alt || p.nombre)}" loading="lazy" decoding="async" ${p.id === 'premium' ? 'data-destino-viaje' : ''}>`;
  if (p.tipo === 'foto') return `<div class="card__arco">${img}</div>`;
  // URL absoluta: así la máscara funciona igual en GitHub Pages dentro de /nombre-repo/
  const mascara = new URL(p.imagen, document.baseURI).href;
  return `<div class="card__giro" style="--mascara:url('${escapar(mascara)}')">${img}<span class="card__brillo"></span>${p.destacado ? '<span class="card__laca"></span>' : ''}</div>`;
}

function selectorTamanos(p) {
  if (p.tamanos.length === 1) return `<p class="formato-unico">${escapar(p.tamanos[0])}</p>`;
  return `<fieldset class="tamanos">
    <legend>Tamaño</legend>
    ${p.tamanos.map((t, i) => `
      <label class="tamano" data-t="${escapar(t)}">
        <input type="radio" name="t-${p.id}" value="${escapar(t)}" ${i === 0 ? 'checked' : ''}>
        ${domoSVG()}
        <span>${escapar(t)}</span>
      </label>`).join('')}
  </fieldset>`;
}

function tarjeta(p, pack) {
  const clases = ['card', p.tipo === 'foto' ? 'card--foto' : 'card--recorte'];
  if (p.destacado) clases.push('card--estrella');
  if (p.tamanos.length === 1) clases.push('card--ancha');
  const extra = p.imagenSecundaria
    ? `<a class="card__extra" href="#squeeze"><img src="${escapar(p.imagenSecundaria)}" alt="${escapar(p.altSecundaria || '')}" width="760" height="1013" loading="lazy"><span>Miralo en la prueba</span></a>`
    : '';
  return `
  <article class="${clases.join(' ')}" data-id="${p.id}" data-cat="${p.categoria}" ${p.destacado ? `id="producto-${p.id}"` : ''} aria-labelledby="n-${p.id}">
    <div class="card__media">${media(p)}${extra}</div>
    <div class="card__cuerpo">
      <h3 class="card__nombre" id="n-${p.id}">${escapar(p.nombre)}</h3>
      <p class="card__desc">${escapar(p.descripcion)}</p>
      <div class="card__fila">
        ${selectorTamanos(p)}
        <div data-precio></div>
      </div>
      <div class="card__acciones">
        <div class="cantidad-pack">
          <div class="cantidad">
            <button type="button" data-menos aria-label="Restar un paquete">−</button>
            <input type="number" inputmode="numeric" min="1" max="999" value="1" data-cantidad aria-label="Paquetes de ${escapar(p.nombre)}">
            <button type="button" data-mas aria-label="Sumar un paquete">+</button>
          </div>
          <span class="cantidad__nota">paquetes de ${pack}</span>
        </div>
        <button class="btn btn--dorado" type="button" data-agregar>Agregar al pedido</button>
      </div>
    </div>
  </article>`;
}

export function initCatalogo({ productos, categorias, carrito, cfg }) {
  const cont = $('[data-catalogo]');
  const filtros = $('[data-filtros]');
  const aviso = $('[data-filtro-aviso]');
  const porId = Object.fromEntries(productos.map((p) => [p.id, p]));

  const pack = cfg.panesPorPaquete || 6;
  cont.insertAdjacentHTML('beforeend', productos.map((p) => tarjeta(p, pack)).join(''));

  // Si una foto no carga, la reemplaza por el placeholder de marca
  $$('.card__img', cont).forEach((img) => img.addEventListener('error', () => {
    const caja = img.closest('.card__giro, .card__arco');
    if (caja) caja.outerHTML = placeholder();
  }, { once: true }));

  const tamanoDe = (card) => $('input[type=radio]:checked', card)?.value || porId[card.dataset.id].tamanos[0];
  const cantidadDe = (card) => Math.max(1, Math.min(999, Math.round(+$('[data-cantidad]', card).value) || 1));

  function pintarPrecio(card) {
    const p = porId[card.dataset.id];
    const t = tamanoDe(card);
    const precio = p.precios?.[t];
    const caja = $('[data-precio]', card);
    caja.innerHTML = typeof precio === 'number'
      ? `<p class="card__precio" aria-label="Precio: ${pesos(precio)} el paquete de ${pack} panes">${pesos(precio)}<small>el paquete</small></p>`
      : `<a class="card__consultar" href="${waLink(cfg.contacto.whatsapp, `Hola Freman! Quiero consultar el precio de ${p.nombre} (${t}).`)}" target="_blank" rel="noopener">Consultar precio</a>`;
  }

  $$('.card', cont).forEach((card) => {
    pintarPrecio(card);
    card.addEventListener('change', (e) => { if (e.target.type === 'radio') pintarPrecio(card); });
    const input = $('[data-cantidad]', card);
    $('[data-menos]', card).addEventListener('click', () => { input.value = Math.max(1, cantidadDe(card) - 1); });
    $('[data-mas]', card).addEventListener('click', () => { input.value = Math.min(999, cantidadDe(card) + 1); });
    input.addEventListener('change', () => { input.value = cantidadDe(card); });
    const btn = $('[data-agregar]', card);
    btn.addEventListener('click', () => {
      carrito.agregar(card.dataset.id, tamanoDe(card), cantidadDe(card));
      btn.textContent = '¡Sumado al pedido!';
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { btn.textContent = 'Agregar al pedido'; }, 1600);
    });
  });

  // ----- Filtros -----
  filtros.innerHTML = categorias.map((c, i) =>
    `<button class="filtro" type="button" data-filtro="${c.id}" aria-pressed="${i === 0}">${escapar(c.nombre)}</button>`).join('');
  filtros.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filtro]');
    if (!b || b.getAttribute('aria-pressed') === 'true') return;
    $$('[data-filtro]', filtros).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const cat = b.dataset.filtro;
    let n = 0;
    $$('.card', cont).forEach((card) => {
      const ver = cat === 'todos' || card.dataset.cat === cat;
      card.toggleAttribute('data-oculta', !ver);
      if (ver) {
        n++;
        if (card.animate) {
          card.animate(
            [{ opacity: 0, transform: 'translateY(18px) scaleY(.96)' }, { opacity: 1, transform: 'none' }],
            { duration: 520, easing: 'cubic-bezier(.22,.9,.25,1)', delay: n * 50, fill: 'backwards' });
        }
      }
    });
    aviso.textContent = `${n} ${n === 1 ? 'producto' : 'productos'}: ${b.textContent}`;
    document.dispatchEvent(new CustomEvent('catalogo:filtrado'));
  });

  // ----- Giro 3D del pan siguiendo el cursor (y al tocar en mobile) -----
  {
    $$('.card--recorte', cont).forEach((card) => {
      const giro = $('.card__giro', card);
      const brillo = $('.card__brillo', card);
      if (!giro) return;
      const mover = (x, y) => {
        const r = card.getBoundingClientRect();
        const px = (x - r.left) / r.width - 0.5;
        const py = (y - r.top) / r.height - 0.5;
        giro.style.transform = `rotateY(${px * 22}deg) rotateX(${-py * 16}deg) translateZ(0)`;
        brillo.style.setProperty('--bx', `${50 + px * 60}%`);
        brillo.style.setProperty('--by', `${35 + py * 50}%`);
      };
      card.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mover(e.clientX, e.clientY); });
      card.addEventListener('pointerleave', () => { giro.style.transform = ''; });
      // Táctil: al tocar la foto el pan gira hacia el dedo y vuelve
      $('.card__media', card).addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse') return;
        mover(e.clientX, e.clientY);
        card.classList.add('tocada');
        clearTimeout(card._t);
        card._t = setTimeout(() => { giro.style.transform = ''; card.classList.remove('tocada'); }, 650);
      });
    });
  }
}
