# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, no build step, deployable as-is on GitHub Pages (repo SudoSerere/AntoineDIOKH). Shared assets: `assets/site.css`, `assets/site.js` (all pages), `assets/case.css` (case studies) and `assets/simple.css` (the simple view, which replaces the other sheets). The 2026-12 redesign (orangepanda-inspired layout, Senegalese imagery) replaced the type-specimen version; its imagery was then redrawn around Joal-Fadiouth and the Serer of the Sine.

## Users

Recruiters and design leads hiring a Product Designer (CDI). They scan fast on desktop between other candidates, decide in seconds whether the work is worth opening, then open one case study (DigDash) and the CV.

## Product Purpose

Personal portfolio of Antoine Diokh, Product Designer at DigDash (Fuveau). Success: a design lead understands his role and level within one viewport, opens the DigDash case study or the CV, and writes to him.

## Positioning

A product designer who ships inside a BI platform (DigDash Enterprise visual theme, client dashboards) and also does print and 2D motion: research on one side, pixel care on the other. "Idées non conventionnelles, exécution minimaliste."

## Capabilities and Constraints

- Bilingual FR (default) / EN with a toggle; every string has both versions.
- Light / dark theme toggle, defaulting to system preference, stored in localStorage (`ad_theme`).
- Simple view for visitors with low vision: a switch (`role="switch"`) in the navigation box and in the menu, stored in `ad_simple`, available on the four pages. Same content and order in one column, with a font drawn for low vision, large type, full contrast and no movement; decorative images and the mosaic are left out.
- Loader on the home page, once per session: "Nanga def ? (221)"; 221 is Senegal's dialling code.
- Font sampler, now inside the menu overlay, re-sets the home wordmark (the name "Antoine Diokh") in the chosen face; variable axes for Bricolage Grotesque: must survive.
- Three projects, each a lenticular before/after card linking to its case study (`digdash.html`, `digdash-dataviz.html`, `gestion-utilisateurs.html`); the DigDash site also links to the live site. Case studies are FR only. Each one ends on the next: website, charts, user management, website.
- The user management study carries a working reproduction of one block of the mockups (add, remove, reorder and search profiles; mouse, touch and keyboard), in plain JavaScript.
- CV at `assets/CV_Antoine_DIOKH.pdf`.
- The narrator / "micro coupé" humour is not a binding commitment; factual copy stays.

## Evidence on Hand

- Projects: DigDash (case study `digdash.html`, images in `assets/digdash-study/`), DigDash Dataviz (redesign of 37 visualisation components in the DigDash BI software; case study `digdash-dataviz.html`, images exported from the Figma file "Flux_DigDash_Redesign_perso" page "Redesign V2" into `assets/digdash-dataviz/`; the dark mode of the charts must not be documented; cover backgrounds are AI-generated, screenshots are real; never name the specific AI tools on the pages). User management, an internal project (case study `gestion-utilisateurs.html`, images in `assets/gestion-utilisateurs/`, added 2026-12-27). Brief given to Antoine: rethink the creation and editing of a user, drawing on what React allows. Owner's rule for this study: the company logo and one person's name are masked on every capture; addresses are masked too, and the page never says whose software it is. Any new capture goes through the same masking before it enters the repository. No usage figure exists for it: the page says so. Earlier projects were removed on 2026-12-05.
- Experience: DigDash Product Designer 2023→today; Biopooltech UX internship 2023. Education: Master DPSM (Univ. Franche-Comté), Master 2 & Licence (Univ. Gaston Berger).
- Certifications: ANSSI SecNumAcadémie, Udemy dataviz.
- Imagery: the reverse-glass paintings, the portrait as a Bour Sine, the hand, the shells, the skyline, the map of the creeks and the capture backgrounds are generated (record and sources in `.impeccable/provenance.md`); the photo of Antoine and every screen capture are real. Antoine is Black, from Joal-Fadiouth in Senegal, and Serer of the Sine: imagery comes from there. Write "originaire de Joal-Fadiouth", never "né à": his birthplace is not on record. The hand's skin tone is matched to his photo.
- The portrait stays an obvious hand-painted drawing: no weapon, no recognisable place, no photorealistic costume.
- Three real testimonials (Anouk Spitz, Carla Rossi, Emmanuel Berthod).
- No client logos, metrics or press beyond these; do not invent any.

## Product Principles

1. The work leads: a recruiter should reach a project in one scroll.
2. Show craft through the interface itself, not claims about it.
3. The home page is bilingual; every page is theme-aware, keyboard-ready and readable in the simple view.
4. Static, light, fast: no framework, no tracking.
