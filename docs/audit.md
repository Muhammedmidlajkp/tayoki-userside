# TAYOKI — Phase 0 audit

Date: 13 Dec 2026 · Author: creative director / tech lead (Claude)

## 1. Tools

| Tool | Status | Note |
|---|---|---|
| Playwright MCP | Connected | Two copies are installed (user `playwright`, pinned 0.0.83 using Chrome, and the synced `plugin:playwright`). Both work; we use the user one. Playwright Chromium 1259 is installed for scripts. |
| chrome-devtools MCP | Connected | Plugin copy (1.16.0) and a standalone copy. Lighthouse is available through `lighthouse_audit`. |
| mcp-image (Nano Banana) | Connected from the CLI, **tools not loaded in this session** | `claude mcp list` shows it connected and `GEMINI_API_KEY` is set. This desktop session started before it loaded, so Phase 4 must run in a fresh session. The key is read from the shell, not stored in config. |
| frontend-design skill | Available | Installed from `claude-plugins-official` (a second copy from `claude-code-plugins` is also installed). |
| webapp-testing, theme-factory | Available | From `example-skills@anthropic-agent-skills`. |
| Agent teams | On | `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` is loaded. |

## 2. Inputs found

The brief's files were not in the project at first. They were in `~/Downloads/tayoki-redesign-kit.zip`; I unpacked the kit into the project without overwriting anything:

- `CLAUDE.md`, `README.md`, `docs/brief/00–04`
- `assets/brand/logo-tayoki-junior.png`: 1685 × 374 px, RGBA, and byte-identical to the logo in the live site
- `assets/products/raw/01…11`
- `legacy/extracted/` (styles.css, design-system.jsx, pages.jsx, data-and-boot.js)

Phase 0 moves:
- `index.html` → `legacy/index.html`, with its React, ReactDOM and Babel files and the 4 kids' images, to `legacy/assets/`. It still runs from there (checked with a screenshot).
- The repo root now has no `index.html`. The Next.js app arrives in Phase 5.
- The project folder is **not a git repository** yet.

## 3. The current live site (before)

Screenshots in `docs/before/`:
`home-desktop-1440-fold.png`, `home-desktop-1440-full.png`, `home-mobile-390-fold.png`, `home-mobile-390-full.png`.

### What it is
A single-page React prototype, packed into one 10.7 MB HTML file. Components are compiled from JSX in the browser by Babel on every page load. Routing is in-memory state, so it has no real URLs: no deep links to a product, the back button doesn't work, and there's no SEO.

### Look and content
- Kids' denim: hero "Small fit. Big attitude.", "Seoul edition", Korean lines (새로운 스타일, 편하게, 멋지게), "little movers", "growing minds", age sizes 2–3Y … 13–14Y. **All of it goes.**
- Clean, competent grid with Arial plus Georgia italic. It feels like a template: same-weight sections, centred statement, generic 3-item service row ("Easy returns / Size support / Secure checkout").
- The mid-grey logo on near-white reads weakly (about 3.2:1). At 390 px the "JUNIOR" line is unreadable.
- Only 4 images, all AI kids' shots, used twice each. The product grid shows 4 items made from 2 photos.

### Performance and quality (not measured with Lighthouse; it isn't worth benchmarking a page we're replacing)
- 10.7 MB HTML with base64 PNGs (2–3.5 MB each) and development builds of React (not minified). Babel (3.1 MB) runs in the browser. LCP will be poor on mobile and the page shows "Unpacking…" first.
- No meta description, OG tags, sitemap or JSON-LD.
- Many tiny labels (7–9 px text), which fail readability.

## 4. Shopping logic to keep (from `legacy/extracted/pages.jsx`)

| Behaviour | How it works today | Keep / change |
|---|---|---|
| Cart | Items keyed `productId|size`; adding opens the drawer; qty stepper; remove | Keep; key becomes `style|colour|size` |
| Quick add | Picks the first size with stock > 3, else any in stock | Keep the idea, but the new card shows size buttons (no silent size pick) |
| Wishlist | Array of ids, toast only, no page | Keep; add `/wishlist` page |
| Coupon | `WELCOME10` = 10% of subtotal; invalid → "That code isn't valid." | Keep |
| Shipping | Free when (subtotal − discount) ≥ ₹999, else ₹99; free when bag empty | Keep exactly (threshold is applied **after** discount) |
| Persistence | `localStorage['tk-kit-standalone']` with no try/catch (crashes in private mode) | Zustand + persist inside try/catch |
| Checkout | One form: contact → address → payment (Razorpay / COD), basic validation | Keep the 3 steps; add full Indian state list, 6-digit PIN validation |
| Confirmation | Random order id; says **"Payment received"** | Must change: nothing is charged, so it must say it's a demo (TODO_OWNER: Razorpay/Shopify) |
| Search, account | Toast "coming soon" | Search becomes real (client-side over products); account stays out of scope (TODO_OWNER) |

## 5. Product photos

All 11 photos open and match the catalogue. Sizes: 1169×1280 (01–05, 10), 960×1280 (07, 08, 11), 1254×1254 (06, 09). That's fine for cards but soft for full-screen zoom (TODO_OWNER: higher-res originals).

| # | Background | Baked-in text / marks | Cleaning plan |
|---|---|---|---|
| 01–05 | Grey studio | "WEIGHTS IN GRAMS / KNITTED T-SHIRT" header; colour label at bottom; **"WEIGHTS IN GRAMS" neck label inside the collar** | Crop header and label away; replace the grey background only; garment pixels untouched |
| 06 | Beige, sunlight shadows (flat lay, angled) | No visible brand mark | Background swap only; it's angled, so it will look different from the others |
| 07 | Shop interior, on a hanger | **Hang tag + neck label "WEIGHTS IN GRAMS"** in front of the collar | Background removal; the hang tag overlaps the garment |
| 08, 11 | Shop interior, on a hanger | Hang tag, neck label, **"WEIGHTS IN GRAMS" chest patch on the garment**, colour label | Same; the chest patch is part of the garment |
| 09 | Beige flat lay | **"FASHIONWE" neck label** (another brand) | Not used. Shows "Photo coming soon" |
| 10 | Grey studio | Header, colour label, neck label | Like 01–05 |

**Main problem:** "WEIGHTS IN GRAMS" isn't just text around the photos. It is **on 10 of the 11 garments** (neck labels), plus hang tags on 07, 08 and 11 and chest patches on 08 and 11. Hard rule 2 forbids changing garment pixels, so cropping can't remove these. They will show on product pages unless the owner says otherwise. AI on-model shots also face this: the brief says "no labels or patches", but 08 and 11 really have a chest patch, so leaving it out changes the product. See question 1 in `docs/PLAN.md`.

Also: three different photo set-ups (grey studio, shop on hanger, angled flat lay). Even after cleaning, 07, 08 and 11 (on a hanger) and 06 (angled) won't match 01–05. On-model studio shots (Phase 4c) become the consistent main image; the real photo stays on every product page as required.

## 6. Risks

| Risk | Impact | Plan |
|---|---|---|
| Brand labels on garments (above) | Product truth vs clean look | Owner decision at Checkpoint 0 |
| "JUNIOR" in the logo | A kids' word on a men's site | `LOGO_MODE = original` as instructed. I recommend `wordmark-only` (same pixels, cropped), but it's your call |
| Logo contrast (#8B8A8A) | Measured: 3.02:1 on paper, 2.66:1 on bone (fails), 5.44:1 on ink, 4.50:1 on navy, 3.59:1 on forest | Best on ink or navy. On paper it only just passes the 3:1 non-text minimum, so use it large with generous clear space and never on bone. Never recolour |
| Coral #D9614A | 3.2:1 on paper: fails for small text | Coral only for large text or non-text marks (Phase 2 tokens) |
| Research scale (110+ sites × 3 shots) | Many luxury sites block automated browsers | Drop any site that blocks or shows a bot check (no bypassing). Replace from the galleries to keep 110+ |
| AI image cost | 28 planned images, plus retries | Test round first (2 images), then batches of ≤ 6 with your approval |
| Deploy | The live URL currently serves the kids' prototype; the folder isn't a git repo | Need repo access/remote before Phase 7 |
| Payment | No real gateway | Demo checkout clearly labelled; TODO_OWNER |
