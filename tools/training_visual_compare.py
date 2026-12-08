"""Compose reference and current-capture screenshots side by side.

Reads the 390px captures written by training_capture.py and pairs them with the
reference frames used by training_pixel_diff.py. Both sides are scaled to the
same width, so geometry, banners, gradients and typography can be compared at a
glance. States may differ (empty vs filled inventory, different timers), so this
is a visual review aid, not a pixel-equality certificate.
"""
from pathlib import Path

from PIL import Image, ImageDraw

from training_pixel_diff import REFS

ROOT = Path(__file__).resolve().parents[1]
CAPTURES = ROOT / "visual-audit/ref-compare"
OUT = ROOT / "visual-audit/compare"
WIDTH = 390
GAP = 10
LABEL = 22


def fit(image: Image.Image, width: int) -> Image.Image:
    if image.width == width:
        return image
    height = round(image.height * width / image.width)
    return image.resize((width, height), Image.LANCZOS)


def compose(screen: str, reference: Path, capture: Path) -> Path | None:
    if not capture.exists() or not reference.exists():
        return None
    left = fit(Image.open(reference).convert("RGB"), WIDTH)
    right = fit(Image.open(capture).convert("RGB"), WIDTH)
    height = max(left.height, right.height) + LABEL
    canvas = Image.new("RGB", (WIDTH * 2 + GAP, height), (16, 16, 16))
    canvas.paste(left, (0, LABEL))
    canvas.paste(right, (WIDTH + GAP, LABEL))
    draw = ImageDraw.Draw(canvas)
    draw.text((8, 6), f"reference · {screen}", fill=(150, 150, 150))
    draw.text((WIDTH + GAP + 8, 6), f"current · {screen}", fill=(190, 190, 230))
    target = OUT / f"{screen}.png"
    canvas.save(target)
    return target


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    made = 0
    missing = []
    for screen, rel in REFS.items():
        target = compose(screen, ROOT / rel, CAPTURES / f"390-{screen}.png")
        if target:
            made += 1
            print(f"{screen}: {target.relative_to(ROOT)}")
        else:
            missing.append(screen)
    print(f"composed {made}/{len(REFS)}")
    if missing:
        print("missing:", ", ".join(missing))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
