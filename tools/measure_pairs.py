#!/usr/bin/env python3
"""Measure block boxes in the 3-panel compare images.

usage: measure_pairs.py <image> <color-hex> [tol]
Reports, for each reference/Riki panel, the bbox of pixels close to a color,
and the tallest run of such pixels in the centre column.
"""
import sys
from PIL import Image

PANELS = [(0, 394), (399, 790), (792, 1184)]


def bbox(im, x0, x1, rgb, tol):
    pix = im.load()
    xs, ys = [], []
    for y in range(im.height):
        for x in range(x0, x1):
            c = pix[x, y][:3]
            if all(abs(a - b) <= tol for a, b in zip(c, rgb)):
                xs.append(x - x0)
                ys.append(y)
    if not xs:
        return None
    return (min(xs), min(ys), max(xs), max(ys), len(xs))


def runs(im, x, rgb, tol):
    pix = im.load()
    out, cur = [], None
    for y in range(im.height):
        c = pix[x, y][:3]
        hit = all(abs(a - b) <= tol for a, b in zip(c, rgb))
        if hit and cur is None:
            cur = y
        elif not hit and cur is not None:
            out.append((cur, y - 1, y - cur))
            cur = None
    if cur is not None:
        out.append((cur, im.height - 1, im.height - cur))
    return out


def main():
    path = sys.argv[1]
    rgb = tuple(int(sys.argv[2][i:i + 2], 16) for i in (0, 2, 4))
    tol = int(sys.argv[3]) if len(sys.argv) > 3 else 6
    im = Image.open(path).convert("RGB")
    print(path, im.size, "color #%02x%02x%02x" % rgb, "tol", tol)
    for i, (a, b) in enumerate(PANELS[:2]):
        print("panel", i, bbox(im, a, b, rgb, tol))
        col = a + (b - a) // 2
        print("  runs at x=%d" % col, runs(im, col, rgb, tol)[:8])


if __name__ == "__main__":
    main()
