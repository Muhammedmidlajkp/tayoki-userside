# TAYOKI reference research: synthesis

Reference sites are for principles only. Nothing here suggests copying any site's code, text, images, logos or exact layouts. Every "TAYOKI applies it" line is a design principle to re-express in our own layout, type and photography.

## 1. Method and counts

- Candidates listed: 174 sites in `references.csv`, in five groups: contemporary menswear, knit/resort/luxury, premium streetwear and DTC, retailers and Indian brands, award-recognised.
- Captured and usable: 108 rows with status "ok" (36 contemporary menswear, 22 retailers and Indian brands, 20 premium streetwear and DTC, 17 knit/resort/luxury, 12 award-recognised, 1 with no group). Each has desktop and mobile shots and, where a product link was found, a product-page shot. All findings below use only these 108.
- Dropped: 66 rows with status "dropped". They have no capture notes in the CSV (every analysis field is empty), so they could not be assessed. The CSV does not record why each failed; likely causes are blocked or failed loads, but that was not verified.
- Awards: no award was verified in this pass, so `awards_seen` is empty for all 174 rows. The "award-recognised" group is a list of candidates, not confirmed winners.
- Limits: the shots are first-view captures taken in December, so many show Christmas gift content, newsletter pop-ups and cookie bars. Motion could not be judged from stills. Many mobile menus were never opened, and footers were rarely captured; the footer section below is therefore thin and says so.
- Review: I looked at 26 screenshots by eye, covering the top-ranked sites (relevance 7-10, desktop plus a product page and a mobile view). The rest of the findings come from the CSV text fields written during capture.

## 2. Twelve patterns that make fashion sites feel premium

1. **Warm off-white ground instead of pure white.** Cream and bone grounds (#fcfbf8 to #f0efe8) make cloth look softer. Seen on Drake's, Faherty, Lemaire, John Smedley. TAYOKI: page ground #F3F0E8 family, ink #121212, no pure-white slabs.
2. **Product on a quiet tinted plate.** Flat-lay garments centred on a pale warm or grey tile, name left, price right. Orlebar Brown, Kestin, Les Deux, Ami Paris. TAYOKI: every card uses one plate tone so the jacquard pattern is the only colour on the tile.
3. **Texture close-up as a standard photo.** A stitch or fabric macro sits beside the full garment. Orlebar Brown, Country of Origin, Frescobol Carioca, Outerknown. TAYOKI: a real crop of each pattern (floral, leopard, stripe, colour-block) is image two on every product page, cropped from the supplied photos only.
4. **Colourways shown on the card.** Small swatch rows or dots, sometimes with a count. Kestin, Colorful Standard, John Smedley, Peregrine. TAYOKI: 11 colourways across 4 styles read as depth through swatches, with no extra click.
5. **Restrained header.** Small text links at left, centred wordmark, three icons at right, no mega-menu for a small range. Sunspel, Bode, Les Deux, Kestin. TAYOKI: 4 to 5 links, the logo untouched with clear space.
6. **One type voice, or one serif plus one sans.** A single sans at one small size (Totême, Lemaire) or a serif for names and titles over a sans for UI (Sunspel, Drake's, Les Deux). TAYOKI: one serif for headings, one sans for UI and body, defined in tokens.
7. **Photography does the work; captions are tiny.** A two-line label and one underlined link over a full-bleed image. Percival, Ami Paris, Norse Projects, Margaret Howell. TAYOKI: hero text stays small and sits on a calm area of the picture.
8. **Square, plain controls.** Rectangular buttons, underlined text links, hairline outlines, no pills. Bode, Sunspel, Les Deux, Kotn. TAYOKI: square corners, one solid black primary button, one text-link secondary.
9. **A colour story taken from a real object.** A season's palette explained through a macro photo and one paragraph. Norse Projects, Norse Store, Country of Origin. TAYOKI: describe the 11 colourways by what they are, using our own photos and no invented provenance.
10. **Buy-box facts that are short and scannable.** Fit label on the card, accordions for fabric, size and returns, struck-through unavailable sizes, price inside the add button. Kotn, Buck Mason, Sunspel, Reigning Champ. TAYOKI: accordions, with fabric and composition showing `TODO_OWNER:` until the owner supplies them.
11. **Editorial rhythm in the layout.** Split two-up panels, a tall portrait beside a macro, a text-only column against a photo grid. Oliver Spencer, Drake's, Percival, Margaret Howell. TAYOKI: alternate full-bleed, two-up and text-plus-photo bands down the home page.
12. **A short story of people or place.** One honest paragraph in place of badges. Inis Meain, Bode, Nicobar. TAYOKI: a short brand note from the owner's real facts only; empty until `TODO_OWNER:` is filled.

## 3. Top three patterns per area

**Hero**
1. One full-bleed or split two-panel photo with a small caption and a single underlined link (Drake's, Norse Projects, Frescobol Carioca).
2. A knit or fabric macro as the hero image, so texture leads (Country of Origin, Lemaire, Orlebar Brown).
3. Two portrait panels side by side, one full-length and one close crop (Percival, Oliver Spencer, A.P.C.).

**Product card**
1. Flat-lay on a warm plate, name left and price right on one baseline (Orlebar Brown, Les Deux, Ami Paris).
2. Swatch row under the name, with an overflow count (Kestin, Orlebar Brown, Colorful Standard).
3. A short fit or fabric line below the price, with no badges or ratings on the card (John Smedley, Les Deux, Frescobol Carioca).

**Product page**
1. A two-column image grid including a stitch close-up, with the buy box in a narrow sticky column (Orlebar Brown, Les Deux, Frescobol Carioca).
2. Colourways as thumbnails of the actual knit, then square size boxes with sold-out sizes struck through (Orlebar Brown, Sunspel, Frescobol Carioca).
3. One solid Add to Bag, a plain fit scale, and three collapsed accordions (Kotn, Buck Mason, Folk).

**Mobile menu and header**
1. Hamburger and search left, wordmark centre, account and bag right (Sunspel, Kestin, Les Deux, Bode).
2. A second row of the few top categories under the header, so primary navigation needs no drawer (Nicobar, Casablanca).
3. A compact icon bar with hairline cells, or a pinned bottom tab bar, for thumb reach (Acne Studios, Percival). The CSV recorded few opened mobile menus, so this needs prototype testing.

**Footer** (weakest evidence; footers were captured on only a handful of sites)
1. On mobile the footer collapses to full-width chevron rows (The Row).
2. Newsletter as an inline field in the footer or a slim strip, never a first-load pop-up (Byredo, Bode).
3. Short and text-only; avoid payment-logo strips and long runs of social links (The Souled Store and Mango are the counter-examples).

## 4. Type trends

- Sans dominates: about 137 sans mentions against 47 serif in the `fonts` fields (headings and body counted separately). Neutral grotesques and Helvetica-like faces (Toteme Sans, Helvetica Neue, Neue Haas, Geist) are the default for UI.
- A serif for names or titles over a sans for UI is the premium pairing: Sunspel (serif titles, grotesque body), Drake's (Caslon serif, humanist sans), Les Deux (Baskerville-style serif, Garnett sans), Faherty (Cheltenham, Sohne).
- Tracked small caps for nav and labels: Margaret Howell, De Bonne Facture, Bode, Acne-style labels.
- A single small size throughout (Totême, about 16px) and light weights (Faherty, Filippa K) read as calm.
- Seen but wrong for us: monospace display (Outerknown, Drop Edition), condensed all-caps headlines (Reigning Champ, Mack Weldon, Buck Mason) and script overlays (Les Deux, Kestin), all of which read sporty or seasonal.

## 5. Colour trends

- Warm off-white grounds with a slightly deeper tile for products: #e5e2dc (Sunspel), #f1efe9 (Les Deux), #f0efe8 (John Smedley), #f5f4ef (Frescobol Carioca), #faf8f3 (Orlebar Brown).
- Black or near-black for text and the primary button is nearly universal (#111 to #131313).
- Earth and heritage accents drawn from the knits: mustard, rust, forest green, slate blue (Norse Projects, Country of Origin, Outerknown, Margaret Howell).
- Deep green as a single brand accent: Drake's #005229, Les Deux #1d4a3a, Inis Meain #0f2a1f.
- Loud red, purple and saturated cobalt appear mostly in promo bars and third-party buttons (Orlebar Brown's Shop Pay, Folk, The Souled Store); we do not copy them.

## 6. Do-not-do list (from the "avoid" fields)

1. First-load newsletter or discount modals that cover the hero (flagged on about 20 sites, including Kestin, Norse Store, A.P.C., Studio Nicholson, Howlin).
2. Stacked overlays (cookie bar plus modal plus loyalty or chat button) on first view (De Bonne Facture, Howlin, Inis Meain).
3. Text on busy photographs or dimmed greyscale heroes with weak contrast (flagged on about 18 sites, including Drake's, Filippa K, Nicobar, Oliver Spencer). Use live text on a calm area.
4. Pill buttons and rounded cards (about 18 mentions, including Casablanca, Peregrine, Colorful Standard).
5. Sale-led, discount-led or gift-season heroes (Andamen, Mack Weldon, Outerknown, Rowing Blazers).
6. "N left" stock counts, countdown timers and similar fake scarcity (Percival, Peregrine).
7. Floating chat, assistant and WhatsApp widgets over content (Orlebar Brown, Faherty, Frescobol Carioca, Nicobar).
8. Generic icon-tile feature rows with line icons (Colorful Standard, Andamen).
9. Hero copy baked into the image, which cannot be translated or read by screen readers (Country of Origin).
10. Blank or placeholder hero while media loads, which hurts LCP (Buck Mason, Drop Edition, Folk).
11. Blocking region pickers and unrelated currency bars, such as a USD free-shipping bar on an INR store (John Smedley, Frescobol Carioca).
12. Outlined "Choose size" buttons that look disabled (Norse Projects) and a mix of script, serif and sans in one hero (Les Deux).

## 7. Shortlist: 20 sites (ranked by relevance, then CSV order)

| # | Site | Group | Relevance | Why it is on the list |
|---|---|---|---|---|
| 1 | Orlebar Brown | Knit, resort and luxury | 10 | Use a stitch macro as a standard product photo and show each knit pattern as its own thumbnail swatch for colourways |
| 2 | Sunspel | Contemporary menswear | 10 | Show a flat front image plus a close fabric crop and back view as thumbnails |
| 3 | Drake's | Contemporary menswear | 9 | Use a fabric close-up as one of the standard product photos and a single solid brand-colour Add to bag on a cream page |
| 4 | John Smedley | Knit, resort and luxury | 9 | Label the fit on the card and show a swatch bar with a colour count so many colourways stay compact |
| 5 | Kestin | Contemporary menswear | 9 | Show every colourway as a row of small swatches under each knit card, with flat-lay photos on a pale warm tile, which maps directly to our 11 colourways |
| 6 | Les Deux | Contemporary menswear | 9 | Pair a serif product name with a small sans fit line and sell texture with a tight close-up crop of the knit beside the flat lay and full-length model, with colour ... |
| 7 | Margaret Howell | Contemporary menswear | 9 | A left-hand text-only nav column with wide letterspacing and a calm photo grid with plain caption labels gives a quiet, editorial store feel |
| 8 | Norse Projects | Contemporary menswear | 9 | Draw the season colour from a natural object photographed macro, and write a short paragraph explaining where the palette came from beside a single folded-knit photo |
| 9 | Bode | Contemporary menswear | 8 | Let the product page lead with a short human story and a plain fibre/origin/care list to the left of one big garment photo, with the buy controls in a quiet narrow column |
| 10 | Country of Origin (Origin Knitwear) | Knit, resort and luxury | 8 | Top-down close photograph of neckline, rib and cable stitch in four colours lets knit texture sell the product without a model |
| 11 | De Bonne Facture | Contemporary menswear | 8 | Pair a tracked-caps sans for UI with a book-like serif for descriptive copy on an off-white ground |
| 12 | Filippa K | Knit, resort and luxury | 8 | Let knit texture carry the page: a rust jumper and cream sweater photographed in daylight near-windows make the yarn the colour story, with only two text links per tile |
| 13 | Frescobol Carioca | Knit, resort and luxury | 8 | Pair a full-product image with a macro detail crop side by side so texture is visible without zooming, and give each card a short fit and fabric line |
| 14 | Kotn | Contemporary menswear | 8 | Add-to-bag button that includes the price, three plain accordions (Fabric & Care, Size & Fit, Shipping) and a model-height caption keep the buy box calm and informative |
| 15 | Norse Store | Premium streetwear and DTC | 8 | Take the colour palette of a knit story from a natural object photographed close up, then place one folded garment photo beside a short paragraph about softness and ... |
| 16 | Outerknown | Contemporary menswear | 8 | Interleaving macro fabric crops between model shots on the product page proves texture |
| 17 | Percival | Contemporary menswear | 8 | Let editorial photography do the work with minimal overlay labels, and keep composition and fit as separate accordions on the PDP |
| 18 | Reigning Champ | Premium streetwear and DTC | 8 | Put the price inside the Add to Bag button, show colour swatches as small photo thumbnails with the colour name above, and hide details in plus accordions |
| 19 | Ami Paris | Contemporary menswear | 7 | Use a flat-lay on neutral grey as the card default, with name and price on one baseline row, so the knit pattern is the only colour on the tile |
| 20 | Andamen | Retailers and Indian brands | 7 | Show a close fabric macro as one of the first four PDP images so texture is read before size selection |

Reasons are the first line of each site's "borrow" note in the CSV, shortened. Full notes are in `references.csv`; thirty desktop shots are in `moodboard.html`.

## 8. What this means for TAYOKI

- Lead with the real jacquard knit: macro crops and flat-lays from `assets/products/raw/` on a warm plate, as seen on Orlebar Brown, Kestin and Country of Origin.
- Show all 11 colourways as swatches; never show a pattern or back view we do not have.
- Keep chrome quiet: square buttons, no first-load pop-ups, no fake urgency, no emoji, and live-text captions.
- Keep prices as `TODO_OWNER:` until supplied; show ₹ INR once they exist.
