"""Encode the site's photographs as base64 data URIs for Firestore.

The project has no Storage bucket, so every picture has to live inside the
document that uses it. Firestore caps a document at 1 MiB and base64 costs
about a third more than the bytes it encodes, so each photo is resized and
re-encoded until it fits the per-image budget - the same thing the admin
panel does in the browser when someone uploads.

    python tools/encode-images.py <manifest.json> [--budget KB] [--edge PX]

Writes {"assets/img/...": "data:image/jpeg;base64,...."} for every image
referenced by data.js, which tools/seed-firestore.mjs then substitutes in.
"""
import base64
import io
import json
import re
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
QUALITY_STEPS = [85, 78, 70, 62, 55, 48, 40]


def referenced_images(data_js: str):
    """Every assets/img/... path data.js mentions, in first-seen order."""
    seen = []
    for match in re.finditer(r'"(assets/img/[^"]+\.(?:jpe?g|png|webp))"', data_js):
        if match.group(1) not in seen:
            seen.append(match.group(1))
    return seen


def encode(path: Path, budget: int, max_edge: int):
    """Shrink and re-encode until the data URI fits the budget."""
    img = Image.open(path)
    if img.mode not in ("RGB", "L"):
        # JPEG has no alpha; flatten onto white so corners are not black.
        backdrop = Image.new("RGB", img.size, (255, 255, 255))
        backdrop.paste(img, mask=img.split()[-1] if "A" in img.mode else None)
        img = backdrop
    else:
        img = img.convert("RGB")

    for edge in (max_edge, 1280, 1024, 820, 640):
        scaled = img.copy()
        scaled.thumbnail((edge, edge), Image.LANCZOS)
        for quality in QUALITY_STEPS:
            buf = io.BytesIO()
            scaled.save(buf, format="JPEG", quality=quality, optimize=True,
                        progressive=True)
            uri = "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()
            if len(uri) <= budget:
                return uri, scaled.size, quality

    raise SystemExit(f"{path} will not fit in {budget} bytes even at 640px")


def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)

    out_path = Path(sys.argv[1])
    budget = 1024 * int(_flag("--budget", 180))
    max_edge = int(_flag("--edge", 1400))

    data_js = (ROOT / "assets/js/data.js").read_text(encoding="utf-8")
    paths = referenced_images(data_js)

    manifest, total, missing = {}, 0, []
    print(f"{'image':58s} {'pixels':>12s} {'q':>3s} {'stored':>9s}")

    for rel in paths:
        src = ROOT / rel
        if not src.exists():
            missing.append(rel)
            continue
        uri, size, quality = encode(src, budget, max_edge)
        manifest[rel] = uri
        total += len(uri)
        print(f"{rel[-58:]:58s} {size[0]:5d}x{size[1]:<6d} {quality:3d} "
              f"{len(uri)/1024:7.0f} KB")

    out_path.write_text(json.dumps(manifest), encoding="utf-8")

    print(f"\n{len(manifest)} images encoded, {total/1024/1024:.2f} MB of base64 in total.")
    if missing:
        print(f"{len(missing)} missing on disk: " + ", ".join(missing))
    print(f"Manifest written to {out_path}")


def _flag(name, default):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


if __name__ == "__main__":
    main()
