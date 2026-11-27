# Propuesta Café: marca de café de especialidad de Costa Rica

Marca nueva de microlotes premium, tostados en Costa Rica, para vender al consumidor tico y al turista. El proyecto tiene tres fases.

| Fase | Qué incluye | Estado |
|---|---|---|
| 1. Investigación | Mercado, regiones, procesos, tueste, competencia, turistas, moodboard | **Terminada** (27 nov 2026) |
| 2. Identidad visual | Logo, colores, tipografías, packaging | **Terminada** (27 nov 2026): libro de marca de Gloz Coffee |
| 3. Tienda en línea | Web para comprar los cafés | **Lista para publicar** (27 nov 2026): tienda bilingüe con compra por WhatsApp |

## Decisiones tomadas en el brief

- **Posicionamiento:** premium / microlotes (cafés de 86+ puntos, procesos honey, natural, anaeróbico).
- **Mercado inicial:** Costa Rica (local) y turistas en Costa Rica.
- **Origen:** la región está por elegir. La investigación recomienda una (ver abajo).

## Fase 1: Investigación (terminada)

Todo está en [`investigacion-fase-1/`](investigacion-fase-1/):

| Carpeta | Contenido |
|---|---|
| `informe-web/index.html` | Informe completo con gráficos y moodboard. Se abre con doble clic en el navegador. |
| `datos/` | CSV reutilizables: resultados del Cup of Excellence 2026, precios de la competencia, seguidores en Instagram. |
| `capturas-webs/` | Capturas de las webs de competidores (Meraki, Taste Pura Vida, Doka, Klika, La Mancha, Tuesto). |
| `referencias-packaging/` | Fotos de packaging de referencia (Cafeoteca, Monte Copey, Bocanegra). |

Versión publicada del informe (privada; hay que compartirla desde su menú para que otros la abran): https://claude.ai/artifact/8S2nbd4ALsPLfvBGXWi97X

### Hallazgos principales

1. **La altura es el argumento de calidad.** Los Santos (Tarrazú) ganó 18 de 30 lugares en el Cup of Excellence 2026; West Valley 10; Brunca 2. Los lotes premiados vienen de fincas a 1.500–2.000 msnm.
2. **El Geisha domina el segmento alto:** 16 de 30 lotes premiados. El ganador se subastó a US$200,10/lb.
3. **El especialidad local está fragmentado.** Las marcas más fuertes tienen 9k–16k seguidores en Instagram; nadie domina los microlotes premium.
4. **Referencias de precio por 100 g:** Café 1820 ₡1.029 · La Cumbre ₡1.868 · Britt ₡3.208 · Meraki (microlote) ₡4.400–4.720.
5. **Hueco en turistas.** 2,69 M de llegadas por avión en 2025 con gasto medio de US$1.848. El souvenir actual es Britt; falta un regalo premium, bilingüe y trazable.
6. **2026 es un año difícil para el productor** (colón fuerte, precio internacional bajo, cosecha mínima en 55 años), lo que facilita alianzas con micro-beneficios.

### Recomendación preliminar

- **Región ancla:** Los Santos / Tarrazú, en fincas de 1.700–2.000 msnm (Dota, León Cortés), con una línea de rotación de West Valley.
- **Precio objetivo:** ₡4.000–5.500 por 100 g. Formatos de 250 g (regalo) y 125 g (degustación).
- **Tueste:** dos rutas por lote, "filtro" (claro-medio) y "chorreador/espresso" (medio). Evitar el tueste oscuro.
- **No usar** el concepto "las 8 regiones": ya es de Cafeoteca.

### Pendiente de verificar

- Altitudes de Valle Central, Tres Ríos, Turrialba y Guanacaste (son aproximadas; pedir la ficha oficial al ICAFE).
- No hubo catas ni entrevistas: catar 6–10 microlotes, visitar 3 micro-beneficios, entrevistar a 10 turistas.
- Faltan las cuentas de Instagram de Cafeoteca, Nativo, Buena Vida y Donde Su.

## Fase 2: Identidad visual (terminada)

- **Nombre:** Gloz Coffee (se escribe G-L-O-Z y se dice «glos»).
- **Dirección:** «Correo de altura». Cada lote es un sello grabado cuya denominación es la altura (1850 msnm), con matasellos de trazabilidad y borde de correo aéreo.
- **Fondo y letra:** la versión principal es azul vía aérea (elegida). «Cafetal», que queda para piezas puntuales como la caja de regalo, usa los colores del cafeto: hoja verde, cereza madura, grano tostado y cereza pintona. La letra de grabado tiene una alternativa didona.
- **Libro de marca:** [`identidad-fase-2/libro-de-marca/index.html`](identidad-fase-2/libro-de-marca/index.html). Versión publicada (privada; hay que compartirla desde su menú para que otros la abran): https://claude.ai/artifact/PdDbDEERVdgX4Y795keBbG. Detalle, valores y pendientes en [`identidad-fase-2/LEEME.md`](identidad-fase-2/LEEME.md).
- **Hoja de muestra:** [`identidad-fase-2/direccion-de-arte.html`](identidad-fase-2/direccion-de-arte.html). Se abre con doble clic y tiene botones para cambiar el fondo y la letra. Para abrirla directo en otra versión, agrega `?fondo=cafetal` o `?letra=didona` al final de la dirección.
- **Cómo regenerarla:** desde `identidad-fase-2/`, correr `node herramientas/armar.mjs`. El grabado de la cordillera sale de `herramientas/gen-grabado.mjs`.

Entregables:
- Nombre y logo.
- Paleta de colores y tipografías.
- Sistema de packaging: bolsa de 250 g y 125 g, etiqueta con productor, altitud, variedad, proceso, notas y tueste, y QR de trazabilidad.
- Versión de regalo para turistas, bilingüe.

Puntos de partida de la investigación:
- **Territorios con potencial:** altitud y curvas de nivel, neblina y bosque nuboso, el micro-beneficio, el color del proceso (escala honey).
- **Clichés a evitar:** perezoso, tucán, carreta pintada, "Pura Vida", saco de yute, grano marrón genérico, bandera tica.

## Fase 3: Tienda en línea (lista para publicar)

Todo está en [`tienda-fase-3/`](tienda-fase-3/). Detalle, precios, cómo editar, cómo publicar en GitHub Pages y la lista «Por validar» en [`tienda-fase-3/LEEME.md`](tienda-fase-3/LEEME.md).

- **Páginas:** [`tienda-fase-3/index.html`](tienda-fase-3/index.html) (español) y [`tienda-fase-3/en/index.html`](tienda-fase-3/en/index.html) (inglés). Se abren con doble clic.
- **Idea:** «El mostrador del chorreador». Un chorreador de madera con su bolsa de tela gotea en una taza roja de peltre; los lotes están de pie en un estante con su etiqueta de papel colgando de un hilo.
- **Compra:** cada producto se pide con presentación, molienda y cantidad. «Comprar» abre WhatsApp de Gloz Studio con ese producto; «Agregar al pedido» junta varios en una boleta que se envía en un solo mensaje.
- **Productos (precios de ejemplo):** los tres lotes en 250 g y 125 g, el chorreador con su bolsa, bolsas de repuesto y la caja para viajeros.
- **Cómo regenerarla:** desde `tienda-fase-3/`, correr `node herramientas/armar.mjs`.
- **Publicación:** `.github/workflows/pages.yml` publica solo `tienda-fase-3/` en GitHub Pages en cada push a `main` o `master` (en Settings → Pages, Source: GitHub Actions). Pasos en el LEEME de la tienda.

Requisitos de la investigación que quedaron cubiertos: ficha de origen por lote, precios en colones y dólares, sitio en español e inglés, WhatsApp como canal de venta y la caja de degustación para turistas. Quedan para una versión real: envíos, suscripción, quiz y talleres.
