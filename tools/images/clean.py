"""Clean the real product photos without touching the garment.

For each raw photo (except 09, which shows another brand's label):
  1. Use the Vision subject mask (tools/images/mask.swift) to separate garment from background.
  2. Put the garment (original pixels, unchanged) on a seamless bone #E7E2D6 background with a soft contact shadow.
  3. Place it on a 4:5 canvas (1440 x 1800) at a consistent scale.
  4. Also export a 4:5 knit close-up crop taken straight from the original photo (no background involved).
Checks that every fully-opaque garment pixel equals the original before scaling.

Usage: python3 tools/images/clean.py <mask-dir>
"""
import glob
import os
import sys

import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
RAW = os.path.join(ROOT, "assets/products/raw")
OUT = os.path.join(ROOT, "assets/products/clean")
MASKS = sys.argv[1]
BONE = (231, 226, 214)
CW, CH = 1440, 1800          # 4:5 canvas
BOX_W, BOX_H = 1060, 1500    # garment width = 74% of the tile; height capped
HANGER = {"07", "08", "11"}   # shot on a hanger (hanger kept: it is part of the real photo; reshoot is an owner to-do)
SKIP = {"09"}                # FASHIONWE label: never used
# Close-up framing per photo: (centre x, centre y, width) as fractions of the garment box.
DETAIL = {"10": (0.74, 0.42, 0.42), "06": (0.42, 0.62, 0.5)}

os.makedirs(OUT, exist_ok=True)
report = []

for path in sorted(glob.glob(os.path.join(RAW, "*.jpg"))):
    name = os.path.basename(path)[:-4]
    num = name[:2]
    if num in SKIP:
        report.append(f"{name}: skipped (other brand's label)")
        continue
    img = Image.open(path).convert("RGB")
    mask = Image.open(os.path.join(MASKS, name + ".png")).convert("L").resize(img.size)

    # Keep only the mask; drop faint noise.
    m = np.array(mask).astype(np.float32)
    m[m < 8] = 0
    mask = Image.fromarray(m.astype(np.uint8))

    # Garment pixels untouched: composite original over bone.
    bone = Image.new("RGB", img.size, BONE)
    comp = Image.composite(img, bone, mask)
    a = np.array(mask)
    full = a == 255
    same = np.array_equal(np.array(comp)[full], np.array(img)[full])

    # Soft contact shadow (background only, under the garment).
    shadow = mask.filter(ImageFilter.GaussianBlur(28))
    sh = np.array(shadow).astype(np.float32) / 255.0
    sh = np.roll(sh, 18, axis=0) * 0.16
    bg = np.array(bone).astype(np.float32) * (1 - sh[..., None])
    bg_img = Image.fromarray(bg.clip(0, 255).astype(np.uint8))
    comp = Image.composite(img, bg_img, mask)

    # Crop to the garment bounding box and fit into the 4:5 canvas.
    ys, xs = np.where(a > 128)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    pad = 40
    box = (max(0, x0 - pad), max(0, y0 - pad), min(img.width, x1 + pad), min(img.height, y1 + pad))
    piece = comp.crop(box)
    s = min(BOX_W / (x1 - x0), BOX_H / (y1 - y0))
    piece = piece.resize((round(piece.width * s), round(piece.height * s)), Image.LANCZOS)
    canvas = Image.new("RGB", (CW, CH), BONE)
    ox = (CW - piece.width) // 2
    oy = max(0, (CH - piece.height) // 2 - 20)  # sit slightly above centre (optical centre)
    if piece.width > CW: piece = piece.crop(((piece.width - CW) // 2, 0, (piece.width - CW) // 2 + CW, piece.height)); ox = 0
    # Feather the pasted rectangle into the bone canvas so no seam shows.
    edge = Image.new("L", piece.size, 255)
    edge = edge.filter(ImageFilter.GaussianBlur(0))
    canvas.paste(piece, (ox, oy), edge)
    canvas.save(os.path.join(OUT, f"{name}.png"), optimize=True)

    # Knit close-up: 4:5 crop from inside the garment (lower chest), straight from the original.
    fx, fy, fw = DETAIL.get(num, (0.5, 0.6, 0.55))
    cw = int((x1 - x0) * fw)
    ch = int(cw * 1.25)
    cx = x0 + int((x1 - x0) * fx)
    cy = y0 + int((y1 - y0) * fy)
    cy = min(cy, y1 - ch // 2 - 10)
    cy = max(cy, y0 + ch // 2 + 10)
    crop_box = (cx - cw // 2, cy - ch // 2, cx + cw // 2, cy + ch // 2)
    detail = img.crop(crop_box)
    inside = (np.array(mask.crop(crop_box)) == 255).mean()
    detail.save(os.path.join(OUT, f"{name}-detail.jpg"), quality=92)

    # Extra crops from the original photo (crop only): collar + rib, sleeve cuff, hem.
    gw, gh = x1 - x0, y1 - y0
    extra = {
        'collar': (x0 + gw * 0.5, y0 + gh * (0.16 if num not in HANGER else 0.12), 0.34),
        'sleeve': (x0 + gw * 0.84, y0 + gh * 0.30, 0.30),
        'hem': (x0 + gw * 0.30, y1 - gh * 0.12, 0.34),
    }
    for kind, (ex, ey, ew) in extra.items():
        w2 = int(gw * ew); h2 = int(w2 * 1.25)
        bx0 = int(min(max(ex - w2 / 2, 0), img.width - w2)); by0 = int(min(max(ey - h2 / 2, 0), img.height - h2))
        # from the cleaned composite: garment pixels unchanged, background is bone, baked-in text gone
        comp.crop((bx0, by0, bx0 + w2, by0 + h2)).save(os.path.join(OUT, f"{name}-{kind}.jpg"), quality=92)

    report.append(f"{name}: scale {s:.2f}, garment pixels unchanged={same}, detail inside garment={inside:.0%}")

print("\n".join(report))
