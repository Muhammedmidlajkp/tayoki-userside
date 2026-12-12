# TAYOKI redesign: design critique, round 1

Reviewer: independent critic. I did not build this site.
Source: every full-page screenshot in `docs/qa/shots-round1/` (10 routes x 390 / 768 / 1280 / 1440 px). Scores below are for 390 and 1440; 768 and 1280 were checked for breakpoint problems only.
Target bar: every score at least 8, page average at least 8.5. **No page meets it yet.**

## How to read the scores

- 1 to 10 per criterion; 8 means "would not look out of place next to the reference shortlist", 10 means award level.
- **Motion** cannot be seen in stills. Those scores are inferred and capped at 6: I found no evidence of a motion system, and the blank image tiles (see fix 1) suggest the reveal or lazy-load logic is fragile.
- **Mobile** at 1440 means "does the layout use this width well" (responsive quality). At 390 it means phone usability.
- Checkout and wishlist were captured in their **empty** state only, so the checkout form, bag drawer and filled wishlist are **not reviewed**.
- The 404 capture shows the Python dev server's own error page, not the site's `404.html` (which exists in `out/`). It is scored as captured, but it is a test setup problem as much as a design one.

## Score table

Criteria: Brand = brand feel in the first 3 seconds, Type = typography, Img = imagery, Layout = layout and whitespace, Prod = product focus, Nav = navigation, Motion (inferred), Mob = mobile / responsive, Conv = conversion clarity, Polish.

| Page | Width | Brand | Type | Img | Layout | Prod | Nav | Motion | Mob | Conv | Polish | Avg |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Home | 1440 | 7 | 8 | 6 | 6 | 7 | 8 | 6 | 7 | 7 | 5 | **6.7** |
| Home | 390 | 7 | 7 | 7 | 7 | 7 | 7 | 6 | 7 | 7 | 6 | **6.8** |
| Shop (all knits) | 1440 | 7 | 8 | 7 | 8 | 8 | 8 | 6 | 7 | 7 | 7 | **7.3** |
| Shop (all knits) | 390 | 6 | 7 | 7 | 6 | 7 | 7 | 6 | 6 | 7 | 6 | **6.5** |
| Collections index | 1440 | 6 | 8 | 3 | 5 | 5 | 7 | 6 | 6 | 5 | 4 | **5.5** |
| Collections index | 390 | 7 | 8 | 7 | 7 | 7 | 7 | 6 | 7 | 6 | 7 | **6.9** |
| Collection: floral jacquard | 1440 | 6 | 8 | 8 | 7 | 8 | 8 | 6 | 7 | 7 | 7 | **7.2** |
| Collection: floral jacquard | 390 | 6 | 7 | 8 | 6 | 7 | 7 | 6 | 6 | 7 | 6 | **6.6** |
| Product: leopard jacquard tee | 1440 | 7 | 8 | 6 | 6 | 7 | 8 | 6 | 7 | 7 | 6 | **6.8** |
| Product: leopard jacquard tee | 390 | 6 | 7 | 6 | 6 | 7 | 7 | 6 | 5 | 6 | 5 | **6.1** |
| Our story | 1440 | 7 | 8 | 7 | 7 | 6 | 8 | 6 | 7 | 6 | 7 | **6.9** |
| Our story | 390 | 7 | 7 | 7 | 7 | 6 | 7 | 6 | 7 | 6 | 7 | **6.7** |
| Size guide | 1440 | 5 | 7 | 4 | 6 | 4 | 8 | 6 | 7 | 5 | 6 | **5.8** |
| Size guide | 390 | 5 | 7 | 4 | 6 | 4 | 7 | 6 | 7 | 5 | 6 | **5.7** |
| Wishlist (empty) | 1440 | 5 | 8 | 3 | 4 | 3 | 8 | 6 | 7 | 5 | 6 | **5.5** |
| Wishlist (empty) | 390 | 5 | 7 | 3 | 5 | 3 | 7 | 6 | 7 | 5 | 6 | **5.4** |
| Checkout (empty bag) | 1440 | 5 | 8 | 3 | 4 | 3 | 8 | 6 | 7 | 5 | 6 | **5.5** |
| Checkout (empty bag) | 390 | 5 | 7 | 3 | 5 | 3 | 7 | 6 | 7 | 5 | 6 | **5.4** |
| 404 (as captured) | 1440 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | **1.0** |
| 404 (as captured) | 390 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | **1.0** |

### Average per page (390 and 1440 combined)

| Page | Average |
|---|---|
| Home | 6.75 |
| Shop | 6.9 |
| Collections index | 6.2 |
| Collection: floral jacquard | 6.9 |
| Product page | 6.45 |
| Our story | 6.8 |
| Size guide | 5.75 |
| Wishlist (empty) | 5.45 |
| Checkout (empty) | 5.45 |
| 404 | 1.0 |
| **Site, without 404** | **6.3** |
| **Site, with 404** | **5.8** |

Short version: the foundation (palette, type pairing, square controls, honest copy) is at 8 already. What pulls every page down is execution: blank image tiles, a hero grid with holes, a phone product page whose main button breaks, a mixed photo set, and thin utility pages.

## Top 10 fixes, ranked by impact

### 1. No product tile may ever render as an empty plate
**What I saw:** in the 1280/1440 captures, real product images are missing and only the flat plate colour shows: Colour-Block and Black/Tan leopard cards in "New in" and "The edit"; Leopard and Colour block tiles in "Four ways to knit a T-shirt"; three of four images on the Collections index; two of four cards in the PDP's "Also in 2 other colours" and "Complete the look". The image files exist (`public/images/products/10-pack-*`, `11-pack-*`), so this is a loading or reveal problem, not missing assets.
**Change:** in `src/components/Img.tsx` and the cards that use it, make sure nothing waits on a scroll observer to become visible (no opacity-0 reveal that needs an IntersectionObserver to fire); add `loading="eager"` for the first row of every grid and rail; keep the plate colour from `tokens.css` rather than the per-image `color` in `image-meta.json` (the 10/11 value `#e8e8d8` is greener than the warm plate). Then change the QA capture script to scroll to the bottom and wait for every `img.complete` before taking a full-page shot, and re-shoot.
**Why:** the hard rule says every product view shows the real product. An empty tile also reads as "broken" on any slow phone connection.

### 2. Rebuild the home hero so it has no holes and one clear focal point
**What I saw:** at 1280/1440 the hero is a 4-column grid holding 6 crops, so row two has one crop, one blank beige plate and two empty cells. At 768/390 the same crops become an even 3x2 grid of equal squares that reads like a swatch sheet, not an opening image. The brief asks for one campaign image; there is no campaign photography, and none may be invented.
**Change:** use a two-panel split made only from real photos: one tall texture crop (for example the forest-green floral detail) over about 7 of 12 columns, and one packshot on the warm plate over 5 columns, with the headline on the cream ground beside it, not over the photo. At 390 use a single 4:5 texture crop under the headline, and drop the mosaic. Mark the large image as the LCP image (`priority`).
**Why:** visitors judge the brand in the first 3 seconds. A grid with a gap looks unfinished; one large, real texture crop says "knit" straight away.

### 3. Fix the phone buy box on the product page
**What I saw (390):** the primary button wraps to "Add / to / bag — ₹1,999" over three lines because it shares a row with a 116 px quantity stepper. The sticky "Choose size" bar sits over the colourway name and price under the title, so in the first screen you see neither the colourway nor the price.
**Change:** at widths below 480 px, put the quantity stepper on its own row (or leave quantity to the bag) and give the button the full width with `white-space: nowrap`. Show the colourway and price straight under the title, above the fold. Hide the sticky bar until the in-page Add to bag button has scrolled out of view (one IntersectionObserver), and give it bottom safe-area padding.
**Why:** this is the main conversion action on the device most Indian shoppers use.

### 4. Give the product gallery real depth without inventing anything
**What I saw:** the product page has two images: the packshot and one texture crop. The crop is shown about 777 px wide at 1440, but its largest file is 516 px wide (`11-detail-516`), so it looks soft. The right-hand column is empty beside it (I cannot tell from a still whether the buy box is sticky).
**Change:** cut two more crops from the same supplied photo (crop only, which is allowed): collar and rib, and cuff or hem. Lay them out at 1440 as packshot full width, then a 2-up row of crops, each shown no wider than its file. At 390 use a swipe gallery with a "1 / 4" counter. Check that the info column is `position: sticky` so it stays beside the gallery while the crops scroll past.
**Why:** for knitwear, texture is what sells, and the research shortlist agrees. Crops that are soft or upscaled make a premium product look cheap.

### 5. Make the photo set look like one shoot
**What I saw:** flat-lays (01–05, 06, 10) sit next to hanger shots (07, 08, 11) that show a branded "WEIGHTS IN GRAMS" hanger. The garment takes up different amounts of the tile (the hanger tees look larger and higher), and shadows differ. On the shop grid this reads as "assembled", not "curated".
**Change:** in `tools/images/build-images.mjs`, put every packshot on the same plate token and scale the garment so its bounding box is a fixed share of the tile (for example 72% of the width, centred, with the same top margin). For hanger shots, crop above the collar to take out as much of the hanger as possible without cutting into the collar. Add a `TODO_OWNER:` entry in `docs/OWNER-TODO.md` asking for flat-lay reshoots of 07, 08 and 11.
**Why:** a consistent product grid is one of the strongest premium signals there is, and it costs no invented imagery.

### 6. Redesign the swatch row on cards
**What I saw:** the swatches are about 14 px half-split dots. The selected one grows into a 36 px ring, which shifts the row. At 390 the rows of five wrap onto a second line with one dot left on its own (in every floral card). Colour-Block has no swatch row, so card heights don't line up.
**Change:** use 20 px swatches with a 1 px hairline border, and show the selected state as a 2 px `outline` with an offset so the size never changes. Give each swatch a 44 x 44 px tap area using padding. At 390 show at most 4 swatches plus a "+1" text link. Always show at least the one swatch so every card is the same height.
**Why:** the 11 colourways are the range's main source of depth. Right now that row is the messiest element on every listing page.

### 7. Rework the Collections index at desktop
**What I saw (1280/1440):** each collection band uses about 30% of the width for one image and leaves a large empty area. There is no visible link that says "shop this collection". The floral copy says "Five colourways" and the caption below repeats "5 colourways". (Three of the four images were also blank; see fix 1.)
**Change:** give each band two real images, a packshot and the matching texture crop, across about 7 of 12 columns, and alternate sides. Under the copy, add that collection's swatch row and an underlined "Shop floral jacquard (5)" link. Remove the colourway count from the paragraph so it appears only in the caption.
**Why:** this page is a main navigation entry. At desktop it now has the lowest score of any working page.

### 8. Quieten the top chrome: announcement bar and logo size
**What I saw:** the first thing read on every page is a discount, "Use WELCOME10 for 10% off". The research synthesis lists discount-led openers as a do-not. The header logo is about 136 px wide, so "JUNIOR" renders at about 5 px and can't be read, and the grey logo is weak on the cream ground.
**Change:** use the brief's own line in the bar: "Free shipping above ₹999 · Exchanges within 7 days", and keep WELCOME10 only in the newsletter block. Scale the supplied logo file proportionally (no other change) to about 176 px wide at desktop and 128 px at 390, with equal clear space above and below.
**Why:** the first 3 seconds should read as a brand, not a promotion. A larger logo is still an untouched logo.

### 9. Keep the Bodoni display face to large sizes only
**What I saw:** below about 32 px the Bodoni Moda hairlines break up. In the footer, on every page, "Knitted T-shirts" renders as "Knitted T shirts" because the hyphen disappears. "Four ways to knit a T-shirt" and the small serif captions at 390 ("Floral jacquard", "Leopard jacquard") look faint and spotty.
**Change:** in `tokens.css`, use `--font-display` only at 40 px and above. Set headings under 32 px (card group titles, the footer line, accordion-level titles) in Switzer at weight 500. If Bodoni Moda stays at mid sizes, load the variable file that includes the `opsz` axis and set `font-optical-sizing: auto`.
**Why:** type is this site's strongest asset; broken hairlines undo it at exactly the sizes phone users see most.

### 10. Give utility pages content, and fix the 404 and the footer gap
**What I saw:** the empty wishlist and empty bag are a headline and one button, with the footer taking about 70% of the screen. The size guide is an honest table of dashes with no picture. The 404 capture is the dev server's raw "Error response". At 1280/1440 a cream strip shows under the footer on every page.
**Change:**
- On the empty wishlist and empty bag, add a "Start with these" row of 4 product cards.
- On the size guide, add a simple SVG line drawing of a flat tee with chest, length and shoulder measuring lines. It is a diagram, not a product image, and adds no facts.
- Serve `out/404.html` from the QA server (for example `npx serve out`, which handles it), then re-shoot.
- Make the page shell `min-height: 100dvh` with the footer last, so no body background shows under it.

**Why:** these pages are where shoppers stall. They currently pull the site average down by more than half a point.

## Smaller notes (not in the top 10)

- On a single-style collection page, every card says "Floral Jacquard Knit Tee". Lead with the colourway name there ("Forest Green & Beige") and make the style name secondary.
- "Complete the look" on the product page shows only other tees, which is not a look. Rename it "More knits", or drop it and keep "Also in 2 other colours".
- At 768 the "New in" rail shows about 1.3 very large cards. Show 2.3 cards so the rail clearly scrolls.
- The grid-column toggle ("2 3 4") has no label. Add a visually hidden "Columns" label and `aria-pressed`.
- On Our story, the "India first" section repeats the footer shipping lines. Swap it for owner facts when they arrive (`TODO_OWNER`), or cut it.
- The "Texture, not noise" band at 1440 leaves the lower-left quadrant of its image grid empty. Fill it with a third crop or make the grid 2x1.

## What already works and must be kept

- **Palette:** warm cream ground, near-black ink, deep forest and navy bands. It is calm and clearly of the knitwear world, with no gradients and no pure white.
- **Type pairing:** Bodoni Moda display over Switzer UI. At display sizes ("Knit for warm days.", "All knits", "Collections") it already looks award-level.
- **Square controls:** one solid black primary button and an underlined text-link secondary. No pills, no shadows.
- **Price inside the Add to bag button,** square size boxes, and five plain accordions on the product page.
- **Honesty:** the "Photo coming soon" tile for the black-and-white polo (instead of using the FASHIONWE photo or a fake), dashes in the size table, `TODO_OWNER` accordions, and no ratings, stock counts, timers or badges.
- **The swatch book and "Texture, not noise" ideas:** real macro crops that explain jacquard in plain words. That is the brand story, told with the product itself.
- **Card anatomy:** warm plate, name left, price right on one baseline, colourway on the line below.
- **Copy tone:** short, concrete, no "elevate your style" phrasing ("A loud print, said quietly.", "One colour, one flash.").
- **Footer service strip** (shipping, dispatch, exchanges) taken only from the brief's real policies, and prices shown in ₹.
- **Restrained header:** five text links, a centred logo, four icons, and no first-load pop-up.
