# Research agent brief — TAYOKI redesign

TAYOKI is becoming a premium **men's knitwear** label (jacquard knit tees, knit polos), India-first with an international look:
calm, tactile, sun-washed, grown-up. We study reference sites for **principles only** (layout, type, rhythm, motion, product
presentation). Never copy their code, text, images or exact layouts.

## Your job
For every site on your list (plus the gallery sites you add):

1. Find the official URL if only a name is given (web search is fine).
2. Run, from the project root `/Users/feeniyanizan/MLJ projects/tayoki ui ux`:
   ```
   node tools/research/shoot.mjs --slug <kebab-slug> --url <url>
   ```
   It takes about 1 minute. It saves `docs/research/shots/<slug>-desktop.jpg`, `-mobile.jpg` and `-product.jpg` (each ≤ 300 KB),
   and prints JSON with status, fonts and colours. If no product page was found, re-run with `--product <url of one product page>`
   (find one by browsing the site's menu links in the JSON output or a web search for "<brand> product").
   Run sites **one at a time** (each run opens a browser), with a Bash timeout of 240000 ms.
3. If the tool prints `"blocked": true`, an error, or the screenshot shows a bot check / blank page: **drop the site**. Do not
   try to bypass bot protection, do not use other user agents or stealth tricks. Note it in your `dropped` list and replace it
   with another site from your assigned gallery so your count stays up.
4. Open the three JPEGs with the Read tool and look at them properly.
5. Append one JSON object per line to your file `docs/research/parts/<your-id>.jsonl`:

```json
{"id":"g1a-01","group":"1 Contemporary menswear","site":"Sunspel","url":"https://www.sunspel.com","status":"ok",
 "awards_seen":"","hero":"…","nav":"…","fonts":"heading: X (serif/sans), body: Y","palette":"#fff bg, #7d7d7d text, …",
 "product_card":"…","product_page":"…","motion":"…","mobile_menu":"…","borrow":"…","avoid":"…","relevance":8,
 "desktop_shot":"sunspel-desktop.jpg","mobile_shot":"sunspel-mobile.jpg","product_shot":"sunspel-product.jpg"}
```

- Each text field: one or two concrete sentences about what you actually saw (image ratios, grid columns, type contrast,
  label style, where the add-to-bag sits, how texture is shown). No filler.
- `motion`: you only see stills. Describe motion cues you can infer (carousels, marquee, sticky elements) or write "not observable".
- `mobile_menu`: describe the mobile header (icon placement, logo position); the menu itself is usually not open in the shot — say so.
- `awards_seen`: **only** an award you saw yourself on an Awwwards / CSS Design Awards / FWA page during this task, with the
  date as shown there. Otherwise leave it empty. Never take it from memory or from our seed list.
- `relevance` 1–10: how useful the site is for a calm, premium men's knitwear store.
- Gallery sites: browse the gallery page with WebFetch or the Playwright MCP if WebFetch is blocked; pick fashion / apparel / e-commerce
  sites; take them through the same steps.

## Rules
- Only write to: `docs/research/parts/<your-id>.jsonl` and `docs/research/shots/<slug>-*.jpg`. Touch nothing else.
- Slugs must be unique: prefix nothing, but if a slug file already exists from another agent, skip that site (it's done).
- No logging in, no accepting cookies beyond what the tool does, no forms, no purchases.
- Finish with a short report: counts (ok / dropped), the dropped sites with reason, and the 3 most relevant sites with one line on why.
