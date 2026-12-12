# 02 — Brand brief: TAYOKI men's knitwear

> Starting point for the Brand Strategist and Art Director agents. They may refine it in Phase 2,
> but any change to the facts in the **Product catalogue** section needs the owner's approval.

## 1. The shift

| | Before (today) | After (target) |
|---|---|---|
| Customer | Parents buying kids' denim, ages 2–14 | Men 22–40 who care how things look and feel |
| Product | Baggy denim, cargos | Knitted T-shirts and knit polos: jacquard florals, leopard jacquards, stripes, colour-block |
| Tagline | "Small fit. Big attitude." | New men's line (see section 5) |
| Feel | Playful kids' streetwear, Korean "Seoul edition" | Calm, confident, tactile, international — a menswear label you'd find next to COS, Arket or Our Legacy |
| Sizes | 2–3Y … 13–14Y | S, M, L, XL, XXL (TODO_OWNER: confirm range and measurements) |

## 2. Positioning (working draft)

**TAYOKI makes knitted T-shirts for warm days and easy evenings — textured, pattern-led pieces that look
considered without trying too hard.**

- **For:** men who are bored of plain cotton tees and loud logo prints, and want one interesting piece that carries the outfit.
- **Where they wear it:** weekend lunches, holidays, beach towns, dinners, travel, casual Fridays.
- **Why TAYOKI:** the knit itself is the design — jacquard patterns, ribbed trims, a relaxed boxy cut.
- **Where they find us:** Instagram, WhatsApp, word of mouth; they judge us in the first 3 seconds on a phone.

## 3. Personality

| We are | We are not |
|---|---|
| Confident, quiet | Loud, hype, "drop culture" shouting |
| Warm, sun-washed | Cold tech-minimal |
| Tactile — we talk about texture, weight, air | Vague — "premium quality guaranteed" |
| International, with Indian warmth | Generic global template |
| Grown-up | Kiddish, cute, emoji |

## 4. Visual identity starting points

### Logo
- File: `assets/brand/logo-tayoki-junior.png` (1685 × 374 px, transparent PNG, mid-grey **#8B8A8A**).
- It is a wide, squared, geometric wordmark. All type choices must sit comfortably beside it.
- The file includes the word **"JUNIOR"** under TAYOKI. See `LOGO_MODE` in `01-PROMPT.md`.
- Mid-grey has low contrast on light cream (about 3.2:1). Place it on a background where it reads clearly
  (darker header, or generous clear space) instead of changing the logo.

### Colour (derived from the product range — refine in Phase 2, keep it this restrained)
| Token | Hex | Use |
|---|---|---|
| `--paper` | #F3F0E8 | Page background (warm off-white, like undyed cotton) |
| `--bone` | #E7E2D6 | Image backdrops, cards, section bands |
| `--ink` | #121212 | Primary text, primary buttons |
| `--graphite` | #4A4A46 | Secondary text (passes AA on paper) |
| `--stone` | #8A877F | Hairlines, disabled, large text only |
| `--forest` | #1E3A2F | Brand accent: dark sections, hover, selected states |
| `--navy` | #1B2438 | Alternate dark section |
| `--coral` | #D9614A | Tiny accent only (sale tag, one highlight per screen). Never large areas |

Every pair used for text must pass WCAG AA. Products bring the colour — the UI stays quiet.

### Typography
Pick one pairing in Phase 2 after comparing screenshots side by side. All are free for commercial use and must be self-hosted.
- **A — Editorial luxury:** Bodoni Moda (display) + Switzer (text/UI)
- **B — Warm classic:** Libre Caslon Display (display) + General Sans (text/UI)
- **C — Modern grotesk:** Clash Grotesk (display) + Satoshi (text/UI) — echoes the squared logo
- Not allowed as primary fonts: Inter, Roboto, Arial, Poppins, Montserrat, Playfair Display.
- Large display sizes (clamp up to ~140 px on desktop), tight tracking on display, small spaced uppercase labels (11–12 px, +0.12em).

### Shape, space, motion
- Square corners (0–2 px radius). Hairline 1 px rules. No drop shadows.
- 12-column grid, wide gutters, lots of air. Full-bleed imagery alternating with tight product grids.
- Product images always **4:5**. Campaign images 16:9 (desktop hero), 4:5 or 3:4 elsewhere.
- Motion: slow, smooth, purposeful (300–900 ms, ease `cubic-bezier(0.22,1,0.36,1)`): image clip reveals,
  line-by-line headline reveals, hover image swap on product cards, sticky product info. Everything off with `prefers-reduced-motion`.

### Photography direction
"Warm-weather modernism": lime-washed walls, terrazzo, travertine, arches, sea light, palm-leaf shadows,
golden hour; studio shots on a warm bone backdrop. Natural, unretouched-looking men aged 22–40, mixed
backgrounds with South Asian representation. Kodak Portra-like warmth. Full shot list: `03-IMAGE-SHOTLIST.md`.

## 5. Copy

**Voice rules:** short sentences. Sensory words (texture, air, weight, drape). No "elevate", "unleash",
"game-changer", "must-have", "premium quality guaranteed". No emojis. Sentence case for headlines.

**Tagline candidates** (Copywriter agent proposes 10 more, owner picks):
- Knit for warm days.
- Texture, not noise.
- The T-shirt, re-knit.
- Made to be noticed quietly.

**Keep from the current site** (already the owner's policies — reuse as they are):
- Free shipping on orders above ₹999 (config value; owner may raise it).
- Dispatched in 1–2 working days, delivered across India in 3–7 days.
- Exchanges within 7 days of delivery.
- Welcome code `WELCOME10` for 10% off the first order.
- Footer line "Made with care in India" — TODO_OWNER: confirm it is true before keeping it.

## 6. Product catalogue (source of truth for data)

Photos are in `assets/products/raw/`. Group by **style** with colour **variants**.

| # | Style | Colourway (display name) | Type | Photo file |
|---|---|---|---|---|
| 01 | Floral Jacquard Knit Tee | Teal & Coral (cream base) | Crew-neck knit tee | 01-floral-jacquard-tee-teal-coral.jpg |
| 02 | Floral Jacquard Knit Tee | Cream / Peach / Powder Blue | Crew-neck knit tee | 02-floral-jacquard-tee-cream-peach-powder-blue.jpg |
| 03 | Floral Jacquard Knit Tee | Navy & Ivory | Crew-neck knit tee | 03-floral-jacquard-tee-navy-ivory.jpg |
| 04 | Floral Jacquard Knit Tee | Cream & Sage Green | Crew-neck knit tee | 04-floral-jacquard-tee-cream-sage-green.jpg |
| 05 | Floral Jacquard Knit Tee | Forest Green & Beige | Crew-neck knit tee | 05-floral-jacquard-tee-forest-green-beige.jpg |
| 06 | Striped Knit Polo | Cream & Bottle Green | 3-button knit polo | 06-striped-knit-polo-cream-bottle-green.jpg |
| 07 | Leopard Jacquard Knit Tee | Cream & Brown | Crew-neck knit tee | 07-leopard-jacquard-tee-cream-brown.jpg |
| 08 | Leopard Jacquard Knit Tee | Forest Green / Olive / Black | Crew-neck knit tee | 08-leopard-jacquard-tee-forest-olive-black.jpg |
| 09 | Striped Knit Polo | Black & White | 3-button knit polo | 09-striped-knit-polo-black-white.jpg ⚠️ |
| 10 | Colour-Block Knit Tee | Cobalt Blue / Orange | Crew-neck knit tee | 10-colour-block-knit-tee-cobalt-orange.jpg |
| 11 | Leopard Jacquard Knit Tee | Black / Tan / Dark Brown | Crew-neck knit tee | 11-leopard-jacquard-tee-black-tan-brown.jpg |

**Notes on the photos**
- Photos 01–05 and 10 have text baked in ("WEIGHTS IN GRAMS — KNITTED T-SHIRT" header and a colour label at the bottom). For the site, crop to the garment and rebuild a clean backdrop — never paint over the garment itself.
- Photos 07, 08 and 11 are on a hanger in a shop (08 and 11 also have a colour label baked in at the bottom), and 08 and 11 show "WEIGHTS IN GRAMS" chest patches. TODO_OWNER: what is the relationship between TAYOKI and the "Weights in Grams" label? (Our label / supplier / sub-line?) Product names on the site use TAYOKI style names until confirmed.
- ⚠️ Photo 09 shows a **"FASHIONWE"** neck label — another brand. Do not use this photo on the live site. Owner to supply their own photo of the polo they stock. Until then, show the product with a "Photo coming soon" placeholder (not an AI fake).
- Photos are about 1200 px wide. They work for product cards; for large zoom, the owner should supply higher-resolution photos (TODO_OWNER).
- Back views, fabric composition, weight, care instructions, prices and size measurements are **unknown** → `TODO_OWNER` placeholders.

**Suggested placeholder prices** (clearly marked `TODO_OWNER` in data, shown so layouts look real in preview):
Floral jacquard ₹1,899 · Leopard jacquard ₹1,999 · Striped knit polo ₹2,199 · Colour-block ₹1,699.
