#!/usr/bin/env python3
"""Rank structural differences in every compare/*.png pair.

Splits each image into its reference and RIKI panels, resizes RIKI to the
reference panel, and scores 24 px blocks by edge-map difference. Prints the
strongest blocks so the next fixes target real geometry, not color or data.

usage: scan_compare.py [dir]
"""
import sys
from pathlib import Path

from PIL import Image, ImageFilter, ImageChops, ImageStat

ROOT = Path(__file__).resolve().parent.parent
DIR = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "compare"


def panels(im):
    w, h = im.size
    if w % 3 == 0 or abs(w / 3 - 394) < 4:
        step = w / 3
        return [im.crop((round(i * step), 0, round((i + 1) * step), h)) for i in range(3)]
    if w > 1400 and h > 1400:            # 2x2 grid
        return [im.crop((0, 0, w // 2, h // 2)), im.crop((w // 2, 0, w, h // 2))]
    return [im.crop((0, 0, w // 2, h)), im.crop((w // 2, 0, w, h))]


def main():
    rows = []
    for f in sorted(DIR.glob("*.png")):
        im = Image.open(f).convert("RGB")
        ps = panels(im)
        if len(ps) < 2:
            continue
        ref, riki = ps[0], ps[1]
        riki = riki.resize(ref.size, Image.LANCZOS)
        er = ref.convert("L").filter(ImageFilter.FIND_EDGES)
        ek = riki.convert("L").filter(ImageFilter.FIND_EDGES)
        d = ImageChops.difference(er, ek)
        st = ImageStat.Stat(d)
        mean = sum(st.mean) / 3
        # block scores
        bs, w, h = 24, d.width, d.height
        px = d.load()
        blocks = []
        for by in range(0, h - bs, bs):
            for bx in range(0, w - bs, bs):
                s = 0
                for y in range(by, by + bs, 3):
                    for x in range(bx, bx + bs, 3):
                        s += px[x, y]
                if s:
                    blocks.append((s, bx, by))
        blocks.sort(reverse=True)
        top = blocks[:3]
        rows.append((mean, f.name, ref.size, top))
    rows.sort(reverse=True)
    for mean, name, size, top in rows:
        spots = " ".join("%d@%d,%d" % (s, x, y) for s, x, y in top)
        print("%-26s %-10s mean %5.1f  top %s" % (name, "%dx%d" % size, mean, spots))


if __name__ == "__main__":
    main()
