# TAYOKI redesign: design critique, round 2

Reviewer: independent critic. I did not build this site.
Source: every full-page screenshot in `docs/qa/shots-round2/` (10 routes x 390 / 768 / 1280 / 1440 px). I sliced the tall captures into segments so I could read them at full size. Scores are for 390 and 1440. I checked 768 and 1280 for breakpoint problems only.
Target bar (same as round 1): every score at least 8, page average at least 8.5. **No page meets it yet.** The site moved from 6.3 to 7.2, but one desktop regression is serious.

## How to read the scores

- Each criterion is scored 1 to 10. A score of 8 means "would not look out of place next to the reference shortlist". A score of 10 means award level. I judged against what real packshots and crops can do, with no lifestyle photography.
- **Motion** cannot be judged from stills. It is scored from visible cues only and capped at 7. I saw no motion cues that would earn a 7. Where tiles render blank, I scored 4 to 5, because blank tiles point to fragile reveal or lazy-load logic.
- **Mobile** at 1440 means responsive quality (does the layout use the width well). At 390 it means phone usability.
- I did not score the thin cream strip under the footer in some captures. The team verified it is a capture artefact.
- Checkout and wishlist were captured in their empty state only. The filled bag, the checkout form and the bag drawer are still **not reviewed**.

## Score table

Brand = brand feel in the first 3 seconds, Type = typography, Img = imagery, Layout = layout and whitespace, Prod = product focus, Nav = navigation, Motion (from cues, max 7), Mob = mobile / responsive, Conv = conversion clarity, Polish.

| Page | Width | Brand | Type | Img | Layout | Prod | Nav | Motion | Mob | Conv | Polish | Avg |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Home | 1440 | 8 | 8 | 7 | 8 | 8 | 8 | 6 | 8 | 8 | 6 | **7.5** |
| Home | 390 | 8 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 8 | 7 | **7.7** |
| Shop (all knits) | 1440 | 7 | 8 | 5 | 8 | 7 | 8 | 5 | 8 | 7 | 5 | **6.8** |
| Shop (all knits) | 390 | 7 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 8 | 7 | **7.6** |
| Collections index | 1440 | 8 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 8 | 7 | **7.7** |
| Collections index | 390 | 8 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 8 | 7 | **7.7** |
| Collection: floral jacquard | 1440 | 7 | 8 | 8 | 6 | 8 | 8 | 6 | 7 | 8 | 6 | **7.2** |
| Collection: floral jacquard | 390 | 7 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 8 | 7 | **7.6** |
| Product: leopard jacquard tee | 1440 | 4 | 8 | 2 | 2 | 3 | 8 | 4 | 3 | 6 | 2 | **4.2** |
| Product: leopard jacquard tee | 390 | 7 | 8 | 7 | 7 | 8 | 8 | 6 | 7 | 7 | 6 | **7.1** |
| Our story | 1440 | 8 | 8 | 7 | 7 | 6 | 8 | 6 | 7 | 6 | 7 | **7.0** |
| Our story | 390 | 8 | 8 | 8 | 8 | 6 | 8 | 6 | 8 | 6 | 7 | **7.3** |
| Size guide | 1440 | 7 | 8 | 6 | 8 | 5 | 8 | 6 | 8 | 6 | 6 | **6.8** |
| Size guide | 390 | 7 | 8 | 6 | 8 | 5 | 8 | 6 | 8 | 6 | 6 | **6.8** |
| Wishlist (empty) | 1440 | 7 | 8 | 8 | 7 | 8 | 8 | 6 | 8 | 7 | 7 | **7.4** |
| Wishlist (empty) | 390 | 7 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 7 | 7 | **7.5** |
| Checkout (empty bag) | 1440 | 7 | 8 | 8 | 7 | 8 | 8 | 6 | 8 | 7 | 7 | **7.4** |
| Checkout (empty bag) | 390 | 7 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 7 | 7 | **7.5** |
| 404 | 1440 | 8 | 9 | 8 | 8 | 6 | 8 | 6 | 8 | 8 | 8 | **7.7** |
| 404 | 390 | 8 | 9 | 8 | 8 | 6 | 8 | 6 | 8 | 8 | 8 | **7.7** |

### Average per page (390 and 1440 combined)

| Page | Round 1 | Round 2 | Change |
|---|---|---|---|
| Home | 6.75 | **7.6** | +0.85 |
| Shop | 6.9 | **7.2** | +0.3 |
| Collections index | 6.2 | **7.7** | +1.5 |
| Collection: floral jacquard | 6.9 | **7.4** | +0.5 |
| Product page | 6.45 | **5.65** | **−0.8** (desktop gallery regression) |
| Our story | 6.8 | **7.15** | +0.35 |
| Size guide | 5.75 | **6.8** | +1.05 |
| Wishlist (empty) | 5.45 | **7.45** | +2.0 |
| Checkout (empty) | 5.45 | **7.45** | +2.0 |
| 404 | 1.0 | **7.7** | +6.7 |
| **Site, without 404** | 6.3 | **7.2** | +0.9 |
| **Site, with 404** | 5.8 | **7.2** | +1.4 |

Short version: the phone experience is now close to 8 on most pages, and the Collections index, the utility pages and the 404 are now real pages. Desktop is held back by two bugs: **the product page gallery has collapsed at 1280 and 1440**, and **some product images still render as empty plates on Shop and Home**. Fixing those two alone would lift the site average to about 7.7.

## Round-1 fixes: what landed

| # | Round-1 fix | Status | Evidence |
|---|---|---|---|
| 1 | No empty plate tiles | **Not landed (desktop)** | 390 and 768 are clean. At 1280, Shop shows the Colour-Block and Black/Tan leopard cards as blank plates. At 1440, the Black/Tan leopard card on Shop and the upper-right tile of the "Texture, not noise" band on Home are blank. These are the same products as in round 1 (the `10-` and `11-` packs), so the cause was not found. |
| 2 | Hero with no holes, one focal point | **Landed** | Desktop has a split hero: one packshot plus two stacked crops, with the headline on the cream ground. No gaps. At 390 a small 3-image mosaic sits under the CTAs. It is acceptable, but not the single 4:5 crop that was suggested. One small flaw: the packshot plate ends about 2 to 3 px above the crops. |
| 3 | Phone buy box | **Mostly landed** | The button is full width with the price in it, the stepper has its own row, and the colourway and price sit under the title. But the sticky "Choose size" bar shows at page load, and in the 390 capture it covers the colour label and swatches. |
| 4 | Gallery depth | **Landed on phone, regressed on desktop** | 390 and 768 have a swipe gallery with a "1 / 5" counter. At 1280 and 1440 the whole gallery renders as a cluster of thumbnails about 94 px wide in the top-left corner, with about 750 px of empty cream beside the buy box. There is no main product image. This breaks hard rule 2 in spirit: the page does not visibly show the product. |
| 5 | One-shoot photo set | **Not landed** | The hanger shots (07, 08, 11) still show the branded hanger, and the garment sits larger and higher in the tile than in the flat-lays. OWNER-TODO #14 does ask about the "Weights in Grams" label, but scale and crop normalisation was not done. |
| 6 | Swatch row | **Partly landed** | At 390, compact dots plus a "5 colours" text summary is a good solution. On desktop, the selected swatch still grows into a larger ring. The cream half of each split dot has no hairline, so it disappears into the cream ground and dots read as half-moons ("D" shapes). This is clearest in "More knits" and on the Collections index. |
| 7 | Collections index at desktop | **Landed** | Each band has two images (packshot and crop) on alternating sides, a swatch row, and a "Shop floral jacquard (5)" link. This is now one of the strongest pages. |
| 8 | Quieter top chrome | **Landed** | The bar reads "Free shipping above ₹999. Exchanges within 7 days." The logo is about 180 px wide on desktop and about 128 px at 390, untouched. "JUNIOR" is still illegible at header size, which comes with the supplied file. |
| 9 | Bodoni at large sizes only | **Landed** | Small headings ("Start with these", "More knits", "Shop by colour", footer columns) are now in Switzer. The footer headline is a display size again. |
| 10 | Utility pages, 404, footer gap | **Landed** | The empty wishlist and empty bag have "Start with these" rows. The size guide has an SVG measuring diagram. The 404 is on brand ("This page has unravelled.") with a real crop. The footer strip is a capture artefact, as verified. |

Smaller round-1 notes: colourway-first names on the single-style collection page, the "More knits" rename, the "Columns" label, and cutting "India first" from Our story all **landed**. The 2x1 texture band **did not**: at 1440 it still has an empty tile.

## Top 10 remaining fixes, ranked by impact

### 1. Restore the desktop product gallery (P0 regression)
**Seen:** PDP at 1280 and 1440. The gallery column holds only a 94 px stack of thumbnails, and the main image is missing.
**Change:** in `src/components/product/` (the gallery grid), the main image track is collapsing to `min-content`. Give the gallery column an explicit width (`grid-template-columns: minmax(0, 7fr) minmax(0, 5fr)` on the page grid) and make the images `width: 100%; height: auto` with an `aspect-ratio` from `image-meta.json`. Layout at ≥1024 px: packshot full width, then 2-up rows of the four crops, each no wider than its source file. Keep the info column `position: sticky; top: header height`. Add a Playwright assertion that the first gallery image is at least 500 px wide at 1280 and 1440.
**Why:** this is the most valuable page in the store, and on desktop it currently shows no product. That is a 4.2 page.

### 2. Kill the blank plates for good
**Seen:** Shop at 1280 (Colour-Block, Black/Tan leopard) and 1440 (Black/Tan), and the Home texture band at 1440. These are the same `10-*` and `11-*` assets as in round 1.
**Change:** inspect the `srcset` and `sizes` that `Img.tsx` builds for these two packs. The desktop candidates are probably missing or misnamed (phone sizes load, desktop sizes do not). Check `ls public/images/products/10-pack-*` against the widths that `build-images.mjs` advertises. Make `Img` fall back to the largest existing file and log a build error when a srcset candidate is missing. Also have the QA script fail the run when any `img` has `naturalWidth === 0` after scrolling.
**Why:** hard rule 2, and the most visible polish defect left on Shop.

### 3. Normalise the packshot set (scale, position, hanger)
**Seen:** on every grid, the hanger shots (Cream/Brown and Black/Tan leopard, Forest leopard) fill more of the tile, sit higher, and show the "WEIGHTS IN GRAMS" hanger and a grey hanger shadow band.
**Change:** in `tools/images/build-images.mjs`, detect the garment bounding box (threshold against the plate colour), then scale so the garment width is about 72% of the tile with a fixed top margin. For 07, 08 and 11, crop just above the collar rib so the hanger hook is cut away, without touching the collar. Keep the OWNER-TODO #14 reshoot request.
**Why:** a grid that looks like one shoot is the cheapest premium signal available with packshots only.

### 4. Finish the swatch component on desktop
**Seen:** the selected swatch grows (layout shift), the cream halves vanish into the cream ground, and on single-style pages every card repeats the same five dots.
**Change:** use a fixed 20 px swatch with a `1px solid var(--line)` border, and show the selected state with `outline: 1px solid var(--ink); outline-offset: 3px` so the size never changes. Give each swatch a 44 x 44 px tap area. On a single-style collection page, hide the per-card swatch row (the colourway name already leads), or replace it with the "5 colours" summary used on mobile.
**Why:** the swatch row is the main remaining source of noise on listing pages.

### 5. Show the PDP sticky bar only after the buy box has passed
**Seen:** 390 and 768. At page load the "Choose size" bar sits over the gallery and colour selector.
**Change:** one IntersectionObserver on the in-page Add to bag button. Show the bar only when that button's `boundingClientRect.top < 0` (scrolled above the viewport), not while it is still below the fold. Add `padding-bottom: env(safe-area-inset-bottom)`. While a size is selected, change the label to "Add to bag — ₹1,999".
**Why:** the first phone screen should show the product, name, price and colour picker with nothing on top of them.

### 6. Fix the size-guide diagram so it measures the right thing
**Seen:** the "Shoulder" arrow spans only the neckline (collar edge to collar edge), not shoulder seam to shoulder seam. The sleeve-to-body joins are also drawn awkwardly.
**Change:** redraw the SVG so the shoulder line runs between the two shoulder points, the chest line sits 2 to 3 cm below the armhole, and length runs from the high point of the shoulder to the hem. Use a boxier silhouette that matches the real tees (dropped shoulder, short sleeve). Link "message us on the contact page" to `/contact`. Put the table and diagram side by side at ≥1024 px with the table first (already done), and add the diagram's measurement letters (A, B, C) to the table headers.
**Why:** a wrong diagram is worse than none. It is also the only place a shopper can get fit help until the owner supplies measurements.

### 7. Fill the orphan row on collection pages
**Seen:** floral jacquard at 1440 has 5 cards in a 4-column grid, so one card sits alone with about 1000 px of empty space beside it. Leopard (3) and polos (2) will do the same.
**Change:** when `count % columns !== 0`, put one editorial tile in the gap: the collection's real texture crop spanning the remaining columns, with the collection line ("Big blooms, knitted in.") under it. Or default the 1440 grid to 3 columns for collections with fewer than 7 items.
**Why:** an empty half-row is the main layout flaw left on listing pages.

### 8. Give "Our story" a product moment and an ending
**Seen:** a strong crop collage and good copy, but no product, and the page ends at a single CTA. At 1440 the right column stops halfway down while the collage carries on.
**Change:** after the text, add a full-width band of the four style packshots (the "Four ways to knit a tee" component) linking to each collection. Put the collage and text in a sticky two-column layout so the text stays beside the images. Leave space for owner facts (`TODO_OWNER`: who, where, since when) when they arrive. Do not invent them.
**Why:** a story page that never shows what it is about loses the visitor at the moment they are most interested.

### 9. Tighten the display-to-tagline spacing and the 768 footer
**Seen:** on the Collections index, the small tagline ("Big blooms, knitted in.") sits right under the display heading, and the "j" descender almost touches it. At 768 the footer headline breaks into five lines ("Knitted tees / for warm / days and / easy / evenings.") because it shares a row with three link columns.
**Change:** add a `--space-3` token gap between display headings and their taglines, and set taglines at 15 or 16 px rather than 13. At 768 to 1023 px, stack the footer: headline and newsletter full width, then the three link columns.
**Why:** these are small, but they decide whether the type reads as considered or crowded.

### 10. Make motion visible and deliberate (within reduced-motion rules)
**Seen:** the stills show no motion cues: no hover image swap, no press state, no crop-zoom affordance. That caps Motion at 6.
**Change:** add three restrained behaviours. (a) On card hover (pointer: fine), cross-fade from the packshot to the same product's texture crop over 300 ms. It is a real photo, so no invention. (b) On the PDP, crop tiles zoom 1.0 to 1.04 on hover, and a full-screen pinch-zoom viewer opens on tap. (c) Heading and image reveals use a 12 px translate and fade over 400 ms, *never* gating image visibility (see fix 2). Wrap everything in `@media (prefers-reduced-motion: no-preference)`.
**Why:** tactility is in the brief. With packshots only, a texture-on-hover swap is the most "knit" interaction available.

## Smaller notes (not in the top 10)

- **Home:** the selected swatch in the "New in" rail is drawn larger than the others, so row heights differ between cards (Leopard wraps to two lines and pushes its swatches lower). Clamp card titles to one line at desktop, or reserve two lines on every card.
- **Phone cards:** long names wrap to three lines ("Leopard / Jacquard Knit / Tee"), so prices and colour names sit at different heights in the same row. Use a shorter display name on cards ("Leopard Jacquard Tee"), or put the price on its own line under the name at <480 px.
- **Footer logo:** grey on navy is weak (looks under 4.5:1). The logo cannot be recoloured, so place it on a cream strip at the very bottom, or use it smaller. Its current width (480 px) gives it more weight than the brand needs.
- **Empty wishlist and bag** show the same four products. Vary them (for example "New in" on wishlist and "Most colours" on the bag), or show the four styles, one of each.
- **Hero at 390:** a single tall 4:5 texture crop under the headline would read stronger than the three-tile mosaic, and it is lighter for LCP.
- The **Our story crop at 1440** (navy floral, about 530 x 665 shown) looks slightly soft. Check that the served width is at least the displayed width x DPR.

## What already works and must be kept

- Palette, type pairing, square controls, the price inside the Add to bag button, plain accordions, honest dashes and "Photo coming soon", and short concrete copy, all as listed in round 1.
- **Collections index:** a packshot and its texture crop side by side, alternating, with a count link. Award-direction work using only real photos.
- **The swatch book** and **"Shop by colour"** rows on Home: a real, useful way to browse 11 colourways.
- **Mobile card swatches with "5 colours":** calm and informative.
- **The phone PDP gallery with the "1 / 5" counter**, and the buy box order: title, colourway, price, colour, size, then button.
- **The 404 page:** the copy and the crop are exactly the brand's tone.
- **The empty states** now sell instead of stalling.
