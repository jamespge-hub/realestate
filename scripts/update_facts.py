"""Write data/facts.json: census figures, building permits, the airport's airlines and routes, and the state rent cap.

Every figure comes from the agency's own file or page, with no key and no sign up. A figure that fails
its checks keeps its last good value, and GitHub emails the repository owner.
"""
import csv, datetime as dt, html, io, json, pathlib, re, time, urllib.error, urllib.request, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "facts.json"
# The date in the address skips stored copies, which can hand out a file that is still locked.
ACS = "https://www2.census.gov/programs-surveys/acs/summary_file/{y}/table-based-SF/data/5YRData/acsdt5y{y}-{t}.dat?d={d}"
PSU = "https://www.pdx.edu/population-research/population-estimate-reports"
PLACES = {"bend": "05800", "redmond": "61200", "prineville": "59850", "madras": "45250", "sisters": "67950", "lapine": "41050"}
COUNTIES = {"deschutes": "017", "crook": "013", "jefferson": "031"}
GEO = {**{"1600000US41" + v: ("places", k) for k, v in PLACES.items()}, **{"0500000US41" + v: ("counties", k) for k, v in COUNTIES.items()}}
AIR = {"LAX": "Los Angeles", "PDX": "Portland", "SAN": "San Diego", "SEA": "Seattle", "SFO": "San Francisco", "PHX": "Phoenix", "LAS": "Las Vegas",
       "SLC": "Salt Lake City", "DEN": "Denver", "BUR": "Burbank", "DFW": "Dallas", "SMF": "Sacramento", "OAK": "Oakland", "SJC": "San Jose", "SNA": "Orange County",
       "ORD": "Chicago", "MSP": "Minneapolis", "PSP": "Palm Springs", "BOI": "Boise", "AZA": "Phoenix-Mesa", "PVU": "Provo", "ONT": "Ontario", "ATL": "Atlanta", "IAH": "Houston",
       "JFK": "New York", "EWR": "Newark", "AUS": "Austin", "HNL": "Honolulu", "OGG": "Maui", "ANC": "Anchorage", "GEG": "Spokane", "RNO": "Reno", "SBA": "Santa Barbara", "LGB": "Long Beach"}


def raw(url, method="GET"):
    for wait in (4, 15, 0):
        try:
            q = urllib.request.Request(url, headers={} if "stlouisfed" in url else {"User-Agent": "jamespagerealtor-facts/1.0"}, method=method)
            with urllib.request.urlopen(q, timeout=120) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 404:
                raise
            err = e
        except Exception as e:
            err = e
        time.sleep(wait)
    raise err


def get(url):
    return raw(url).decode("utf-8-sig", "replace")


def exists(url):
    try:
        raw(url, "HEAD")
        return True
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return False
        raise


def words(url):
    b = re.sub(r"(?s)<(script|style).*?</\1>", " ", get(url))
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", b)))


def table(y, t, cols):
    out = {}
    lines = get(ACS.format(y=y, t=t, d=dt.date.today())).splitlines()
    head = lines[0].split("|")
    at = [head.index(f"{t.upper()}_E{c:03d}") for c in cols]
    for line in lines[1:]:
        g = line.split("|", 1)[0]
        if g in GEO:
            r = line.split("|")
            out[GEO[g]] = [float(r[i]) if r[i] and not r[i].startswith("-") else None for i in at]
    return out


def acs(old, today):
    """The Census Bureau loads a new year weeks before its release date and keeps it locked (401) until then.
    Until it opens, the year we have is the current one, so that is not a problem. Still locked in March is."""
    try:
        return newest_acs(old, today)
    except urllib.error.HTTPError as e:
        if e.code not in (401, 403) or not old or today >= dt.date(old["to"] + 3, 3, 1):
            raise
        print("census: the next year is loaded but not released yet, so", old["to"], "stays")
        return old


def newest_acs(old, today):
    this_year, have = today.year, (old or {}).get("to", 0)
    y = next((y for y in range(this_year, max(have, 2023), -1) if exists(ACS.format(y=y, t="b25077", d=dt.date.today()))), None)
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


def people(old):
    """Portland State University's certified estimates, the ones Oregon itself uses. The page names each year's file the same way."""
    page = get(PSU)
    files = {int(m[2]): html.unescape(m[1]) for m in re.finditer(r'<a [^>]*href="([^"]+)"[^>]*>(?:\s|<[^>]+>|&nbsp;)*(20\d\d) Certified Population Estimates(?![^<]*CSV)', page) if "drive.google" in m[1] or "xlsx" in m[1]}
    y = max(files)
    if old and old.get("year", 0) >= y and old.get("file") == files[y]:
        return old
    z = zipfile.ZipFile(io.BytesIO(raw(files[y])))
    text = [html.unescape("".join(re.findall(r"<t[^>]*>([^<]*)</t>", x))) for x in re.findall(r"(?s)<si>(.*?)</si>", z.read("xl/sharedStrings.xml").decode())]
    names = {**{n: ("places", k) for n, k in (("Bend", "bend"), ("Redmond", "redmond"), ("Sisters", "sisters"), ("La Pine", "lapine"), ("Prineville", "prineville"), ("Madras", "madras"))}, **{k.upper(): ("counties", k) for k in COUNTIES}}
    out = {"year": y, "file": files[y], "places": {}, "counties": {}}
    for n in sorted(n for n in z.namelist() if "worksheets/sheet" in n):
        for row in re.findall(r"(?s)<row.*?</row>", z.read(n).decode()):
            cells = [text[int(v)].strip() if 't="s"' in a else v for a, v in re.findall(r'<c r="[A-Z]+\d+"([^>]*)>(?:<f.*?</f>|<f[^>]*/>)?<v>([^<]*)</v>', row)]
            serial = [int(v) for v in cells if re.fullmatch(r"4[3-9]\d{3}|5\d{4}", v)]
            if len(serial) >= 5 and len(serial) == len(cells) and dt.date(1899, 12, 30) + dt.timedelta(max(serial)) != dt.date(y, 7, 1):
                raise ValueError("the newest column is not July 1 of the file's year")
            for i, c in enumerate(cells):
                if c in names:
                    v = []
                    for x in cells[i + 1:]:
                        if not re.fullmatch(r"[\d.]+", x):
                            break
                        v.append(float(x))
                    kind, k = names[c]
                    if len(v) >= 7:
                        out[kind][k] = {"now": round(v[-1]), "change": round((v[-1] / v[0] - 1) * 100, 1)}
    if len(out["places"]) != 6 or len(out["counties"]) != 3 or not 90000 < out["places"]["bend"]["now"] < 300000 or any(not -15 < v["change"] < 90 for d in (out["places"], out["counties"]) for v in d.values()):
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
    for name, f in (("acs", lambda: acs(old.get("acs"), today)), ("people", lambda: people(old.get("people"))), ("permits", lambda: permits(old.get("permits"))), ("flights", flights), ("rent", rent)):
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
