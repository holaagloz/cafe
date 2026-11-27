# Gloz Coffee · Fase 3: la tienda

Tienda en línea de **Gloz Coffee**, la marca de café **ficticia** de Gloz Studio. Hereda el libro de marca de la fase 2 («Correo de altura») y funciona como carrito: cada compra se envía por WhatsApp a Gloz Studio.

- **Español:** [`index.html`](index.html)
- **Inglés:** [`en/index.html`](en/index.html)

Se abre con doble clic. Para publicarla, esta carpeta completa es el sitio (ver «Cómo publicar en GitHub Pages»).

## La idea: el mostrador del chorreador

La página es un mostrador tico. En la portada, un chorreador de madera con su bolsa de tela gotea en una taza roja de peltre, junto a una bolsa de Gloz Coffee y una rama de cafeto con cerezas. Abajo, los tres lotes están de pie en un estante, con su etiqueta de papel colgando de un hilo. El pedido es una boleta de papel que recibe el matasellos al enviarse.

- **Firma de la portada:** cae el agua en la bolsa, la tela se oscurece línea por línea, el café gotea y llena la taza, y el vapor sigue como una línea fina hasta el botón «Elegir mi café». Un toque la salta.
- **Todo está dibujado en código** (sin fotos ni imágenes generadas con IA). Los dibujos usan el grabado de línea de la marca: lo oscuro es solo más líneas juntas.
- **Piezas tradicionales:** chorreador, bolsa de chorrear, taza de peltre, matas de café con cerezas maduras y pintonas, granos tostados, madera de pino. Se evitaron los clichés de la investigación (perezoso, tucán, carreta, «Pura Vida», yute, bandera).

## Cómo funciona la compra

1. En cada producto se elige la presentación (250 g o 125 g), la molienda y la cantidad. La presentación elegida se ve con línea sólida y la otra punteada; la bolsa del estante se achica al elegir 125 g.
2. **«Comprar»** abre WhatsApp con ese producto ya escrito.
3. **«Agregar al pedido»** lo suma a la boleta. La boleta junta varios productos, permite cambiar cantidades, quitar y agregar una nota, y **«Comprar por WhatsApp»** los envía en un solo mensaje.
4. El pedido se guarda en el navegador de la persona (aunque cierre la pestaña o cambie de idioma) hasta que lo vacíe.

Ejemplo del mensaje que llega:

```
Hola Gloz Coffee, quiero comprar:
- 3 × Quebrada Fría (lote 01, 125 g, molido para chorreador): ₡20.700
- 1 × Chorreador de madera con bolsa de tela: ₡12.000
Total: ₡32.700 (aprox. US$65)
Nota: Ana, Heredia
¿Me confirman el envío y la forma de pago?
```

Sin JavaScript, la página se ve completa y «Comprar» sigue funcionando con 1 unidad, 250 g y grano entero.

## Productos y precios de ejemplo

| Producto | Presentación | Precio |
|---|---|---|
| Quebrada Fría · lote 01 · honey amarillo · 1.850 msnm | 250 g / 125 g | ₡12.500 / ₡6.900 |
| Los Cipreses · lote 02 · natural · 1.720 msnm | 250 g / 125 g | ₡11.500 / ₡6.300 |
| La Cumbrera · lote 03 · anaeróbico · 1.960 msnm | 250 g / 125 g | ₡13.750 / ₡7.500 |
| Chorreador de madera con bolsa de tela | — | ₡12.000 |
| Bolsas de tela de repuesto (2) | — | ₡3.500 |
| Caja para viajeros (lote 01 y 03 de 125 g y una postal) | — | ₡16.500 |

Los cafés están dentro del rango de la investigación (₡4.000 a ₡5.500 por 100 g). El precio en dólares es aproximado, con ₡505 por dólar.

## Qué hay en la carpeta

| Ruta | Qué es |
|---|---|
| `index.html`, `en/index.html` | Las dos páginas (**archivos generados: no se editan a mano**) |
| `css/tienda.css` | Colores, letras, mostrador, estante, etiquetas, boleta y dibujos |
| `js/tienda.js` | Carrito, boleta, firma de la portada, animaciones y scroll suave |
| `js/pedido.js` | El texto del mensaje de WhatsApp en los dos idiomas |
| `herramientas/productos.mjs` | **Productos, precios, molienda, WhatsApp y tipo de cambio** |
| `herramientas/textos.mjs` | **Todos los textos de la página**, en español e inglés |
| `herramientas/dibujos.mjs` | Los dibujos: chorreador, rama de cafeto, granos, veta, cordillera y sello |
| `herramientas/pagina.mjs` | La estructura de las secciones |
| `herramientas/armar.mjs` | El script que arma las dos páginas |
| `fonts/`, `vendor/` | Letras y librerías de animación guardadas en el proyecto |
| `img/` | Ícono, imagen para compartir, logo de Gloz Studio y texturas de granos y madera |

## Cómo editar

Se necesita [Node.js](https://nodejs.org) (el programa que corre el script). Después de cambiar algo en `herramientas/`, corre desde esta carpeta:

```
node herramientas/armar.mjs
```

- **Cambiar un precio o agregar un producto:** `herramientas/productos.mjs`.
- **Cambiar el número de WhatsApp:** `WHATSAPP` en `herramientas/productos.mjs` (solo números, con el 506 adelante).
- **Cambiar un texto:** `herramientas/textos.mjs`.
- **Cambiar el mensaje de WhatsApp:** `js/pedido.js` (no hace falta volver a armar la página para el carrito, pero sí para el enlace sin JavaScript).
- **Cada vez que cambies CSS o JS**, sube el número de `VERSION` en `herramientas/armar.mjs` y vuelve a armar: así el navegador no usa la versión vieja (la caché, la copia que el navegador guarda).

## Cómo publicar en GitHub Pages

GitHub Pages publica gratis una carpeta de un repositorio (el lugar donde GitHub guarda los archivos de un proyecto).

1. Entra a [github.com](https://github.com) con tu cuenta y crea un repositorio nuevo, por ejemplo `gloz-coffee`, público.
2. En el repositorio, toca **Add file → Upload files** y arrastra **el contenido** de esta carpeta (`index.html`, `en`, `css`, `js`, `img`, `fonts`, `vendor`, `herramientas`, `.nojekyll`). `index.html` tiene que quedar en la raíz, no dentro de otra carpeta. Si `.nojekyll` no aparece al arrastrar (los archivos que empiezan con punto a veces se ocultan), créalo con **Add file → Create new file**, vacío.
3. Ve a **Settings → Pages**. En «Build and deployment», elige **Deploy from a branch**, la rama **main** y la carpeta **/ (root)**, y guarda.
4. En uno o dos minutos la tienda queda en `https://TU-USUARIO.github.io/gloz-coffee/` y la versión en inglés en `.../gloz-coffee/en/`.
5. **Imagen al compartir:** pon esa dirección en `SITIO_URL` dentro de `herramientas/armar.mjs` (con `/` al final), corre `node herramientas/armar.mjs` y vuelve a subir `index.html` y `en/index.html`. WhatsApp y las redes necesitan la dirección completa para mostrar la imagen.

Si prefieres la terminal: `git init`, `git add .`, `git commit -m "Tienda Gloz Coffee"`, crea el repositorio en GitHub y sigue sus instrucciones para `git push`.

## Valores técnicos

**Colores:** los mismos del libro de marca (ver `../DESIGN.md`). Lo nuevo de esta fase:

| Uso | Color | Nota |
|---|---|---|
| Cara de arriba de la madera, a la luz | `#F6EFDF` | Papel goma aclarado |
| Veta de la madera | `#C9842B` al 50 % | Ámbar honey |
| Taza de peltre | `#C71926` | Cereza madura de la paleta Cafetal |
| Hojas del cafeto | `#1A5226` con vena crema | Verde cafeto |
| Cerezas | `#C71926`, `#F4B740`, `#3E7547` | Madura, pintona y verde |
| Granos | `#5A3422` con surco crema | Grano tostado |

**Contrastes:** texto crema sobre azul 6,95:1; texto de las etiquetas (espresso sobre papel) 13,1:1; notas en rojo sobre papel 5,8:1; texto de botón (azul tinta sobre ámbar) 6,7:1.

**Movimiento:** entradas con `power3.out` (CSS `cubic-bezier(.25,1,.5,1)`), 0,9 s; la firma dura unos 3,5 s; las bolsas caen al estante con `back.out(1.3)` y las etiquetas se mecen con `elastic.out(1, 0.45)`; scroll suave con Lenis (lerp 0,09); golpe del matasellos 0,24 s con `power4.in`. El goteo, el vapor y la rama que se mece se pausan cuando no se ven. Con «Reducir movimiento» no se reproduce nada solo.

**Librerías:** GSAP 3.13.0 con ScrollTrigger y SplitText, y Lenis 1.3.11, guardadas en `vendor/`. GSAP y sus plugins son gratis, también para uso comercial.

**Letras:** Castoro Titling, Castoro y Archivo, guardadas en `fonts/` (licencia SIL Open Font License, uso libre y comercial).

## De dónde sale cada dato

- **Los Santos ganó 18 de 30 lugares en el Cup of Excellence 2026:** Alliance for Coffee Excellence, Costa Rica 2026 (investigación de la fase 1, 27 nov 2026).
- **Rango de precio, regiones, altitudes y procesos:** investigación de la fase 1.
- **Lugares de los lotes** (Santa María de Dota, San Marcos de Tarrazú, San Pablo de León Cortés): reales. **Fincas, lotes y notas de cata:** ficticios, de la fase 2.
- **Pasos del chorreo** (agua entre 92 y 96 °C, 10 g por taza de 150 ml): proporciones de uso común para café filtrado.
- **WhatsApp +506 6265 2841, correo, Instagram y logo de Gloz Studio:** studiogloz.com, leído el 27 nov 2026.

## Por validar (decisiones que tomé yo)

1. **Precios de ejemplo:** los inventé dentro del rango de la investigación, como pediste. Están marcados como de ejemplo en la portada, en las preguntas y en el pie.
2. **Tipo de cambio:** ₡505 por dólar, solo para el precio aproximado. Actualízalo en `productos.mjs`.
3. **Productos extra:** sumé el chorreador con su bolsa, las bolsas de repuesto y la caja para viajeros, además de los tres lotes.
4. **Molienda:** cada café se pide en grano entero o molido para chorreador, filtro o espresso.
5. **Los pedidos llegan al WhatsApp de Gloz Studio**, y la página dice que es una marca de muestra para que nadie crea que compra un café real.
6. **No sale en Google:** la página lleva `noindex` porque los productos son ficticios. Si quieres que aparezca en buscadores, borra la línea `<meta name="robots" content="noindex">` en `herramientas/pagina.mjs` y vuelve a armar.
7. **Envío y forma de pago:** la página no promete costos ni métodos; dice que se confirman por WhatsApp.
8. **Taza roja:** usa la cereza madura de la paleta Cafetal porque sale de tus fotos de referencia. El resto de la página sigue en azul vía aérea; el verde Cafetal solo aparece en la sección de la caja de regalo, como manda el libro.
9. **Celular:** en la portada, el párrafo y el aviso de muestra bajan después del mostrador para que el botón y el chorreador entren en la primera pantalla.
10. **Línea de vuelo:** solo se dibuja en escritorio; en celular el botón queda arriba de la escena y la línea cruzaría el texto.

## Pendientes

- Poner la dirección real en `SITIO_URL` cuando la tienda esté publicada (para la imagen al compartir).
- Para una marca real: precios, costos de envío, métodos de pago, catas y fotos de producto reales.
- El nombre «Gloz» no se revisó en el Registro de Marcas para la categoría café.
