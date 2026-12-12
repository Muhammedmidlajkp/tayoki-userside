// Screenshots of interactive states: filled bag drawer, checkout form (with errors), mobile menu, filter sheet.
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
const BASE = process.argv[2] ?? 'http://localhost:4176/tayoki-userside';
const OUT = process.argv[3] ?? 'docs/qa/shots-round3';
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
for (const w of [390, 1440]) {
  const ctx = await b.newContext({ viewport: { width: w, height: w < 768 ? 844 : 900 }, isMobile: w < 768, hasTouch: w < 768 });
  const p = await ctx.newPage();
  const snap = async (name, full = false) => sharp(await p.screenshot({ fullPage: full })).jpeg({ quality: 74 }).toFile(`${OUT}/${name}-${w}.jpg`);
  await p.goto(BASE + '/products/floral-jacquard-knit-tee/?colour=teal-coral');
  await p.getByRole('radio', { name: 'L', exact: true }).click();
  await p.getByRole('button', { name: /^Add to bag/ }).first().click();
  await p.waitForTimeout(800);
  await snap('state-bag-drawer');
  await p.keyboard.press('Escape');
  await p.goto(BASE + '/checkout/');
  await p.waitForTimeout(600);
  await p.getByRole('button', { name: /^(Pay|Place order)/ }).click();
  await p.waitForTimeout(400);
  await p.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager')));
  await p.waitForTimeout(600);
  await snap('state-checkout-errors', true);
  await p.goto(BASE + '/shop/');
  await p.getByRole('button', { name: /Filter/ }).click();
  await p.waitForTimeout(700);
  await snap('state-filter');
  if (w < 768) {
    await p.goto(BASE + '/');
    await p.getByRole('button', { name: 'Open menu' }).click();
    await p.waitForTimeout(700);
    await snap('state-menu');
  }
  await ctx.close();
}
await b.close();
console.log('ok');
