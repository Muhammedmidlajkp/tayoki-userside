# Home hero: images to shoot or export

The hero (`src/components/home/Hero.tsx`, styles under "home: hero" in `src/app/globals.css`) currently uses
two of your real product photos with only the background removed (`tools/images/cutout.py`):
06 Striped Knit Polo (front) and 01 Floral Jacquard Knit Tee (behind). There is no model photo yet.
When you have one, these are the sizes to deliver.

## Option A: a campaign photo (model wearing the knit)

| Use | Ratio | Master size | Exports (AVIF + WebP) | Where the subject goes |
|---|---|---|---|---|
| Desktop | 16:9 | 2560 × 1440 | 1280, 1920, 2560 wide | Right 55% of the frame. Keep the left 45% plain and dark (it sits under the headline), and the top 70 px clear for the menu. |
| Mobile | 4:5 | 1080 × 1350 | 640, 828, 1080 wide | Centred, head in the upper third. Shown as the top ~60% of the screen; the text sits below it, so no clear space is needed for copy. |

- Shoot against a plain navy or dark backdrop (or plan to grade to the hero navy `#1B2438`) so the white headline keeps its contrast (13.6:1 today). If the backdrop is lighter, the code needs a dark gradient behind the text.
- The garment must be the real piece: pattern, colours, collar, cuffs and fit exactly as the product photos.
- Keep each AVIF under about 150 KB at the widest size so the hero still loads in under 2.5 s on phones.

## Option B: more cut-outs (no model)

- Flat-lay or hanger-free photos, garment filling most of the frame, at least 1600 px on the long edge, plain background.
- Run `swift tools/images/mask.swift <photo> <mask.png>` for each, then `python3 tools/images/cutout.py <mask-dir> <numbers>`, then `npm run images`.
- To change which garments appear, edit the `garments` list near the top of `Hero.tsx`.
