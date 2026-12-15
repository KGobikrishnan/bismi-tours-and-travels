import html
import json
import re
import urllib.parse
import urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
title = "File:Munnar - Tea Plantations.jpg"
params = urllib.parse.urlencode({"action": "query", "format": "json", "titles": title, "prop": "imageinfo", "iiprop": "url|extmetadata"})
def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "BismiConceptAssetResearch/1.0"})
    with urllib.request.urlopen(req, timeout=60) as response:
        return response.read()
data = json.loads(get("https://commons.wikimedia.org/w/api.php?" + params))
info = next(iter(data["query"]["pages"].values()))["imageinfo"][0]
meta = info["extmetadata"]
def clean(key):
    return html.unescape(re.sub(r"<[^>]+>", "", meta.get(key, {}).get("value", ""))).strip()
print(clean("LicenseShortName"), flush=True)
assert clean("LicenseShortName").startswith(("CC BY", "CC0", "Public domain"))
img = ImageOps.exif_transpose(Image.open(BytesIO(get(info["url"])))).convert("RGB")
print(img.size, flush=True)
img.thumbnail((2400, 1600))
img.save(root / "public/images/hero-munnar.webp", quality=87, method=6)
img.thumbnail((960, 640))
img.save(root / "public/images/hero-munnar-sm.webp", quality=82, method=6)
path = root / "asset-attribution.json"
records = json.loads(path.read_text())
records["hero-munnar"] = {"title": title, "source": info["descriptionurl"], "author": clean("Artist"), "license": clean("LicenseShortName"), "licenseUrl": clean("LicenseUrl"), "changes": "Resized and converted to WebP"}
path.write_text(json.dumps(records, indent=2, ensure_ascii=False))
