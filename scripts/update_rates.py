"""Fetch current mortgage rate averages and write data/rates.json.

Uses only the Python standard library. If a source fails or returns a value
that looks wrong, the last good value for that loan type is kept.
"""
import csv, datetime as dt, io, json, pathlib, sys, time, urllib.request

OUT = pathlib.Path(__file__).resolve().parent.parent / "data" / "rates.json"
FRED = "https://fred.stlouisfed.org/graph/fredgraph.csv?id="
PMMS = "https://www.freddiemac.com/pmms/docs/PMMS_history.csv"
LOANS = {
    "30": ("MORTGAGE30US", "Freddie Mac", 21),
    "15": ("MORTGAGE15US", "Freddie Mac", 21),
    "fha": ("OBMMIFHA30YF", "Optimal Blue via FRED", 21),
    "va": ("OBMMIVA30YF", "Optimal Blue via FRED", 21),
    "jumbo": ("OBMMIJUMBO30YF", "Optimal Blue via FRED", 21),
}


def get(url, headers=None):
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers=headers or {})
            with urllib.request.urlopen(req, timeout=20) as r:
                return r.read().decode("utf-8-sig")
        except Exception as e:
            err = e
            time.sleep(5 * (attempt + 1))
    raise err


def latest(rows):
    """Last (date, value) pair that has a value."""
    good = [(d, float(v)) for d, v in rows if v not in ("", ".", None)]
    if not good:
        raise ValueError("no values")
    return max(good)


def fred(series):
    rows = list(csv.reader(io.StringIO(get(FRED + series))))[1:]
    return latest((r[0], r[1]) for r in rows if len(r) > 1)


def freddie(key):
    col = {"30": "pmms30", "15": "pmms15"}[key]
    rows = csv.DictReader(io.StringIO(get(PMMS, {"User-Agent": "jamespagerealtor-rate-feed/1.0"})))
    return latest(
        (dt.datetime.strptime(r["date"], "%m/%d/%Y").date().isoformat(), r[col]) for r in rows if r.get("date")
    )


def main():
    today = dt.datetime.now(dt.timezone.utc).date()
    old = json.loads(OUT.read_text()) if OUT.exists() else {"loans": {}}
    loans, problems = dict(old["loans"]), []
    for key, (series, source, max_age) in LOANS.items():
        try:
            if source == "Freddie Mac":
                try:
                    date, rate = freddie(key)
                except Exception:
                    date, rate = fred(series)
            else:
                date, rate = fred(series)
            age = (today - dt.date.fromisoformat(date)).days
            prev = loans.get(key)
            if not 2 <= rate <= 15:
                raise ValueError(f"rate {rate} out of range")
            if not -1 <= age <= max_age:
                raise ValueError(f"data is {age} days old")
            if prev and date < prev["date"]:
                raise ValueError("older than the saved value")
            if prev and abs(rate - prev["rate"]) > 1.5:
                raise ValueError(f"jumped from {prev['rate']} to {rate}")
            loans[key] = {"rate": round(rate, 2), "date": date, "source": source}
        except Exception as e:
            problems.append(f"{key}: {e}")
    if set(loans) != set(LOANS):
        sys.exit("Missing loan types: " + "; ".join(problems))
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps({"checked": today.isoformat(), "loans": loans}, indent=2) + "\n")
    print(OUT.read_text())
    if problems:
        # The file is still saved with last good values; fail so GitHub emails the owner.
        pathlib.Path("problems.txt").write_text("\n".join(problems))
        print("Problems:", problems)


if __name__ == "__main__":
    main()
