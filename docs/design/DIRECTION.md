# Design direction (locked)

**Chosen: A, "Riviera Editorial": Bodoni Moda (display) + Switzer (text and UI).** Tokens: `src/styles/tokens.css`.

The owner asked for the build to run without waiting at checkpoints, so the lead chose the direction. The three
candidates from the brief were compared on paper against the research (`docs/research/synthesis.md`) instead of as three
full HTML pages. To revisit, swap the two font families in `src/app/layout.tsx` and the `--font-*` tokens.

| | A: Riviera Editorial (chosen) | B: Studio Minimal | C: Warm Modernist |
|---|---|---|---|
| Fonts | Bodoni Moda + Switzer | Libre Caslon Display + General Sans | Clash Grotesk + Satoshi |
| For | Highest contrast with the squared logo; reads "fashion house" at a glance; Bodoni's optical-size axis keeps hairlines robust at large sizes; matches the serif-plus-sans pattern of the most relevant references (Sunspel, Drake's, Les Deux) | Warm and bookish; very calm | Echoes the squared geometry of the logo |
| Against | Thin hairlines at small sizes: used only from ~28 px up | Caslon Display has a single weight, so less range for UI hierarchy | Geometric grotesk + geometric logo feels tech/streetwear, not knitwear; competes with the logo instead of framing it |

## The one bold idea
**The knit is the image.** There's no lifestyle photography yet (and none may be invented), so the hero is a wall of real
knit close-ups cropped from the supplied photos, each linking to its colourway, beside a large Bodoni headline.

## System summary
- Palette: paper `#F3F0E8` page · bone `#E7E2D6` image plates · ink `#121212` · graphite `#4A4A46` · forest `#1E3A2F` and navy `#1B2438` bands · coral as a non-text mark only.
- Measured contrast: ink/paper 16.5:1, graphite/paper 7.8:1, paper/forest 10.8:1, paper/navy 13.6:1. Logo `#8B8A8A`: 3.0:1 on paper (logo graphic, meets 3:1), 5.4:1 on ink.
- Square corners, 1 px hairlines, no shadows. Product images always 4:5 on bone.
- Uppercase spaced labels only for navigation, filter legends and panel titles; headings in sentence case.
- Motion: one orchestrated moment (headline line rise and swatch-wall unveil on load), plus motion that answers actions (drawers, sheet, hover swap to the knit close-up, nav underline). All of it off under `prefers-reduced-motion`.
