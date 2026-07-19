"""
Distribomb asset pipeline
==========================

Crops individual sprites from the design source and writes clean,
transparent PNGs into `public/assets/sprites/`.

Two kinds of source material live in `design-source/`:

1. Pre-cropped standalone art (player_stand.png, bot_stand.png, crate.png,
   grass.png, bomb.png, star.png) exported directly from the design tool.
   These are used as-is (background keyed out to transparent).

2. `assets_master_layout.png` — the master reference sheet. Tiles that
   don't have a standalone export (stone, wall, water, bush, flower) are
   cropped directly from fixed pixel regions on this sheet.

Run with:  python3 scripts/extract-sprites.py

Do NOT hand-edit files in public/assets/sprites/ — re-run this script
against the source material instead, so the pipeline stays reproducible.
"""

import os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE_DIR = os.path.join(ROOT, "design-source")
OUT_DIR = os.path.join(ROOT, "public", "assets", "sprites")

MASTER_SHEET = os.path.join(SOURCE_DIR, "assets_master_layout.png")
SHEET_BG = np.array([254, 243, 224])  # warm cream background of the sheet
WHITE_BG = np.array([255, 255, 255])  # background of standalone exports

# Fixed crop regions (x0, y0, x1, y1) measured on assets_master_layout.png.
# Only sprites without a standalone export need to live here.
MASTER_SHEET_REGIONS = {
    "stone": (528, 56, 600, 134),
    "wall": (609, 56, 676, 132),
    "water": (771, 56, 843, 134),
    "bush": (453, 160, 512, 223),
    "flower": (536, 160, 592, 224),
}

# Standalone pre-cropped exports -> output sprite name.
STANDALONE_SOURCES = {
    "player_stand.png": "player",
    "bot_stand.png": "robot",
    "crate.png": "crate",
    "grass.png": "grass",
    "bomb.png": "bomb",
    "star.png": "star",
}


def key_out_background(img: Image.Image, bg: np.ndarray, thresh: int = 15, gain: int = 5) -> Image.Image:
    """Convert a flat-background RGB image to RGBA with the background keyed to transparent."""
    arr = np.array(img.convert("RGB")).astype(int)
    diff = np.abs(arr - bg).sum(axis=2)
    alpha = np.clip((diff - thresh) * gain, 0, 255).astype("uint8")
    rgba = np.dstack([arr.astype("uint8"), alpha])
    return Image.fromarray(rgba, "RGBA")


def main() -> None:
    os.makedirs(OUT_DIR, exist_ok=True)

    # 1. Crop tiles from the master sheet.
    sheet = Image.open(MASTER_SHEET).convert("RGB")
    for name, box in MASTER_SHEET_REGIONS.items():
        cropped = sheet.crop(box)
        transparent = key_out_background(cropped, SHEET_BG)
        transparent.save(os.path.join(OUT_DIR, f"{name}.png"))
        print(f"cropped  {name:8s} <- assets_master_layout.png {box}")

    # 2. Key out backgrounds on standalone exports and copy through.
    for src_name, out_name in STANDALONE_SOURCES.items():
        src_path = os.path.join(SOURCE_DIR, src_name)
        img = Image.open(src_path)
        transparent = key_out_background(img, WHITE_BG)
        transparent.save(os.path.join(OUT_DIR, f"{out_name}.png"))
        print(f"processed {out_name:8s} <- {src_name}")

    print(f"\nDone. {len(MASTER_SHEET_REGIONS) + len(STANDALONE_SOURCES)} sprites written to {OUT_DIR}")


if __name__ == "__main__":
    main()
