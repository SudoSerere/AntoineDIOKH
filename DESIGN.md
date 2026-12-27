---
name: Antoine Diokh, portfolio
description: A Black hand holds the work up to the light like a lenticular card; tilt it and it changes.
colors:
  paper: "#ffffff"
  ink: "#0b0b0b"
  ink-2: "#575757"
  tile: "#f1f1f1"
  tile-2: "#e4e4e4"
  dusk: "#c9c9c9"
  night: "#000000"
  night-2: "#1c1c1c"
  night-3: "#3a3a3a"
  on-night: "#ffffff"
  on-night-2: "#b8b8b8"
  chip: "#3a3a3a"
  sun: "#f6c445"
  paper-dark: "#0d0d0d"
  ink-dark: "#f2f2f2"
  ink-2-dark: "#a6a6a6"
  tile-dark: "#1a1a1a"
  tile-2-dark: "#262626"
  dusk-dark: "#4a4a4a"
  chip-dark: "#d2d2d2"
typography:
  title-1:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(38px, 5.2vw, 80px)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  title-2:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(28px, 3.1vw, 48px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
  title-3:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.4vw, 36px)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.025em"
  title-4:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(22px, 2vw, 28px)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  lede:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 450
    lineHeight: 1.45
  caption:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
  label:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.015em"
  hero-phone:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(40px, 11.5vw, 64px)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  menu-link:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(40px, 7vw, 104px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  loader:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(34px, 4.6vw, 64px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  simple-title-1:
    fontFamily: "'Atkinson Hyperlegible Next', 'Atkinson Hyperlegible', Verdana, sans-serif"
    fontSize: "clamp(1.8rem, 1.2rem + 3vw, 2.7rem)"
    fontWeight: 800
    lineHeight: 1.12
  simple-title-2:
    fontFamily: "'Atkinson Hyperlegible Next', 'Atkinson Hyperlegible', Verdana, sans-serif"
    fontSize: "clamp(1.5rem, 1.15rem + 1.7vw, 2.05rem)"
    fontWeight: 800
    lineHeight: 1.2
  simple-title-3:
    fontFamily: "'Atkinson Hyperlegible Next', 'Atkinson Hyperlegible', Verdana, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 800
    lineHeight: 1.2
  simple-lede:
    fontFamily: "'Atkinson Hyperlegible Next', 'Atkinson Hyperlegible', Verdana, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.6
  simple-body:
    fontFamily: "'Atkinson Hyperlegible Next', 'Atkinson Hyperlegible', Verdana, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  focus: "2px"
  chip: "3px"
  button: "4px"
  tile: "6px"
  frame: "10px"
  card: "12px"
  lenti: "14px"
  simple: ".4rem"
  simple-swatch: ".3rem"
  simple-switch: "1rem"
spacing:
  chip-gap: "4px"
  gap: "8px"
  pad: "clamp(14px, 1.6vw, 24px)"
  content-max: "1240px"
  chapter: "clamp(110px, 18vh, 190px)"
  section: "clamp(140px, 22vh, 240px)"
components:
  chip:
    backgroundColor: "{colors.chip}"
    textColor: "{colors.on-night}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    height: "28px"
    padding: "0 9px"
  chip-hl:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.night}"
    rounded: "{rounded.chip}"
    height: "28px"
  navbox:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
    rounded: "{rounded.tile}"
    padding: "7px 7px 3px"
  switch:
    textColor: "{colors.on-night}"
    typography: "{typography.caption}"
    height: "38px"
    padding: "0 4px"
  logo-tile:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    width: "82px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.caption}"
    rounded: "{rounded.button}"
    padding: "9px 9px 8px 12px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.night}"
  button-on-night:
    backgroundColor: "{colors.on-night}"
    textColor: "{colors.night}"
    rounded: "{rounded.button}"
  panel:
    backgroundColor: "{colors.night-2}"
    textColor: "{colors.on-night}"
    rounded: "{rounded.tile}"
    padding: "14px 16px 16px"
  lenti-card:
    backgroundColor: "{colors.tile}"
    rounded: "{rounded.lenti}"
  zoom-chip:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
    rounded: "{rounded.chip}"
    size: "28px"
  zoom-chip-hover:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.night}"
  tag-before:
    backgroundColor: "{colors.tile-2}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "5px 7px 4px"
  tag-after:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "5px 7px 4px"
---

# Design System: Antoine Diokh, portfolio

Sources: `assets/site.css` (tokens, navigation, hero, lenticular card, menu, final call, footer), `assets/case.css` (case-study content), `assets/simple.css` (the simple view, which replaces the other two), `assets/site.js` (behaviours). The home page keeps its own styles inline in `index.html`. Tokens are CSS custom properties on `:root`, overridden in `html.dark`; on paper surfaces always use `var(--…)`, never a literal.

## Overview

**Creative North Star: "The Card Held to the Light"**

A white-paper portfolio where the work is an object you handle, not a thumbnail you scan. A Black hand rises from the bottom of the first viewport with a lenticular card on its fingertip; tilt the card and day turns to night, or a "before" shows through the "after". The page alternates white paper with full-bleed black night chapters. The interface is greyscale; colour arrives through imagery and one sun-yellow accent.

The imagery comes from one real place: Joal-Fadiouth, on Senegal's Petite Côte, where Antoine is from, and the Serer of the Sine. The island of shells, its wooden bridge and its granaries on stilts, the shell gatherers of the mangrove, the wrestlers and their drums, the creeks (bolongs) as a map, and Antoine himself painted as a Bour Sine, king of the Sine. Everything is drawn in the manner of Senegalese reverse-glass painting, with a border of shells. Short touches of Wolof (loader "Nanga def ?", footer "Jërëjëf") are marked `lang="wo"`; the loader counts to 221, Senegal's dialling code.

One typeface, Bricolage Grotesque, carries everything: heavy, tightly tracked display lines that write themselves letter by letter on scroll, and the same family at text weights.

**Key Characteristics:**
- White paper and true black night chapters; light and dark themes from one token set.
- Colour only from imagery, plus the sun accent.
- One family, four title steps, four text sizes.
- Lenticular tilt card as the signature object, on the home page and the three case studies.
- Content sits on the page: no grid of boxes around text.
- Scroll-linked motion, with complete reduced-motion fallbacks and a full simple view.

## Colors

A greyscale interface that lets painted and photographic imagery hold the colour.

### Primary
- **Sun** (`sun`): the only interface colour, always carrying a meaning. It draws the route (city to city on the home map, step to step in the process), lights the windows of Fadiouth, highlights the decision ("Choix") in each reasoning, marks the visible action in the new menu tree, and answers the hand: hover on a button, on the zoom chip of a capture, on a mosaic tile. Text on sun is always black.

### Neutral
- **Paper** and **Ink** (`paper`, `ink`): page ground and text. Dark theme: `#0d0d0d` and `#f2f2f2`.
- **Grey Ink** (`ink-2`): secondary text and captions (`#a6a6a6` in dark).
- **Tile Grey** and **Deep Tile** (`tile`, `tile-2`): logo tile, the "before" tree, the matte around "before" captures, the "before" tag, the footer rule (`#1a1a1a`, `#262626` in dark).
- **Dusk** (`dusk`): the hero ground moves from paper toward dusk as the first viewport scrolls away (`--p`). `#4a4a4a` in dark.
- **Night** (`night`, `on-night`, `on-night-2`): black chapters, the same in both themes. `night-2` fills the opaque panels on the map and the menu; `night-3` draws the hairlines on black.
- **Chip Grey** (`chip`): chips inside the black navigation box. In dark theme the box inverts (`--box:#f2f2f2`, `--chip:#d2d2d2`) and highlighted chips swap through `--hl` / `--hl-ink`.

The swatches of the Dataviz case study (indigo, orange, turquoise…) and the blues of the block to try in the user management study are content: they show the palette designed for the charts and the software's own colours, and never dress the interface. The browser bar follows the theme through `<meta name="theme-color">`.

### Named Rules
**The Colour-From-Art Rule.** Surfaces are greyscale. Hue enters through imagery and the sun accent only.

**The Night Stays Night Rule.** `--night` is `#000` in both themes; night chapters do not invert with the theme toggle.

**The Yellow Means Something Rule.** Sun marks a path, a decision or a response to the pointer. It never decorates and never fills a large area.

## Typography

**Display and Body Font:** Bricolage Grotesque, variable (opsz 12–96, wdth 75–100, wght 200–800), with `ui-sans-serif, system-ui` fallback
**Simple view:** Atkinson Hyperlegible Next, drawn for low vision

**Character:** A slightly quirky grotesque used heavy and tight for statements, plain and even at text sizes. One family keeps the page quiet so the imagery speaks.

### Hierarchy
- **Title 1** (`--t1`, 700, 38–80px, −0.04em, balanced): every section heading, centred, with the wave reveal; case-study heroes, top-left and still.
- **Title 2** (`--t2`, 700, 28–48px): headings of paired chapters, the AI and feedback blocks, the font preview in the menu.
- **Title 3** (`--t3`, 600–700, 24–36px): testimonials, the reproducible prompt, names of the extra views.
- **Title 4** (`--t4`, 700, 22–28px, −0.03em): project names, process steps, tree headers.
- **Lede** (500, 20px, 1.4, 42–44ch): the sentence under a heading, the lines of a reasoning, the about text. Small bold heads (rules, gains, palette rows, panels) share the 20px size at 700.
- **Body** (450, 16px, 1.45). **Caption** (14px): legends, dates, codes, buttons.
- **Label** (600, 12px, +0.015em, uppercase): chips, Before/After tags and the name in the logo tile. Nowhere else.
- **Outside the scale:** the wordmark, fitted by script to 98.5% of the hero width and cut by the bottom edge; the full-screen menu links; the loader; the case-study hero title on phones.

French typography is part of the system: typographic apostrophes, no-break spaces inside numbers and before double punctuation, opening guillemets hanging in the margin (`text-indent:-.615em`, `-.333em` for English quotes).

### Named Rules
**The One Family Rule.** Every line is Bricolage Grotesque. Other faces appear only in the menu's font sampler, which re-sets the name on demand and must survive, and in the simple view.

**The Four Steps Rule.** A title takes one of the four `--t` tokens. No new clamp.

**The Plain Heading Rule.** Headings are one colour, without a final period, and nothing sits above them.

## Layout

Centred headings, generous vertical air, content capped at 1240px, an 8px gutter (4px between chips), edges at `--pad`. Text is never boxed to look organised: structure comes from alignment, lines and real images.

Home: hero → night chapter with the map of the creeks, the route Joal-Fadiouth → Saint-Louis → Franche-Comté → Aix-en-Provence → Fuveau and two opaque panels → three project cards → portrait → testimonials → mosaic of real captures → final call → footer on a bed of shells.

Case studies: hero with a landscape card → night introduction with a line of credits → chapters (heading, one sentence, reasoning, comparison) → black process chapter → result and extra views → next project → footer.

The hero is sticky (`100svh`) and the following sections slide over it. The night chapter arrives with the skyline of Fadiouth on its top edge, whose windows light up one by one. The mini navigation (Contact and Menu) appears after 90% of the first viewport.

Breakpoints: **1240px** the map panels move under the map, so no city is covered; **900px** two-column blocks stack, the process reads top to bottom, the map becomes portrait; **760px** the navigation box spans the width and keeps Contact, language and menu, and the card sits lower; **640px** comparisons and rules go to one column; **340px** the navigation box and the logo tighten, the footer goes to one column. The simple view has a single step at 48rem.

## Elevation & Depth

Flat, with one soft lift shadow for objects you could pick up: lenticular cards, captures and the two floating paintings.

### Shadow Vocabulary
- **Lift** (`--lift`: `0 1px 2px rgba(0,0,0,.08), 0 22px 44px -18px rgba(0,0,0,.42)`; dark: `.4` / `.9`).
- **Inset matte** (`0 1px 3px rgba(0,0,0,.08)`): the capture inside a "before" frame's grey matte.
- **Hairline** (`0 0 0 1px var(--tile-2)`): the close-ups that show the rules.

### Named Rules
**The Held Object Rule.** Only physical objects get `--lift`, and nothing rises on hover.

## Shapes

Small radii that grow with the object: chips, tags and zoom icon 3px, buttons 4px, panels, trees and tiles 6px (`--r`), captures and close-ups 10px, floating paintings 12px, lenticular cards 14px. The floating paintings are turned (7°, −9°) and drift on scroll. Icons are inline SVG strokes with round caps. The recurring figure is the arc: from city to city on the map, from step to step in the process.

## Components

### Buttons
- **Primary** (`.btn`): ink block, 4px radius, at least 168×44px, label top-left, return arrow bottom-right, 14px in sentence case. White on night chapters.
- **Hover:** the block turns sun and the arrow moves 3px. No lift.
- **Underlined link** (`.ulink`): 16px, 600, 1.5px underline growing to 3px; secondary actions, email, footer.

### Chips
- 28px grey chips in the black navigation box; `.hl` is the white highlight (Contact), `.sq` a square icon chip (menu, theme). Hover swaps chip and highlight colours.

### Simple view switch
- `role="switch"`, last line of the navigation box and first stop on the keyboard; repeated in the menu. An eye, "Affichage simple", a 36×20px toggle. The choice is kept in `ad_simple`.

### Navigation
- **Navigation box:** black, 376–440px wide: chips, one sentence, the switch. On the case studies it widens to keep its chips on one line from 901px; the title and the card never run under it. Beside it, the 82px logo tile with the shell of Fadiouth.
- **Menu:** full-screen black dialog wiping in from the right; large links on the left, language, theme, switch, font sampler and CV on the right. Focus is trapped, Escape closes, focus returns to the opener.
- **Focus:** a 2px ring in the ink of the surface: ink on paper, white on night, inverted in the box. A "skip to content" link opens the page.

### Lenticular card (signature)
Two aligned images; the second appears through vertical 6px slats whose width follows the card's rotation, with a soft sheen. Flat, only one image shows. Driven by the pointer, an idle sway (hero), the scroll position (projects, portrait, next project), or click, Enter and Space. `data-flip="neg"` puts the "before" on the opposite tilt; `.l-tag` swaps "Après" and "Avant". On the portrait, one side is the real photograph and the other the painting.

### Wave heading (signature)
`data-wave` headings are split into letters that rise and straighten as the heading crosses the lower part of the viewport. The sentence stays available as `aria-label`. A no-break space keeps its two words together.

### Reasoning lines
`.logic`: Constat, Choix, Intention as three lines, term on the left, 20px sentence on the right, "Choix" on sun.

### Credits line
`.facts`: role, scope, deliverables and status on one row, like film credits; two by two under 900px.

### Menu tree
`.trees`: before in grey, after in ink. Trunk and branches are drawn; the visible action sits on sun at the foot of the new tree.

### Process route
`.process`: four dots joined by the sun arcs of the home map, the last dot in sun. Vertical under 900px. `.flow` uses short sun dashes between steps.

### Captures
- **Compare:** the "before" keeps a grey matte, the "after" fills its frame on a generated ground: the lagoon at blue hour for the website, the bed of shells for the charts, a creek of the delta at dawn for the user management. A permanent zoom icon says that a click enlarges.
- **Rules:** each rule is shown by a close-up of a real chart or a real screen, never by an icon.
- **Palette:** wide swatches that touch like series in a chart; reserved statuses stay apart.

### Block to try
`.essai` (user management study): one block of the mockups, rebuilt in the page beside its "before" capture. Buttons light up when they can act, a tooltip names them on hover and focus, the order is numbered, "Recommencer" appears once something has moved. Everything works with the keyboard and is announced. Under 560px of its own width the lists stack and the buttons show their names. One such block per study at most, and only when the interaction is the subject.

### Mosaic
Two rows of real captures drifting with the scroll. Hover or focus names the destination on a sun label; the focused tile comes to the centre.

### Testimonials
Large quotes, name and role beside them. No card, no avatar, no stars.

### Loader
Home page, once per session, skipped under reduced motion: "Nanga def ? (221)", with wheels that turn like an odometer over 1.5s, then a wipe upward.

### Simple view
`assets/simple.css` replaces the other sheets (`adSimple(on)` switches the `media` of `[data-std]` and `link[data-simple]` before first paint). One column of 48rem, Atkinson Hyperlegible Next at 125%, black on white or white on black, no movement, targets of at least 2.75rem, underlined links that announce a new tab, everything unfolded, a sun ground on the focused control. Same content and order; the mosaic, the floating paintings and the map drawing, which only repeat or decorate, are left out.

## Do's and Don'ts

### Do:
- **Do** use the tokens (`var(--ink)`, `var(--t2)`, `var(--r)`, `var(--lift)`) so that light and dark both work.
- **Do** show a rule or a decision with the real thing: a capture, a close-up, a drawn tree, a swatch.
- **Do** draw every new image from Joal-Fadiouth, the Sine or Senegal, in the reverse-glass manner, and record it in `.impeccable/provenance.md`.
- **Do** give every home-page string its FR and EN versions, every motion a reduced-motion fallback, and every new block a check in the simple view.
- **Do** keep copy short: one sentence under a heading, labels in a few words.
- **Do** use hover and focus to say something (where it leads, that it enlarges).

### Don't:
- **Don't** name the AI tools used for images on any page.
- **Don't** show or describe the charts' dark mode in the Dataviz study: chart images stay light in both themes.
- **Don't** put captures in device mockups.
- **Don't** wrap text in grids of tiles, number the steps as decoration, or set icons above headings.
- **Don't** use middots or long dashes as separators, translucent blurred panels, two-tone headings, or labels above headings.
- **Don't** put a lift, a scale or a tilt on hover, except on the lenticular card, whose tilt is its content.
