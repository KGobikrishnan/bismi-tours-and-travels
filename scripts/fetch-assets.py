"""Fetch illustrative, openly licensed Commons photographs for this concept."""
import html
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path
from PIL import Image, ImageOps
from io import BytesIO

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/images"
OUT.mkdir(parents=True, exist_ok=True)
QUERIES = {
    "munnar": "Munnar tea plantation",
    "ooty": "Ooty",
    "kodaikanal": "Kodaikanal lake",
    "alleppey": "Kerala houseboat",
    "tirupati": "Tirumala temple",
    "sabarimala": "Sabarimala",
    "temple": "Tamil Nadu temple gopuram",
    "hills": "Western Ghats landscape",
    "van": "India tourist bus",
    "tempo": "Force Traveller",
    "innova": "Toyota Innova",
    "crysta": "Toyota Innova Crysta",
    "tavera": "Chevrolet Tavera",
    "etios": "Toyota Etios",
    "dzire": "Swift Dzire",
}

def request(url):
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "BismiConceptAssetResearch/1.0"})
            with urllib.request.urlopen(req, timeout=40) as response:
                return response.read()
        except Exception:
            if attempt == 3:
                raise
            time.sleep(2 ** attempt)

def clean(value):
    return html.unescape(re.sub(r"<[^>]+>", "", value)).strip()

def fetch(item):
    key, query = item
    params = urllib.parse.urlencode({
        "action": "query", "format": "json", "generator": "search",
        "gsrsearch": query, "gsrnamespace": 6, "gsrlimit": 20,
        "prop": "imageinfo", "iiprop": "url|size|extmetadata", "iiurlwidth": 1280,
    })
    data = json.loads(request("https://commons.wikimedia.org/w/api.php?" + params))
    pages = sorted(data.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 999))
    for page in pages:
        info = page["imageinfo"][0]
        meta = info.get("extmetadata", {})
        license_name = clean(meta.get("LicenseShortName", {}).get("value", ""))
        if not re.search(r"^(CC BY|CC0|Public domain|Attribution|Creative Commons Attribution)", license_name, re.I):
            continue
        if "GFDL" in license_name or info["width"] < 700:
            continue
        if key in ("munnar", "hills", "ooty", "kodaikanal", "alleppey") and info["width"] < info["height"]:
            continue
        try:
            try:
                raw = request(info.get("thumburl", info["url"]))
            except Exception:
                raw = request(info["url"])
            img = ImageOps.exif_transpose(Image.open(BytesIO(raw))).convert("RGB")
            img.thumbnail((1600, 1200))
            img.save(OUT / f"{key}.webp", "WEBP", quality=84, method=6)
            img.thumbnail((640, 480))
            img.save(OUT / f"{key}-sm.webp", "WEBP", quality=78, method=6)
            return key, {"title": page["title"], "source": info["descriptionurl"],
                         "author": clean(meta.get("Artist", {}).get("value", "See source")),
                         "license": license_name, "licenseUrl": clean(meta.get("LicenseUrl", {}).get("value", "")),
                         "changes": "Resized and converted to WebP"}
        except Exception as error:
            print(key, "candidate failed", error, flush=True)
    raise RuntimeError(f"No suitable image for {key}")

attribution = ROOT / "asset-attribution.json"
results = json.loads(attribution.read_text()) if attribution.exists() else {}
for item in QUERIES.items():
    if item[0] in results:
        continue
    try:
        key, record = fetch(item)
        results[key] = record
        attribution.write_text(json.dumps(results, indent=2, ensure_ascii=False))
        print(key, record["title"], flush=True)
    except Exception as error:
        print(item[0], "failed", error, flush=True)
    time.sleep(2)
(ROOT / "asset-attribution.json").write_text(json.dumps(results, indent=2, ensure_ascii=False))
