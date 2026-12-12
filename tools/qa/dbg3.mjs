import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
await p.goto('http://localhost:4176/tayoki-userside/products/leopard-jacquard-knit-tee/', { waitUntil: 'networkidle' });
const st = async (l) => console.log(l, await p.locator('.buybar').getAttribute('data-show'));
await st('load');
await p.mouse.wheel(0, 1600); await p.waitForTimeout(600); await st('after scroll down');
await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(600); await st('after jump to top');
await p.screenshot({ path: '/private/tmp/claude-501/s/554686321601/scratchpad/bar.png' });
await b.close();
