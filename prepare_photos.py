"""Prepare licensed photographic assets for the static storefront.

Run from any directory. No images are downloaded in the visitor's browser.
"""
import io
import json
import time
from pathlib import Path
from urllib.request import Request, urlopen
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent
LIMIT = 35 * 1024 * 1024

def main():
    assets = ROOT / "demo" / "photos"
    assets.mkdir(parents=True, exist_ok=True)
    manifest = json.loads((ROOT / "photo-sources.json").read_text(encoding="utf-8"))
    for photo in manifest:
        target = assets / (photo["id"] + ".jpg")
        for attempt in range(3):
            try:
                req = Request(photo["url"], headers={"User-Agent": "TopSportPortfolio/1.0 (licensed Pexels photo preparation)"})
                with urlopen(req, timeout=40) as response:
                    raw = response.read(LIMIT + 1)
                if len(raw) > LIMIT:
                    raise ValueError("Image exceeds download size limit")
                with Image.open(io.BytesIO(raw)) as original:
                    image = ImageOps.exif_transpose(original).convert("RGB")
                    if max(image.size) < 1600:
                        raise ValueError("Source resolution below 1600 pixels")
                    image.thumbnail((1920, 1920), Image.Resampling.LANCZOS)
                    image.save(target, "JPEG", quality=89, optimize=True, progressive=True)
                print(photo["id"], image.size, target.stat().st_size)
                break
            except Exception:
                if attempt == 2:
                    raise
                time.sleep(2 ** attempt)

if __name__ == "__main__":
    main()
