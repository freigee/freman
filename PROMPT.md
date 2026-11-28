# Prompt para Claude Code — Web de FREMAN Panes Premium

## Tu rol

Sos la directora de arte y desarrolladora front-end senior de un estudio de diseño conocido por darle a cada marca una identidad que no se confunde con ninguna otra. Vas a diseñar y construir la web de **FREMAN — Panes Premium**. El cliente quiere una página única, con mucho movimiento y estilo premium. No quiere nada que parezca una plantilla. Tomá decisiones de diseño con criterio propio y justificalas.

Trabajá en español rioplatense (voseo) en todos los textos de la web.

---

## 1. La marca

**Freman** es una fábrica de panes de hamburguesa premium de Florencio Varela, zona sur del Gran Buenos Aires.

- Más de **10.000 panes por semana**.
- Más de **250 clientes**.
- Venta minorista (precios publicados en la web, **sin pedido mínimo**) y mayorista (precios por WhatsApp).
- **Muestras sin cargo** para locales gastronómicos nuevos.
- **Retiro en fábrica** y **envíos a todo el país**.
- Los clientes son confidenciales: **no se muestran logos ni nombres de clientes**. No inventes reseñas, testimonios, logos ni números que no estén en este documento.

### Historia (usala como base para la sección "Nosotros"; podés pulirla pero no cambies los hechos)

> Somos dos pibes de 21 años de zona sur. Hace no tanto, tener nuestra propia fábrica de pan era algo que decíamos medio en chiste, porque parecía imposible. Hoy salen de nuestros hornos más de 10.000 panes por semana.
>
> No llegamos rápido. Probamos harinas, tiempos de leudado y de horno una y otra vez hasta que el pan quedó exactamente como lo imaginábamos: suave, con brillo, y igual en cada pedido. Trabajamos con la mejor materia prima que se consigue en el mercado, porque un pan premium no admite atajos.
>
> Freman es eso: un sueño de barrio hecho con paciencia, harina y horno.

### Contacto

- WhatsApp: 11 6759-5053 → link `https://wa.me/5491167595053`
- Instagram: **@freman.arg** → `https://instagram.com/freman.arg`
- Mail: freigi22fn@gmail.com
- Fábrica: **Río Turbio 3769, Florencio Varela, Buenos Aires**

---

## 2. Productos

Los panes se ofrecen en **10 cm** y **12 cm**. La única excepción es el **pan de molde, que tiene formato único** (sin selector de tamaño).

| Producto | Categoría | Tamaños | Foto |
|---|---|---|---|
| Pan de papa Classic | Pan de papa | 10 / 12 cm | `assets/productos/pan-classic-01` a `-04` (usá `-02` como principal) |
| Pan Premium | Pan de papa | 10 / 12 cm | `assets/productos/pan-premium-01` + fotos `assets/fabrica/bandeja-panes` y `bandeja-panoramica`. Es el pan del video del squeeze test. |
| Pan de papa con sésamo | Pan de papa | 10 / 12 cm | `assets/productos/pan-sesamo-01` y `-02` |
| Pan de papa con parmesano | Pan de papa | 10 / 12 cm | `assets/fabrica/parmesano-bandeja` (encuadrá o recortá un pan) |
| Sliders | Formatos | 10 / 12 cm | `assets/productos/sliders` (foto de baja resolución: usala chica o como textura, nunca a pantalla completa) |
| Lomiteros | Formatos | 10 / 12 cm | `assets/productos/lomitero-01` (recortado) y `lomitero-ambiente` |
| Pan de molde | Formatos | Formato único | Buscá una foto de pan de molde con **licencia libre** en Unsplash o Pexels, descargala a `assets/productos/pan-de-molde.jpg` y anotá la fuente y el autor en un comentario del HTML y en `data/productos.json`. Que se vea como una foto de producto real y combine con el resto. Si no conseguís una que cumpla, dejá el placeholder. |

**Classic vs. Premium:** el Classic es el pan dorado de miga suave y brillo moderado. El Premium es el más brilloso, de color cobrizo intenso y laqueado. En el diseño, el Premium tiene que destacarse como el producto estrella (por ejemplo, una tarjeta más grande o un tratamiento especial), y el video del squeeze test se asocia a él.

Escribí una descripción corta y apetitosa para cada uno (máx. 2 líneas). No inventes ingredientes, gramajes ni datos de conservación.

Si algún producto queda sin foto, diseñá un placeholder elegante y coherente con la marca (por ejemplo, la silueta del pan en línea dorada sobre bordó con la leyenda "Foto próximamente"), fácil de reemplazar cuando lleguen las fotos.

En `data/productos.json`, cada producto tiene un campo `tamanos` (`["10 cm", "12 cm"]` o `["Formato único"]`) y precios por tamaño. Si un producto tiene un solo tamaño, la tarjeta no muestra selector.

**Los precios de la web son minoristas.** Todavía no están definidos: cargalos como `null`. Cuando un precio es `null`, la tarjeta muestra "Consultar precio" y el botón lleva a WhatsApp. Al lado del catálogo tiene que quedar claro: "¿Comprás por mayor? Consultá precios mayoristas por WhatsApp".

---

## 3. Material disponible (carpeta `assets/`)

- `assets/logo/freman-logo-transparente.png` — logo crema y dorado con fondo transparente (para fondos bordó/oscuros).
- `assets/logo/freman-logo-bordo.png` — logo en bordó y dorado (para fondos crema).
- `assets/logo/freman-logo-original.png` — logo original sobre bordó.
- `assets/productos/*.png` / `*.webp` — panes con fondo recortado (PNG transparente y WebP): Classic, Premium, sésamo y lomitero. `sliders` y `lomitero-ambiente` son fotos con fondo.
- `assets/fabrica/*.webp` / `*.jpg` — fotos reales de producción: rack con bandejas, bandeja de parmesano, bandejas de panes recién horneados.
- `assets/video/squeeze-test.mp4` / `.webm` + `squeeze-test-poster.jpg` — video vertical de 9 s: una mano aprieta el pan y el pan recupera su forma. Es el **Pan Premium** y es la prueba de calidad más fuerte que tenemos.

Antes de diseñar, **mirá todas las imágenes** para entender el producto: panes muy brillantes, color dorado-cobrizo intenso, forma de cúpula perfecta, bandejas de fábrica oscuras.

Si un recorte tiene algún borde imperfecto, podés suavizarlo con CSS (sombras, `drop-shadow`, máscaras) pero no lo deformes.

---

## 4. Sistema visual

### Color (sacado del logo; respetalo)

| Token | Hex | Uso |
|---|---|---|
| `--bordo` | `#570208` | Color dominante. Fondo de la mayoría de las secciones. |
| `--bordo-profundo` | derivalo más oscuro (aprox. `#3A0105`) | Profundidad, fondos de contraste, footer. |
| `--bordo-claro` | derivalo más claro (aprox. `#7A0E14`) | Hover, superficies elevadas. |
| `--dorado` | `#E4A650` | El amarillo de "PANES PREMIUM". Acentos, CTAs, precios, líneas, números. |
| `--crema` | `#FCF4E9` | Texto sobre bordó y fondo de alguna sección de respiro. |

El bordó tiene que predominar (aprox. 70 % de la página). El dorado es el segundo protagonista, pero usado con intención: no lo pongas en todo. El crema funciona como texto y como pausa visual en una o dos secciones como máximo.

Agregá una textura sutil de grano tipo harina sobre los fondos bordó (SVG noise o similar, opacidad muy baja) para que no se vea plano ni digital.

Verificá contraste AA en todas las combinaciones de texto.

### Tipografía

- **Display:** una serif de alto contraste que dialogue con el logo. Probá en Google Fonts opciones como Bodoni Moda, Gloock o Prata, comparalas lado a lado con el logo y elegí la más cercana. Justificá la elección.
- **Texto y UI:** una sans geométrica limpia que acompañe el "PANES PREMIUM" del logo (por ejemplo Manrope u Outfit).
- Escala tipográfica clara con títulos grandes y protagonistas. La tipografía es parte del diseño, no solo un vehículo de texto.
- El texto en mayúsculas espaciadas se reserva para el tagline de la marca. No pongas una etiqueta en mayúsculas arriba de cada título.

### Concepto: "La cúpula"

La forma del pan (una cúpula perfecta, brillante) es el elemento gráfico recurrente: aparece en máscaras de imágenes, en separadores entre secciones, en el botón flotante, en el loader. Usalo con elegancia, sin saturar.

---

## 5. Movimiento (la web tiene que sentirse viva)

Usá **GSAP 3 + ScrollTrigger** y **Lenis** para scroll suave, cargados por CDN con versión fija.

### El momento firma: "El leudado" (hero)

Al cargar la página, el wordmark FREMAN gigante aparece en crema sobre bordó. Desde atrás de las letras, un pan recortado **sube lentamente como si estuviera leudando**: crece, gana brillo (un reflejo de luz que lo recorre) y se asienta. Después aparece el titular y los botones.

Usá el **Pan Premium** (`pan-premium-01`) o el Classic principal (`pan-classic-02`), el que funcione mejor visualmente. Al hacer scroll, ese mismo pan rota suavemente, se achica y **viaja hasta la sección de productos**, donde se convierte en la primera tarjeta del catálogo. Es la transición que conecta el hero con el catálogo y tiene que ser impecable.

### Otros movimientos (con medida)

- **Marquesina dorada** arriba de todo, en loop continuo: "Envíos a todo el país", "Retiro en fábrica", "Muestras sin cargo para locales", "Sin pedido mínimo", "Panes de 10 y 12 cm". Separá los ítems con un pequeño ícono de pan en vez de puntos.
- **Contadores** que suben al entrar en pantalla: +10.000 panes por semana, +250 clientes.
- **Galería horizontal con scroll** en la sección de fábrica (las fotos se desplazan de costado mientras el usuario baja).
- **Productos:** al pasar el mouse por una tarjeta, el pan rota levemente en 3D siguiendo el cursor y gana un brillo. En mobile, un efecto equivalente al tocar.
- **Parallax suave** en fotos de fábrica.
- Botones con respuesta clara al hover y al click.

Evitá el efecto genérico de "todas las secciones entran con fade hacia arriba". Cada animación tiene que tener un motivo. Un gran momento bien orquestado vale más que veinte efectos sueltos.

Respetá `prefers-reduced-motion`: con esa preferencia activada, todo el contenido se ve sin animaciones de scroll.

---

## 6. Estructura de la página

Página única (one-page) con navegación por anclas, más una página `404.html`.

1. **Marquesina dorada** de beneficios.
2. **Header fijo**: logo, navegación (Productos, Nosotros, Cómo pedir, Preguntas, Contacto), botón "Pedir por WhatsApp" e ícono de carrito con contador. En mobile, menú hamburguesa a pantalla completa en bordó, con animación.
3. **Hero "El leudado"**. Titular sugerido: *"El pan que hace grande a tu hamburguesa."* (alternativas: *"Todo empieza por el pan."* / *"Arriba y abajo de cada gran hamburguesa."*). Bajada: "Panes de papa premium hechos en Florencio Varela. Más de 10.000 por semana, iguales en cada pedido." Botones: "Ver productos" y "Pedí tu muestra sin cargo".
4. **Números**: +10.000 panes por semana · +250 clientes · 10 y 12 cm · Envíos a todo el país.
5. **Productos**: filtros por categoría (Todos / Pan de papa / Formatos). Cada tarjeta: foto, nombre, descripción, selector 10 cm / 12 cm (salvo el pan de molde, formato único), precio minorista (o "Consultar precio"), selector de cantidad y botón "Agregar al pedido". Aviso visible sobre precios mayoristas por WhatsApp.
6. **El squeeze test**: sección dedicada al video. Titular tipo *"Apretalo. Vuelve."* El video se reproduce en loop, sin sonido, `playsinline`, dentro de un marco con forma de cúpula o de teléfono, con un texto corto sobre la suavidad y la elasticidad de la miga.
7. **Nosotros**: la historia de la sección 1, con fotos de la fábrica. Que se sienta humana y real, no corporativa.
8. **Por qué Freman**: materia prima de primera, una receta que tardó en salir perfecta, consistencia pedido a pedido, producción a escala. Galería horizontal de fotos de fábrica.
9. **Dos caminos**: dos bloques grandes lado a lado.
   - *"Comprá ahora"* (minorista, sin mínimo): lleva al catálogo.
   - *"¿Tenés un local?"* (mayorista): formulario corto para pedir la **muestra sin cargo** (nombre, nombre del local, zona, Instagram del local, consumo semanal aproximado). Al enviar, arma un mensaje prolijo y abre WhatsApp con el texto ya escrito. No hay backend.
10. **Cómo pedir** (esto sí es una secuencia, numerala): Elegí tus panes → Armá tu pedido → Envialo por WhatsApp → Retirá en fábrica o recibilo en tu local.
11. **Retiro y envíos**: dirección con mapa de Google embebido (iframe), "Envíos a todo el país". Horarios de retiro: dejar `[COMPLETAR]` en el archivo de configuración.
12. **Preguntas frecuentes** (acordeón): ¿Venden por menor? ¿Hay pedido mínimo? ¿Hacen envíos al interior? ¿Cómo pido una muestra para mi local? ¿Cómo accedo a precios mayoristas? ¿Qué tamaños tienen? Para medios de pago y conservación del pan, dejá la respuesta como `[COMPLETAR]` en el archivo de datos y no la muestres hasta que esté completa.
13. **CTA final** grande: "¿Probamos?" con botones a WhatsApp y a la muestra.
14. **Footer** en bordó profundo: logo, contacto completo, Instagram, dirección, navegación y "© Freman — Florencio Varela, Buenos Aires".
15. **Botón flotante de WhatsApp** (con forma de cúpula, dorado) siempre visible.

---

## 7. Funcionalidad

- **Carrito / armador de pedido**: panel lateral (drawer) con los productos elegidos, tamaño, cantidad, subtotal por ítem y total (solo si hay precios cargados). Botón "Enviar pedido por WhatsApp" que genera un mensaje ordenado, por ejemplo:

  ```
  Hola Freman! Quiero hacer este pedido:
  • 24 × Pan de papa Classic (12 cm)
  • 12 × Pan de papa con sésamo (10 cm)
  Total estimado: $XX.XXX
  Nombre:
  Retiro / Envío:
  ```

  y abre `https://wa.me/5491167595053?text=...` con el texto codificado. El carrito se guarda en `localStorage` (con try/catch) para que no se pierda al recargar.
- **Datos editables sin tocar el diseño**: todos los productos, precios, textos de FAQ, horarios y datos de contacto viven en `data/productos.json` y `data/config.json`. Si el cliente cambia un precio ahí, la web se actualiza sola.
- Formulario de muestra con validación amable y mensajes de error claros.

---

## 8. Técnica

- **Hosting: GitHub Pages.** Sitio estático, sin backend y sin paso de build: HTML + CSS + JavaScript (módulos ES). Librerías por CDN con versión fija.
- **Rutas relativas siempre** (`assets/...`, nunca `/assets/...`), porque en GitHub Pages el sitio vive en `usuario.github.io/nombre-repo/`.
- Estructura sugerida:

  ```
  index.html
  404.html
  css/styles.css
  js/main.js, js/animaciones.js, js/carrito.js, js/catalogo.js
  data/productos.json, data/config.json
  assets/ (logo, productos, fabrica, video)
  ```

- **Mobile first.** La mayoría de los clientes van a entrar desde el celular. Probá en 360 px, 768 px y 1440 px. En mobile, las animaciones pesadas se simplifican pero la experiencia sigue siendo premium.
- **Performance:** imágenes WebP con `loading="lazy"` (salvo el hero, que va con preload), tamaños explícitos para evitar saltos, video con `preload="metadata"` y poster. Objetivo: Lighthouse 90+ en performance, accesibilidad y SEO.
- **Accesibilidad:** HTML semántico, textos alternativos descriptivos, foco visible con teclado, contraste AA, `prefers-reduced-motion`.
- **SEO:** title y meta description en español ("Freman — Panes de hamburguesa premium en Florencio Varela"), Open Graph con imagen, favicon a partir del logo, datos estructurados JSON-LD tipo `Bakery` con dirección, teléfono e Instagram, `robots.txt` y `sitemap.xml`.
- Para probar localmente, levantá un servidor (`npx serve` o `python -m http.server`), porque `fetch` del JSON no funciona abriendo el archivo directo.

---

## 9. Cómo trabajar

1. **Primero, plan.** Antes de escribir código, mostrame: la paleta final con tokens, las dos tipografías elegidas y por qué, un wireframe en ASCII de cada sección y cómo vas a resolver la animación del hero. Revisá tu propio plan: si alguna parte se parece a lo que harías para cualquier otra panadería, cambiala y contame qué cambiaste. **Esperá mi OK antes de construir.**
2. **Construí por etapas**: estructura y estilos base → hero con la animación → catálogo y carrito → resto de las secciones → animaciones de scroll → pulido mobile.
3. **Autocrítica**: al terminar cada etapa, si podés, sacá capturas y revisalas. Antes de dar por terminado, sacale un accesorio a la página: lo que no suma, se va.
4. **Al final**, dame:
   - Una lista de todo lo marcado `[COMPLETAR]` (precios, horarios, medios de pago, conservación).
   - Instrucciones paso a paso para subir el sitio a GitHub Pages (crear repo, subir archivos, Settings → Pages → Deploy from branch → main / root) y cómo conectar un dominio propio más adelante.
   - Cómo reemplazar fotos y editar precios en los JSON.

## Lo que NO quiero

- Que se parezca a una plantilla o a otra panadería. Las referencias de estilo fueron olympusbuns.com (por lo comercial: beneficios arriba, números, dos caminos para comprar, FAQ) y theburgerpan.com (por lo premium y la foto de producto), pero **no copies sus textos, estructura exacta ni recursos**.
- Reseñas, testimonios, logos de clientes o datos inventados.
- Tarjetas idénticas con la misma sombra gris por todos lados, degradados de relleno o emojis decorativos.
- Una flecha "→" pegada a cada botón y etiquetas en mayúsculas sobre cada título.
- Animaciones que tapen el contenido o hagan lenta la página en el celular.
