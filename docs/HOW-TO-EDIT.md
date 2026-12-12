# How to edit the TAYOKI site

You don't need to be a developer for these. Each change is one file. After any change, push to GitHub
(`main` branch) and the site rebuilds itself in about 2 minutes (see the **Actions** tab on GitHub).

To preview on your own computer first:

```bash
npm install
npm run dev
```

Then open http://localhost:3000/tayoki-userside/

---

## Change a price

1. Open `src/data/products.ts`.
2. Find the style, for example `name: 'Floral Jacquard Knit Tee'`.
3. Change `price: 1899` to your price (numbers only, no ₹ or commas).
4. Change `priceIsPlaceholder: true` to `false`.

The price updates everywhere: cards, product page, bag and checkout.

## Mark a size as sold out

In the same file, find the colourway and its `sizes`. Each size looks like `{ label: 'M', stock: null }`.

- `null` = not tracked (shown as available)
- `0` = sold out (crossed out, and "Notify me" appears)
- any other number = available

The colourways use a helper `sizes()` that sets every size to `null`. To set stock, replace `sizes: sizes()` with a list, for example:

```ts
sizes: [{ label: 'S', stock: 4 }, { label: 'M', stock: 0 }, { label: 'L', stock: 6 }, { label: 'XL', stock: 2 }, { label: 'XXL', stock: 1 }],
```

## Add a product or colourway

1. Put the photo in `assets/products/raw/` named like the others, starting with a new number, e.g. `12-floral-jacquard-tee-rust-cream.jpg`.
2. Clean it (on a Mac):
   ```bash
   swiftc -O tools/images/mask.swift -o /tmp/mask
   mkdir -p /tmp/masks && /tmp/mask assets/products/raw/12-floral-jacquard-tee-rust-cream.jpg /tmp/masks/12-floral-jacquard-tee-rust-cream.png
   python3 tools/images/clean.py /tmp/masks
   npm run images
   ```
   This puts the garment on the bone background without changing the garment itself, and makes all the web sizes.
3. In `src/data/products.ts`, copy an existing colourway line inside the right style and change `slug`, `name`, `swatch` colours,
   `images: img('12')`, `photo`, and `sku`. To add a whole new style, copy a whole style block.
4. Add the new number to `ORDER` (near the bottom of the file) to choose where it appears in the grids.

## Swap a photo

Replace the file in `assets/products/raw/` (keep the same name), then run step 2 above.

## Change the announcement bar

Open `src/data/products.ts`, find `announcement:` inside `STORE`, and edit the text.
The short mobile version is in `src/components/Header.tsx` (search for `show-sm`).

## Change shipping or the welcome code

In `src/data/products.ts` → `STORE`:
- `freeShippingOver: 999` and `shippingFee: 99`
- `coupons: { WELCOME10: { type: 'percent', value: 10 } }`: add more codes in the same shape.

## Change colours or fonts

All colours, font sizes and spacing live in one file: `src/styles/tokens.css`. Change a value there and it changes everywhere.

## Check everything still works

```bash
npm run build
npm run preview          # in one terminal: http://localhost:4173/tayoki-userside/
node tests/e2e.mjs       # in another terminal
```

The test walks through browsing, filtering, adding to the bag, the WELCOME10 code, checkout and the confirmation page.
