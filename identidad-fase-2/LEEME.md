# Gloz Coffee · Fase 2: identidad visual

Libro de marca de **Gloz Coffee**, una marca de café **ficticia** creada por Gloz Studio como muestra de portafolio. Se abre con doble clic:

- **El libro:** [`libro-de-marca/index.html`](libro-de-marca/index.html)
- **La hoja de muestra** con la que se aprobó la dirección: [`direccion-de-arte.html`](direccion-de-arte.html). Tiene botones para cambiar el fondo (azul o Cafetal) y la letra (grabado o didona).

## La dirección aprobada: «Correo de altura»

Cada lote es una emisión postal: un sello grabado cuyo valor es la altura de la finca (1850 msnm). El matasellos es la ficha de trazabilidad y el correo aéreo es el regalo para el turista.

- **Fondo principal:** azul vía aérea. La paleta **Cafetal** (colores medidos en fotos reales del cafeto) se usa solo en la caja de regalo y en piezas de temporada.
- **Símbolo:** la cresta de Los Santos en un solo trazo que sigue como línea de vuelo.
- **Piezas propias:** dentado de sello, matasellos, trama de grabado (lo oscuro es solo más líneas juntas), borde de correo aéreo, la altura como valor del sello y la banda de color del proceso.
- **Firma de la portada:** se dibuja la cresta, la trama se llena línea por línea, cae el matasellos y una línea fina lleva hasta el botón. Un toque la salta.

## Qué hay en la carpeta

| Ruta | Qué es |
|---|---|
| `libro-de-marca/index.html` | El libro (archivo generado: no se edita a mano) |
| `direccion-de-arte.html` | La hoja de muestra (generada) |
| `css/muestra.css` | Colores, letras, portada, sellos y piezas compartidas |
| `css/libro.css` | Las secciones del libro |
| `js/muestra.js` | Firma de la portada, scroll suave, revelados, fondo y letra |
| `js/libro.js` | Barra fija, bolsa que gira, caja que se abre, matasellos de las secciones |
| `herramientas/` | Plantillas y scripts que arman las páginas |
| `fonts/` | Letras guardadas en el proyecto (Castoro Titling, Castoro, Archivo, Bodoni Moda) |
| `vendor/` | Librerías de animación (GSAP 3.13.0 con ScrollTrigger y SplitText, Lenis 1.3.11) |
| `img/` | Logo de Gloz Studio, imagen para compartir el enlace y el ícono para celular |

## Cómo editar

Las páginas se arman con un script. **Edita la plantilla, no el HTML generado**, y después corre, desde esta carpeta:

```
node herramientas/armar.mjs
```

- **Textos del libro:** `herramientas/libro.plantilla.html`.
- **Portada** (compartida por las dos páginas): `herramientas/partes/portada.html`. El índice de cada página está en `partes/indice-libro.html` y `partes/indice-muestra.html`.
- **Lotes** (finca, altura, notas, tinta, banda): `herramientas/lotes.mjs`. El sello de cada lote se dibuja solo a partir de esos datos.
- **Símbolo, sello redondo y matasellos:** `herramientas/partes/sprite.html`.
- **Grabado de la cordillera:** `herramientas/gen-grabado.mjs` (densidad de líneas, picos, neblina).
- **Colores y tamaños:** las variables al inicio de `css/muestra.css`.
- Cada vez que cambies CSS o JS, sube el número `?v=` en las plantillas para que el navegador no use la versión vieja.

## Valores técnicos

**Colores** (con su contraste sobre el fondo donde se usan):

| Papel | Color | Uso | Contraste |
|---|---|---|---|
| Azul vía aérea | `#2B4592` | Página, grabado, bolsa | Texto crema encima: 6,95:1 |
| Papel goma | `#EDE3CC` | Sellos, etiquetas, texto sobre azul | Tinta espresso encima: 13,1:1 |
| Tinta espresso | `#2A1A12` | Marcos y textos de los sellos | |
| Tinta de correo | `#16224A` | Texto de los botones | Sobre ámbar claro: 6,7:1 |
| Ámbar honey | `#C9842B` (pantalla: `#DDA04F`) | Acción | Botón contra el azul: 3,9:1 |
| Rojo matasellos | `#9E2B25` | Matasellos, notas de cata | Sobre papel: 5,8:1 |
| Texto secundario | `#C9CFE6` | Sobre azul | 5,7:1 |
| Verde cafeto | `#1A5226` | Página Cafetal | Texto crema: 7,2:1 |
| Cereza madura | `#C71926` | Matasellos del Cafetal | Sobre papel: 4,6:1 |
| Grano tostado | `#5A3422` | Bloques y grabado del Cafetal | Texto crema: 8,5:1 |
| Cereza pintona | `#F4B740` | Símbolo y línea en el Cafetal | Sobre verde: 5,1:1 |

Banda de proceso: lavado `#8FA39C`, honey blanco `#E9DDB0`, honey amarillo `#E2B23F`, honey rojo `#B5432F`, honey negro `#4B2B20`, natural `#7A2C3F`, anaeróbico `#3D3F7A`.

**Letras:**
- **Castoro Titling:** nombre y títulos de portada.
- **Castoro:** títulos de sección y notas en cursiva.
- **Archivo:** letra variable, de ancho 62 a 125 %. Va en los textos y en los datos, en versión angosta con números parejos.
- **Bodoni Moda:** alternativa didona, solo en la hoja de muestra.

Las cuatro tienen licencia SIL Open Font License, de uso libre y comercial.

**Movimiento:**
- **Entradas:** curva `power3.out`, que en CSS es `cubic-bezier(.25,1,.5,1)`. Duran 0,9 s, con 0,06 s entre piezas y un recorrido de 24 px.
- **Paneles:** `power3.inOut`.
- **Scroll suave:** Lenis con lerp 0,09.
- **Golpe del matasellos:** 0,24 s con `power4.in`.
- **Firma completa:** dura unos 3,3 s.

Con «Reducir movimiento» nada se reproduce solo, y sin JavaScript todo se ve completo y quieto.

## De dónde sale cada dato

Todos vienen de la investigación de la fase 1 (`investigacion-fase-1/`, 27 de noviembre de 2026):

- **Los Santos ganó 18 de 30 lugares en el Cup of Excellence 2026:** Alliance for Coffee Excellence, Costa Rica 2026.
- **2,69 millones de llegadas por avión en 2025 y gasto medio de US$1.848:** La Nación (visitación turística 2025) e Infobae (gasto y estadía 2025).
- **Rango de precio de ₡4.000 a ₡5.500 por 100 g:** análisis de precios de la competencia de la fase 1.
- **Regiones, altitudes y procesos:** ICAFE y las fuentes de la fase 1.
- **Contacto de Gloz Studio** (WhatsApp +506 6265 2841, holaagloz@gmail.com, @studiogloz) **y su logo:** studiogloz.com, leído el 27 de noviembre de 2026.

## Por validar (decisiones que tomé yo)

1. **Lotes de muestra:** los tres lotes, sus fincas (Quebrada Fría, Los Cipreses, La Cumbrera), variedades y notas de cata son **ficticios**. Los lugares (Santa María de Dota, San Marcos de Tarrazú, San Pablo de León Cortés) son reales.
2. **Precio de ejemplo:** ₡12.500 por 250 g, dentro del rango de la investigación.
3. **Tamaños mínimos del logo:** 30 mm o 120 px el principal; 8 mm o 24 px el símbolo solo.
4. **Proporción de color:** azul 55 %, papel 25 %, espresso 10 %, ámbar 6 % y rojo 4 %.
5. **Logo con letra real:** el logo usa la letra Castoro Titling como texto. Antes de imprenta hay que convertirlo a trazos.
6. **Colores de imprenta:** solo hay HEX y RGB. Los equivalentes CMYK o Pantone se definen con la imprenta.
7. **QR de muestra:** imita la forma de un QR pero no lleva a ninguna página.
8. **Dos botones distintos:** la portada lleva «Abrir el libro» (navegación) y el cierre y la barra llevan «Quiero una marca así» (contacto por WhatsApp).
9. **Nombre sin revisión legal:** «Gloz» es el nombre de tu empresa y no se revisó en el Registro de Marcas para la categoría café.
10. **Caja de regalo:** va en la paleta Cafetal, con dos lotes de 125 g y una postal.

## Pendientes

- **Fecha de tueste:** el reverso de la bolsa lleva el marcador **[FECHA DE TUESTE]**, que se llena en cada lote real.
- **Catas y fotos:** no hubo catas ni fotos de producto. Para una marca real, las notas de cata salen de catar los lotes.
- **Fase 3:** la tienda en línea usará este mismo sistema; la maqueta del teléfono en «Aplicaciones» adelanta su ficha de producto.

## Cómo publicarlo

El libro es una carpeta estática: se puede subir tal cual a Netlify Drop (con la sesión iniciada en tu cuenta) o a un subdominio de tu hosting. Hay que subir la carpeta `identidad-fase-2` completa, porque el libro usa `../css`, `../js`, `../fonts`, `../vendor` e `../img`.
