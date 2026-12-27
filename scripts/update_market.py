"""Write data/market.json: town sale medians, federal home price index, county population.

Town figures are medians computed from the MLS sold homes shown on jamespagerealtor.com.
Only the totals are saved, never individual listings. A figure that fails its checks keeps
its last good value.
"""
import csv, datetime as dt, io, json, pathlib, re, statistics, sys, time, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "market.json"
API = "https://jamespagerealtor.com/api-site/search/realTimeListings?"
MIN_SALES = {"bend": 1800, "redmond": 600, "sisters": 150, "sunriver": 110, "lapine": 210, "prineville": 230, "madras": 120}
TOWNS = {"bend": "Bend", "redmond": "Redmond", "sisters": "Sisters", "sunriver": "Sunriver",
         "lapine": "La Pine", "prineville": "Prineville", "madras": "Madras"}
HOME = re.compile(r"single|condo|town|manufact", re.I)
FIRST = "2026-01"  # the sold feed is complete from this month on


def get(url, headers=None):
    for wait in (5, 30, 90, 0):  # the site sometimes answers with a blank page for a short while
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=headers or {}), timeout=40) as r:
                body = r.read().decode("utf-8-sig")
            if not body.strip():
                raise ValueError("blank reply")
            return body
        except Exception as e:
            err = e
            time.sleep(wait)
    raise err


def month_add(ym, n):
    y, m = map(int, ym.split("-"))
    i = y * 12 + m - 1 + n
    return f"{i // 12}-{i % 12 + 1:02d}"


def whole_home(x):
    """False for a fractional ownership share, such as 1/10 of a Sunriver cabin sold for $36,000."""
    sqft = float(x.get("sqft") or 0)
    return not (sqft > 0 and x["soldPrice"] < 200000 and x["soldPrice"] / sqft < 60)


def sold(place):
    seen, stale = {}, 0
    for page in range(1, 40):
        q = {"listingSort": "MLS_LIST_DATE_L_DESC", "listingType": "sold-listing", "page": page, "pageSize": 200,
             "siteId": 190557, "listingSource": "sold listings",
             "condition": json.dumps({"location": place}), "uiConfig": "{}",
             "timezone": "GMT-0800", "excludeMlsOrg": "true"}
        j = json.loads(get(API + urllib.parse.urlencode(q, quote_via=urllib.parse.quote),
                           {"User-Agent": "jamespagerealtor-market-feed/1.0", "Accept": "application/json"}))
        rows = j.get("listings") or []
        for x in rows:
            seen[x["id"]] = x
        # Pages run from newest listed to oldest; stop after two pages in a row sold before the window.
        # A page can come back a row or two short, so only an empty page or the last page ends the list.
        stale = stale + 1 if rows and max((x.get("soldDateStr") or "") for x in rows) < FIRST else 0
        if not rows or stale == 2 or page >= (j.get("totalPage") or 0):
            break
        time.sleep(0.4)
    return [x for x in seen.values()
            if HOME.search(x.get("propertyType") or "") and (x.get("soldPrice") or 0) > 10000 and x.get("soldDateStr")
            and whole_home(x)]


def summary(rows, a, b):
    r = [x for x in rows if a <= x["soldDateStr"][:7] <= b]
    if not r:
        return None
    days = [(dt.date.fromisoformat(x["soldDateStr"][:10]) - dt.datetime.fromtimestamp(x["mlsListDateL"], dt.timezone.utc).date()).days
            for x in r if x.get("mlsListDateL")]
    days = [d for d in days if 0 <= d < 1500]
    return {"from": a, "to": b, "sales": len(r), "median": round(statistics.median(x["soldPrice"] for x in r)),
            "daysToClose": round(statistics.median(days)) if days else None}


def months(rows, last):
    """Sales and median for each full month in the feed, so a month can be compared with the same month a year earlier once the feed holds both."""
    out, m = {}, max(FIRST, month_add(last, -23))
    while m <= last:
        x = summary(rows, m, m)
        if x:
            out[m] = [x["sales"], x["median"]]
        m = month_add(m, 1)
    return out


def fred(series, n):
    rows = [r for r in list(csv.reader(io.StringIO(get(
        "https://fred.stlouisfed.org/graph/fredgraph.csv?id=" + series))))[1:] if len(r) > 1 and r[1] not in ("", ".")]
    return [[r[0], float(r[1])] for r in rows[-n:]]


def main():
    now = dt.datetime.now(dt.timezone.utc) - dt.timedelta(hours=8)
    # Sales can post a few days late, so a month counts once 6 days of the next one have passed.
    last = month_add(now.strftime("%Y-%m"), -1 if now.day >= 7 else -2)
    old = json.loads(OUT.read_text()) if OUT.exists() else {}
    out = {"checked": now.date().isoformat(), "through": last, "towns": dict(old.get("towns", {})),
           "hpi": old.get("hpi"), "population": dict(old.get("population", {}))}
    problems, missed, every = [], [], {}
    for key, name in TOWNS.items():
        if len(missed) > 1 and len(missed) == list(TOWNS).index(key):
            missed.append(f"{name}: skipped, the site is not answering")
            continue
        try:
            rows = sold({"city": [f"{name}, OR"]})
            every[key] = rows
            year = summary(rows, max(FIRST, month_add(last, -11)), last)
            month = summary(rows, last, last)
            recent = summary(rows, max(FIRST, month_add(last, -2)), last)
            q3 = summary([x for x in rows if "Single" in x["propertyType"]], max(FIRST, month_add(last, -2)), last)
            if not year or year["sales"] < MIN_SALES[key] * 0.9 or not 150000 < year["median"] < 3000000:
                raise ValueError(f"unlikely result {year}")
            prev = out["towns"].get(key)
            if prev and abs(year["median"] / prev["year"]["median"] - 1) > 0.2:
                raise ValueError(f"median moved from {prev['year']['median']} to {year['median']}")
            if prev and prev["year"]["to"] == last and year["sales"] < prev["year"]["sales"] * 0.9:
                raise ValueError(f"sales fell from {prev['year']['sales']} to {year['sales']}")
            if not recent or recent["sales"] < 15 or not recent["daysToClose"] or not 20 < recent["daysToClose"] < 400:
                raise ValueError(f"unlikely recent result {recent}")
            old3 = (prev or {}).get("singleFamily3Months")
            if not q3 or q3["sales"] < 10 or (old3 and abs(q3["median"] / old3["median"] - 1) > 0.35):
                problems.append(f"{name} three month figure kept from last time, new result was {q3}")
                q3 = old3
            out["towns"][key] = {"name": name, "year": year, "month": month, "recent": recent, "singleFamily3Months": q3,
                                  "months": months(rows, last)}
        except Exception as e:
            missed.append(f"{name}: {e}")
    out["counties"] = dict(old.get("counties", {}))
    for name in ("Deschutes", "Crook", "Jefferson"):
        if missed:
            break
        try:
            # Deschutes is too long a list for the feed's county filter, which came back short (December 25, 2026): it is the five towns together.
            rows = sum((every[k] for k in ("bend", "redmond", "sisters", "sunriver", "lapine")), []) if name == "Deschutes" else sold({"county": [f"{name}, OR"]})
            c = {"name": name, "year": summary(rows, max(FIRST, month_add(last, -11)), last), "month": summary(rows, last, last), "recent": summary(rows, max(FIRST, month_add(last, -2)), last)}
            if not c["year"] or c["year"]["sales"] < {"Deschutes": 2800, "Crook": 230, "Jefferson": 180}[name] or not c["month"] or not 150000 < c["year"]["median"] < 3000000:
                raise ValueError(f"unlikely result {c}")
            out["counties"][name.lower()] = c
        except Exception as e:
            problems.append(f"{name} County: {e}")
    if missed:
        # The date on the pages only moves when every town was refreshed. One bad day is normal, three is not.
        out["checked"] = old.get("checked", out["checked"])
        out["through"] = old.get("through", last)
        print("Kept the last good numbers:", missed)
        if (now.date() - dt.date.fromisoformat(out["checked"])).days >= 3:
            problems += missed
    try:
        h = fred("ATNHPIUS13460Q", 9)
        if len(h) < 9 or not 200 < h[-1][1] < 2000:
            raise ValueError("unlikely index")
        out["hpi"] = [{"quarter": h[i][0], "index": h[i][1], "change": round((h[i][1] / h[i - 4][1] - 1) * 100, 1)}
                      for i in range(len(h) - 1, 3, -1)]
    except Exception as e:
        problems.append(f"price index: {e}")
    for county, s in {"deschutes": "ORDESC7POP", "crook": "ORCROO3POP", "jefferson": "ORJEFF1POP"}.items():
        try:
            d, v = fred(s, 1)[0]
            out["population"][county] = {"year": int(d[:4]), "value": round(v * 1000)}
        except Exception as e:
            problems.append(f"{county} population: {e}")
    # Portland State certifies the new year months before the federal series has it, and the rest of the site uses it. One page, one number.
    try:
        p = json.loads((ROOT / "data" / "facts.json").read_text())["people"]
        for county, c in p["counties"].items():
            if county in out["population"] and p["year"] >= out["population"][county]["year"]:
                out["population"][county] = {"year": p["year"], "value": c["now"]}
    except Exception as e:
        problems.append(f"Portland State population: {e}")
    if set(out["towns"]) != set(TOWNS):
        sys.exit("Missing towns: " + "; ".join(problems))
    OUT.write_text(json.dumps(out, indent=1) + "\n")
    print(json.dumps(out))
    if problems:
        with open(ROOT / "problems.txt", "a") as f:
            f.write("\n".join(problems) + "\n")
        print("Problems:", problems)


if __name__ == "__main__":
    # The homepage lights, one per home for sale. They never hold up the market numbers.
    try:
        import update_lights
        update_lights.main()
    except Exception as e:
        print("Kept the last good lights:", e)
        try:
            age = (dt.date.today() - dt.date.fromisoformat(json.loads((ROOT / "data" / "lights.json").read_text())["checked"])).days
        except Exception:
            age = 99
        if age >= 3:
            with open(ROOT / "problems.txt", "a") as f:
                f.write(f"homepage lights: {e}\n")
    main()
