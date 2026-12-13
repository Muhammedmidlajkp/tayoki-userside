# Owner to-do list

Everything here is something only you know or decide. The site uses honest placeholders until you fill these in.
Search the code for `TODO_OWNER` to find each one.

## Before you take real orders (must do)

| # | What | Where it lives | What the site shows now |
|---|---|---|---|
| 1 | **Real prices** for all 4 styles (currently placeholders from the brief: Floral ₹1,899, Leopard ₹1,999, Polo ₹2,199, Colour-block ₹1,699) | `src/data/products.ts` → `price` (then set `priceIsPlaceholder: false`) | The placeholder prices |
| 2 | **Payments**: connect Razorpay or Shopify | `src/app/checkout/CheckoutView.tsx` | A clearly labelled demo checkout; nothing is charged, nothing is sent |
| 3 | **Order emails / order handling** | same as above | The confirmation page says it was a demo order |
| 4 | **Contact details**: email, WhatsApp/phone, hours | `src/app/contact/page.tsx` | "Our email address and WhatsApp number will be listed here when the store opens." |
| 5 | **Stock per size** (or confirm "always available") | `src/data/products.ts` → `sizes[].stock` (`null` = unknown, shown as available; `0` = sold out, shows "Notify me") | All sizes available |

## Product facts (no guesses allowed on the site)

| # | What | Where | Shows now |
|---|---|---|---|
| 6 | Fabric composition and GSM, per style | `products.ts` → `fabric` | "Fabric composition and care instructions are being added." |
| 7 | Care instructions | `products.ts` → `care` | (same line) |
| 8 | Fit notes (e.g. "relaxed, size down for a closer fit") | `products.ts` → `fit` | "A relaxed, boxy shape… exact measurements are coming to the size guide." |
| 9 | Size chart in cm (chest, length, shoulder) for S–XXL | `src/components/product/SizeGuide.tsx` | Table with "—" and a note to contact you |
| 10 | Your real SKU codes (current ones like `TY-FJ-01` are provisional) | `products.ts` → `sku` | Not shown to customers |
| 11 | Which colourways are genuinely "New" | `products.ts` → `isNew` | No "New" badges |
| 12 | Higher-resolution photos (current ones are ~1,200 px wide) and back views | `assets/products/raw/` → run the photo steps in `docs/HOW-TO-EDIT.md` | Front packshot + knit close-up |
| 13 | A photo of the **Black & White striped polo** without the "FASHIONWE" label | `assets/products/raw/09-…` | "Photo coming soon" |

## Brand decisions

| # | Question | Notes |
|---|---|---|
| 14 | **"Weights in Grams"**: your label, your supplier, or a sub-line? | It appears on the garments themselves (neck labels on 10 of 11 photos, hang tags on 07/08/11, chest patches on 08 and 11). The site never uses the name in copy. If it's a supplier label, reshoot without it. |
| 15 | ~~**Logo "JUNIOR"**~~ **Done 13 Dec 2026:** switched to `wordmark-only` (same file, cropped to "TAYOKI"). To go back, set `LOGO_MODE` in `tools/images/build-images.mjs` and `docs/brief/01-PROMPT.md`, then run the image build. | Resolved. |
| 16 | "Made with care in India": is it true? | Not shown anywhere until you confirm. |
| 17 | Free-shipping threshold (₹999) and fee (₹99): keep? | `products.ts` → `STORE` |
| 18 | Exchange conditions beyond "within 7 days of delivery" (e.g. unworn, tags on, who pays return shipping) | `src/app/exchanges/page.tsx`; nothing extra is claimed today |

## Integrations

| # | What | Where |
|---|---|---|
| 19 | Newsletter provider (Mailchimp, Klaviyo, Shopify Email…). Sign-ups are not stored today; the form only shows the WELCOME10 code | `src/components/Newsletter.tsx` |
| 20 | Customer accounts (optional; guest checkout works) | `src/app/account/page.tsx` |
| 21 | Product prices in search results: once prices are real, add `offers` to the Product JSON-LD | `src/app/products/[style]/page.tsx` |
| 22 | AI campaign images (Phase 4 of the brief): the image server can't see your Gemini key when launched from the desktop app. To run it, start Claude Code from a terminal where `GEMINI_API_KEY` is set, then ask for the image test round (2 images) | `docs/brief/03-IMAGE-SHOTLIST.md` |
| 23 | Hero campaign photo (optional): the home hero uses cut-outs of the real polo and floral tee. A model photo would lift it; sizes and framing are in the note | `docs/design/hero-images.md` |
