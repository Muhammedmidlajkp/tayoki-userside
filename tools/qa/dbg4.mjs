import { chromium } from 'playwright';
const B = process.argv[2];
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
p.on('console', (m) => console.log('console', m.type(), m.text().slice(0, 140)));
p.on('requestfailed', (r) => console.log('failed', r.url().slice(0, 120), r.failure()?.errorText));
await p.goto(B + '/', { waitUntil: 'networkidle' });
await p.getByRole('button', { name: 'Search' }).click();
await p.getByLabel('Search knits').fill('polo');
await p.waitForTimeout(300);
await p.keyboard.press('Enter');
for (let i = 0; i < 6; i++) { await p.waitForTimeout(1000); console.log(i, p.url()); }
await b.close();
