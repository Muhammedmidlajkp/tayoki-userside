# Final report — TAYOKI redesign

Date: 13 Dec 2026 · Live: https://muhammedmidlajkp.github.io/tayoki-userside/

## Before → after

| | Before | After |
|---|---|---|
| Desktop home | ![](../before/home-desktop-1440-fold.jpg) | ![](after/home-desktop-1440-full.jpg) |
| Mobile home | ![](../before/home-mobile-390-full.jpg) | ![](after/home-mobile-390-full.jpg) |
| Product page | — (no product URLs existed) | ![](after/product-1440.jpg) ![](after/product-390.jpg) |

What changed: kids' denim prototype (one 10.7 MB HTML file, React compiled in the browser, no URLs) → a men's knitwear
store with 25 statically generated pages, real URLs, a working bag, wishlist, search, filters and a 3-step checkout.

## Quality bar

| Check | Target | Result |
|---|---|---|
| Lighthouse mobile, Performance | ≥ 90 | Home 92 · Shop 92–93 · Product 90 · Collections 91 |
| Lighthouse mobile, Accessibility / Best Practices / SEO | ≥ 95 | 100 / 100 / 100 on all four |
| Lighthouse desktop | — | 100 / 100 / 100 / 100 on all four, LCP 0.7 s |
| CLS | < 0.1 | 0 |
| LCP (mobile, simulated slow 4G) | < 2.5 s | **3.2–3.6 s, not met.** Observed (unthrottled) LCP is ~60–80 ms. The simulated figure is dominated by the React/Next.js runtime (~150 KB gzipped) that every Next.js site ships; fonts, CSS and images were trimmed and tested (font-display experiment: no change). Field data on real phones should be much better; check PageSpeed Insights after a few days of traffic. |
| Base64 images in HTML | none | none (one URL-encoded SVG chevron in CSS) |
| Functional tests (`tests/e2e.mjs`) | pass | **28 / 28**: browse → filter → product → colour + size → bag → WELCOME10 → checkout validation → confirmation; free shipping after discount; bag survives reload; wishlist; search; Escape + focus return; mobile menu; 09 shows "Photo coming soon"; tap targets ≥ 44 px; no horizontal scroll 360–1920 px; desktop gallery width; sticky bar hidden on load; zero console errors |
| Broken images | none | none (all routes × 390/1440, `tools/qa/imgcheck.mjs`) |
| Keyboard | full use | Skip link, visible focus, focus-trapped drawers with Escape and focus return, radio-group arrows for size and colour |
| Reduced motion | respected | All motion is behind `prefers-reduced-motion` |

## Design critique (independent agent, 3 rounds)

| Round | Site average | Notes |
|---|---|---|
| 1 | 6.3 | Blank tiles in captures, hero grid with gaps, phone buy box, Bodoni below 32 px, thin utility pages |
| 2 | 7.2 | Hero, Collections, typography and empty states fixed; desktop gallery regression (fixed) |
| 3 | 7.5 | Remaining items mostly need the owner: flat-lay reshoot of 07/08/11, size measurements, lifestyle photography |

The target (every score ≥ 8, average ≥ 8.5) was **not reached** in the three rounds the brief allows. The critic's view:
the system (palette, type, controls, honesty) already scores 8+; what holds the score back is photography that only the
owner can provide: consistent flat-lays (07, 08, 11 are on a branded hanger), real size data, and campaign/on-model images.
After round 3, the swatch edges, phone card names, collection fill tile, checkout summary and footer logo were also fixed.
See `critique-round-1.md` … `critique-round-3.md`.

## Research
174 candidate sites, 108 usable references (66 dropped: bot protection, errors or modals; never bypassed).
`docs/research/references.csv`, `synthesis.md`, `moodboard.html` (screenshots kept locally).

## Not done / needs the owner
See `docs/OWNER-TODO.md` (22 items). The biggest:
1. Real prices, payments (Razorpay/Shopify), contact details.
2. Fabric, care, fit and the size chart.
3. Photos: flat-lays of 07/08/11 without the hanger, the black-and-white polo without the FASHIONWE label, higher resolution.
4. "Weights in Grams": your label or the supplier's?
5. AI campaign images: not generated (the image tool couldn't read the API key from the desktop app, and the key must not be stored in config). Run the 2-image test round from a terminal session.
