import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true })).newPage();
await p.goto(process.argv[2], { waitUntil: 'networkidle' });
const r = await p.evaluate(() => {
  const W = document.documentElement.clientWidth; const out = [];
  for (const el of document.querySelectorAll('body *')) {
    const rc = el.getBoundingClientRect();
    if (rc.right > W + 1 && rc.width > 0) {
      let s = el, clipped = false;
      while ((s = s.parentElement)) { const o = getComputedStyle(s).overflowX; if (o !== 'visible') { clipped = true; break; } }
      if (!clipped) out.push(el.tagName + '.' + (el.className?.baseVal ?? el.className) + ' right=' + Math.round(rc.right));
    }
  }
  return out.slice(0, 12);
});
console.log(r.join('\n')); await b.close();
