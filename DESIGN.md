---
name: Antoine Diokh — Portfolio
description: A Black hand holds the work up to the light like a lenticular card; tilt it and it changes.
colors:
  paper: "#ffffff"
  ink: "#0b0b0b"
  ink-2: "#575757"
  tile: "#f1f1f1"
  tile-2: "#e4e4e4"
  dusk: "#c9c9c9"
  night: "#000000"
  on-night: "#ffffff"
  on-night-2: "#a9a9a9"
  chip: "#3a3a3a"
  sun: "#f6c445"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(44px, 5.6vw, 90px)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(38px, 5.4vw, 82px)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  title:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(22px, 2vw, 28px)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  body:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 450
    lineHeight: 1.45
  lede:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.45
  label:
    fontFamily: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.015em"
rounded:
  chip: "3px"
  button: "4px"
  tile: "6px"
  frame: "10px"
  card: "12px"
  lenti: "14px"
spacing:
  gap: "8px"
  chip-gap: "4px"
  pad: "clamp(14px, 1.6vw, 24px)"
  content-max: "1240px"
  section: "clamp(120px, 20vh, 240px)"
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
    padding: "7px"
  logo-tile:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    width: "82px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "9px 9px 8px 12px"
    height: "44px"
  button-on-night:
    backgroundColor: "{colors.on-night}"
    textColor: "{colors.night}"
    rounded: "{rounded.button}"
  tile:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "16px 18px 18px"
  lenti-card:
    backgroundColor: "{colors.tile}"
    rounded: "{rounded.lenti}"
  tag-after:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.chip}"
    padding: "5px 7px 4px"
---

# Design System: Antoine Diokh — Portfolio

Shared sources: `assets/site.css` (tokens, chrome, hero, lenticular card, menu, CTA, footer), `assets/site.js` (behaviours), `assets/case.css` (case-study content). Page-local CSS lives inline in `index.html`. Tokens are CSS custom properties on `:root`, overridden in `html.dark`; always use `var(--…)` rather than literals on paper surfaces.

## Overview

**Creative North Star: "The Card Held to the Light"**

A white-paper portfolio where the work is an object you handle, not a thumbnail you scan. A Black hand rises from the bottom of the first viewport with a lenticular card on its fingertip; tilt the card and day turns to night, or a "before" shows through the "after". The page alternates white paper with full-bleed black night chapters and quiet grey tiles. All chrome is greyscale; colour arrives only through imagery (souwère reverse-glass paintings, Saint-Louis ocean indigo, Lompoul dune ochre) and one sun-yellow accent.

One typeface, Bricolage Grotesque, carries everything: heavy, tightly tracked display lines that write themselves letter by letter on scroll, and the same family at text weights. Furniture is small uppercase labels in black boxes and grey chips. Depth is a single soft lift shadow under cards and media. Wolof touches (loader "Nanga def ?", footer "Jërëjëf", "teranga" in the about copy) tie the voice to Senegal; they stay brief and are marked `lang="wo"`.

**Key Characteristics:**
- White paper, true black night chapters, cool grey tiles; light and dark themes from one token set.
- Colour only from imagery, plus the sun accent.
- One family, display at 700 / −0.04em / ~0.9 line-height.
- Lenticular tilt card as the signature object, on home and both case studies.
- Scroll-linked motion everywhere, with complete reduced-motion fallbacks.

## Colors

A greyscale interface that lets painted and photographic imagery hold all the colour.

### Primary
- **Sun** (`sun`): the only interface colour. Text selection, the route stroke on the contour map, the active city dot and its halo, bullet dots in the experience panel, process step numbers, the AI-panel labels and flow connectors, the utility bar of the "after" tree, the font-sampler range accent. Never a background for large areas or a button fill.

### Neutral
- **Paper** (`paper`): page ground in light mode (`#0d0d0d` in dark).
- **Ink** (`ink`): text, primary button fill, "after" tags (`#f2f2f2` in dark).
- **Grey Ink** (`ink-2`): secondary text, captions, `<em>` second half of chapter headings (`#a6a6a6` in dark).
- **Tile Grey** (`tile`) and **Deep Tile** (`tile-2`): content tiles, logo tile, media placeholders; `tile-2` for "before" tags and footer rule (`#1a1a1a` / `#262626` in dark).
- **Dusk** (`dusk`): the hero background mixes from paper toward dusk as you scroll the first viewport away (`--p`).
- **Night** (`night`, `on-night`, `on-night-2`): black chapters (home path, case intro, case process) stay black in both themes. Translucent white tiles (`rgba(255,255,255,.09)`) sit on night.
- **Chip Grey** (`chip`): chip fill inside the black nav box. In dark mode the box inverts (`--box:#f2f2f2`, `--chip:#d2d2d2`), and highlight chips swap through `--hl` / `--hl-ink`.

### Named Rules
**The Colour-From-Art Rule.** Interface surfaces are greyscale. Hue enters only through imagery (souwère paintings, indigo ocean and ochre dune grounds behind captures) and the sun accent.

**The Night Stays Night Rule.** `--night` is `#000` in both themes; night chapters do not invert with the theme toggle.

## Typography

**Display Font:** Bricolage Grotesque, variable (opsz 12–96, wdth 75–100, wght 200–800), with `ui-sans-serif, system-ui` fallback
**Body Font:** the same family, `font-optical-sizing:auto`

**Character:** A slightly quirky grotesque used heavy and tight for statements, plain and even at text sizes. One family keeps the page quiet so the imagery speaks.

### Hierarchy
- **Display** (700, clamp 44–90px, 0.9, −0.04em): the case-study hero headline only, top-left, max ~16ch. The home page has no visible headline: the fitted wordmark carries the name.
- **Wordmark** (700, fitted by JS to ~98.5% of the hero width, about 14–15vw, −0.04em): "Antoine Diokh", cut by the bottom edge behind the hand.
- **Headline** (700, clamp 38–82px, 0.94, −0.04em, balanced, max 15ch): every section heading, centred, with the wave reveal. Case chapter heads use clamp 36–72px; the trailing `<em>` is set upright in grey ink.
- **Title** (700, clamp 22–28px, −0.03em): project names, process steps, tree headers (24px), AI-panel heads (up to 40px).
- **Body** (450, 16px, 1.45) and **Lede** (500, 15px, 1.45, 42–54ch): paragraphs. About copy runs 17px.
- **Label** (600, 12px, +0.015em, uppercase): chips, buttons (12.5px), tags and fact labels (11–11.5px, +0.02em, tabular numerals).

### Named Rules
**The One Family Rule.** Every line on the site is Bricolage Grotesque. Other faces appear only inside the menu's font sampler, which re-sets the home wordmark (the name) on demand and must survive.

**The Display Recipe Rule.** Any display line is 700, −0.04em, line-height 0.9–0.98. Do not set display at lighter weights or looser tracking.

## Layout

Single centred column with generous vertical air. Sections open with `clamp(110px…240px)` top padding and a centred wave heading; content grids cap at 1240px and use an 8px gutter (4px between chips). Edge padding is `--pad` (14–24px). Tiles group in 3- or 4-column grids that drop to 2 at 900px and 1 at 640px.

The hero is sticky (`100svh`) and the following sections slide over it (`z-index:2`). The nav box sits absolute top-right; a mini nav (Contact + Menu chips) slides in fixed once you scroll past 90% of the viewport. At 760px and below the nav box spans the width and keeps only Contact, language and menu chips, the headline drops under it, and the card moves lower with the hint centred above.

Home sequence: hero → black night chapter with contour map, sun route and translucent panels → stacked project lenticular cards → about with photo and floating souwère card → quotes in tiles → two drifting mosaic rows → CTA → footer. Case studies: wide-card hero → night intro with fact tiles → chapters with compare frames → black process chapter → CTA with the next project's lenticular card → footer.

## Elevation & Depth

Mostly flat tonal layering (paper, tile, tile-2, night) with one soft lift shadow for objects you could pick up: lenticular cards, compare frames, floating souwère cards, and hovered buttons.

### Shadow Vocabulary
- **Lift** (`--lift`: `0 1px 2px rgba(0,0,0,.08), 0 22px 44px -18px rgba(0,0,0,.42)`; dark: `.4` / `.9`): cards, frames, button hover.
- **Inset matte** (`0 1px 3px rgba(0,0,0,.08)`): the screenshot inside a "before" frame's grey passe-partout.
- **Glass** (`rgba(120,120,120,.38)` + `backdrop-filter: blur(10px)`): panels floating over the contour map only.

### Named Rules
**The Held Object Rule.** Only things that read as physical objects get `--lift`. Text tiles stay flat.

## Shapes

Small, consistent radii that grow with the size of the object: chips and tags 3px, buttons and inner tree rows 4px, tiles, nav box, panels and photo 6px (`--r`), compare frames 10px, floating cards 12px, lenticular cards 14px. Floating souwère cards are rotated (7°, −9°) and drift on scroll. Icons are inline SVG strokes (1.8px, round caps) at 13–22px.

## Components

### Buttons
- **Primary** (`.btn`): black ink block, 4px radius, min 168×44px, two-column grid with the label top-left and a return-arrow icon bottom-right, uppercase label. Hover lifts 2px and adds `--lift`. On night chapters it inverts to white.
- **Underlined link** (`.ulink`): uppercase label, 1.5px underline at 4px offset, thickening to 3px on hover; used for secondary actions, email, footer links.

### Chips
- **Style:** 28px tall grey chips (3px) inside the black nav box; label type. `.hl` chip is white on black (Contact is always the highlight); `.sq` is a 28px square icon chip (menu, theme).
- **State:** hover swaps chip and highlight colours; `aria-pressed="true"` shows the highlight state in the menu.

### Navigation
- **Nav box:** black rounded box (`--box`), clamp 376–440px wide, chips on top, a one-sentence intro beneath, paired with the 82px grey logo tile (clay baobab + "Antoine Diokh" in 11px caps).
- **Menu overlay:** full-screen black dialog that wipes in from the right (clip-path, 0.6s), giant 700 links on the left, tiles on the right for language/theme, the font sampler (8 faces, weight and width sliders for Bricolage) and the CV. Focus is trapped; Escape closes and focus returns to the opener.
- **Mini nav:** fixed top-right, slides down after the first viewport.

### Cards / Containers
- **Tile:** `--tile` grey, 6px, 16–20px padding; grey label above body text. On night, tiles are translucent white (`.09`).
- **Compare frame:** 10px, `--lift`, zoom cursor, lifts 4px on hover. The "before" frame keeps a grey matte (8–14px padding, inner 4px radius); the "after" capture fills its frame. Captions pair a Before/After tag with grey text.
- **Captures** float on plain generated grounds (indigo ocean or ochre dune gradients), never in device mockups.

### Lenticular Card (signature)
Two aligned images stacked; the second is revealed through a repeating 6px striped mask whose stripe width (`--s`) follows the card's Y-rotation, with a soft-light sheen sweeping across. Driven in `site.js` by pointer position (desktop), an idle sine wobble (`data-idle`, hero cards), scroll position (`data-scroll`, project and next-project cards), or click/Enter/Space to flip (non-link cards get `role="button"`). `data-flip="neg"` reverses the direction so the "before" appears on the opposite tilt. An optional `.l-tag` swaps "Après"/"Avant" text and colour at the midpoint. Reduced motion holds the card flat unless the user clicks.

### Wave Heading (signature)
`data-wave` headings are split into words and letters; each letter rises from 108% below with a 12° rotation as the heading scrolls through the lower 42% of the viewport. The original text stays as `aria-label`. Reduced motion leaves the text static.

### Hero
Sticky stage: headline top-left on case studies (none on home), nav top-right, the hand image with the card balanced on its fingertip at centre, the fitted wordmark behind, and a caps hint with a curved arrow beside the card. Background dusks as the page scrolls. Case studies use `.hero.wide` (landscape 16:10 card, shorter hand).

### Loader
Home page only, once per session (`sessionStorage ad_seen`), skipped under reduced motion: "Nanga def ? (00→99)" with rolling digits over 1.1s, then wipes up.

## Do's and Don'ts

### Do:
- **Do** use the tokens in `site.css` (`var(--ink)`, `var(--tile)`, `var(--r)`, `var(--lift)`) so light and dark both work.
- **Do** set every display line at 700, −0.04em, ~0.9 line-height, and mark section headings `data-wave`.
- **Do** keep colour in the imagery; use `--sun` only for small signals (selection, route, active dot, step numbers, bullets).
- **Do** present captures on plain generated grounds with the grey matte for "before" and full bleed for "after".
- **Do** give every new string FR and EN versions on the home page, and a reduced-motion fallback for any new motion.
- **Do** keep copy short: one-sentence ledes, labels in a few words.

### Don't:
- **Don't** name the AI tools used for images on any page (provenance lives in `.impeccable/provenance.md` only).
- **Don't** show or describe the charts' dark mode in the Dataviz case study.
- **Don't** put captures in device mockups (laptop, phone frames).
- **Don't** introduce a second typeface outside the font sampler, or colour fills on chrome.
- **Don't** add `--lift` to flat text tiles, or hard offset shadows anywhere.
- **Don't** add eyebrow/kicker labels above headings; labels belong in tiles, tags and chips.
