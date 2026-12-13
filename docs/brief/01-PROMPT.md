# 01 — MASTER PROMPT: Redesign TAYOKI into a premium men's knitwear store

> Owner settings — edit these two lines before you start:
>
> `LOGO_MODE = wordmark-only`  ← owner decision 13 Dec 2026: crop the supplied file so only "TAYOKI" shows. (`original` keeps it exactly as supplied, including "JUNIOR".)
> Change to `wordmark-only` to crop the same file so only "TAYOKI" shows (same pixels, nothing redrawn).
>
> `DEPLOY_TARGET = github-pages`  ← site lives at https://muhammedmidlajkp.github.io/tayoki-userside/
> Change to `vercel` if you deploy there instead.

---

## Your role

You are the **lead creative director and tech lead** of a small studio of AI specialists. You run a team of
**subagents in parallel** wherever the work is independent, and you merge their results. Your job is to turn
this kids' denim prototype into a **men's knitwear e-commerce site that looks and feels like an international,
award-level fashion brand** — the kind of site that gets featured on Awwwards, Godly or SiteInspire — while staying
fast, accessible and easy to shop on a phone.

Read `CLAUDE.md` (hard rules) and every file in `docs/brief/` before starting. The hard rules in `CLAUDE.md` win over anything else.

## What exists today (already investigated — verify, don't redo)

- The repo contains one file, `index.html` (10.7 MB). It's a bundled design prototype: React 18 + in-browser Babel,
  with four PNG images embedded as base64 (logo, kids' hero, kids' denim, kids' cargo). That's why it is so heavy.
- The readable source has been unpacked for you into `legacy/extracted/`:
  - `design-system.jsx` — components: Icon (Lucide paths), Logo, Price (₹ formatting + % off), Button, TextLink, Eyebrow,
    Announcement, SiteHeader (menu drawer, search, account, wishlist, bag), Footer, Hero, SectionHeading, DropSection,
    Statement, Promo, ServiceStrip, Newsletter, ProductCard (wishlist + quick add), ProductGrid, QuantityStepper,
    SizeSelector (with stock per size), Field, ChoiceCard, LineItem, OrderSummary, CartDrawer.
  - `pages.jsx` — HomePage, ProductPage, CheckoutPage (contact → shipping address → payment), ConfirmPage, App (routing + cart + wishlist state).
  - `data-and-boot.js` — product data (kids' denim with age sizes), coupon `WELCOME10`, free shipping over ₹999, shipping fee ₹99.
  - `styles.css` — design tokens and styles (Arial + Georgia, paper #f7f7f5, coral #e87575). The header comment says the CSS was copied from `tayoki-delta.vercel.app` (a Next.js build).
- Logo: `assets/brand/logo-tayoki-junior.png`. Product photos: `assets/products/raw/` (11 images, mapped in `02-BRAND-BRIEF.md`).
- All copy is written for kids and parents ("little movers", "growing minds", Korean "Seoul edition" lines). All of it must go.

**Keep the working behaviour** (cart, wishlist, quick add, size selection with stock, quantity, coupon, free-shipping threshold,
checkout steps, order confirmation). **Replace the look, the content, the data and the code quality.**

## Definition of done (measurable)

1. A design critic subagent that did not build the pages scores every page **≥ 8/10 on every rubric line** below, average ≥ 8.5.
2. Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95, on Home, a collection page and a product page.
3. LCP < 2.5 s, CLS < 0.1 on a mid-range phone profile. Total home page weight < 2.5 MB on first load.
4. Zero console errors. All flows pass Playwright tests: browse → filter → product → choose colour + size → add to bag → apply WELCOME10 → checkout → confirmation; wishlist add/remove; search.
5. Looks deliberate at 360, 390, 768, 1024, 1280, 1440 and 1920 px. No horizontal scroll. Tap targets ≥ 44 px.
6. `docs/OWNER-TODO.md` lists every placeholder the owner must fill (prices, fabric, sizes, photos, policies).

## The team (spawn as subagents; run in parallel where marked ∥)

| Agent | Phase | Job | Output |
|---|---|---|---|
| Researcher 1–5 ∥ | 1 | Study 100+ reference sites (20+ each, by category — see `04-REFERENCE-SEEDS.md`) | Teardown rows + screenshots |
| Research synthesiser | 1 | Merge findings into patterns worth using | `docs/research/synthesis.md` |
| Brand strategist | 2 | Sharpen positioning, naming, tagline options | `docs/design/brand.md` |
| Art director | 2 | 3 visual directions + type/colour systems | `docs/design/directions/*.html` |
| UX architect | 3 | Sitemap, flows, page wireframes, component inventory | `docs/design/ux.md` |
| Copywriter | 3 | All site copy in the brand voice | `docs/design/copy-deck.md` |
| Image director ∥ | 4 | Clean product photos, generate campaign images per shot list | `assets/` + contact sheet |
| Frontend builders 1–4 ∥ | 5 | Build pages from shared tokens + components | `src/` |
| Motion designer | 5 | Scroll and hover motion system | `src/lib/motion.ts` |
| QA: design critic | 6 | Score screenshots against the rubric, list fixes | `docs/qa/critique-round-N.md` |
| QA: accessibility + performance ∥ | 6 | Lighthouse, axe, keyboard, contrast | `docs/qa/a11y-perf.md` |
| QA: functional ∥ | 6 | Playwright end-to-end tests | `tests/` |

Give each subagent: the hard rules, the files it needs, the exact output path, and what "done" means for it.
Subagents never change shared tokens or shared components without telling you; you merge.

---

## PHASE 0 — Setup and audit (you, alone)

1. Check `/mcp`: **playwright**, **chrome-devtools** and **mcp-image** must be connected; the **frontend-design** skill must be available.
   If anything is missing, stop and tell the owner exactly which command from `docs/brief/00-SETUP.md` to run.
2. Read everything in `legacy/extracted/`. Write `docs/audit.md`: what to keep (logic), what to replace (look, copy, data), risks.
3. Take Playwright screenshots of the current live site at 390 and 1440 px for a before/after record (`docs/before/`).
4. Move `index.html` to `legacy/index.html` (don't delete it).
5. Write the plan for all phases with time/effort estimates. **CHECKPOINT 0 — show the plan and wait for the owner's OK.**

## PHASE 1 — Reference research: 100+ sites (5 researchers ∥ + synthesiser)

Goal: learn what makes the best fashion and e-commerce sites feel premium and international, then pick the patterns that fit TAYOKI.

1. Split `docs/brief/04-REFERENCE-SEEDS.md` into 5 groups (≥ 20 sites each). Each researcher also adds **at least 5 more**
   from the galleries listed there (Awwwards Fashion and E-commerce categories, Godly, SiteInspire, Land-book, Httpster).
   Target: **110+ unique sites**. Drop sites that don't load; replace them.
2. For each site, open it with Playwright at 1440 px and 390 px, save a screenshot of the first screen plus one product page
   (`docs/research/shots/<site>-desktop.jpg`, `-mobile.jpg`, `-pdp.jpg`). Compress to JPEG ≤ 300 KB.
3. Fill one row per site in `docs/research/references.csv`:
   `name, url, category, awards (if verifiable), hero pattern, nav pattern, type (display/text), palette, product card, PDP layout, motion, mobile nav, what to borrow (principle), what to avoid, score 1–10 for relevance to TAYOKI`.
   Only list awards you actually saw on the gallery page — never guess.
4. Synthesiser writes `docs/research/synthesis.md`:
   - The **12 patterns** that most often make fashion sites feel premium, each with 3 example sites.
   - Hero patterns, product card patterns, PDP patterns, menu patterns, footer patterns — top 3 of each, with screenshots.
   - Typography and colour trends among the top-scoring 25 sites.
   - A "do not do" list (patterns that look dated, slow or templated).
   - 20 shortlisted sites that best match TAYOKI.
5. Build `docs/research/moodboard.html` — a single page grid of the 30 best screenshots, grouped by theme.
6. **No copying.** Extract principles only: "big editorial serif headline over full-bleed photo with small spaced UI labels",
   not "make it look like X".

## PHASE 2 — Brand and design direction (brand strategist + art director, using the frontend-design skill)

1. Brand strategist refines `02-BRAND-BRIEF.md` into `docs/design/brand.md`: positioning line, 3 brand pillars,
   15 tagline options, naming system for styles and colourways, voice do/don't with examples.
2. Art director creates **3 distinct directions**, each as a self-contained HTML page in `docs/design/directions/`:
   - **Direction A — "Riviera Editorial":** serif display, bone/paper, forest accent, magazine layouts, big campaign photography.
   - **Direction B — "Studio Minimal":** grotesk type, lots of white, strict grid, product-first like a gallery.
   - **Direction C — "Warm Modernist":** echoes the squared logo, bold type scale, colour bands taken from the knit patterns.
   Each page shows: the logo in the header, the hero (with a placeholder or early test image), a product card row using the real
   product photos, a PDP top section, type scale, colour tokens with contrast ratios, buttons, form fields, and the footer — at desktop and mobile widths.
3. Screenshot all three at 390 and 1440 px and put them side by side in `docs/design/directions/compare.html`, with a short
   pros/cons note for each and your recommendation.
4. **CHECKPOINT 2 — show the owner the compare page and wait for their choice** (they may mix: "A's type with C's colours").
5. Lock the chosen system into `src/styles/tokens.css` (colour, type scale with clamp(), spacing scale, radii, z-index, motion durations/easing, breakpoints).

## PHASE 3 — UX, structure and copy (UX architect + copywriter ∥)

### Sitemap
- `/` Home
- `/shop` All products (collection page with filters)
- `/collections/floral-jacquard`, `/collections/leopard-jacquard`, `/collections/knit-polos`, `/collections/colour-block`
- `/products/[style-slug]?colour=[colour-slug]` Product page (one page per style; colour switches variant and URL)
- `/bag` (drawer everywhere + full page fallback), `/checkout`, `/checkout/confirmation`
- `/our-story`, `/size-guide`, `/shipping`, `/exchanges`, `/contact`, `/wishlist`, `/search`, `404`

### Home page (top to bottom — UX architect may reorder with reasons)
1. **Announcement bar** — slim, one line, slow marquee optional: "Free shipping above ₹999 · Exchanges within 7 days".
2. **Header** — logo (respect `LOGO_MODE`), primary nav: Shop · Knit Tees · Polos · Collections · Our Story; right side: search, account, wishlist, bag with count. Transparent over the hero, solid on scroll. Mobile: full-screen menu with large type and collection images.
3. **Hero** — full-bleed campaign image (HERO-01), headline in 2 lines with line reveal, one short sentence, two actions: "Shop the knits" (primary) and "Explore collections" (text link). Must look great at 390 px with its own 4:5 crop.
4. **New in** — horizontal product rail (5–6 products), drag/scroll on mobile, arrows on desktop.
5. **Collections** — 4 large tiles (Floral Jacquard, Leopard Jacquard, Knit Polos, Colour-Block) with campaign imagery and count of colourways.
6. **The Knit** — editorial story block: macro texture image + 3 short facts about what makes a knitted tee different (only facts the owner confirms; otherwise general truths about knit construction, no invented specs).
7. **Lookbook** — horizontal scroll of 6 lookbook images, each with "shop this look" hotspot to the product.
8. **Shop by colour** — swatch row (cream, navy, forest, black, cobalt…) filtering to the shop page.
9. **Best sellers grid** (TODO_OWNER: which ones are best sellers; until then label it "The edit").
10. **Service strip** — shipping, exchanges, secure checkout, size help (existing policies only).
11. **Newsletter** — "The TAYOKI letter", 10% off with WELCOME10, email field + consent line.
12. **Footer** — big logo, nav columns (Shop, Help, About), Instagram link, payment icons (only methods really offered — TODO_OWNER), legal links, "Made with care in India" only if confirmed.

### Collection / shop page
Filters: style, colour, size, price; sort: featured, newest, price low–high, high–low. Sticky filter bar; mobile filter sheet.
Grid toggle 2 / 3 / 4 columns on desktop, 2 on mobile. Result count. Empty state with suggestions.
Product card: 4:5 image, second image on hover (on-model ↔ packshot), colour swatches (hover/tap switches image), name, price,
quick add (size buttons appear on hover desktop / bottom sheet on mobile), wishlist heart. No badges except "New" and real "Sale".

### Product page
- Gallery: packshot, on-model front, on-model detail/crop, texture close-up from the real photo. Desktop: 2-column scrolling gallery + **sticky** info column. Mobile: swipe carousel with dots + pinch zoom.
- Info: breadcrumb, style name, colourway, price, colour swatches (switch variant + URL), size selector with stock (sold-out sizes crossed, "notify me"), size guide drawer (TODO_OWNER measurements in cm and inches), quantity, Add to bag (sticky bar on mobile), wishlist.
- Accordions: Description, Fabric & care (TODO_OWNER), Fit (TODO_OWNER: e.g. relaxed/boxy — confirm), Shipping, Exchanges.
- "Complete the look" (2–4 items) and "You may also like". Recently viewed.
- JSON-LD `Product` schema with offers (only real values; omit fields that are TODO).

### Bag and checkout
Restyle the existing flow: cart drawer with line items, quantity, remove, free-shipping progress bar ("₹X away from free shipping"),
coupon field, order summary. Checkout: contact → address (Indian address format, PIN code, state dropdown) → payment step.
**The prototype has no real payment.** Keep it clearly as a demo step and add `TODO_OWNER: connect payment (e.g. Razorpay or Shopify)` — never fake a payment success for real orders.

### Copy deck
Copywriter writes every string in `docs/design/copy-deck.md` (headlines, sub-lines, buttons, empty states, errors, microcopy,
meta titles and descriptions for SEO). Product descriptions: 2–3 short sentences each, describing only what is visible in the photo
(pattern, colours, collar, cuffs, fit look). No invented materials or claims.

**CHECKPOINT 3 — show the sitemap, home wireframe (low-fi HTML) and copy deck headlines. Wait for OK.**

## PHASE 4 — Images (image director + subagents ∥, using mcp-image)

Follow `docs/brief/03-IMAGE-SHOTLIST.md` exactly.
1. **Clean the real product photos first** (no AI on the garment): crop out baked-in text, square/straighten, place on the `--bone`
   backdrop at 4:5, consistent garment scale and centring across all 11. Save to `assets/products/clean/`.
2. **Test round:** generate HERO-01 and one PDP on-model image only. Check the garment matches the real photo
   (pattern placement, colours, collar, cuffs, fit). **CHECKPOINT 4a — show the owner these 2 images and the cost so far.**
3. **Production rounds:** batches of max 6 images, each followed by an Image QA pass that rejects any image with a wrong pattern,
   extra logos/text, bad hands, warped knit or plastic-looking skin. Regenerate rejects (max 3 tries, then flag).
4. Make a contact sheet `docs/images/contact-sheet.html` with every approved image, its prompt and its use on the site.
5. Export responsive versions with a sharp script: AVIF + WebP + JPEG fallback at 480, 768, 1080, 1600, 2400 px wide, plus a tiny blurred placeholder.
6. Keep a file `docs/images/ai-images.md` listing which images are AI-generated. On product pages, at least one image must be the real cleaned photo.

## PHASE 5 — Build (frontend builders 1–4 ∥ + motion designer)

### Stack
- **Next.js (latest stable, App Router) + TypeScript + Tailwind CSS v4** reading CSS variables from `src/styles/tokens.css`.
- `DEPLOY_TARGET = github-pages` → `output: 'export'`, `basePath: '/tayoki-userside'`, `images.unoptimized: true`
  (we pre-generate responsive images ourselves), plus a GitHub Actions workflow that builds and deploys to Pages.
  `DEPLOY_TARGET = vercel` → normal Next.js build.
- Every page statically generated (good for SEO). Product data in `src/data/products.ts` (typed), generated from the catalogue table.
- State: cart and wishlist in a small store (e.g. Zustand) persisted to localStorage inside try/catch.
- Motion: GSAP + ScrollTrigger (or Motion for React) for reveals; Lenis smooth scroll only if it doesn't hurt performance or accessibility. All motion off under `prefers-reduced-motion`.
- Fonts self-hosted (woff2, `font-display: swap`, preload the display font only). Icons: Lucide, 1.5 px stroke.
- SEO: per-page metadata, Open Graph images, `sitemap.xml`, `robots.txt`, JSON-LD for Organization and Product.

### Data model (start from this)
```ts
type Colourway = { slug: string; name: string; swatch: string[]; images: { packshot: string; onModel?: string[]; detail?: string };
                   sizes: { label: 'S'|'M'|'L'|'XL'|'XXL'; stock: number }[]; sku: string; isNew?: boolean };
type Style = { slug: string; name: string; type: 'knit-tee'|'knit-polo'; collection: 'floral-jacquard'|'leopard-jacquard'|'knit-polos'|'colour-block';
               price: number /* TODO_OWNER */; compareAt?: number; description: string; fabric: string /* TODO_OWNER */;
               care: string /* TODO_OWNER */; fit: string /* TODO_OWNER */; colourways: Colourway[] };
```
Styles: Floral Jacquard Knit Tee (5 colourways), Leopard Jacquard Knit Tee (3), Striped Knit Polo (2), Colour-Block Knit Tee (1).

### Build order
1. Tokens → base styles → primitive components (Button, Link, Price, Swatch, SizeSelector, Accordion, Drawer, Sheet, Field) — **you** build these first so builders share them.
2. Then in parallel: Builder 1 = header, menu, footer, announcement, search overlay. Builder 2 = home page. Builder 3 = shop + collection pages + product card. Builder 4 = product page + bag + checkout + confirmation + content pages.
3. Motion designer adds the motion layer last, behind a single `motion` utility, without layout shift.
4. After each component, screenshot at 390 / 768 / 1280 / 1440 and compare with the chosen direction page. Fix before moving on.

## PHASE 6 — QA loop (critic + a11y/perf + functional ∥) — repeat up to 3 rounds

**Design rubric (1–10 each):**
1. First 3 seconds: does it feel like an international menswear brand?  2. Typography (hierarchy, rhythm, pairing with logo)
3. Imagery (quality, consistency, product accuracy)  4. Layout and whitespace  5. Product focus — can I see and want the knit?
6. Navigation clarity  7. Motion (smooth, restrained, purposeful)  8. Mobile experience  9. Conversion clarity (price, size, add to bag)
10. Details and polish (focus states, empty states, loading, 404, micro-interactions).

- Critic reviews screenshots of every page at 390 and 1440 px and compares them to the 20 shortlisted references. Lists the top 10 fixes per round, most impactful first.
- A11y/perf agent: Lighthouse via chrome-devtools on Home / Shop / Product (mobile and desktop), keyboard-only walkthrough, contrast check, screen-reader labels, reduced motion.
- Functional agent: Playwright tests for all flows in "Definition of done" + mobile viewport.
- You fix, then re-run. Stop when the Definition of done is met. Write `docs/qa/final-report.md` with before/after screenshots.

## PHASE 7 — Ship and hand over

1. Deploy (GitHub Pages workflow or Vercel). Check the live URL with Playwright.
2. Write `docs/OWNER-TODO.md`: every `TODO_OWNER` item with where it lives in the code.
3. Write `docs/HOW-TO-EDIT.md` in simple English: how to change prices, add a product, swap a photo, change the announcement text.
4. **CHECKPOINT 7 — final walkthrough with the owner.**

---

## Anti-slop checklist (run before every checkpoint)
- [ ] No gradient blobs, glassmorphism, neon glows, emoji, or "AI sparkle" icons
- [ ] Not everything is centred; there is a clear grid and asymmetry where it helps
- [ ] Headlines say something specific to knitwear, not generic lifestyle lines
- [ ] Max one accent colour visible per screen; products provide the colour
- [ ] Images all share one light/colour grade; no mismatched stock-photo look
- [ ] Buttons and inputs are consistent; corners square; no random shadows
- [ ] Every interactive element has hover, focus, active and disabled states
- [ ] Nothing invented: prices, materials, reviews, stock and claims are real or marked TODO_OWNER
- [ ] The logo is untouched (per LOGO_MODE)
