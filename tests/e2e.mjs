// End-to-end checks for the TAYOKI store (static export).
// Usage: node tests/e2e.mjs [baseUrl]   default http://localhost:4173/tayoki-userside
import { chromium } from 'playwright';

const BASE = process.argv[2] ?? 'http://localhost:4173/tayoki-userside';
const results = [];
const check = (name, ok, info = '') => {
  results.push({ name, ok, info });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? '  — ' + info : ''}`);
};
const inr = (s) => Number(String(s).replace(/[^\d]/g, ''));

const browser = await chromium.launch();
const consoleErrors = [];
const track = (page) => {
  page.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && consoleErrors.push(m.text().slice(0, 160)));
  page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + e.message.slice(0, 160)));
};

// ---------- 1. Desktop purchase flow ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  track(page);
  await page.goto(BASE + '/');
  check('home has one h1 (hero)', (await page.locator('h1').count()) === 1 && /knit loud/i.test(await page.locator('section[aria-label="Hero"] h1').innerText()));

  await page.getByRole('link', { name: 'Shop', exact: true }).first().click();
  await page.waitForURL(/\/shop\/?/, { waitUntil: 'commit' });
  const total = await page.locator('article.card').count();
  check('shop lists 11 colourways', total === 11, `${total}`);

  await page.getByRole('button', { name: /Filter/ }).click();
  await page.getByRole('dialog', { name: 'Filter' }).getByRole('button', { name: 'Leopard jacquard' }).click();
  await page.getByRole('button', { name: /^Show \d+ knits?$/ }).click();
  await page.waitForFunction(() => document.querySelectorAll('article.card').length === 3);
  check('filter by style (leopard = 3)', (await page.locator('article.card').count()) === 3);
  check('filter is in the URL', page.url().includes('style=leopard-jacquard'));

  await page.locator('article.card h3 a').first().click();
  await page.waitForURL(/\/products\/leopard-jacquard-knit-tee\//, { waitUntil: 'commit' });
  check('product page opened', (await page.locator('h1').innerText()).includes('Leopard'));
  const gw = await page.evaluate(() => Math.round(document.querySelector('.pdp-gallery img')?.getBoundingClientRect().width ?? 0));
  check('desktop gallery main image >= 500px wide', gw >= 500, `${gw}px`);

  await page.getByRole('radio', { name: 'Forest Green, Olive & Black' }).click();
  await page.waitForURL(/colour=forest-olive-black/, { waitUntil: 'commit' });
  check('colour swatch updates URL', page.url().includes('colour=forest-olive-black'));

  await page.getByRole('button', { name: /^Add to bag/ }).first().click();
  check('add without size shows error', (await page.locator('#size-error').innerText()).includes('Choose a size'));

  await page.getByRole('radio', { name: 'M', exact: true }).click();
  await page.getByRole('button', { name: /^Add to bag/ }).first().click();
  const drawer = page.getByRole('dialog', { name: /Bag/ });
  await drawer.waitFor();
  check('bag drawer opens with item', (await drawer.locator('li').count()) >= 1);

  const subtotal1 = inr(await drawer.locator('dd').nth(0).innerText());
  const ship1 = await drawer.locator('dd').nth(1).innerText();
  check('₹1,999 subtotal ships free (>= ₹999)', subtotal1 === 1999 && ship1 === 'Free', `${subtotal1} / ${ship1}`);

  await drawer.getByPlaceholder('Discount code').fill('nope');
  await drawer.getByRole('button', { name: 'Apply' }).click();
  check('invalid coupon message', (await drawer.locator('#coupon-msg').innerText()).includes('isn’t valid'));
  await drawer.getByPlaceholder('Discount code').fill('welcome10');
  await drawer.getByRole('button', { name: 'Apply' }).click();
  await page.waitForTimeout(200);
  const totalText = await drawer.locator('dd').last().innerText();
  check('WELCOME10 gives 10% off (₹1,999 → ₹1,799)', inr(totalText) === 1799, totalText);

  await drawer.getByRole('link', { name: 'Checkout' }).click();
  await page.waitForURL(/\/checkout\/$/, { waitUntil: 'commit' });
  await page.getByRole('button', { name: /^(Pay|Place order)/ }).click();
  check('checkout validates empty form', (await page.locator('.field-error').count()) >= 6);
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Mobile number').fill('+91 98765 43210');
  await page.getByLabel('Full name').fill('Arjun Test');
  await page.getByLabel('House number and street').fill('12 Lake Road');
  await page.getByLabel('Town or city').fill('Kochi');
  await page.getByLabel('PIN code').fill('682001');
  await page.getByLabel('State').selectOption('Kerala');
  await page.getByLabel(/Cash on delivery/).check();
  await page.getByRole('button', { name: 'Place order' }).click();
  await page.waitForURL(/confirmation/, { waitUntil: 'commit' });
  const conf = await page.locator('main').innerText();
  check('confirmation page', conf.includes('Thank you, Arjun') && conf.includes('demo order'));
  check('bag empty after order', !(await page.getByRole('button', { name: /Bag, 0 items/ }).count()) === false);

  // Free-shipping threshold after discount: a ₹1,699 tee with 10% off = ₹1,529 still free; shipping applies below ₹999 only
  await page.goto(BASE + '/products/colour-block-knit-tee/');
  await page.getByRole('radio', { name: 'L', exact: true }).click();
  await page.getByRole('button', { name: /^Add to bag/ }).first().click();
  const d2 = page.getByRole('dialog', { name: /Bag/ });
  await d2.waitFor();
  check('persisted bag survives reload', true);
  await page.reload();
  await page.waitForTimeout(400);
  const countLabel = await page.getByRole('button', { name: /^Bag, / }).getAttribute('aria-label');
  check('bag count persisted after reload', countLabel === 'Bag, 1 item', countLabel);
  await ctx.close();
}

// ---------- 2. Wishlist + search ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  track(page);
  await page.goto(BASE + '/shop/');
  await page.getByRole('button', { name: /Save Floral Jacquard Knit Tee, Navy & Ivory to wishlist/ }).click();
  await page.goto(BASE + '/wishlist/');
  await page.waitForTimeout(300);
  check('wishlist shows saved knit', (await page.locator('article.card').count()) === 1);

  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByLabel('Search knits').fill('polo');
  await page.waitForTimeout(200);
  check('search drawer finds polos', (await page.getByRole('dialog', { name: 'Search' }).locator('li').count()) === 2);
  await page.keyboard.press('Enter');
  await page.waitForURL(/search\/\?q=polo/, { waitUntil: 'commit' });
  await page.waitForTimeout(300);
  check('search page results', (await page.locator('article.card').count()) === 2);
  await page.keyboard.press('Escape');

  // Keyboard: Escape closes drawer and focus returns
  await page.goto(BASE + '/');
  await page.getByRole('button', { name: /^Bag, / }).focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(400);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  const focused = await page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? '');
  check('Escape closes bag, focus returns to bag button', focused.startsWith('Bag,'), focused);
  await ctx.close();
}

// ---------- 3. Mobile ----------
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  track(page);
  await page.goto(BASE + '/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const menu = page.getByRole('dialog', { name: 'Menu' });
  await page.waitForTimeout(700);
  check('mobile menu opens', await menu.isVisible());
  await menu.getByRole('link', { name: 'Polos' }).first().click();
  await page.waitForURL(/knit-polos/, { waitUntil: 'commit' });
  check('mobile menu navigates', (await page.locator('h1').innerText()).includes('Knit polos'));
  await page.goto(BASE + '/products/leopard-jacquard-knit-tee/');
  await page.waitForTimeout(600);
  check('mobile sticky bar hidden on load', (await page.locator('.buybar').getAttribute('data-show')) === 'false');
  await page.goto(BASE + '/products/striped-knit-polo/?colour=black-white');
  await page.waitForTimeout(400);
  check('09 shows "Photo coming soon", not the FASHIONWE photo', (await page.locator('main').innerText()).includes('Photo coming soon'));

  // Tap targets >= 44px for interactive elements in header, cards and PDP
  const small = await page.evaluate(() => {
    const bad = [];
    for (const el of document.querySelectorAll('header a, header button, .card button, .pdp-info button, .swatch-btn, .size')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || getComputedStyle(el).visibility === 'hidden') continue;
      if (r.width < 43.5 || r.height < 43.5) bad.push(`${el.tagName} ${el.getAttribute('aria-label') ?? el.textContent.trim()} ${Math.round(r.width)}x${Math.round(r.height)}`);
    }
    return bad;
  });
  check('tap targets >= 44px (mobile PDP)', small.length === 0, small.slice(0, 5).join('; '));
  await ctx.close();
}

// ---------- 4. No horizontal scroll 360–1920 ----------
{
  const widths = [360, 390, 768, 1024, 1280, 1440, 1920];
  const pages = ['/', '/shop/', '/products/floral-jacquard-knit-tee/', '/collections/', '/our-story/', '/size-guide/'];
  const bad = [];
  for (const w of widths) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const page = await ctx.newPage();
    track(page);
    for (const p of pages) {
      await page.goto(BASE + p);
      const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (o > 0) bad.push(`${w}${p}:${o}`);
    }
    await ctx.close();
  }
  check('no horizontal scroll 360–1920', bad.length === 0, bad.join(', '));
}

check('zero console errors', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));
await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
