// Responsive image exports for the site (run: npm run images).
// - Packshots (assets/products/clean/NN-*.png, 1440x1800) -> 480/768/1080/1440 in AVIF, WebP, JPEG
// - Knit close-ups (NN-*-detail.jpg)                      -> 480 + native width in AVIF, WebP, JPEG
// - Logo (assets/brand/logo-tayoki-junior.png)            -> proportional resizes only (PNG + WebP); cropped to the wordmark when LOGO_MODE = wordmark-only
// - OG share image 1200x630 built from real packshots + the untouched logo
// Writes public/images/** and src/data/image-meta.json (sizes + dominant colour for placeholders, no base64).
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const clean = path.join(root, 'assets/products/clean');
const out = path.join(root, 'public/images');
fs.mkdirSync(path.join(out, 'products'), { recursive: true });
fs.mkdirSync(path.join(out, 'brand'), { recursive: true });

const meta = {};
const hex = ({ r, g, b }) => '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');

async function exportSet(src, key, widths) {
  const img = sharp(src);
  const { width, height } = await img.metadata();
  const ws = widths.filter((w) => w <= width);
  if (!ws.includes(width) && widths.includes('native')) ws.push(width);
  for (const w of ws) {
    const base = path.join(out, 'products', `${key}-${w}`);
    const r = sharp(src).resize({ width: w });
    await r.clone().avif({ quality: 52, effort: 6 }).toFile(base + '.avif');
    await r.clone().webp({ quality: 76 }).toFile(base + '.webp');
    await r.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(base + '.jpg');
  }
  const { dominant } = await sharp(src).stats();
  meta[key] = { w: width, h: height, widths: ws.filter((x) => typeof x === 'number').sort((a, b) => a - b), color: hex(dominant) };
}

for (const f of fs.readdirSync(clean).sort()) {
  const num = f.slice(0, 2);
  const crop = f.match(/-(detail|collar|sleeve|hem)\.jpg$/);
  if (crop) await exportSet(path.join(clean, f), `${num}-${crop[1]}`, [320, 480, 'native']);
  else if (f.endsWith('.png')) await exportSet(path.join(clean, f), `${num}-pack`, [320, 480, 768, 1080, 1440]);
}

// Hero cut-outs (tools/images/cutout.py): real garment pixels on transparency. AVIF/WebP + PNG fallback.
const cutDir = path.join(root, 'assets/products/cutout');
if (fs.existsSync(cutDir)) {
  for (const f of fs.readdirSync(cutDir).filter((f) => f.endsWith('-cutout.png'))) {
    const name = f.replace('-cutout.png', '-cut');
    const src = path.join(cutDir, f);
    const cm = await sharp(src).metadata();
    const widths = [400, 640, 960].filter((w) => w <= cm.width);
    for (const w of widths) {
      const base = path.join(out, 'products', `${name}-${w}`);
      await sharp(src).resize({ width: w }).avif({ quality: 60, effort: 6 }).toFile(base + '.avif');
      await sharp(src).resize({ width: w }).webp({ quality: 82, alphaQuality: 90 }).toFile(base + '.webp');
      await sharp(src).resize({ width: w }).png({ compressionLevel: 9, palette: false }).toFile(base + '.png');
    }
    meta[name] = { w: cm.width, h: cm.height, widths, color: 'transparent' };
  }
}

// Logo: proportional scaling only. LOGO_MODE (docs/brief/01-PROMPT.md):
//   'original'      -> the supplied file as-is (TAYOKI + JUNIOR)
//   'wordmark-only' -> the same file cropped to the TAYOKI wordmark (rows 0-253; rows 254-324
//                      are fully transparent, JUNIOR starts at 325). Same pixels, nothing redrawn.
const LOGO_MODE = 'wordmark-only';
const logoSrc = path.join(root, 'assets/brand/logo-tayoki-junior.png');
const srcMeta = await sharp(logoSrc).metadata();
const logo = LOGO_MODE === 'wordmark-only'
  ? await sharp(logoSrc).extract({ left: 0, top: 0, width: srcMeta.width, height: 254 }).png().toBuffer()
  : logoSrc;
for (const w of [240, 480, 960]) {
  await sharp(logo).resize({ width: w }).png({ compressionLevel: 9 }).toFile(path.join(out, 'brand', `logo-${w}.png`));
  await sharp(logo).resize({ width: w }).webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(out, 'brand', `logo-${w}.webp`));
}
const lm = await sharp(logo).metadata();
meta.logo = { w: lm.width, h: lm.height, mode: LOGO_MODE };

// OG image: ink background (logo reads at 5.4:1), three real packshots on bone plates.
const OG_W = 1200, OG_H = 630;
const plates = ['05', '07', '06'];
const plateW = 256, plateH = 320, gap = 16; // plates sit right of x=348 so the wordmark has its own space
const comps = [];
for (let i = 0; i < plates.length; i++) {
  const file = fs.readdirSync(clean).find((f) => f.startsWith(plates[i]) && f.endsWith('.png'));
  const buf = await sharp(path.join(clean, file)).resize(plateW, plateH).toBuffer();
  comps.push({ input: buf, left: OG_W - (plateW + gap) * (3 - i) - 40 + gap, top: Math.round((OG_H - plateH) / 2) });
}
const logoBuf = await sharp(logo).resize({ width: 240 }).toBuffer();
comps.push({ input: logoBuf, left: 64, top: Math.round(OG_H / 2 - (await sharp(logoBuf).metadata()).height / 2) });
await sharp({ create: { width: OG_W, height: OG_H, channels: 3, background: '#121212' } })
  .composite(comps).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(out, 'og-image.jpg'));

fs.writeFileSync(path.join(root, 'src/data/image-meta.json'), JSON.stringify(meta, null, 1));
console.log('images:', Object.keys(meta).length, 'sets');
