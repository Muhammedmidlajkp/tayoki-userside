import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto('http://localhost:4176/tayoki-userside/collections/', { waitUntil: 'networkidle' });
console.log(await p.evaluate(() => {
  const f = document.querySelector('footer').getBoundingClientRect();
  const after = [...document.body.children].filter((el) => el.getBoundingClientRect().top >= f.bottom - 1 || el.compareDocumentPosition(document.querySelector('footer')) & 2).map((el) => el.tagName + '.' + el.className + ' h=' + Math.round(el.getBoundingClientRect().height) + ' pos=' + getComputedStyle(el).position);
  return { bodyH: document.body.scrollHeight, footerBottom: Math.round(f.bottom + scrollY), after };
}));
await b.close();
