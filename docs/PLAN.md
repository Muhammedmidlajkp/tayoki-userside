# TAYOKI redesign — plan

Kids' denim prototype → premium men's knitwear store.
Source of truth: the owner's prompt (13 Dec 2026), then `CLAUDE.md` and `docs/brief/*`. The hard rules always apply.
Settings: `LOGO_MODE = original` · `DEPLOY_TARGET = github-pages` (`/tayoki-userside`) · INR, India first.

Estimates are working time in this tool, not calendar time. Agent counts follow the brief. Image costs are rough. Check Google's current Gemini image pricing; set a budget cap in Google Cloud.

---

## Team

| Agent | Phases | Works on |
|---|---|---|
| **Lead (me)** | all | Plan, tokens and primitives, reviews, merges, checkpoints, `docs/PROGRESS.md` |
| Researcher ×5 | 1 | One reference group each (≥ 22 sites + ≥ 5 gallery sites) |
| Synthesiser | 1 | `synthesis.md`, `moodboard.html` |
| Brand strategist + art director | 2 | 3 design directions, compare page |
| UX architect | 3 | Sitemap, flows, wireframes, page specs |
| Copywriter | 3 | Copy deck, taglines, SEO strings |
| Image director + image agents ×2–3 | 4 | Photo cleaning, models, campaign and on-model shots, Image QA, exports |
| Builder ×4 | 5 | Shell; home; shop; product, bag, checkout and content |
| Motion designer | 5 | Motion layer, reduced-motion fallbacks |
| Critic (never a builder) | 6 | Scores and top-10 fixes per round |
| A11y/perf agent | 6 | Lighthouse, keyboard, contrast, reduced motion |
| Functional agent | 6 | Playwright end-to-end tests |

Parallel work is split so no two agents write the same files.

---

## Phase 0 — Audit and plan ✅ (this phase)
Tools checked, before screenshots, legacy moved, `docs/audit.md`, this plan. → **CHECKPOINT 0**

## Phase 1 — Research 110+ sites · ~2–3 h · 6 agents
- 5 researchers in parallel, one group each from `docs/brief/04-REFERENCE-SEEDS.md`, plus ≥ 5 gallery sites each.
- Per site: Playwright shots at 1440, 390 and one product page (JPEG ≤ 300 KB) → `docs/research/shots/`; one CSV row → `docs/research/references.csv`.
- Sites that block automated browsers or show bot checks are **dropped, not bypassed**, and replaced from the galleries. Awards are recorded only if seen on the gallery page.
- Each researcher writes its own CSV part (`references-g1.csv` …); the synthesiser merges them, so there are no write clashes.
- Synthesiser → `docs/research/synthesis.md` (12 patterns, top-3 hero/card/PDP/menu/footer patterns, type and colour trends, do-not-do list, 20-site shortlist) and `docs/research/moodboard.html` (30 shots).
- About 330 screenshots at ≤ 300 KB ≈ up to 100 MB in `docs/research/shots/`. Keep this folder out of the deploy, and probably out of git (question 6).

## Phase 2 — Three directions · ~1.5 h · 2 agents + me
- A "Riviera Editorial" (Bodoni Moda + Switzer) · B "Studio Minimal" (Libre Caslon Display + General Sans) · C "Warm Modernist" (Clash Grotesk + Satoshi). Fonts self-hosted (Fontshare / Google Fonts OFL files).
- Each: header with logo, hero, card row with real photos, PDP top, type scale, tokens with **measured** contrast ratios, buttons, inputs, footer; desktop and 390 px.
- `docs/design/directions/compare.html` with pros, cons and a recommendation. → **CHECKPOINT 2** → lock `src/styles/tokens.css`.

## Phase 3 — UX and copy · ~1.5 h · 2 agents in parallel
- UX architect: sitemap (as in the brief), page specs for home/shop/PDP/bag/checkout, low-fi home wireframe (HTML).
- Copywriter: `docs/design/copy-deck.md`, with every string, SEO titles and descriptions, 15+ taglines, and product descriptions that describe only what's visible.
- → **CHECKPOINT 3**

## Phase 4 — Images · ~3–4 h · image director + 2–3 agents · **runs in a fresh session (mcp-image)**

| Step | Images | Approval |
|---|---|---|
| a) Clean 11 real photos (crop, bone 4:5, white balance; garment pixels untouched, checked by pixel diff) | 0 AI if done locally (crop + background mask); up to 3 AI edits for 07/08/11 shop backgrounds | — |
| Test round: HERO-01 + one PDP shot | 2 | **CHECKPOINT 4a**, with cost so far |
| b) Models A, B, C portraits | 3 | Your approval of faces |
| c) HERO-01, HERO-01M, HERO-02 | 3 | batch |
| Collection tiles ×4 | 4 | batch |
| Lookbook ×6 | 6 | batch |
| On-model PDP shots (10 colourways; not 09) | 10 | 2 batches |
| Mood stills ×2 | 2 | batch |
| **Total** | **~30 + retries (max 3 per shot)** | ask before every batch > 6 |

- Rough cost: about 30–60 generations. At Nano Banana Pro prices that's roughly **US$5–15**; test with `balanced`, finals with `quality`. I'll report actual spend at 4a.
- Exports with `sharp`: AVIF/WebP/JPEG at 480/768/1080/1600/2400 plus blur placeholder. Contact sheet and `docs/images/ai-images.md`.

## Phase 5 — Build · ~5–7 h · 4 builders + motion + me
- Stack: Next.js (latest stable, App Router) + TypeScript + Tailwind v4 on `tokens.css`; `output: 'export'`, `basePath: '/tayoki-userside'`, `images.unoptimized` (we ship our own responsive sets); Zustand (persist in try/catch); GSAP ScrollTrigger or Motion; self-hosted woff2; Lucide 1.5 px.
- Data: `src/data/products.ts` (4 styles, 11 colourways, sizes S–XXL; prices, stock and fabric marked TODO_OWNER).
- Order: I build tokens and primitives (Button, Price, Swatch, SizeSelector, Accordion, Drawer, Sheet, Field) → builders in parallel, each owning separate folders:
  - B1: `components/layout/*`, search
  - B2: `app/page.tsx`, `components/home/*`
  - B3: `app/shop`, `app/collections`, `components/product-card/*`
  - B4: `app/products`, `components/bag/*`, `app/checkout`, content pages
- Motion designer last; no layout shift; all off with reduced motion.
- Screenshots at 390 / 768 / 1280 / 1440 after every component.
- GitHub Actions workflow for Pages.

## Phase 6 — QA loop · up to 3 rounds · ~1–2 h per round · 3 agents in parallel
- Critic: 10 criteria at 390 and 1440, every score ≥ 8, average ≥ 8.5 → `docs/qa/critique-round-N.md`.
- A11y/perf: Lighthouse mobile and desktop (home, shop, PDP) to targets: Perf ≥ 90, A11y/SEO/BP ≥ 95, LCP < 2.5 s, CLS < 0.1; keyboard walk-through; contrast; reduced motion.
- Functional: Playwright e2e (browse → filter → PDP → colour + size → bag → WELCOME10 → checkout → confirmation; wishlist; search; mobile; zero console errors; no horizontal scroll 360–1920; tap targets ≥ 44 px).

## Phase 7 — Ship · ~1 h
Deploy to GitHub Pages, verify live with Playwright, write `docs/OWNER-TODO.md`, `docs/HOW-TO-EDIT.md` and `docs/qa/final-report.md`. → **CHECKPOINT 7**

**Total: roughly 16–22 hours of agent work**, spread over several sessions. `docs/PROGRESS.md` is updated after every phase so a new session can pick up.

---

## Questions for Checkpoint 0

1. **"Weights in Grams":** is it your label, your supplier, or a sub-line? It's not only text around the photos. It's **on the garments** in 10 of 11 photos (neck labels), plus hang tags on 07/08/11 and chest patches on 08 and 11. With the "garment untouched" rule, those marks stay visible on product pages. Options:
   - (a) It's our brand or sub-line, so the marks can stay.
   - (b) It's a supplier, so we keep the real photos as they are for now (product truth) and you reshoot later.
   - (c) You allow removing only the neck label and hang tag (not the pattern).
   Also: should AI on-model shots of 08 and 11 show the chest patch, as the real garment does?
2. **Logo:** you set `LOGO_MODE = original`, so "JUNIOR" will show on a men's site. Keep it, or switch to `wordmark-only`? (Same pixels, just cropped.)
3. **Image budget:** OK with about 30 images plus retries (about US$5–15), always with a test round first and approval for every batch over 6?
4. **Research:** sites that block automated browsers get dropped and replaced (no bypassing). OK?
5. **Deploy:** this folder isn't a git repo. Is `muhammedmidlajkp/tayoki-userside` the repo to push to, and may the new site replace the live kids' prototype at Phase 7?
6. **Research screenshots** (~100 MB): keep them in git, or local only (git-ignored)?
7. **Footer line "Made with care in India":** is it true? Until confirmed it's a TODO_OWNER and won't show.
