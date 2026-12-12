// Fails if any <img> on the page is broken after scrolling the whole page.
import { chromium } from 'playwright';
const base = process.argv[2] ?? 'http://localhost:4176/tayoki-userside';
const pages = ['/', '/shop/', '/collections/', '/collections/colour-block/', '/products/leopard-jacquard-knit-tee/?colour=black-tan-brown', '/products/colour-block-knit-tee/', '/our-story/'];
const b = await chromium.launch();
let bad = 0;
for (const w of [1440, 390]) {
  const p = await (await b.newContext({ viewport: { width: w, height: 900 } })).newPage();
  for (const path of pages) {
    await p.goto(base + path, { waitUntil: 'networkidle' });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); } });
    await p.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager')));
    await p.waitForLoadState('networkidle');
    await p.waitForTimeout(500);
    const r = await p.evaluate(() => [...document.images].filter((i) => i.getBoundingClientRect().width > 0 && i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
    const g = await p.evaluate(() => { const i = document.querySelector('.pdp-gallery img'); return i ? Math.round(i.getBoundingClientRect().width) : null; });
    if (r.length) bad += r.length;
    console.log(w, path, 'broken:', r.length, r.slice(0, 2).join(' '), g !== null ? `gallery img width=${g}` : '');
  }
}
await b.close();
process.exit(bad ? 1 : 0);
