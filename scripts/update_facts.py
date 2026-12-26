"""Write data/facts.json: census figures, building permits, the airport's airlines and routes, and the state rent cap.

Every figure comes from the agency's own file or page, with no key and no sign up. A figure that fails
its checks keeps its last good value, and GitHub emails the repository owner.
"""
import csv, datetime as dt, html, io, json, pathlib, re, time, urllib.error, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "facts.json"
ACS = "https://www2.census.gov/programs-surveys/acs/summary_file/{y}/table-based-SF/data/5YRData/acsdt5y{y}-{t}.dat"
POP = "https://www2.census.gov/programs-surveys/popest/datasets/2020-{y}/cities/totals/sub-est{y}_41.csv"
PLACES = {"bend": "05800", "redmond": "61200", "prineville": "59850", "madras": "45250", "sisters": "67950", "lapine": "41050"}
COUNTIES = {"deschutes": "017", "crook": "013", "jefferson": "031"}
GEO = {**{"1600000US41" + v: ("places", k) for k, v in PLACES.items()}, **{"0500000US41" + v: ("counties", k) for k, v in COUNTIES.items()}}
AIR = {"LAX": "Los Angeles", "PDX": "Portland", "SAN": "San Diego", "SEA": "Seattle", "SFO": "San Francisco", "PHX": "Phoenix", "LAS": "Las Vegas",
       "SLC": "Salt Lake City", "DEN": "Denver", "BUR": "Burbank", "DFW": "Dallas", "SMF": "Sacramento", "OAK": "Oakland", "SJC": "San Jose", "SNA": "Orange County",
       "ORD": "Chicago", "MSP": "Minneapolis", "PSP": "Palm Springs", "BOI": "Boise", "AZA": "Phoenix-Mesa", "PVU": "Provo", "ONT": "Ontario", "ATL": "Atlanta", "IAH": "Houston",
       "JFK": "New York", "EWR": "Newark", "AUS": "Austin", "HNL": "Honolulu", "OGG": "Maui", "ANC": "Anchorage", "GEG": "Spokane", "RNO": "Reno", "SBA": "Santa Barbara", "LGB": "Long Beach"}


def get(url, method="GET"):
    for wait in (4, 15, 0):
        try:
            q = urllib.request.Request(url, headers={} if "stlouisfed" in url else {"User-Agent": "jamespagerealtor-facts/1.0"}, method=method)
            with urllib.request.urlopen(q, timeout=120) as r:
                return r.read().decode("utf-8-sig", "replace")
        except urllib.error.HTTPError as e:
            if e.code == 404:
                raise
            err = e
        except Exception as e:
            err = e
        time.sleep(wait)
    raise err


def exists(url):
    try:
        get(url, "HEAD")
        return True
    except Exception:
        return False


def words(url):
    b = re.sub(r"(?s)<(script|style).*?</\1>", " ", get(url))
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", b)))


def table(y, t, cols):
    out = {}
    lines = get(ACS.format(y=y, t=t)).splitlines()
    head = lines[0].split("|")
    at = [head.index(f"{t.upper()}_E{c:03d}") for c in cols]
    for line in lines[1:]:
        g = line.split("|", 1)[0]
        if g in GEO:
            r = line.split("|")
            out[GEO[g]] = [float(r[i]) if r[i] and not r[i].startswith("-") else None for i in at]
    return out


def acs(old, this_year):
    have = (old or {}).get("to", 0)
    y = next((y for y in range(this_year, max(have, 2023), -1) if exists(ACS.format(y=y, t="b25077"))), None)
    if not y:
        return old
    out = {"from": y - 4, "to": y, "places": {k: {} for k in PLACES}, "counties": {k: {} for k in COUNTIES}}
    for name, t, cols in (("value", "b25077", [1]), ("rent", "b25064", [1]), ("owner", "b25088", [2]), ("own", "b25003", [1, 2]), ("units", "b25001", [1]), ("trip", "b08013", [1]), ("riders", "b08303", [1])):
        for (kind, k), v in table(y, t, cols).items():
            if None in v:
                continue
            out[kind][k][name] = round(v[1] / v[0] * 100, 1) if name == "own" else round(v[0])
    for kind in ("places", "counties"):
        for k, d in out[kind].items():
            trip, riders = d.pop("trip", None), d.pop("riders", None)
            if trip and riders:
                d["commute"] = round(trip / riders)
    for k in ("bend", "redmond", "prineville", "madras"):
        if not (100000 < out["places"][k].get("value", 0) < 3000000 and 300 < out["places"][k].get("rent", 0) < 9000):
            raise ValueError(f"unlikely census row for {k}: {out['places'][k]}")
    for k in COUNTIES:
        if len(out["counties"][k]) < 5:
            raise ValueError(f"short census row for {k}: {out['counties'][k]}")
    return out


def people(old, this_year):
    have = (old or {}).get("year", 0)
    y = next((y for y in range(this_year, max(have, 2024), -1) if exists(POP.format(y=y))), None)
    if not y:
        return old
    out = {"year": y, "places": {}, "counties": {}}
    for r in csv.DictReader(io.StringIO(get(POP.format(y=y)))):
        n, b = r[f"POPESTIMATE{y}"], r["ESTIMATESBASE2020"]
        for kind, level, code, want in (("places", "162", r["PLACE"], PLACES), ("counties", "050", r["COUNTY"], COUNTIES)):
            for k, v in want.items():
                if r["SUMLEV"] == level and code == v:
                    out[kind][k] = {"now": int(n), "change": round((int(n) / int(b) - 1) * 100, 1)}
    if len(out["places"]) != len(PLACES) or len(out["counties"]) != len(COUNTIES) or not 60000 < out["places"]["bend"]["now"] < 400000:
        raise ValueError(f"unlikely population {out}")
    return out


def permits(old):
    out = {"counties": {}}
    for k, v in COUNTIES.items():
        rows = [r for r in csv.reader(io.StringIO(get("https://fred.stlouisfed.org/graph/fredgraph.csv?id=BPPRIV041" + v))) if len(r) > 1 and re.match(r"\d{4}-", r[0]) and r[1] not in ("", ".")]
        out["counties"][k], year = round(float(rows[-1][1])), int(rows[-1][0][:4])
        if out.setdefault("year", year) != year:
            raise ValueError("the counties are on different years")
    return out


def flights():
    x = words("https://flyrdm.com/flights/airlines-direct-flights/")
    part = re.search(r"Direct flights from RDM are as follows:(.{40,1500}?)Approximate Flight Times", x)
    if not part:
        raise ValueError("the airport page changed")
    lines = {}
    for name, codes in re.findall(r"([A-Z][A-Za-z ]+?): ((?:[A-Z]{3}(?:, and |, | and )?)+)", part[1]):
        name = re.sub(r"^(?:com|only)\s+|\s+(Airways|Airlines|Air)$", "", name.strip())
        lines[name] = re.findall(r"[A-Z]{3}", codes)
    if not 2 <= len(lines) <= 14 or any(c not in AIR for v in lines.values() for c in v):
        raise ValueError(f"could not read the routes: {lines}")
    to = {}
    for a, v in sorted(lines.items()):
        for c in v:
            to.setdefault(c, []).append(a)
    return {"airlines": sorted(lines), "routes": sorted([[AIR[c], c, a] for c, a in to.items()])}


def rent():
    x = words("https://www.oregon.gov/das/oea/pages/rent-stabilization.aspx")
    now = re.search(r"For (20\d\d), the maximum allowable rent increase percentage for tenancies subject to ORS 90\.324\(b\) is ([\d.]+)%", x)
    was = re.search(r"previous year ?, ?(20\d\d), was ([\d.]+)%", x)
    if not now or not was or not 3 <= float(now[2]) <= 10 or not 3 <= float(was[2]) <= 15:
        raise ValueError("the rent cap page changed")
    return {was[1]: float(was[2]), now[1]: float(now[2])}


def main():
    today = (dt.datetime.now(dt.timezone.utc) - dt.timedelta(hours=8)).date()
    old = json.loads(OUT.read_text()) if OUT.exists() else {}
    out, seen, problems = {}, dict(old.get("seen", {})), []
    for name, f in (("acs", lambda: acs(old.get("acs"), today.year)), ("people", lambda: people(old.get("people"), today.year)), ("permits", lambda: permits(old.get("permits"))), ("flights", flights), ("rent", rent)):
        try:
            out[name] = f()
            seen[name] = today.isoformat()
        except Exception as e:
            print("kept the last", name, e)
            if name in old:
                out[name] = old[name]
            if (today - dt.date.fromisoformat(seen.get(name, "2020-01-01"))).days >= 3:
                problems.append(f"{name}: {e}")
    out = {"checked": today.isoformat(), "seen": seen, **out}
    OUT.write_text(json.dumps(out, indent=1) + "\n")
    print(json.dumps(out))
    if problems:
        with open(ROOT / "problems.txt", "a") as f:
            f.write("\n".join(problems) + "\n")


if __name__ == "__main__":
    main()
