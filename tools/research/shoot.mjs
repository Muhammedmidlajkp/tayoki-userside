// Research screenshot tool for the TAYOKI redesign.
// Usage: node tools/research/shoot.mjs --slug aime-leon-dore --url https://www.aimeleondore.com [--product https://...]
// Saves <slug>-desktop.jpg, <slug>-mobile.jpg, <slug>-product.jpg (each JPEG <= 300 KB) to docs/research/shots/
// and prints a JSON summary (status, title, fonts, colours, product URL). Sites that block automation are reported
// as BLOCKED and must be dropped, never bypassed.
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const outDir = path.join(root, 'docs/research/shots');
fs.mkdirSync(outDir, { recursive: true });

const args = Object.fromEntries(
  process.argv.slice(2).reduce((a, v, i, arr) => (v.startsWith('--') ? [...a, [v.slice(2), arr[i + 1]]] : a), [])
);
if (!args.slug || !args.url) {
  console.error('need --slug and --url');
  process.exit(1);
}

const BLOCK = /just a moment|access denied|attention required|captcha|verify you are (a )?human|are you a robot|request (was )?blocked|pardon our interruption|bot protection|unusual traffic|forbidden/i;

async function saveJpeg(buf, file) {
  let q = 78;
  let width = null;
  let out;
  for (let i = 0; i < 8; i++) {
    let img = sharp(buf);
    if (width) img = img.resize({ width });
    out = await img.jpeg({ quality: q, mozjpeg: true }).toBuffer();
    if (out.length <= 300 * 1024) break;
    if (q > 50) q -= 10;
    else width = Math.round(((width || (await sharp(buf).metadata()).width)) * 0.85);
  }
  fs.writeFileSync(file, out);
  return Math.round(out.length / 1024);
}

async function visit(context, url) {
  const page = await context.newPage();
  let status = 0;
  try {
    const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    status = resp ? resp.status() : 0;
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(2500);
    // Privacy-preserving choice on consent banners: reject / necessary-only, never "accept".
    const reject = page.getByRole('button', { name: /^(reject all|reject|decline( all)?|only necessary|necessary only|use necessary cookies only|deny)$/i }).first();
    if (await reject.isVisible({ timeout: 500 }).catch(() => false)) {
      await reject.click({ timeout: 2000 }).catch(() => {});
      await page.waitForTimeout(800);
    }
  } catch (e) {
    return { page, status: 0, error: String(e.message || e).split('\n')[0] };
  }
  const title = await page.title().catch(() => '');
  const text = await page.evaluate(() => (document.body ? document.body.innerText.slice(0, 600) : '')).catch(() => '');
  const blocked = status >= 400 || BLOCK.test(title) || (text.length < 400 && BLOCK.test(text));
  return { page, status, title, blocked };
}

async function inspect(page) {
  return page.evaluate(() => {
    const cs = (el) => (el ? getComputedStyle(el) : null);
    const h = document.querySelector('h1') || document.querySelector('h2');
    const b = document.body;
    const fam = (s) => (s ? s.fontFamily.split(',')[0].replace(/["']/g, '').trim() : null);
    const loaded = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, ''));
    return {
      headingFont: fam(cs(h)),
      headingSize: cs(h) ? cs(h).fontSize : null,
      bodyFont: fam(cs(b)),
      loadedFonts: [...new Set(loaded)].slice(0, 8),
      bodyBg: cs(b) ? cs(b).backgroundColor : null,
      bodyColor: cs(b) ? cs(b).color : null,
    };
  }).catch(() => ({}));
}

async function findProduct(page) {
  return page.evaluate(() => {
    const host = location.host;
    const re = /\/(products?|p|item|items|product-page|shop\/[^/]+)\/[^/?#]{3,}/i;
    for (const a of document.querySelectorAll('a[href]')) {
      try {
        const u = new URL(a.href, location.href);
        if (u.host.replace(/^www\./, '') === host.replace(/^www\./, '') && re.test(u.pathname)) return u.href;
      } catch {}
    }
    return null;
  }).catch(() => null);
}

const browser = await chromium.launch({ headless: true });
const result = { slug: args.slug, url: args.url, files: {} };
try {
  // Desktop
  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-IN' });
  const d = await visit(desk, args.url);
  result.status = d.status;
  result.title = d.title;
  if (d.error) result.error = d.error;
  if (d.error || d.blocked) {
    result.blocked = true;
    console.log(JSON.stringify(result, null, 1));
    process.exit(2);
  }
  result.finalUrl = d.page.url();
  result.style = await inspect(d.page);
  const dBuf = await d.page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 1440, height: 1800 }, fullPage: true }).catch(() => d.page.screenshot({ type: 'png' }));
  result.files.desktop = { file: `${args.slug}-desktop.jpg`, kb: await saveJpeg(dBuf, path.join(outDir, `${args.slug}-desktop.jpg`)) };
  const productUrl = args.product || (await findProduct(d.page));
  await desk.close();

  // Mobile
  const mob = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'en-IN' });
  const m = await visit(mob, args.url);
  if (!m.error && !m.blocked) {
    const mBuf = await m.page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 390, height: 1700 }, fullPage: true }).catch(() => m.page.screenshot({ type: 'png' }));
    result.files.mobile = { file: `${args.slug}-mobile.jpg`, kb: await saveJpeg(mBuf, path.join(outDir, `${args.slug}-mobile.jpg`)) };
  } else result.mobileError = m.error || 'blocked';
  await mob.close();

  // Product page
  if (productUrl) {
    result.productUrl = productUrl;
    const pc = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-IN' });
    const p = await visit(pc, productUrl);
    if (!p.error && !p.blocked) {
      const pBuf = await p.page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 1440, height: 1300 }, fullPage: true }).catch(() => p.page.screenshot({ type: 'png' }));
      result.files.product = { file: `${args.slug}-product.jpg`, kb: await saveJpeg(pBuf, path.join(outDir, `${args.slug}-product.jpg`)) };
    } else result.productError = p.error || 'blocked';
    await pc.close();
  } else result.productError = 'no product link found on home page; pass --product URL';
} finally {
  await browser.close();
}
console.log(JSON.stringify(result, null, 1));
