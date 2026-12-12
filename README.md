# TAYOKI redesign kit for Claude Code

This kit turns your kids' store prototype into a premium men's knitwear site, using Claude Code with a team of AI agents.

## What's inside
| File / folder | What it is |
|---|---|
| `CLAUDE.md` | Permanent rules Claude Code reads every session (logo, no fake data, quality bar) |
| `docs/brief/00-SETUP.md` | Plugins, skills and MCP servers to install, with exact commands |
| `docs/brief/01-PROMPT.md` | **The master prompt**: team of agents, 7 phases, checkpoints, page specs, tech stack, quality checks |
| `docs/brief/02-BRAND-BRIEF.md` | New brand direction, colours, fonts, copy voice, and your 11 products |
| `docs/brief/03-IMAGE-SHOTLIST.md` | AI image plan: hero, collections, lookbook, product-page photos, with full prompts |
| `docs/brief/04-REFERENCE-SEEDS.md` | 105 reference sites plus galleries, so the agents can study 110+ sites |
| `assets/brand/logo-tayoki-junior.png` | Your logo, taken from your current site (unchanged) |
| `assets/products/raw/` | Your 11 product photos, renamed clearly |
| `legacy/extracted/` | The readable code taken out of your current 10.7 MB `index.html` |

## How to use it (6 steps)
1. Copy everything in this folder into your project folder (the one with `index.html`).
2. Open `docs/brief/01-PROMPT.md` and set `LOGO_MODE` at the top (read the note about "JUNIOR").
3. Do the installs in `docs/brief/00-SETUP.md` (about 10 minutes; you need a Gemini API key for images).
4. Open Claude Code in the project folder, press **Shift+Tab** for plan mode, and send:
   `Read CLAUDE.md and docs/brief/01-PROMPT.md, then start Phase 0.`
5. Claude will stop at each **CHECKPOINT** to show you its work. Reply with your choice or changes.
6. At the end, fill in everything in `docs/OWNER-TODO.md` (prices, fabric, sizes, payment) before you go live.

## Before you start: things only you can decide
- **Logo:** your logo file says "TAYOKI JUNIOR". "Junior" tells visitors it's a kids' brand. The kit keeps the logo exactly as it is unless you switch `LOGO_MODE` to `wordmark-only` (the same image, cropped to just "TAYOKI").
- **Black and white polo photo** (`09-…`) shows a "FASHIONWE" neck label. That's another brand, so take your own photo of that polo.
- **"Weights in Grams"** appears on several photos. Tell Claude whether that's your own label, your supplier, or a sub-line.
- **Prices, fabric, size chart, payment method:** the agents will use placeholders marked `TODO_OWNER` until you give the real details.
