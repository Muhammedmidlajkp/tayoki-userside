# 03 — Image shot list and prompts (for the Image Director, using mcp-image)

## Golden rules
1. **The garment is sacred.** For any image showing a product, pass the matching photo from `assets/products/clean/`
   (or `raw/` before cleaning) as the **reference/input image**. The output must match it: same jacquard motif shapes and
   placement, same colours, same ribbed crew neck (or 3-button polo collar), same ribbed cuffs and hem, same relaxed boxy short-sleeve fit, visible knit texture.
2. **Never generate:** back views (we don't know the back design), new colourways, logos, text, chest patches, neck labels, watermarks.
3. **Photo 09 (black & white polo, other brand's label):** do not use as a reference. Skip its shots until the owner supplies a new photo.
4. **Consistency:** first create the 3 recurring models (portrait only, plain T-shirt), get owner approval, then pass the approved
   portrait as a second reference in every shot of that model.
5. Generate at the largest size the model allows; crop in code later. Use `IMAGE_QUALITY=balanced` for tests, `quality` for finals.
6. Batches of max 6. After each batch run Image QA (checklist at the bottom). Ask the owner before batches beyond the test round.

## Global style block (append to every prompt)
> Photorealistic editorial menswear campaign photograph. Full-frame 35mm camera, 50mm lens, f/2.8, natural warm daylight,
> soft film grain, colour like Kodak Portra 400, gentle contrast, creamy highlights, deep green-tinted shadows. True-to-life
> skin texture, relaxed natural posture, no exaggerated posing. Clean, uncluttered composition with generous negative space.
> No text, no logos, no watermarks, no labels or patches on the clothing. The knitted T-shirt must exactly match the reference
> product image: same jacquard pattern and motif placement, same colours, same ribbed collar and cuffs, same relaxed boxy short-sleeve fit, visible knit texture.

## Recurring models (create first — portrait 4:5, plain ecru crew-neck tee, bone studio backdrop)
- **Model A:** South Asian man, late 20s, medium-brown skin, short wavy black hair, light stubble, lean build, about 183 cm, calm confident expression.
- **Model B:** Mediterranean man, early 30s, olive skin, short dark curly hair, clean-shaven, slim build, easy smile.
- **Model C:** Black man, late 20s, deep brown skin, close-cropped hair, neatly trimmed beard, athletic build, composed expression.

## Locations
- **L1 Lime-wash villa:** white lime-washed walls, terracotta floor, sharp palm-leaf shadows, late afternoon sun.
- **L2 Sea terrace:** terrazzo terrace, low white wall, calm sea horizon, golden hour.
- **L3 Arcade:** warm stone arched colonnade in an old coastal town, soft bounced light.
- **L4 Rooftop dusk:** city rooftop at blue hour, warm tungsten string lights, soft bokeh.
- **L5 Studio:** seamless warm bone backdrop (#E7E2D6), large soft window-style key light from the left, subtle floor shadow.

---

## Shot list

| ID | Use on site | Ratio | Model | Product ref | Location |
|---|---|---|---|---|---|
| HERO-01 | Home hero (desktop) | 16:9 | A | 05 Forest Green & Beige floral | L1 |
| HERO-01M | Home hero (mobile crop/variant) | 4:5 | A | 05 | L1 |
| HERO-02 | Alternate hero / Our Story | 16:9 | B | 03 Navy & Ivory floral | L2 |
| COLL-FLORAL | Collection tile | 4:5 | A + B | 01 Teal & Coral, 04 Cream & Sage | L3 |
| COLL-LEOPARD | Collection tile | 4:5 | C | 11 Black / Tan / Dark Brown leopard | L4 |
| COLL-POLO | Collection tile | 4:5 | A | 06 Cream & Bottle Green polo | outdoor café, morning |
| COLL-BLOCK | Collection tile | 4:5 | C | 10 Cobalt / Orange | concrete steps, midday |
| LOOK-01…06 | Lookbook scroll | 3:4 | mixed | 02, 07, 08, 01, 04, 03 | mixed L1–L4 |
| PDP-xx-M | On-model front, every SKU except 09 | 4:5 | rotate A/B/C | each SKU | L5 |
| STILL-01 | "The Knit" story | 4:5 | — | none (mood) | yarn cones still life |
| STILL-02 | Newsletter / 404 | 4:5 | — | none (mood) | folded ecru knit on travertine bench |
| OG-01 | Social share image | 1200×630 | crop of HERO-01 | — | text/logo added in code, not in image |

### Prompts

**HERO-01 (16:9)** — reference: product 05 + Model A portrait
> Model A stands leaning one shoulder against a white lime-washed wall, hands relaxed in the pockets of ecru pleated linen trousers,
> wearing the forest green and beige floral jacquard knitted T-shirt from the reference. Strong palm-leaf shadows fall across the wall
> and partly across his shoulder. He looks slightly off-camera to the right. Subject placed in the right third of the frame; the left
> 45% of the frame is calm sunlit wall for a headline. Late afternoon sun, terracotta floor visible at the bottom edge. [global style block]

**HERO-01M (4:5)** — same as HERO-01 but vertical: subject centred-right, framed from mid-thigh up, top 25% of the frame calm wall for the headline.

**HERO-02 (16:9)** — reference: product 03 + Model B
> Model B sits on a low white wall of a terrazzo terrace above a calm sea at golden hour, one leg bent, forearms resting on his knee,
> wearing the navy and ivory floral jacquard knitted T-shirt from the reference, with sand-coloured trousers. Warm rim light on his hair and shoulders, sea horizon
> softly out of focus. Subject in the left third; right side open sky and sea. [global style block]

**COLL-FLORAL (4:5)** — references: products 01 and 04 + Models A and B
> Two friends walk side by side through a warm stone arched colonnade in an old coastal town, mid-conversation, one laughing.
> Model A wears the teal and coral floral jacquard knitted T-shirt; Model B wears the cream and sage green floral jacquard knitted T-shirt,
> both from the references, with light trousers. Soft bounced light, arches receding behind them. [global style block]

**COLL-LEOPARD (4:5)** — reference: product 11 + Model C
> Model C stands at the edge of a city rooftop at blue hour, holding a short glass, wearing the black, tan and dark brown leopard jacquard
> knitted T-shirt from the reference with black tailored trousers. Warm tungsten string lights behind him blur into soft bokeh;
> cool blue sky above. Moody, evening, confident. [global style block]

**COLL-POLO (4:5)** — reference: product 06 + Model A
> Model A sits at a small round marble café table on a quiet street in the morning, espresso cup in hand, wearing the cream and bottle green
> vertically striped knitted polo from the reference, top button open, with stone-coloured trousers. Dappled morning light through trees.
> [global style block]

**COLL-BLOCK (4:5)** — reference: product 10 + Model C
> Model C sits on wide pale concrete stadium steps under bright midday sun, wearing the cobalt blue knitted T-shirt with orange shoulder
> panels from the reference and off-white trousers. Crisp graphic shadows from the steps, clear blue sky. Sporty but refined.
> [global style block]

**LOOK-01…06 (3:4)** — one product each; vary pose and location; keep the same grade.
- LOOK-01: Model B, product 02 (cream/peach/powder blue floral), L2, walking barefoot along the terrace edge.
- LOOK-02: Model A, product 07 (cream & brown leopard), L3, leaning on an arch column, looking at camera.
- LOOK-03: Model C, product 08 (forest green/olive/black leopard), inside a glass botanical greenhouse, green leaves behind.
- LOOK-04: Model A, product 01 (teal & coral floral), L1, seated on a low lime-wash bench, three-quarter view.
- LOOK-05: Model B, product 04 (cream & sage floral), market street with fruit crates, soft shade.
- LOOK-06: Model C, product 03 (navy & ivory floral), L4 rooftop, early evening.

**PDP-xx-M (4:5)** — every SKU except 09; reference: the SKU photo + model portrait
> [Model] stands facing the camera, body turned 15 degrees to the left, arms relaxed by his sides, neutral calm expression, wearing the
> knitted T-shirt from the reference with [ecru / stone / black — pick the trouser colour that lets the shirt lead] straight trousers.
> Framed from just above the head to mid-thigh; head near the top of the frame; garment centred and fully visible including both cuffs
> and the hem. Seamless warm bone backdrop (#E7E2D6), soft window-style key light from the left, subtle floor shadow. E-commerce
> catalogue consistency. [global style block]

**STILL-01 (4:5)**
> Still life of cotton yarn cones in ecru, forest green, navy, coral and tan, arranged on a natural linen cloth on a travertine table,
> soft side light, shallow depth of field, a single loose strand of yarn curling across the foreground. [global style block, without the garment sentence]

**STILL-02 (4:5)**
> A single neatly folded ecru knitted T-shirt resting on a travertine bench against a lime-washed wall, palm-leaf shadow across it,
> calm and minimal. [global style block, without the garment sentence]

### Product photo cleanup (no generation on the garment)
For each raw photo: crop to the garment, remove baked-in header text and colour labels by cropping (or by replacing **background
pixels only**), extend the background to a 4:5 canvas in `--bone`, match white balance across all photos, keep the garment pixels untouched.
If edits are done with mcp-image, instruct: *"Change only the background to a seamless warm bone colour #E7E2D6. Do not alter the garment in any way."* and then compare garment pixels with the original — reject if they differ.

### Optional later
A 6–8 second silent hero video loop (slow push-in on HERO-01) — only after the stills are approved and only if the page stays fast (poster image first, video lazy-loaded, < 3 MB, off under reduced motion and on slow connections).

---

## Image QA checklist (reject if any fails)
- [ ] Pattern, colours, collar, cuffs and fit match the reference product photo
- [ ] No text, logos, labels, chest patches or watermarks
- [ ] Hands, fingers, ears and teeth look natural; no extra limbs; trousers and shoes make sense
- [ ] Knit texture looks like knit (not printed cotton, not plastic)
- [ ] Skin looks real, not airbrushed; model matches his approved portrait
- [ ] Light and colour grade match the rest of the set
- [ ] Composition leaves space where the layout needs it (headline area, crops for mobile)
