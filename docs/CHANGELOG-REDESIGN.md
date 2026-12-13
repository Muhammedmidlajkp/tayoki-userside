# Redesign changelog

## 13 Dec 2026, Phase 0
- Added redesign kit (brief, logo, raw photos, legacy/extracted).
- Moved old index.html and its assets into legacy/.
- Added docs/before screenshots, docs/audit.md, docs/PLAN.md, docs/PROGRESS.md.

## 13 Dec 2026, Phases 1–6
- Research: batch capture tool (`tools/research/`), 174 candidates, 108 usable references analysed by 11 agents; synthesis + moodboard.
- Photos: 10 real photos cleaned onto bone 4:5 with Apple Vision masks (garment pixels unchanged), knit close-ups cropped from originals; 09 withheld.
- Direction A locked; tokens in `src/styles/tokens.css`; Bodoni Moda + Switzer self-hosted and preloaded.
- Next.js 16 static store: home, shop (filters, sort, grid toggle, mobile sheet), 4 collections, 4 product pages (swatches in URL, size guide, sticky buy bar, JSON-LD), bag drawer, 3-step checkout (demo payment), confirmation, wishlist, search, content pages, 404, sitemap, robots.
- Fixed: mobile overflow, drawer focus effect re-running on each keystroke, bag wiped on reload, nav current state, heading order, logo tap target, accessible names.
- QA: e2e 26/26; Lighthouse mobile perf 91–93, a11y/BP/SEO 100; desktop 100 across the board.

## 13 Dec 2026, Wordmark-only logo (owner decision)
- `LOGO_MODE` switched to `wordmark-only`: the supplied logo file is cropped to rows 0–253 (the TAYOKI wordmark). The rows below it are fully transparent and "JUNIOR" starts at row 325, so nothing is redrawn or recoloured.
- Header and footer logo heights adjusted so the wordmark keeps the same width as before (~180 px desktop header, ~126 px mobile).
- Share image (og-image.jpg): wordmark given its own space left of the three packshots (it used to overlap the first one).
- Owner to-do #15 closed. QA: tsc clean, e2e 28/28, screenshots at 390/768/1280/1440 with no overflow or console errors.
