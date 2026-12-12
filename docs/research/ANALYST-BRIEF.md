# Analyst brief — TAYOKI reference research

TAYOKI is becoming a premium **men's knitwear** label (jacquard knit tees, knit polos), India-first with an international look:
calm, tactile, sun-washed, grown-up. We study reference sites for **principles only**; never copy code, text, images or exact layouts.

Screenshots are already captured. **Do not open browsers or visit any site.** Project root:
`/Users/feeniyanizan/MLJ projects/tayoki ui ux`

For each slug in your batch file (`docs/research/analysis/batch-NN.txt`):

1. Read `docs/research/raw/<slug>.json` if it exists (site name, group, URL, fonts, colours, product URL). Some older slugs have no JSON:
   infer the site name from the slug.
2. Open with the Read tool: `docs/research/shots/<slug>-desktop.jpg`, `<slug>-mobile.jpg`, `<slug>-product.jpg` (whichever exist).
3. If the desktop shot is a bot check, an error page, blank, or mostly covered by a modal/cookie wall so the design can't be judged,
   write a row with `"status":"dropped"` and the reason in `"avoid"`, and leave the other text fields empty.
4. Otherwise append one JSON line to `docs/research/analysis/<your-id>.jsonl` (your id is `aNN` matching your batch number):

```json
{"slug":"sunspel","site":"Sunspel","url":"https://www.sunspel.com","group":"1 Contemporary menswear","status":"ok","awards_seen":"",
 "hero":"…","nav":"…","fonts":"heading: X (serif/sans), body: Y","palette":"#fff bg, #7d7d7d text, …","product_card":"…",
 "product_page":"…","motion":"…","mobile_menu":"…","borrow":"…","avoid":"…","relevance":8,
 "desktop_shot":"sunspel-desktop.jpg","mobile_shot":"sunspel-mobile.jpg","product_shot":"sunspel-product.jpg"}
```

- Each text field: one concrete sentence about what you actually see (image ratios, columns, type contrast, label style, where add-to-bag sits,
  how texture is shown). No filler, no praise words.
- `motion`: stills only, so describe cues (carousel arrows, marquee, sticky bars) or write "not observable".
- `awards_seen`: always "" (nobody verified an award page in this pass).
- `relevance` 1–10 for a calm, premium men's knitwear store.
- `borrow` must be a principle we could apply, never "copy their X".
- Write valid JSON, one object per line. Use Python or a heredoc to append safely.

Only write to your own `.jsonl` file. Finish with a 5-line report: counts ok/dropped, and your 3 most relevant sites with one line each.
