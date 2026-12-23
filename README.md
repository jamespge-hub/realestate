# Data feed for jamespagerealtor.com

`data/rates.json` holds current national average mortgage rates. A GitHub Action refreshes it every day, and the website reads it directly.

| Loan | Source |
|---|---|
| 30 and 15 year fixed | Freddie Mac Primary Mortgage Market Survey (weekly) |
| FHA, VA, jumbo | Optimal Blue Mortgage Market Indices, retrieved from FRED, Federal Reserve Bank of St. Louis (daily) |

If a source fails or returns an unlikely number, the last good value stays and GitHub emails the repository owner. These are averages, not rate quotes.

`data/market.json` holds town sale medians computed from the MLS sold homes shown on jamespagerealtor.com (Oregon Data Share), the FHFA home price index for the Bend area and Census county populations (both via FRED). Only medians and counts are saved, never individual listings.

## The look of jamespagerealtor.com (`site/`)

`site/` holds the shared look of the website, live since December 23, 2026. Lofty loads it from two places in Settings > Tools > Custom Style & Script:

- Style, first line: `@import url(https://cdn.jsdelivr.net/gh/jamespge-hub/realestate@<commit>/site/jp%2Ecss);`
- Script: `import("https://cdn.jsdelivr.net/gh/jamespge-hub/realestate@<commit>/site/jp.js")`, followed by a `.catch(...)` that gets the same file from `raw.githubusercontent.com/jamespge-hub/realestate/<commit>/site/`

**Never write a file name that ends in dot css in the Style box, not even in a comment.** Lofty then treats the whole box as a link and prints the code as text at the top of every page. That is why the address says `jp%2Ecss`, which is the same file. Saving either box changes the live website at once, without Publish.

**Two sources.** jsDelivr delivers the files. It sometimes turns away visitors on busy shared networks, so every file has a second source: the same commit straight from GitHub. `jp.js` handles that for the styles, scripts and pictures (`spare`, `bring`, `dress`, `load`), `home.js` for the homepage pictures and `flight.js` for its data. If both sources fail, `jp.js` does nothing and the page keeps Lofty's own plain look. It knows the styles arrived when the CSS variable `--coal` exists, so never define `--coal` anywhere but `jp.css`.

| File | What it does |
|---|---|
| `jp.css` | The look of every page: header, page tops, headings, forms, tables, questions, listings, footer |
| `jp.js` | The landscape and big word at the top of every page, the header ink, the ending with the phone number, the browser tab mark |
| `home.html`, `home.css` | The homepage opening, front door and flight. They sit together in the first Embed on Home, with `@@CSS@@` replaced by `home.css` and `@@B@@` by the address of this folder |
| `home.js` | The homepage motion. `jp.js` loads it only when the page has a `.jh` block |
| `buy.html`, `buy.css`, `buy.js` | The night flight on top of the Buy page (`/listing`). The first two sit together in the Embed right under the title bar there, filled in the same way as the homepage's. `jp.js` loads the third only when the page has a `.jb` block |
| `flight.js` | The flight itself, used by the homepage (moved by scrolling) and the Buy page (moves by itself with `fly(k)`) |
| `sc/` | The rendered landscapes behind the page tops |
| `home/` | The homepage pictures and the flight data |

Both lines point at one fixed commit, so nothing on the website changes until that commit is changed in Lofty.

To change the look:

1. Edit the files here and commit to `main`.
2. Open each changed file once at its new jsDelivr address, so the first visitor doesn't wait for it.
3. Put the first 10 characters of the new commit in both boxes (once in Style, twice in Script) and press Save. Then read a live page's HTML and check that all three changed, because the Style box can look updated and still save the old text.
4. If `home.html` or `home.css` changed, put the new code in the first Embed on the hidden page `/test-page`, publish, look at it, then do the same on Home. If `buy.html` or `buy.css` changed, do the same with the Embed under the title bar on Buy > Search Homes.
5. Look at the live site at phone, tablet and computer widths.

**The Buy page.** The flight is only shown when the visitor hasn't searched yet. `buy.html` decides that before the page is painted (the `onload` on its style tag sets `.jb-off` on `html`) and `buy.js` runs the same test while the page is open. Lofty writes the three counties, the map zoom and page 1 into the address by itself, so those don't count as a search. If one test changes, change the other. Lofty removes the space in front of a `br` tag, so rows of text break with CSS there. On computers and tablets the wheel moves the page until the search fills the window (`.jb-high`), then it moves the list.

To put the old look back, restore the original Style and Script text, then the original Home. The exact text of both boxes is in the website growth report, Backups tab. The homepage from before is saved in Lofty as the hidden page "Home backup Dec 23 2026" (`/home-backup-dec-23`).

The land is U.S. Geological Survey elevation and aerial imagery with the mountains drawn 1.9 times their height. The town lights follow U.S. Census Bureau streets, weighted by NASA night images. The snow, the traffic and the size of the moon are illustrated.
