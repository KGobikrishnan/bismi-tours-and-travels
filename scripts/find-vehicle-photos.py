import json
import urllib.parse
import urllib.request
import time

for term in ["Innova Crysta", "Force Traveller", "Chevrolet Tavera", "Swift Dzire", "20 seater van India"]:
    params = urllib.parse.urlencode({"action": "query", "format": "json", "generator": "search", "gsrsearch": term, "gsrnamespace": 6, "gsrlimit": 30, "prop": "imageinfo", "iiprop": "url|extmetadata"})
    try:
        req = urllib.request.Request("https://commons.wikimedia.org/w/api.php?" + params, headers={"User-Agent": "BismiConceptAssetResearch/1.0"})
        with urllib.request.urlopen(req, timeout=40) as res:
            data = json.load(res)
        print("\n", term, flush=True)
        for page in data.get("query", {}).get("pages", {}).values():
            meta = page["imageinfo"][0].get("extmetadata", {})
            print(page["title"], "|", meta.get("LicenseShortName", {}).get("value"), flush=True)
    except Exception as exc:
        print(exc, flush=True)
    time.sleep(3)
