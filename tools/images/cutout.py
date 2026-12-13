"""Transparent cut-outs of real product photos for the home hero.

The garment pixels are the original photo; only the background is made transparent using
the Apple Vision subject mask (tools/images/mask.swift). Cropped to the garment, nothing else changed.
Checks that every fully-opaque pixel equals the original.

Usage: python3 tools/images/cutout.py <mask-dir> 06 10
"""
import glob, os, sys
import numpy as np
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
RAW = os.path.join(ROOT, "assets/products/raw")
OUT = os.path.join(ROOT, "assets/products/cutout")
os.makedirs(OUT, exist_ok=True)
masks = sys.argv[1]
for num in sys.argv[2:]:
    path = glob.glob(os.path.join(RAW, f"{num}-*.jpg"))[0]
    name = os.path.basename(path)[:-4]
    img = Image.open(path).convert("RGB")
    m = np.array(Image.open(os.path.join(masks, name + ".png")).convert("L").resize(img.size)).astype(np.uint8)
    m[m < 8] = 0
    # Fill holes the mask left inside the garment (background is whatever is reachable from the
    # image border). Filled pixels show the original photo, so nothing is invented.
    bg = m < 255  # anything not fully opaque; enclosed pockets of it are holes
    reach = np.zeros_like(bg)
    reach[0, :], reach[-1, :], reach[:, 0], reach[:, -1] = bg[0, :], bg[-1, :], bg[:, 0], bg[:, -1]
    while True:  # grow the border-connected background until it stops changing
        grown = reach.copy()
        grown[1:, :] |= reach[:-1, :]; grown[:-1, :] |= reach[1:, :]
        grown[:, 1:] |= reach[:, :-1]; grown[:, :-1] |= reach[:, 1:]
        grown &= bg
        if np.array_equal(grown, reach): break
        reach = grown
    holes = bg & ~reach
    m[holes] = 255
    print(num, "hole pixels filled:", int(holes.sum()))
    rgba = np.dstack([np.array(img), m])
    ys, xs = np.where(m > 128)
    pad = 24
    x0, x1 = max(0, xs.min() - pad), min(img.width, xs.max() + pad)
    y0, y1 = max(0, ys.min() - pad), min(img.height, ys.max() + pad)
    out = rgba[y0:y1, x0:x1]
    full = out[..., 3] == 255
    same = np.array_equal(out[..., :3][full], np.array(img)[y0:y1, x0:x1][full])
    Image.fromarray(out).save(os.path.join(OUT, f"{num}-cutout.png"), optimize=True)
    print(num, name, f"{x1-x0}x{y1-y0}", "garment pixels unchanged:", same)
