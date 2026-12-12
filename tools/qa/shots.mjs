// QA screenshots + console errors + horizontal overflow check.
// Usage: node tools/qa/shots.mjs [--base http://localhost:4173/tayoki-userside] [--widths 390,768,1280,1440] [--pages /,/shop/] [--out docs/qa/shots] [--full]
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d; };
const base = arg('base', 'http://localhost:4173/tayoki-userside');
const widths = arg('widths', '390,768,1280,1440').split(',').map(Number);
const pages = arg('pages', '/,/shop/,/products/floral-jacquard-knit-tee/,/collections/,/checkout/,/our-story/').split(',');
const out = arg('out', 'docs/qa/shots');
const full = process.argv.includes('--full');
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const report = [];
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 844 : 900 }, deviceScaleFactor: 1, isMobile: w < 768, hasTouch: w < 768 });
  for (const p of pages) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 200)));
    page.on('pageerror', (e) => errors.push('pageerror: ' + String(e.message).slice(0, 200)));
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
    await page.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager')));
    await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(1200);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const name = (p.replace(/[/?=&]+/g, '-').replace(/^-|-$/g, '') || 'home') + `-${w}`;
    const buf = await page.screenshot({ fullPage: full, type: 'png' });
    await sharp(buf).resize({ width: Math.min(w, 1440) }).jpeg({ quality: 72 }).toFile(path.join(out, name + '.jpg'));
    report.push({ page: p, width: w, overflow, errors });
    await page.close();
  }
  await ctx.close();
}
await browser.close();
for (const r of report) console.log(`${String(r.width).padStart(4)} ${r.page.padEnd(42)} overflow=${r.overflow} errors=${r.errors.length}${r.errors.length ? ' ' + JSON.stringify(r.errors) : ''}`);
