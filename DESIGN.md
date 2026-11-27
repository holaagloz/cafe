---
name: Gloz Coffee
description: "Correo de altura: every lot is an engraved postal issue whose denomination is the altitude."
colors:
  aereo: "#2B4592"
  aereo-bloque: "#243B83"
  filete: "#5567A6"
  papel: "#EDE3CC"
  texto-2: "#C9CFE6"
  tinta: "#2A1A12"
  tinta-2: "#5E4A3B"
  correo: "#16224A"
  honey: "#C9842B"
  honey-claro: "#DDA04F"
  honey-hover: "#E8B66E"
  acento-texto: "#E7B56A"
  cereza: "#9E2B25"
  verde: "#1A5226"
  grano: "#5A3422"
  grano-tinta: "#6A3B23"
  cereza-madura: "#C71926"
  pintona: "#F4B740"
  cafetal-filete: "#3E7547"
  cafetal-texto-2: "#D3E2C6"
  cafetal-cta-texto: "#3A1F12"
  proceso-lavado: "#8FA39C"
  proceso-honey-blanco: "#E9DDB0"
  proceso-honey-amarillo: "#E2B23F"
  proceso-honey-rojo: "#B5432F"
  proceso-honey-negro: "#4B2B20"
  proceso-natural: "#7A2C3F"
  proceso-anaerobico: "#3D3F7A"
typography:
  display:
    fontFamily: "Castoro Titling, Castoro, Georgia, serif"
    fontSize: "clamp(3rem, 1.6rem + 6.4vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.04em"
  denomination:
    fontFamily: "Castoro Titling, Castoro, Georgia, serif"
    fontSize: "clamp(2.1rem, 1rem + 4.5vw, 5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Castoro, Georgia, serif"
    fontSize: "clamp(2rem, 1.4rem + 2.6vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Castoro, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.2
  notes:
    fontFamily: "Castoro, Georgia, serif"
    fontSize: "clamp(1.2rem, 1.05rem + 0.9vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.2vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0.14em"
    fontVariation: "'wdth' 82"
  data:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    letterSpacing: "0.1em"
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 72"
rounded:
  tight: "2px"
  box: "4px"
  pill: "50%"
spacing:
  margen: "clamp(1.25rem, 0.6rem + 3vw, 4rem)"
  sec: "clamp(3rem, 2rem + 6vw, 8rem)"
  column: "76rem"
  tap: "2.75rem"
components:
  boton:
    backgroundColor: "{colors.honey-claro}"
    textColor: "{colors.correo}"
    typography: "{typography.body}"
    rounded: "{rounded.tight}"
    padding: "0.85rem 1.6rem"
    height: "3.25rem"
  boton-hover:
    backgroundColor: "{colors.honey-hover}"
    textColor: "{colors.correo}"
  boton-chico:
    backgroundColor: "{colors.honey-claro}"
    textColor: "{colors.correo}"
    rounded: "{rounded.tight}"
    padding: "0.5rem 1rem"
    height: "2.75rem"
  chip:
    textColor: "{colors.papel}"
    rounded: "{rounded.tight}"
    padding: "0.4rem 0.95rem"
    height: "2.75rem"
  chip-active:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.aereo}"
  chip-papel-active:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
  placa-papel:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    padding: "clamp(1.5rem, 1rem + 3vw, 3.5rem)"
  barra:
    backgroundColor: "{colors.aereo}"
    textColor: "{colors.papel}"
    padding: "0.5rem clamp(1.25rem, 0.6rem + 3vw, 4rem)"
---

# Design System: Gloz Coffee

## Overview

**Creative North Star: "Correo de altura"**

Gloz Coffee is a stamp album, not a coffee bag. The page is airmail blue. Each lot is an engraved postal issue printed on gummed paper with perforated edges. Its denomination is the farm's altitude (1.850). A circular cancellation stamp doubles as the traceability record, and the airmail envelope border marks the gift for travellers. Illustration is line engraving only, and tone comes from line density, never from fills or gradients. Text on the page is cream, buttons carry navy postal ink, and espresso ink appears only on paper objects.

Density is calm and editorial: one column at most 76rem wide, generous section rhythm, thin rules (1px `filete`) for structure, and a perforation row at the top of every section. Depth exists only where a physical object sits on the page. The brand rejects the kraft bag with a thin centred serif, cream and generic brown beans. The user also confirmed the rejection of warm brown-black, pure black and pale "papel avión" grounds, which read as AI-generated.

There are two themes. **Azul vía aérea** is the main and default ground. **Cafetal** (leaf green page, roasted-bean blocks and engraving ink, ripe-cherry cancellation, pintona symbol) uses colours measured from real coffee-plant photos. It is reserved for the travellers' gift box and seasonal pieces.

**Key Characteristics:**
- Airmail blue page with cream text. Never a dark or black page ground.
- Gummed paper objects (stamps, labels, sheets) with tooth perforation only on their edges.
- Line engraving where tone equals line density, drawn in airmail blue ink.
- Engraving capitals (Castoro Titling) plus a variable-width grotesque (Archivo) with tabular figures.
- One colour band per process. Circular cancellation marks.
- Short, neutral shadows under physical objects only.

## Colors

The palette is a postal one: airmail blue paper, gummed cream, espresso and navy inks, honey amber for action and cherry red for the cancellation.

### Primary
- **Azul vía aérea** (`aereo`): the page ground for the book, the brand and the bag body. It is also the engraving ink on stamps. Cream text on it measures 6.95:1.
- **Azul bloque** (`aereo-bloque`): blocks that sit on the page, such as the control bar and the drawing wells of the elements list.

### Secondary
- **Ámbar honey** (`honey`): the print value for action and the symbol on paper (business card). It is also the text-selection colour.
- **Ámbar honey en pantalla** (`honey-claro`): the screen accent on blue: the button fill, symbol, flight line and focus ring. The button against the blue measures 3.9:1.
- **Ámbar hover** (`honey-hover`): button hover fill.
- **Ámbar texto** (`acento-texto`): amber used as text on blue: link hover, emphasised figures, stamp-row labels.

### Tertiary
- **Rojo matasellos** (`cereza`): cancellation marks, tasting notes in Castoro italic on paper (5.8:1), and the strike line on "wrong use" examples.

### Neutral
- **Papel goma** (`papel`): stamps, labels, paper panels and the main text colour on blue.
- **Texto secundario** (`texto-2`): secondary text on blue (5.7:1).
- **Filete** (`filete`): 1px rules, the perforation row, chip borders and the scrollbar.
- **Tinta espresso** (`tinta`): frames and text on paper objects only, 13.1:1 on papel.
- **Tinta espresso suave** (`tinta-2`): secondary text and data labels on paper.
- **Tinta de correo** (`correo`): button text (6.7:1 on honey-claro), the QR on labels and the phone mockup body.

### Cafetal theme (gift box and seasonal pieces only)
- **Verde cafeto** (`verde`): page ground of the Cafetal theme. Cream text measures 7.2:1.
- **Grano tostado** (`grano`): blocks (the box base) and the second airmail stripe. **Grano tinta** (`grano-tinta`) is the engraving ink.
- **Cereza madura** (`cereza-madura`): the cancellation stamp and first airmail stripe (4.6:1 on papel).
- **Cereza pintona** (`pintona`): symbol and flight line (5.1:1 on verde).
- `cafetal-filete`, `cafetal-texto-2` and `cafetal-cta-texto` replace rules, secondary text and button text inside the theme.

### Shop gift ground (phase 3 store only)
At the user's request (27 nov 2026) the store shows the travellers' gift on a **cherry-red ground** (`#A51E2A`, cream text 5.8:1, secondary text `#F6DCD4` 5.7:1, control borders `#E39A9A`) instead of Cafetal green. The box there is airmail blue with a blue/red airmail border. It is a scoped theme (`data-tema="regalo"`), switched on the section, never a hand recolour. The brand book keeps Cafetal until the user decides otherwise.

### Process band
Each lot carries exactly one band colour by process: lavado, honey blanco, honey amarillo, honey rojo, honey negro, natural and anaeróbico (`proceso-*`). It appears as a strip at the bottom of the bag, at the top of the lot card, and under the business card.

### Named Rules
**The Airmail Ground Rule.** The page is azul vía aérea. Cafetal is a theme scoped to the gift box and seasonal pieces, applied by switching the theme on that section, never by recolouring by hand. No page ground is ever dark brown, black or pale airmail paper.

**The Ink Placement Rule.** Cream is the ink on the page, espresso is the ink on paper, navy is the ink on buttons. Espresso never sets text directly on the blue page.

**The Proportion Rule.** Roughly blue 55%, paper 25%, espresso 10%, amber 6%, red 4%. Amber means action. Red means cancellation or tasting notes.

## Typography

**Display Font:** Castoro Titling (with Castoro, Georgia)
**Serif Font:** Castoro, roman and italic (with Georgia)
**Body / Data Font:** Archivo, variable 62–125% width (with system-ui)
**Alternate:** Bodoni Moda replaces both serif roles only through the sample sheet's type toggle. It is not part of the book.

**Character:** Engraved capitals carry the stamp's authority. Castoro handles editorial headings and the handwritten-feeling italic notes. Archivo, condensed, tracked and with tabular figures, reads like postal data printed on a form.

### Hierarchy
- **Display** (Castoro Titling 400, `display`, uppercase, line-height 0.95): the brand name on the cover, logo lockups (tracking 0.08–0.14em) and stamp captions.
- **Denomination** (Castoro Titling 400, `denomination`): the altitude as stamp value, the only large figure.
- **Headline** (Castoro 400, `headline`, balanced wrap): section titles. The title is the first element of a section, with no label above it.
- **Title** (Castoro 400, `title`): sub-sections, lots, elements and voice traits.
- **Notes** (Castoro italic, `notes` on the cover, 1.1–1.6rem elsewhere): the cover phrase and tasting notes. On paper the notes are set in `cereza`.
- **Body** (Archivo 400, `body`, line-height 1.6): running text, 52–60ch maximum.
- **Label** (Archivo, 0.75rem, 78–85% width, tracking 0.08–0.18em, uppercase): definition-list terms, captions, index metadata and lot codes. It always annotates a datum. It is never a kicker over a heading.
- **Data** (Archivo 500, 72% width, tabular figures, uppercase): the tasting sheet strip, altitude and price figures.

### Named Rules
**The Engraver's Capitals Rule.** Castoro Titling is always uppercase and always tracked. It names things (brand, lot, value). It never sets running text.

**The Tabular Data Rule.** Altitudes, prices, weights and lot codes use tabular figures in condensed Archivo.

## Layout

There is a single centred column (`column`, 76rem maximum) with side margin `margen` and section top padding `sec`. Each section opens with a perforation row: 2.6px dots in `filete` every 12px, 8px tall. With JavaScript it draws in from left to right as the section enters. Lists of facts, alphabets, elements and voice lines are separated by full-width 1px `filete` rules, not boxes.

The cover is an album page. On mobile the stamp sits on top and the button stays visible within 812px of height. From 900px it becomes a two-column grid: the stamp under its glassine strip on the left, and the name, phrase, index and button on the right.

Breakpoints are 440px (bar drops the wordmark), 520px (gift box goes vertical), 700px (palette grids gain columns, bar shows location) and 900px (two-column cover, three-column lots, side-by-side demos). Every tap target is at least `tap` (44px) tall.

Full-bleed bands (the gift section) break out of the column only to switch theme. Paper panels (type specimen, packaging table) sit inside the column.

## Elevation & Depth

Paper panels and text are flat. Depth is reserved for physical objects resting on the page: stamps, bags, the gift box and its lid, postcard, phone, social post, sticker and business card. These shadows are short, soft and neutral, tinted toward navy rather than black. A glassine strip (translucent white gradient with a light top edge and a dark bottom edge) holds stamps on the album page as a second, material form of depth.

### Shadow Vocabulary
- **Sello en página** (`filter: drop-shadow(0 12px 16px rgba(8,14,40,.45)) drop-shadow(0 1px 2px rgba(8,14,40,.45))`): the large cover stamp. It follows the perforated silhouette.
- **Sello pequeño** (`filter: drop-shadow(0 8px 12px rgba(8,14,40,.45))`): lot stamps, postal, shop and post stamps.
- **Objeto** (`box-shadow: 0 10px 16px rgba(10,15,30,.24)`): box base and lid, postcard, phone, post, sticker and business card. The bag uses `0 10px 16px rgba(22,34,74,.22)`.
- **Objeto abierto** (`box-shadow: 0 4px 8px rgba(10,15,30,.2)`): the lid once it opens backwards.

In the Cafetal theme the stamp shadow colour is `rgba(6,24,10,.5)`.

### Named Rules
**The Physical Object Rule.** A shadow means "this object could be picked up". Panels, bars, cards of text and headings never cast one. Shadows are never hard-offset or coloured.

## Shapes

The language is paper-square. Buttons, chips, the skip link and the focus ring use `tight` (2px). Box parts use `box` (4px). Bags get a pouch silhouette (5px top, 12px bottom). Circles are reserved for cancellation marks, the sticker and data seals. Edges are defined by tooth perforation, a radial mask that cuts only the four edges of a paper object (4px tooth on a 12px pitch on the cover stamp, 3–5px on smaller pieces), never the interior. The airmail border is a repeating -45° stripe: red, paper, blue, paper (16/6/16/6px). Rules are 1px, and dashed lines appear only in logo clear-space diagrams.

## Components

### Buttons
Tactile and plain, like a printed coupon.
- **Shape:** nearly square corners (2px).
- **Primary (`boton`):** honey-claro fill, navy text, Archivo 600 at 92% width, minimum 52px tall, with a trailing arrow icon.
- **Hover / Active:** fill eases to honey-hover over 0.45s, and the arrow slides 0.25rem right. On press the button scales to 0.96. Focus uses the 2px amber outline at 3px offset.
- **Small (`boton-chico`):** 44px tall, 0.875rem, used in the sticky bar.
- Two roles: "Abrir el libro" navigates. "Quiero una marca así" opens contact.

### Chips
- **Style:** transparent, 1px `filete` border, 2px corners, 44px tall.
- **State:** hover lightens the border to `texto-2`. Pressed (`aria-pressed="true"`) fills with cream and the text turns to the page blue. On paper (`chip--papel`), the border is espresso at 35%, and pressed fills espresso with cream text.

### Cards / Containers
- **Paper panels** (type specimen, packaging table, name plates, lot card): papel ground, espresso text, no radius, no shadow, internal padding `clamp(1.5rem, 1rem + 3vw, 3.5rem)`. Internal dividers are 1px espresso at 30–35%.
- **Blue blocks:** `aereo-bloque` with a `filete` border-block.

### Navigation
- **Index:** a ruled list (1px `filete` between rows, 44px rows). Each row has a small perforated amber stamp, the label and a right-aligned condensed uppercase status. Hover turns the text to `acento-texto`.
- **Sticky bar:** page blue with a bottom rule. It slides down (0.45s) after the cover and hides at contact. It carries the symbol in amber, the engraving wordmark, location (from 700px) and the small button. It is hidden without JavaScript.

### Stamp (signature)
A gummed paper stamp with a perforated edge, an espresso frame, a process-colour band and a line-engraved Los Santos ridge in airmail blue. The ridge is generated so that darker means more lines. It carries the brand in engraving capitals and the altitude as denomination. A circular cancellation in `cereza` (multiply blend) falls diagonally across one corner. Cover signature: the symbol's single stroke draws, the hatching fills by density, the cancellation strikes (0.24s, power4.in, from 1.45× scale), and the flight line continues to the button. A tap skips it. With reduced motion or no JavaScript, everything shows complete and still.

### Lot label and bag
A blue pouch with a heat-seal strip, a valve, a paper label holding the lot stamp and a process band at its base. The back is a paper data sheet: tabular data list, cherry italic notes, a QR inside a cancellation ring, and a footer. The bag flips between front and back.

In the store the back is the same blue pouch with a gummed-paper label stuck on it (perforated edges, 1px espresso frame, a small cherry cancellation): lot and process in label type with the band swatch, the lot name in Castoro, notes in cherry italic, and an altitude / variety / roast list. Sizes are in `cqi` of the bag so the three labels are identical. Size and grind controls are printed in cream on the blue below the label. It flips on hover, on keyboard focus of its controls, and on touch screens by a tap on the bag or the «Ver el reverso» button in the hanging tag.

### Hanging tag and band button (store)
The paper tag hanging from the shelf carries name (Castoro), price (condensed Archivo, tabular) and a full-width button in the product's **band colour** (`--banda`) with its contrast ink (`--banda-texto`: navy on light bands, `papel-luz` on dark ones) and a 3px inset bottom edge. Hover lightens bands with dark ink and darkens bands with light ink. Non-bag products take the colour of their drawing (cup red, pine amber); the gift box takes airmail blue.

### Order panel (store)
A large hanging tag: the tags' `papel` paper, `tinta` ink, `tinta-2` secondary text, Castoro names and 1px rules at 30% ink, perforated along the exposed edge (left on desktop, top on mobile; 4px holes every 12px, CSS mask on the scroll sheet, drop shadow on its wrapper). While the order has items, the tags' cancellation stamp (`#matasellos`, `cereza`, 80%, −6°) sits large beside the title. Each line has a small perforated stamp in the product's band colour. The total reads like a tag price. Delivery details (name and address required, comment optional) sit in `papel-luz` fields; errors in `cereza`. The WhatsApp button is airmail blue with `papel-luz` text (7.7:1), not amber. While open, the page behind is scroll-locked (`html.sin-scroll`, scrollbar gap compensated) so only the panel scrolls.

### Gift box (Cafetal)
Set in the Cafetal theme: a grano base holding two 125g mini bags and a tilted postcard. The papel lid carries the airmail border, a ripe-cherry seal, the engraving name and a bilingual italic line. It opens backwards (rotateX 78°, 1s power3.inOut), or fades with reduced motion.

## Do's and Don'ts

### Do:
- **Do** set every page on azul vía aérea (#2B4592) with cream text, and switch to the Cafetal theme only for the gift box and seasonal pieces.
- **Do** put espresso ink only on gummed-paper objects, and navy ink only on amber buttons.
- **Do** draw illustration as line engraving whose tone is line density, in the engraving ink of the theme.
- **Do** give each lot exactly one process band colour from the `proceso-*` set.
- **Do** set altitude, price and lot data in condensed Archivo with tabular figures.
- **Do** keep shadows short and neutral (0 10px 16px at roughly 24% navy-black), only under stamps, bags, the box and mockups.
- **Do** open sections with the perforation row and separate content with 1px `filete` rules.
- **Do** ease entrances with power3.out (`cubic-bezier(.25,1,.5,1)`, 0.9s, 0.06s stagger, 24px travel) and honour reduced motion.

### Don't:
- **Don't** use dark brown-black, pure black or pale airmail-paper ("papel avión") page grounds.
- **Don't** use the Cafetal palette for the book or the main brand surfaces.
- **Don't** put shadows on panels, bars, text or headings, and never use hard-offset or coloured shadows.
- **Don't** set Bodoni Moda outside the sample sheet's type toggle.
- **Don't** place a tracked uppercase label above a section heading as a kicker or eyebrow.
- **Don't** perforate the interior of a paper object; teeth live only on the edges.
- **Don't** use kraft, generic brown beans, centred thin serifs on cream, or the Costa Rican clichés listed in PRODUCT.md.
- **Don't** imitate the official Correos de Costa Rica identity.
