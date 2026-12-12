# TAYOKI redesign — progress log

Read this first in any new session, then `CLAUDE.md`, `docs/PLAN.md` and the brief in `docs/brief/`.
On 13 Dec 2026 the owner asked for everything to be completed without stopping at checkpoints, with 10 agents and 100+ reference sites.
Open owner questions were answered with the safest default; each default is listed below and in `docs/OWNER-TODO.md`.

## Status

| Phase | Status | Output |
|---|---|---|
| 0 Audit and plan | Done | `docs/audit.md`, `docs/PLAN.md`, `docs/before/*` |
| 1 Research | Done: 174 candidates, **108 usable**, 66 dropped (bot protection, errors or modals; never bypassed) | `docs/research/references.csv`, `synthesis.md`, `moodboard.html`, shots (local only, git-ignored) |
| 2 Direction | Done: A "Riviera Editorial" (Bodoni Moda + Switzer), chosen by the lead | `docs/design/DIRECTION.md`, `src/styles/tokens.css` |
| 3 UX and copy | Done | Sitemap built as specified; `docs/design/copy-deck.md` |
| 4 Images | Real photos done; **AI images not generated** (see defaults) | `assets/products/clean/`, `public/images/` |
| 5 Build | Done: 25 static pages | `src/` |
| 6 QA | Done: 3 critique rounds (6.3 → 7.2 → 7.5), e2e 28/28, Lighthouse mobile 90–93 / 100 / 100 / 100 | `docs/qa/` |
| 7 Ship | **Live** at https://muhammedmidlajkp.github.io/tayoki-userside/ (PR #1 merged; e2e 28/28 on live; Lighthouse mobile 96–99) | `docs/qa/final-report.md` |

## Defaults taken without the owner (change any of them later)
- "Weights in Grams" is never named in copy; the garment labels stay visible in photos (product truth).
- Logo stays `original` (with "JUNIOR"), as set in the brief.
- Photo 09 (FASHIONWE label) is never shown: "Photo coming soon".
- "Made with care in India" is not shown until confirmed.
- Research screenshots are kept locally and git-ignored (48 MB).
- AI images: the mcp-image server can't see `GEMINI_API_KEY` when launched by the desktop app, and the owner asked not to store the key in config. So no AI images were generated; the design uses real packshots and real knit close-ups instead.
- Payment is a labelled demo; prices are the brief's placeholders.

## Key technical notes
- Static export with `basePath /tayoki-userside`; GitHub Actions workflow `.github/workflows/deploy.yml`.
- Photo cleaning: `tools/images/mask.swift` (Apple Vision subject mask, local) + `tools/images/clean.py` (garment pixels verified unchanged) + `tools/images/build-images.mjs` (AVIF/WebP/JPEG sets, logo resizes, OG image).
- Store: Zustand persisted to localStorage via a guarded storage (no writes before rehydration, which fixed a bag-wipe bug).
- URL query state goes through `src/lib/query.tsx` so shop and product pages stay fully prerendered.
- QA tools: `tools/qa/shots.mjs` (4 widths, console errors, overflow), `tests/e2e.mjs`, `npm run preview`.

## Next step
Owner items in `docs/OWNER-TODO.md`; then AI imagery (Phase 4) from a terminal session where GEMINI_API_KEY is visible.
