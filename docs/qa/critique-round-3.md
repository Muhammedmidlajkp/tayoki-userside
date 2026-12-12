# TAYOKI redesign: design critique, round 3 (final)

Reviewer: independent critic. I did not build this site.
Source: every screenshot in `docs/qa/shots-round3/`: 10 routes at 390 / 768 / 1280 / 1440 px, full page, plus `state-bag-drawer` (390, 1440), `state-checkout-errors` (390, 1440), `state-filter` (390, 1440) and `state-menu-390`. I sliced the tall captures so I could read them at full size. Scores are for 390 and 1440. I checked 768 and 1280 for breakpoint problems only.

Target bar (unchanged): every score at least 8, page average at least 8.5. **No page meets it.** The site moved from 7.2 to **7.5**. The two round-2 blockers are fixed: the desktop product gallery is back, and there are no blank tiles at any width. What is left is a set of medium-sized fixes, and one phone bug on the product page.

## How to read the scores

- Each criterion is scored 1 to 10. A score of 8 means "would not look out of place next to the reference shortlist". A score of 10 means award level. I judged against what real packshots and crops can do, with no lifestyle photography. The hanger on photos 07, 08 and 11 is a given. I mark down only how the site handles it.
- **Motion** cannot be judged from stills. It is scored from visible cues only and capped at 7. I saw no motion cues (hover swap, zoom affordance, press state) in any capture, so every page gets 6. The cap costs every page about 0.1 to 0.2 on its average. Without the Motion column the site average would be about 7.7.
- **Mob** at 1440 means responsive quality. At 390 it means phone usability.
- Images were force-loaded before capture in this round. No tile is blank at any width, so I no longer mark down for missing images. The thin cream strip under the footer is the capture artefact verified in round 2. I did not score it.
- Checkout is now scored with a filled bag and the error state, not only the empty bag. Its score is not directly comparable with round 2.

## Score table

Brand = brand feel in the first 3 seconds, Type = typography, Img = imagery, Layout = layout and whitespace, Prod = product focus, Nav = navigation, Motion (from cues, max 7), Mob = mobile / responsive, Conv = conversion clarity, Polish.

| Page | Width | Brand | Type | Img | Layout | Prod | Nav | Motion | Mob | Conv | Polish | Avg |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Home | 1440 | 8 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 8 | 7 | **7.7** |
| Home | 390 | 8 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 8 | 7 | **7.7** |
| Shop (all knits) | 1440 | 8 | 8 | 7 | 8 | 8 | 8 | 6 | 8 | 8 | 7 | **7.6** |
| Shop (all knits) | 390 | 8 | 8 | 7 | 8 | 8 | 8 | 6 | 7 | 8 | 7 | **7.5** |
| Collections index | 1440 | 8 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 8 | 7 | **7.7** |
| Collections index | 390 | 8 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 8 | 7 | **7.7** |
| Collection: floral jacquard | 1440 | 8 | 8 | 8 | 7 | 8 | 8 | 6 | 8 | 8 | 7 | **7.6** |
| Collection: floral jacquard | 390 | 8 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 8 | 8 | **7.8** |
| Product: leopard jacquard tee | 1440 | 8 | 8 | 7 | 8 | 8 | 8 | 6 | 8 | 8 | 7 | **7.6** |
| Product: leopard jacquard tee | 390 | 7 | 8 | 7 | 7 | 8 | 8 | 6 | 6 | 7 | 6 | **7.0** |
| Our story | 1440 | 8 | 8 | 8 | 7 | 7 | 8 | 6 | 8 | 7 | 7 | **7.4** |
| Our story | 390 | 8 | 8 | 8 | 8 | 7 | 8 | 6 | 8 | 7 | 7 | **7.5** |
| Size guide | 1440 | 7 | 8 | 7 | 8 | 6 | 8 | 6 | 8 | 7 | 7 | **7.2** |
| Size guide | 390 | 7 | 8 | 7 | 8 | 6 | 8 | 6 | 8 | 7 | 7 | **7.2** |
| Wishlist (empty) | 1440 | 7 | 8 | 8 | 7 | 8 | 8 | 6 | 8 | 7 | 7 | **7.4** |
| Wishlist (empty) | 390 | 7 | 8 | 8 | 8 | 8 | 8 | 6 | 8 | 7 | 7 | **7.5** |
| Checkout (filled, errors) | 1440 | 7 | 8 | 7 | 8 | 8 | 7 | 6 | 8 | 8 | 8 | **7.5** |
| Checkout (filled, errors) | 390 | 7 | 8 | 7 | 8 | 8 | 7 | 6 | 7 | 7 | 7 | **7.2** |
| 404 | 1440 | 8 | 9 | 8 | 8 | 6 | 8 | 6 | 8 | 8 | 8 | **7.7** |
| 404 | 390 | 8 | 9 | 8 | 8 | 6 | 8 | 6 | 8 | 8 | 8 | **7.7** |

### Average per page (390 and 1440 combined)

| Page | Round 1 | Round 2 | Round 3 | Change vs R2 |
|---|---|---|---|---|
| Home | 6.75 | 7.6 | **7.7** | +0.1 |
| Shop | 6.9 | 7.2 | **7.55** | +0.35 |
| Collections index | 6.2 | 7.7 | **7.7** | 0 |
| Collection: floral jacquard | 6.9 | 7.4 | **7.7** | +0.3 |
| Product page | 6.45 | 5.65 | **7.3** | **+1.65** |
| Our story | 6.8 | 7.15 | **7.45** | +0.3 |
| Size guide | 5.75 | 6.8 | **7.2** | +0.4 |
| Wishlist (empty) | 5.45 | 7.45 | **7.45** | 0 |
| Checkout | 5.45 | 7.45 (empty) | **7.35** (filled + errors) | n/a |
| 404 | 1.0 | 7.7 | **7.7** | 0 |
| **Site, without 404** | 6.3 | 7.2 | **7.5** | +0.3 |
| **Site, with 404** | 5.8 | 7.2 | **7.5** | +0.3 |

Short version: desktop is now consistent and calm. The product page went from the worst page to an average one. Phone is held back mostly by the product page: the "Choose size" bar still sits over the colour picker at load. Fix that bar, the cream swatch halves and the phone checkout order, and the site reaches about 7.8. Going past 8 needs motion that can be seen in a recording, and the owner's size data and photos.

## Round-2 fixes: what landed

| # | Round-2 fix | Status | Evidence |
|---|---|---|---|
| 1 | Restore the desktop PDP gallery | **Landed** | At 1280 and 1440 the packshot is about 777 px wide, followed by a 2 x 2 grid of four real crops. The buy box sits beside it. |
| 2 | No blank plates | **Landed** | Every tile renders at all four widths, including the `10-` and `11-` packs. The only empty tile is the honest "Photo coming soon" for the Black & White polo. Make sure the real-scroll (not force-loaded) QA run also passes. |
| 3 | Normalise the packshot set | **Partly landed** | Garment scale is now much closer across the grid. But 07, 08 and 11 still show the black "WEIGHTS IN GRAMS" hanger and a grey shadow band across the top of the plate. The Cream & Brown leopard still sits higher and larger than its neighbours. It is also the first image on the leopard PDP. |
| 4 | Finish the swatch component | **Partly landed** | The per-card swatch rows are gone on the single-style collection page, and the selected state no longer changes size. But the cream half of each split dot still has no hairline. Dots still read as "D" shapes on Home, Shop, More knits, the Collections index and the PDP. |
| 5 | PDP sticky bar only after the buy box | **Not landed** | At 390 the "Choose size" bar is drawn over the place where the colour label and swatches should be, and they are not visible. At 768 it covers the lower part of the first gallery image. If this is a full-page capture artefact, prove it with a viewport-only 390 x 844 screenshot at scroll 0. |
| 6 | Size-guide diagram | **Landed** | The shoulder now runs seam to seam, the silhouette is boxy, and the length runs from the high point of the shoulder. "message us" is a link. The A/B/C letters were not added (minor). |
| 7 | Fill the orphan row | **Landed with a side effect** | At 1280 and 1440 a real texture crop spans the 3 empty columns, with "Big blooms, knitted in." on it. But the tile is about 1.5 times the card height, so there is an empty block about 800 px tall under the lone card. |
| 8 | Product moment on "Our story" | **Mostly landed** | "The four knits" band with the four packshots is now there. At 1440 the text column still ends halfway down the collage. Stickiness cannot be judged from a full-page capture. The four labels have no count or arrow, so it is not clear that they are links. |
| 9 | Tagline spacing, 768 footer | **Landed** | The collection taglines have air under the display heading. At 768 the footer headline is full width and the link columns sit below it. |
| 10 | Visible, deliberate motion | **Not verifiable** | There are no hover, zoom or press cues in any still. It stays at 6. |

Smaller round-2 notes: footer logo still 480 px grey on navy (**not done**); the empty wishlist and the empty bag still show the same four products (**not done**); phone card names still wrap to three lines (**not done**); the 390 hero is still a 3-tile mosaic (**kept**, acceptable); the home hero crops still end about 3 px below the packshot plate, and the same mismatch appears in the "Texture, not noise" collage (**not done**).

New in this round (states): the bag drawer is clean. It has a free-shipping line, a quantity stepper, Remove, a discount field, totals and a full-width Checkout. The filter sheet uses square chips with colour dots, and "Clear all" and "Show 11 knits" are pinned to the bottom. That is good work. The phone menu uses large Bodoni links plus collection packshots, which is on brand. Checkout errors are specific and polite ("Enter a 10-digit Indian mobile number."), they appear under each field, and focus lands on the first field. The demo-payment notice is honest.

## Top 10 remaining fixes, ranked by impact

All of these are buildable within the hard rules. **[OWNER]** marks the ones that need the owner.

### 1. Stop the PDP sticky bar from covering the buy box (P0, phone and tablet)
**Seen:** at 390 the "Choose size" bar covers the colour picker. At 768 it covers the first gallery image.
**Change:** render the bar `hidden` by default. Use one IntersectionObserver on the in-page Add to bag button, and show the bar only when that button has scrolled *above* the viewport (`entry.boundingClientRect.top < 0 && !entry.isIntersecting`). Add `padding-bottom: env(safe-area-inset-bottom)`. Add a Playwright check: at 390 x 844 and scroll 0, the bar is not visible and the colour swatches are.
**Why:** the first phone screen of the most important page must show the product, price and colour picker with nothing on top.

### 2. Give the cream swatch halves an edge
**Seen:** on every listing and the PDP, the light half of a split swatch disappears into the cream ground, so the dots read as "D" shapes.
**Change:** add `box-shadow: inset 0 0 0 1px var(--line)` (a token, about 20% ink) to every swatch, and keep the outline ring for the selected one. Check 3:1 non-text contrast for the swatch edge (WCAG 1.4.11).
**Why:** this is the most frequent visual defect left on the site, and it affects how the 11 colourways read.

### 3. Finish the packshot normalisation for 07, 08 and 11 [OWNER for the real fix]
**Seen:** the hanger, the "WEIGHTS IN GRAMS" hanger print and a grey shadow band across the top of the plate. The Cream & Brown leopard sits higher and larger, and it is image 1 on the leopard PDP.
**Change:** in `build-images.mjs`, take the plate colour from below the hem and fill the top band with it (a background-only edit, which the rules allow). Crop the canvas so the hanger hook starts at the tile edge. Match garment width (about 72%) and the hem baseline to the flat-lays. Do not touch the collar or the label. Keep OWNER-TODO #14 for a flat-lay reshoot of the three leopard and polo pieces.
**Why:** a grid that looks like one shoot is the cheapest premium signal available.

### 4. Phone checkout: show the order before the Pay button
**Seen:** at 390 the order summary comes *after* "Pay ₹1,899". The full shop navigation also stays in the checkout header.
**Change:** at under 1024 px, put a collapsible "Order summary · ₹1,899" row at the top of the form, closed by default, showing the thumbnail and line items when open. In checkout, reduce the header to the logo plus "Back to bag". Make the desktop summary `position: sticky`. Write the discount placeholder in sentence case ("Discount code") and check its contrast.
**Why:** shoppers want to confirm what they are paying for before they pay. A reduced header also removes exits from the funnel.

### 5. Phone product-card names
**Seen:** "Leopard / Jacquard Knit / Tee" takes three lines, so prices and colour names sit at different heights within a row (Shop, Home "The edit", empty states, PDP "Also in").
**Change:** at under 480 px, put the price on its own line under the name. Clamp the name to two lines and reserve two lines on every card. Or use a short card name ("Leopard Jacquard Tee") from the data file. Keep the full name on the PDP.
**Why:** an even rhythm in the grid is half of what "calm" means on a phone.

### 6. Size the editorial tile to the row
**Seen:** floral jacquard at 1280 and 1440. The texture tile is about 1.5 times the card height, so an empty block of about 800 px sits under the lone card.
**Change:** give the tile the same height as the card's image plus text (`align-self: stretch` in a single grid row, with `object-fit: cover` on the crop). Then set the caption at 16 px on a small cream label, or under the image, not as white text on the photo. Use the same rule for leopard (3) and polos (2) at 4 columns.
**Why:** it fixed one empty space and created another.

### 7. Use the PDP's right column after the accordions
**Seen:** at 1440 the buy box ends at about 1,260 px, while the gallery runs to about 2,130 px.
**Change:** make the info column `position: sticky; top: var(--header-h)` and check it in a scroll recording. Add "Also in" thumbnails of the two other colourways, as small real packshots, inside the buy box under the swatches, so the colour choice shows the product. Lead the desktop gallery with the sharpest flat-lay when there is one. For hanger-only products, keep the hanger shot (rule 2), cleaned as in fix 3.
**Why:** colour is the main choice on this store, and the page should sell it beside the button.

### 8. Size guide: real measurements [OWNER]
**Seen:** every cell is a dash. The page is honest but cannot help anyone choose a size yet.
**Change:** the owner supplies chest, length and shoulder per size (`TODO_OWNER`, already in OWNER-TODO). Meanwhile, put the letters A/B/C on the diagram and in the table headers. Link "Size guide" on the PDP to an in-page drawer instead of a new page.
**Why:** fit is the main reason shoppers return knitwear. This cannot score above 7 without data.

### 9. Make motion provable
**Seen:** no motion cues in any still, so Motion is held at 6 everywhere.
**Change:** build the round-2 set: a hover cross-fade from packshot to the same product's texture crop (pointer: fine), a 1.04 hover zoom and a tap-to-zoom viewer on PDP crops, and 12 px fade-ups that never gate image visibility. Wrap all of it in `prefers-reduced-motion: no-preference`. Record a 10-second clip, or capture a hover-state screenshot, so the next review can judge it.
**Why:** tactility is in the brief, and it is the largest single criterion still capped.

### 10. Small polish batch
- **Footer logo:** cut it from 480 px to about 240 px, untouched. At its current size the grey on navy looks heavy and low in contrast. The logo cannot be recoloured, so make it smaller rather than louder.
- **Hero and texture-band collage:** make the crops' bottom edge meet the packshot plate (about 3 px off in both places). Use one grid with `align-items: stretch`.
- **Empty states:** show different rows. Wishlist: "New in". Bag: one of each of the four styles.
- **Our story:** add "Shop floral jacquard (5)" style links under the four packshots, as on the Collections index.
- **Bag drawer at 1440:** use a larger thumbnail (about 120 px), and show "Free shipping above ₹999" when the bag is below that amount.

## What already works and must be kept

- The palette, the Bodoni / Switzer pairing, square controls, the price inside the Add to bag button, plain accordions, honest dashes and "Photo coming soon", and short, concrete copy.
- The **Collections index**: packshot beside texture crop, alternating sides, with a count link. It is the strongest page.
- **"Texture, not noise", the swatch book and "Shop by colour"** on Home.
- The **desktop PDP gallery** as rebuilt: one packshot, then a 2 x 2 grid of real crops.
- The **bag drawer, filter sheet and phone menu**, as captured this round.
- **Checkout error copy** and the honest demo-payment notice.
- The **404** and the empty-state copy.
