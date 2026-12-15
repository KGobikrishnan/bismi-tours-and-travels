import html
import json
import re
import urllib.parse
import urllib.request
import time
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
selected = {
    "tavera": "2004IndiaTavera279.jpg",
    "van": "Force Traveller, Leh-Manali Highway.jpg",
}
def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "BismiConceptAssetResearch/1.0"})
    with urllib.request.urlopen(req, timeout=60) as response:
        return response.read()
def clean(value):
    return html.unescape(re.sub(r"<[^>]+>", "", value)).strip()
path = root / "asset-attribution.json"
records = json.loads(path.read_text())
for key, title in selected.items():
    try:
        params = urllib.parse.urlencode({"action": "query", "format": "json", "titles": "File:" + title, "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 1280})
        data = json.loads(get("https://commons.wikimedia.org/w/api.php?" + params))
        info = next(iter(data["query"]["pages"].values()))["imageinfo"][0]
        meta = info["extmetadata"]
        value = lambda k: clean(meta.get(k, {}).get("value", ""))
        assert value("LicenseShortName").startswith(("CC BY", "CC0", "Public domain"))
        try:
            raw = get(info["thumburl"])
        except Exception:
            raw = get(info["url"])
        img = ImageOps.exif_transpose(Image.open(BytesIO(raw))).convert("RGB")
        img.thumbnail((1600, 1200))
        img.save(root / f"public/images/{key}.webp", quality=84, method=6)
        img.thumbnail((640, 480))
        img.save(root / f"public/images/{key}-sm.webp", quality=78, method=6)
        records[key] = {"title": "File:" + title, "source": info["descriptionurl"], "author": value("Artist"), "license": value("LicenseShortName"), "licenseUrl": value("LicenseUrl"), "changes": "Resized and converted to WebP"}
        path.write_text(json.dumps(records, indent=2, ensure_ascii=False))
        print(key, "done", flush=True)
    except Exception as exc:
        print(key, exc, flush=True)
    time.sleep(3)
