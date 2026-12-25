"""Write data/guess.json: which five homes the price game (site/guess.js) shows, for today and the two days after.

Only the listing's number, its town and a wide price band are saved, never an address, a photo or a price.
The page looks each home up in the site's own feed, so what visitors see is always the listing as it stands now.
Homes are picked by town and price range only, at random. If the feed fails, the old file stays; it already holds the next days.
"""
import datetime as dt, json, pathlib, random, re, tempfile, urllib.parse, urllib.request
import update_lights
from update_lights import API, HOME

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "guess.json"
SLOTS = [(["Redmond"], 300e3, 650e3), (["Bend"], 400e3, 950e3), (["La Pine", "Prineville", "Madras"], 200e3, 600e3),
         (["Sisters", "Sunriver", "Bend"], 650e3, 1.8e6), (["Bend", "Sisters", "Sunriver", "Redmond", "Prineville"], 2.4e6, 2e7)]


def num(v):
    try:
        return float(v or 0)
    except ValueError:
        return 0


def fair(x):
    """A whole home with a photo and enough facts to guess from."""
    kind, price, sqft = x.get("propertyType") or "", num(x.get("price")), num(x.get("sqft"))
    return (x.get("listingStatus") == "Active" and HOME.search(kind) and not re.search("land|multi", kind, re.I) and x.get("previewPicture")
            and x.get("detailUrl") and num(x.get("bedrooms")) > 0 and num(x.get("bathrooms")) > 0 and sqft > 400 and price / sqft > 90)


def band(price):
    """A price range about 15% wide that holds the price somewhere inside it, not in the middle."""
    r = random.uniform(.03, .12)
    return [int(price * (1 - r) // 1000 * 1000), int(price * (1 + .15 - r) // 1000 * 1000 + 1000)]


def main():
    got = pathlib.Path(tempfile.gettempdir(), "jp-homes.json")
    if not got.exists():
        update_lights.main()
    rows = {str(x["id"]): x for x in json.loads(got.read_text())}
    homes = {i: x for i, x in rows.items() if fair(x)}
    if len(homes) < 500:
        raise ValueError(f"only {len(homes)} homes to pick from")
    old = json.loads(OUT.read_text()) if OUT.exists() else {"days": {}, "used": []}
    today = (dt.datetime.now(dt.timezone.utc) - dt.timedelta(hours=8)).date()
    days, used = {}, list(old["used"])
    for k in range(-1, 3):
        d = (today + dt.timedelta(days=k)).isoformat()
        now = old["days"].get(d)
        if k <= 0 and now:  # a day that has begun never changes, so everyone keeps the same five
            days[d] = now
            continue
        if k < 0:
            continue
        five = []
        for s, (towns, lo, hi) in enumerate(SLOTS):
            keep = now and now[s]
            if keep and keep["id"] in homes and keep["band"][0] <= num(homes[keep["id"]]["price"]) <= keep["band"][1]:
                five.append(keep)
                continue
            fits = [i for i, x in homes.items() if x.get("city") in towns and lo <= num(x["price"]) < hi]
            i = random.choice([i for i in fits if i not in used] or fits)
            used.append(i)
            five.append({"id": i, "city": homes[i]["city"], "band": band(num(homes[i]["price"]))})
        days[d] = five
    OUT.write_text(json.dumps({"checked": today.isoformat(), "days": days, "used": used[-150:]}, separators=(",", ":")) + "\n")
    print("guess:", len(homes), "homes to pick from,", {d: [h["city"] for h in v] for d, v in days.items()})
    # does the site's search find one home by town and price, the way the page will ask for it?
    h = days[today.isoformat()][0]
    q = {"siteId": 190557, "listingSource": "all listings", "uiConfig": "{}", "timezone": "GMT-0800", "excludeMlsOrg": "true", "page": 1, "pageSize": 100,
         "condition": json.dumps({"location": {"city": [h["city"] + ", OR"]}, "listingstatus": ["Active"], "price": f'{h["band"][0]},{h["band"][1]}'})}
    r = json.loads(urllib.request.urlopen(urllib.request.Request(API + urllib.parse.urlencode(q, quote_via=urllib.parse.quote),
        headers={"User-Agent": "jamespagerealtor-market-feed/1.0", "Accept": "application/json"}), timeout=60).read().decode("utf-8-sig"))
    l = r.get("listings") or []
    print("::notice::lookup:", len(l), "homes in the band, found:", any(str(x["id"]) == h["id"] for x in l), "| fields:", sorted(l[0])[:0] if not l else [k for k in ("previewPicture", "listingProvided", "detailUrl", "builtYear", "lotSize", "address") if l[0].get(k)])


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        print(f"::error::price game: {type(e).__name__}: {e}")
        raise
