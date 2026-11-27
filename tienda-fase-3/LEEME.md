# Gloz Coffee · Fase 3: la tienda

Tienda en línea de **Gloz Coffee**, la marca de café **ficticia** de Gloz Studio. Hereda el libro de marca de la fase 2 («Correo de altura») y funciona como carrito: cada compra se envía por WhatsApp a Gloz Studio.

- **Español:** [`index.html`](index.html)
- **Inglés:** [`en/index.html`](en/index.html)

Se abre con doble clic. Para publicarla, esta carpeta completa es el sitio (ver «Cómo publicar en GitHub Pages»).

## La idea: el mostrador del chorreador

La página es un mostrador tico. En la portada, un chorreador de madera con su bolsa de tela gotea en una taza roja de peltre, junto a una bolsa de Gloz Coffee y una rama de cafeto con cerezas. Abajo, los tres lotes están de pie en un estante, con su etiqueta de papel colgando de un hilo. El pedido se ve como la etiqueta del frente de la bolsa y recibe el matasellos al enviarse.

- **Firma de la portada:** cae el agua en la bolsa, la tela se oscurece línea por línea, el café gotea y llena la taza, y el vapor sigue como una línea fina hasta el botón «Elegir mi café». Un toque la salta.
- **Todo está dibujado en código** (sin fotos ni imágenes generadas con IA). Los dibujos usan el grabado de línea de la marca: lo oscuro es solo más líneas juntas.
- **Piezas tradicionales:** chorreador, bolsa de chorrear, taza de peltre, matas de café con cerezas maduras y pintonas, granos tostados, madera de pino. Se evitaron los clichés de la investigación (perezoso, tucán, carreta, «Pura Vida», yute, bandera).

## Cómo funciona la compra

1. Cada café se ve como una bolsa en el estante con una etiqueta colgante: **nombre, precio y el botón «Compra rápida»**. Al pasar el cursor sobre la bolsa **da la vuelta**: el reverso es la misma bolsa azul con una etiqueta de papel pegada (dentado en las orillas, marco de tinta y sello rojo), con el lote y proceso, el nombre, las notas de cata, la altitud, la variedad y el tueste. Debajo de esa etiqueta, impresos en crema sobre la bolsa, se elige la presentación (250 g o 125 g) y la molienda. Las tres etiquetas miden lo mismo aunque el texto cambie. La bolsa se achica al elegir 125 g y vuelve a su tamaño al darle la vuelta.
2. **En el celular** (sin cursor) la bolsa da la vuelta con un toque, o con el botón **«Ver el reverso»** de la etiqueta, que pasa a decir «Volver al frente». Al dar vuelta una, las demás vuelven de frente; tocar fuera de las bolsas las deja de frente a todas.
3. **El botón del carrito es largo, vive en la etiqueta debajo del precio y lleva el color de la base de su producto:** amarillo en Quebrada Fría, vino en Los Cipreses, violeta en La Cumbrera, rojo taza en el chorreador, ámbar madera en las bolsas de tela y azul en la caja de regalo. «Compra rápida» suma 1 unidad con lo elegido en el reverso (por defecto 250 g y grano entero) y abre el pedido a un costado. En el chorreador, las bolsas de repuesto y la caja, el precio y la cantidad van en una fila y debajo el botón «Agregar al pedido».
4. El panel del pedido **es una etiqueta colgante grande**: el mismo papel, la misma tinta y las mismas letras que las etiquetas de las bolsas, el dentado en la orilla que asoma (izquierda en computadora, arriba en el celular) y, mientras haya algo en el pedido, el matasellos rojo de las etiquetas selladas en grande junto al título. Cada producto lleva un sellito de su color y el total va como el precio de las etiquetas. El botón «Comprar por WhatsApp» es azul vía aérea. Mientras el panel está abierto, la página de atrás no se mueve (una sola barra de desplazamiento); al cerrarlo vuelve a desplazarse.
5. **Datos para el envío:** nombre, dirección de entrega y un comentario opcional. Si falta el nombre o la dirección, «Comprar por WhatsApp» no abre WhatsApp: marca el campo en rojo, dice qué falta y pone el cursor ahí. **«Comprar por WhatsApp»** envía todo en un solo mensaje y **«O seguir comprando»** cierra el panel.
6. El pedido se guarda en el navegador de la persona (aunque cierre la pestaña o cambie de idioma) hasta que lo vacíe. Los datos de envío **no** se guardan: se borran al recargar la página. «Vaciar el pedido» borra los productos y el comentario, pero deja el nombre y la dirección.

Ejemplo del mensaje que llega:

```
Hola Gloz Coffee, quiero comprar:
- 3 × Quebrada Fría (lote 01, 125 g, molido para chorreador): ₡20.700
- 1 × Chorreador de madera con bolsa de tela: ₡12.000
Total: ₡32.700 (aprox. US$65)

Nombre: Ana Mora
Dirección de entrega: Heredia, San Rafael, 100 m al norte de la iglesia
Comentario: Es para regalo

¿Me confirman el envío y la forma de pago?
```

Sin JavaScript, la página se ve completa y cada producto muestra un botón «Comprar» directo a WhatsApp con 1 unidad, 250 g y grano entero.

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
- **Cambiar el color del botón de un producto:** `banda` (color) y `bandaTexto` (letra encima) en `herramientas/productos.mjs`. Si la banda es clara usa `--correo` como letra; si es oscura, `--papel-luz`.
- **Cambiar el número de WhatsApp:** `WHATSAPP` en `herramientas/productos.mjs` (solo números, con el 506 adelante).
- **Cambiar un texto:** `herramientas/textos.mjs`.
- **Cambiar el mensaje de WhatsApp:** `js/pedido.js` (no hace falta volver a armar la página para el carrito, pero sí para el enlace sin JavaScript).
- **Cada vez que cambies CSS o JS**, sube el número de `VERSION` en `herramientas/armar.mjs` y vuelve a armar: así el navegador no usa la versión vieja (la caché, la copia que el navegador guarda).

## Cómo publicar en GitHub Pages

GitHub Pages publica gratis una página desde un repositorio (el lugar donde GitHub guarda los archivos de un proyecto). Ya está todo listo: el archivo `.github/workflows/pages.yml`, en la raíz del proyecto, le dice a GitHub que publique **solo esta carpeta** cada vez que subas cambios. Antes de publicar, GitHub vuelve a armar las páginas con su dirección pública, así que la imagen al compartir en WhatsApp y redes funciona sin tocar nada.

1. Entra a [github.com](https://github.com) con tu cuenta y crea un repositorio nuevo **público** y vacío, por ejemplo `gloz-coffee`, sin README.
2. Sube este proyecto (la carpeta `propuesta-cafe` completa) desde la terminal, en la carpeta del proyecto:
   ```
   git add .
   git commit -m "Tienda Gloz Coffee lista para GitHub Pages"
   git remote add origin https://github.com/TU-USUARIO/gloz-coffee.git
   git push -u origin master
   ```
3. En el repositorio, ve a **Settings → Pages**. En «Build and deployment», en **Source**, elige **GitHub Actions**. No hay que elegir rama ni carpeta.
4. Ve a la pestaña **Actions**: verás «Publicar tienda en GitHub Pages» corriendo. Si arrancó antes del paso 3 y falló, ábrelo y toca **Re-run all jobs**.
5. En uno o dos minutos la tienda queda en `https://TU-USUARIO.github.io/gloz-coffee/` y la versión en inglés en `.../gloz-coffee/en/`.

Cada vez que cambies algo de la tienda y hagas `git push`, se publica sola. Las páginas que guardas en tu computadora siguen sin dirección, para que abran con doble clic. Si alguna vez quieres armarlas con la dirección a mano: `SITIO_URL=https://TU-USUARIO.github.io/gloz-coffee/ node herramientas/armar.mjs`.

Las otras fases (investigación y libro de marca) quedan en el repositorio, pero no se publican. Si el repositorio es público, cualquiera puede ver esos archivos en GitHub.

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
| Fondo de la sección de regalo | `#A51E2A` | Rojo cereza profundo; la caja es azul vía aérea con borde azul y rojo |
| Panel del pedido | `#EDE3CC` con letra `#2A1A12` | Como las etiquetas colgantes: dentado de 4 px cada 12 px, texto secundario `#5E4A3B`, casillas `#F6EFDF`, matasellos `#9E2B25` al 80 %, botón `#2B4592` con letra `#F6EFDF` (al pasar el cursor `#22397D`) |
| Botones de carrito | La banda de cada producto | `--p-amarillo`, `--p-natural`, `--p-anaerobico`, `--cereza-madura`, `--honey`, `--aereo` |

**Contrastes:** texto crema sobre azul 6,95:1; texto de las etiquetas (espresso sobre papel) 13,1:1; notas en rojo sobre papel 5,8:1; texto de botón (azul tinta sobre ámbar) 6,7:1. Regalo: crema sobre rojo 5,8:1, texto secundario 5,7:1. Panel: tinta sobre papel 13,1:1, texto secundario 6,5:1, errores y «Quitar» en rojo 5,8:1, botón crema sobre azul 7,7:1. Botones de carrito: azul marino sobre amarillo 7,8:1 y sobre ámbar 5:1; crema sobre vino 8,1:1, sobre violeta 8,3:1, sobre rojo taza 5,1:1 y sobre azul 7,4:1. Al pasar el cursor, los botones con letra clara se oscurecen y los de letra oscura se aclaran, para no perder contraste.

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
8. **Taza roja:** usa la cereza madura de la paleta Cafetal porque sale de tus fotos de referencia. El resto de la página sigue en azul vía aérea.
9. **Celular:** en la portada, el párrafo y el aviso de muestra bajan después del mostrador para que el botón y el chorreador entren en la primera pantalla.
10. **Línea de vuelo:** solo se dibuja en escritorio; en celular el botón queda arriba de la escena y la línea cruzaría el texto.
11. **Regalo en rojo cereza (lo elegiste tú, 27 nov 2026):** reemplaza al verde Cafetal en la tienda. La caja pasó de café a azul con borde de correo aéreo azul y rojo. El libro de marca de la fase 2 sigue diciendo Cafetal para el regalo; si te gusta el rojo, habría que actualizarlo también.
12. **Panel del pedido como etiqueta colgante (lo pediste tú, 27 nov 2026):** misma tinta, letras y papel que las etiquetas, con su matasellos en grande. El botón «Comprar por WhatsApp» pasó del ámbar al azul vía aérea porque el amarillo no te convencía; el ámbar sigue en los demás botones de la página («Elegir mi café», «Ver pedido» de la barra flotante). Si quieres, se cambian también.
13. **Textos de los botones:** «Compra rápida» en los cafés (suma 1 con lo del reverso) y «Agregar al pedido» en los productos con cantidad.
14. **Presentación y molienda en la etiqueta (lo pediste tú, 27 nov 2026):** 250 g y 125 g en una fila, la molienda debajo y «Compra rápida» al final, todo del mismo ancho. El reverso de la bolsa queda solo con la ficha del lote. La molienda usa una lista propia en lugar del menú nativo del celular, que se salía del selector y en iPhone acercaba la página; sin JavaScript vuelve el selector nativo.
15. **Colores de los botones del chorreador y las bolsas de tela:** como no son bolsas, tomé el color de su dibujo: rojo de la taza y ámbar de la madera.
16. **Nombre y dirección obligatorios, comentario opcional:** sin ellos no se abre WhatsApp, para que cada pedido llegue listo para enviar. Los datos de envío no se guardan en el navegador por privacidad; «Vaciar el pedido» deja el nombre y la dirección por si la persona pide otra vez.
17. **Arreglo aparte:** el scroll suave intentaba tratar el enlace de WhatsApp como un ancla de la página y dejaba un error en la consola (no bloqueaba el envío). Ya no pasa. También se quitó el brinco al abrir el panel: el foco inicial en el botón de cerrar desplazaba el panel mientras entraba.
18. **Giro plano en el celular:** el celular dibuja lo que gira en 3D como una imagen de baja resolución y el sello de la bolsa se veía pixelado. En pantallas táctiles la bolsa ahora se angosta hasta cerrarse, cambia de cara y se vuelve a abrir (0,26 s + 0,36 s), sin 3D, y queda nítida en todo momento. En computadora sigue el giro 3D con el cursor. De paso se arregló que la bolsa no se achicaba al elegir 125 g (la animación del estante dejaba fijo su tamaño).

## Pendientes

- Publicar en GitHub Pages (pasos arriba): crear el repositorio, subirlo y elegir «GitHub Actions» en Settings → Pages.
- Para una marca real: precios, costos de envío, métodos de pago, catas y fotos de producto reales.
- El nombre «Gloz» no se revisó en el Registro de Marcas para la categoría café.
