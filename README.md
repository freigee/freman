# Freman — Panes Premium · sitio web

Sitio estático (HTML + CSS + JavaScript, sin build) pensado para GitHub Pages.

```
index.html          la página
404.html            página de error
css/styles.css      todos los estilos
js/main.js          arranque: carga los JSON y completa la página
js/catalogo.js      tarjetas de productos, filtros, tamaños
js/carrito.js       pedido + mensaje de WhatsApp (se guarda en el navegador)
js/animaciones.js   GSAP + ScrollTrigger + Lenis
js/util.js          funciones chicas compartidas
data/productos.json productos, precios, fotos
data/config.json    contacto, horarios, tamaño del paquete, marquesina, preguntas frecuentes
assets/             logo, fotos, video, íconos
```

---

## 1. Lo que falta completar `[COMPLETAR]`

Todo lo que dice `[COMPLETAR]` o tiene precio `null` **no se muestra** en la web hasta que lo cargues.

Los precios minoristas ya están cargados (27/11/2026) y son **por paquete de 6**. El de 12 cm sale **$100 más por pan**, o sea $600 más por paquete.

| Dato | Dónde | Qué pasa mientras falta |
|---|---|---|
| Horarios de retiro | `data/config.json` → `horariosRetiro` | Se muestra "Coordiná el día y horario por WhatsApp." |
| Medios de pago (pregunta frecuente) | `data/config.json` → `faq` | La pregunta no aparece. |
| Conservación del pan (pregunta frecuente) | `data/config.json` → `faq` | La pregunta no aparece. |

---

## 2. Cómo cambiar precios, textos y fotos

### Precios
Los panes se venden por **paquete de 6**, así que el precio que cargues es el del paquete entero, no el de un pan suelto. Cada tamaño tiene el suyo: hoy el de 12 cm vale $600 más que el de 10 cm (son $100 más por pan). Al tocar 10 cm o 12 cm en la tarjeta cambia el precio, no la foto.

Abrí `data/productos.json` y reemplazá `null` por el número, **sin puntos ni signo $**:

```json
"precios": { "10 cm": 950, "12 cm": 1150 }
```

Guardá y subí el archivo. La web muestra "$ 950 el paquete", calcula subtotales y total en el carrito, y lo incluye en el mensaje de WhatsApp. Si un solo producto queda en `null`, el total del pedido dice "a confirmar".

### Cuántos panes trae el paquete
En `data/config.json`:

```json
"panesPorPaquete": 6,
```

Cambiá ese número y se actualizan solos el aviso del catálogo, las tarjetas, el carrito y el mensaje de WhatsApp.

### Horarios y preguntas
En `data/config.json`:

```json
"horariosRetiro": "Lunes a viernes de 8 a 16 h",
```

En `faq`, reemplazá `"[COMPLETAR]"` por la respuesta. Podés agregar preguntas nuevas copiando un bloque `{ "pregunta": "...", "respuesta": "..." }`.

### Fotos de productos
1. Guardá la foto nueva en `assets/productos/` (ideal: **WebP**, máximo ~1000 px de ancho, menos de 150 KB).
2. En `data/productos.json`, cambiá `"imagen"`, `"ancho"`, `"alto"` y `"alt"` (una descripción corta de la foto, para personas que no ven).
3. `"tipo"`: `"recorte"` si el pan tiene fondo transparente (flota con luz dorada y gira con el mouse) o `"foto"` si tiene fondo (se muestra dentro de un marco con forma de cúpula).
4. Si dejás `"imagen": ""`, aparece el placeholder de marca "Foto próximamente".

> Para convertir a WebP podés usar https://squoosh.app (gratis, en el navegador).

### Agregar un producto
Copiá un bloque entero dentro de `"productos"` y cambiá el `id` (sin espacios ni tildes, ej. `"pan-integral"`). `categoria` tiene que ser `"pan-de-papa"` o `"formatos"`. Si tiene un solo tamaño, usá `"tamanos": ["Formato único"]` y `"precios": { "Formato único": null }`.

> Ojo: el pan del hero "aterriza" en la tarjeta del **Pan Premium** (`id: "premium"`), y las dos usan la misma foto. No le cambies ese id ni la foto sin cambiar también la del hero en `index.html`.

---

## 3. Probarlo en tu compu

El sitio lee los JSON con `fetch`, así que **no funciona abriendo `index.html` con doble clic**. Levantá un servidor en la carpeta del sitio:

```bash
python -m http.server 8000
```

y abrí `http://localhost:8000`. (También sirve `npx serve` si tenés Node.)

Las animaciones se muestran siempre, aunque Windows o el celular tengan desactivados los "efectos de animación".

---

## 4. Subirlo a GitHub Pages (paso a paso)

1. Creá una cuenta en https://github.com si no tenés.
2. Arriba a la derecha: **+ → New repository**.
   - Nombre: `freman` (es el repo que ya está creado: https://github.com/freigee/freman).
   - Público. No marques "Add a README".
   - **Create repository**.
3. En la página del repo vacío, hacé clic en **uploading an existing file**.
4. Arrastrá **todo el contenido** de esta carpeta (no la carpeta en sí): `index.html`, `404.html`, `.nojekyll`, `.gitignore`, `robots.txt`, `sitemap.xml`, `favicon.ico`, `README.md`, y las carpetas `css`, `js`, `data`, `assets`.
   - **No subas `PROMPT.md`**: es el brief interno y tiene datos que no hacen falta en público. (Si usás git o GitHub Desktop queda afuera solo, por el `.gitignore`.)
   - Si el navegador no deja arrastrar carpetas, usá **GitHub Desktop** (https://desktop.github.com): clonás el repo, copiás los archivos adentro y hacés "Commit" + "Push".
   - Son unos 3,5 MB en 46 archivos. Los originales pesados de las fotos (los `.png` y `.jpg` de los que salieron los `.webp`) están en `Freman web/fotos-originales/`, afuera de esta carpeta, y no hace falta subirlos.
5. Abajo: **Commit changes**.
6. En el repo: **Settings → Pages**.
   - *Source*: **Deploy from a branch**.
   - *Branch*: **main** y carpeta **/ (root)** → **Save**.
7. Esperá 1 o 2 minutos y recargá: arriba aparece "Your site is live at `https://freigee.github.io/freman/`". Esa es la dirección de la web.
8. Listo. La dirección `https://freigee.github.io/freman/` ya está escrita en `sitemap.xml`, `robots.txt` y en el `og:image` del `index.html`, así que Google la va a encontrar y al pegar el link en WhatsApp se ve la foto del pan.

   > Si algún día cambiás el nombre del repo o conectás un dominio propio, esos tres lugares hay que actualizarlos.

Para actualizar precios después: entrá al repo → `data` → `productos.json` → ícono del lápiz → editás → **Commit changes**. En un minuto la web se actualiza.

### Conectar un dominio propio (más adelante)
1. Comprá el dominio (ej. `freman.com.ar` en https://nic.ar, o un `.com` en cualquier registrador).
2. En GitHub: **Settings → Pages → Custom domain** → escribí `www.freman.com.ar` → **Save**. (Crea un archivo `CNAME` en el repo; no lo borres.)
3. En el panel DNS del dominio, creá:
   - Un registro **CNAME**: `www` → `freigee.github.io`
   - Cuatro registros **A** para el dominio sin www (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. Esperá la propagación (de minutos a 24 h) y marcá **Enforce HTTPS** en Settings → Pages.
5. Actualizá `sitemap.xml`, `robots.txt`, el `canonical`, el `og:url` y el `og:image` del `index.html` con el dominio nuevo (hoy apuntan a `https://freigee.github.io/freman/`).

---

## 5. Rendimiento, accesibilidad y SEO

- Hero con `preload`; el resto de las imágenes en WebP con `loading="lazy"` y tamaños fijos (no hay saltos al cargar).
- El video carga solo los metadatos, se reproduce únicamente cuando está en pantalla y tiene botón de pausa.
- Mapa con `loading="lazy"`.
- Contraste AA verificado en todas las combinaciones de texto (crema/bordó 13,6:1 · dorado/bordó 7:1 · texto sobre dorado 8,9:1). Sobre crema se usa un dorado más oscuro (`#8C5A14`, 5,4:1).
- Navegable con teclado, con foco visible. El carrito atrapa el foco y se cierra con Esc.
- Animaciones siempre activas (pedido del cliente). Si GSAP no llega a cargar, a los 4 s se muestra todo el contenido igual.
- SEO: title y description en español, Open Graph, favicon, datos estructurados `Bakery`, `robots.txt` y `sitemap.xml`.

**Lighthouse:** con el sitio ya publicado, abrilo en Chrome → clic derecho → Inspeccionar → pestaña **Lighthouse** → *Analyze page load* (probá Mobile y Desktop).

---

## 6. Créditos

- Todas las fotos, el logo y el video son de Freman.
- Tipografías: Prata y Outfit (Google Fonts, licencia OFL).
- Librerías: GSAP 3.13.0 + ScrollTrigger, Lenis 1.3.4 (vía jsDelivr).
