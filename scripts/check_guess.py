"""Ask the site's feed for every home in data/guess.json exactly the way site/guess.js does, and open its photo. Prints results as notes on the run, without addresses or prices."""
import json, pathlib, re, urllib.parse, urllib.request
from update_lights import API
H = {"User-Agent": "jamespagerealtor-market-feed/1.0", "Accept": "application/json"}
d = json.loads((pathlib.Path(__file__).resolve().parent.parent / "data/guess.json").read_text())
def get(u, n=None):
    with urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=60) as r:
        return r.status, r.headers.get("content-type"), r.read()
out = []
for day, five in sorted(d["days"].items()):
    seen = set()
    for k, h in enumerate(five):
        q = {"siteId": 190557, "listingSource": "all listings", "uiConfig": "{}", "timezone": "GMT-0800", "excludeMlsOrg": "true", "page": 1, "pageSize": 200, "condition": json.dumps({"location": {"city": [h["city"] + ", OR"]}, "listingstatus": ["Active"], "propertytype": ["Single Family Home", "Condo", "Townhouse", "Mobile Home", "Manufactured Home"], "price": f'{h["band"][0]},{h["band"][1]}'})}
        try:
            l = json.loads(get(API + urllib.parse.urlencode(q, quote_via=urllib.parse.quote))[2].decode("utf-8-sig")).get("listings") or []
            x = next((x for x in l if str(x["id"]) == h["id"]), None); outside = sum(not h["band"][0] <= x["price"] <= h["band"][1] for x in l)
            if not x: out.append(f"{day[-2:]}.{k+1} {h['city']}: NOT FOUND among {len(l)}"); continue
            big = x["previewPicture"].replace("/original_", "/w1200_original_"); p = []
            for u in (big, x["previewPicture"]):
                try: s, t, b = get(u); p.append(f"{s} {t} {len(b)//1024}KB")
                except Exception as e: p.append(f"{type(e).__name__} {e}")
            by = x.get("listingProvided") or ""
            out.append(f"{day[-2:]}.{k+1} {h['city']}: found of {len(l)} ({outside} outside band), {x['propertyType']}, resized={big != x['previewPicture']} photo {p[0]} / original {p[1]}, office named={bool(by)} phone={bool(re.search(r'[0-9]{3}.?[0-9]{3}.?[0-9]{4}', by))} len={len(by)}, sqft {bool(float(x.get('sqft') or 0) > 400)}, link {x['detailUrl'][:16]}, price type {type(x['price']).__name__}, host {urllib.parse.urlparse(big).netloc}")
        except Exception as e:
            out.append(f"{day[-2:]}.{k+1} {h['city']}: {type(e).__name__} {e}")
print("::notice::" + "%0A".join(out))
