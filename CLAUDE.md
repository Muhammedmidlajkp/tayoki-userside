# TAYOKI — Project rules (read every session)

This repo is being rebuilt from a **kids' denim prototype** into a **premium men's knitwear store**.
The full brief lives in `docs/brief/`. Read `docs/brief/01-PROMPT.md` before doing any work.

## What we sell
Men's knitted T-shirts and knit polos: floral jacquard knit tees, leopard jacquard knit tees,
striped knit polos and a colour-block knit tee. 11 colourways across 4 styles (see `docs/brief/02-BRAND-BRIEF.md`).
Market: India first (prices in ₹ INR), with an international look and feel.

## Hard rules (never break)
1. **Logo:** use `assets/brand/logo-tayoki-junior.png` exactly as supplied. Do not redraw, retype,
   recolour, stretch, add effects or crop it — unless `LOGO_MODE` in `docs/brief/01-PROMPT.md` says otherwise.
   You may only scale it proportionally and give it clear space.
2. **Product truth:** every image that shows a product must show the real pattern, colours, collar,
   cuffs and fit exactly as in `assets/products/raw/`. Never invent a back view, a new colourway or a pattern change.
   Every product page shows at least one real (unaltered except crop/background) product photo.
3. **No invented facts:** never invent prices, fabric composition, GSM, certifications, "Made in" claims,
   reviews, ratings, stock counts, press quotes or model measurements. Use `TODO_OWNER:` placeholders
   and list them in `docs/OWNER-TODO.md`.
4. **No copying:** reference sites are for principles only. Never copy their code, text, images, logos or exact layouts.
5. **No AI-slop UI:** no purple/blue gradients, glassmorphism, emoji icons, generic 3-icon feature rows,
   pill-shaped everything, drop-shadow cards, centred-everything layouts, stock "Elevate your style" copy,
   fake countdown timers or fake scarcity.
6. **Accessibility:** WCAG 2.2 AA. Keyboard reachable, visible focus, alt text, `prefers-reduced-motion` respected.
7. **Performance:** Lighthouse mobile Performance ≥ 90, LCP < 2.5 s, CLS < 0.1. No base64 images in HTML.
8. **Ask before spending:** stop and ask the owner before any batch of more than 6 AI images, and at every
   CHECKPOINT in the brief.

## Working style
- Use subagents in parallel for independent work (research, image production, page builds, QA).
- Keep design tokens in one place (`src/styles/tokens.css`); no hard-coded colours or sizes in components.
- After every UI change, take Playwright screenshots at 390, 768, 1280 and 1440 px wide and look at them before saying a task is done.
- Keep a running log in `docs/CHANGELOG-REDESIGN.md`.
