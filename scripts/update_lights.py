"""Write data/lights.json: how many homes are for sale today, by town and by 400 metre square.

The homepage lights one lamp per home from this file. Only counts and, per town, a bare list of prices are saved, never a listing.
If the feed does not answer or the result looks wrong, yesterday's file stays.
"""
import collections, datetime as dt, json, math, pathlib, re, tempfile, time, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "lights.json"
API = "https://jamespagerealtor.com/api-site/search/realTimeListings?"
HOME = re.compile(r"single|condo|town|manufact|mobile|multi", re.I)
TOWNS = {"Bend": "bend", "Redmond": "redmond", "Sisters": "sisters", "Sunriver": "sunriver", "La Pine": "lapine", "Prineville": "prineville", "Madras": "madras"}
CELL, E0, N1 = 400, 573000, 4967000  # metres; the corner of the 3D map, UTM zone 10


def utm(lat, lon):
    """Latitude and longitude to UTM zone 10 metres."""
    a, f, k0 = 6378137.0, 1 / 298.257223563, 0.9996
    e2 = f * (2 - f); ep = e2 / (1 - e2); p, l = math.radians(lat), math.radians(lon + 123)
    n = a / math.sqrt(1 - e2 * math.sin(p) ** 2); t = math.tan(p) ** 2; c = ep * math.cos(p) ** 2; A = l * math.cos(p)
    m = a * ((1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256) * p - (3 * e2 / 8 + 3 * e2 ** 2 / 32 + 45 * e2 ** 3 / 1024) * math.sin(2 * p)
             + (15 * e2 ** 2 / 256 + 45 * e2 ** 3 / 1024) * math.sin(4 * p) - 35 * e2 ** 3 / 3072 * math.sin(6 * p))
    e = k0 * n * (A + (1 - t + c) * A ** 3 / 6 + (5 - 18 * t + t * t + 72 * c - 58 * ep) * A ** 5 / 120) + 500000
    nn = k0 * (m + n * math.tan(p) * (A * A / 2 + (5 - t + 9 * c + 4 * c * c) * A ** 4 / 24 + (61 - 58 * t + t * t + 600 * c - 330 * ep) * A ** 6 / 720))
    return e, nn


def page(n, condition=None, size=200):
    q = {"listingSource": "all listings", "page": n, "pageSize": size, "siteId": 190557,
         "condition": json.dumps(condition or {"location": {"county": ["Deschutes, OR", "Crook, OR", "Jefferson, OR"]}, "listingstatus": ["Active"]}),
         "uiConfig": "{}", "timezone": "GMT-0800", "excludeMlsOrg": "true"}
    for wait in (5, 30, 90, 0):
        try:
            u = urllib.request.Request(API + urllib.parse.urlencode(q, quote_via=urllib.parse.quote),
                                       headers={"User-Agent": "jamespagerealtor-market-feed/1.0", "Accept": "application/json"})
            with urllib.request.urlopen(u, timeout=60) as r:
                body = r.read().decode("utf-8-sig")
            if not body.strip():
                raise ValueError("blank reply")
            return json.loads(body)
        except Exception as e:
            err = e
            time.sleep(wait)
    raise err


COUNTY = {"county": ["Deschutes, OR", "Crook, OR", "Jefferson, OR"]}
KINDS = ["Single Family Home", "Condo", "Townhouse", "Mobile Home", "Manufactured Home"]
# "All homes" is the big button at the top of the homepage: the same filters as its link, so the number and the page agree
# the eight links under "By price" and "By home type" on the homepage, with the same words and the same filters
LINKS = {"All homes": {}, "Under $500,000": {"price": ",500000"}, "$500,000 to $800,000": {"price": "500000,800000"}, "$800,000 to $1.2 million": {"price": "800000,1200000"}, "Over $1.2 million": {"price": "1200000,"},
         "Single level homes": {"level(s)": ["One"]}, "Homes on an acre or more": {"acres": "1,"}, "Townhomes and condos": {"propertytype": ["Condo", "Townhouse"]}, "New construction": {"newconstructiony/n": ["Yes"]}}


def links():
    """The number each link's page shows. One that doesn't answer is left out, and that link simply has no number."""
    out = {}
    for name, more in LINKS.items():
        try:
            n = page(1, {"location": COUNTY, "listingstatus": ["Active"], "propertytype": KINDS, **more}, 1).get("counts")
            if n:
                out[name] = int(n)
        except Exception as e:
            print("no count for", name, e)
        time.sleep(0.4)
    return out


SUBKINDS = ["Single Family Residence", "Condominium", "Townhouse", "Manufactured On Land", "In Park"]


def prices(old):
    """Every asking price in each town, in thousands and rounded up, asked with the very filters Compare Cities uses, so the homepage and that page count the same homes."""
    out = {}
    for city, key in TOWNS.items():
        try:
            want = {"location": {"city": [city + ", OR"]}, "listingstatus": ["Active"], "propertytype": KINDS, "propertysubtype": SUBKINDS}
            got, total = {}, 0
            for n in range(1, 12):
                j = page(n, want)
                total = j.get("counts") or total
                got.update({x["id"]: math.ceil(float(x["price"]) / 1000) for x in j.get("listings") or [] if float(x.get("price") or 0) > 0})
                if not j.get("listings") or n >= (j.get("totalPage") or 0):
                    break
                time.sleep(0.4)
            if not got or len(got) < total * 0.97:
                raise ValueError(f"only {len(got)} of {total}")
            out[key] = sorted(got.values())
        except Exception as e:
            print("prices kept from the last run for", city, e)
            if key in (old or {}).get("prices", {}):
                out[key] = old["prices"][key]
    return out


def main():
    rows, total = {}, 0
    for n in range(1, 40):
        j = page(n)
        total = j.get("counts") or total
        for x in j.get("listings") or []:
            rows[x["id"]] = x
        if not j.get("listings") or n >= (j.get("totalPage") or 0):
            break
        time.sleep(0.4)
    if len(rows) < total * 0.97:
        raise ValueError(f"only {len(rows)} of {total} listings came back")
    pathlib.Path(tempfile.gettempdir(), "jp-homes.json").write_text(json.dumps(list(rows.values())))  # update_guess.py picks from the same list, so the site is asked once
    cells, towns = collections.Counter(), collections.Counter()
    for x in rows.values():
        if x.get("listingStatus") != "Active" or not HOME.search(x.get("propertyType") or "") or "land" in (x.get("propertyType") or "").lower():
            continue
        try:
            e, n = utm(float(x["latitude"]), float(x["longitude"]))
        except (TypeError, ValueError, KeyError):
            continue
        c = (int((e - E0) // CELL), int((N1 - n) // CELL))
        if 0 <= c[0] < 312 and 0 <= c[1] < 382:
            cells[c] += 1
            if x.get("city") in TOWNS:
                towns[TOWNS[x["city"]]] += 1
    homes = sum(cells.values())
    old = json.loads(OUT.read_text()) if OUT.exists() else None
    if not 700 < homes < 6000 or len(towns) != len(TOWNS) or (old and abs(homes / old["homes"] - 1) > 0.35):
        raise ValueError(f"unlikely count {homes}, was {old and old['homes']}")
    now = dt.datetime.now(dt.timezone.utc) - dt.timedelta(hours=8)
    flat = [v for (x, z), c in sorted(cells.items()) for v in (x, z, c)]
    OUT.write_text(json.dumps({"checked": now.date().isoformat(), "homes": homes, "towns": dict(towns), "prices": prices(old), "links": links(), "cell": CELL, "cells": flat}, separators=(",", ":")) + "\n")
    print("lights:", homes, dict(towns), len(cells), "squares")


if __name__ == "__main__":
    main()
