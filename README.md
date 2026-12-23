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
| `open.html`, `open.css` | The homepage opening: Central Oregon above the clouds, the lights of the homes for sale and James's own listing. `tools/frontpage.py` joins them with the shared rules in `home.css` into `embed/front.html`, which is the first Embed on Home |
| `open.js`, `skies.js` | What the opening does (flight, homes, cards, towns) and what it draws (clouds, letters, lights) on top of `flight.js`. `jp.js` loads them only when the page has a `.jo` block |
| `home.html`, `home.css`, `home.js` | The homepage opening from the night of December 22, 2026, now only on the hidden page "Home backup Dec 23 2026". `home.css` also holds the rules for the homepage's other sections. The finished block is kept in `embed/home-before.html` |
| `buy.html`, `buy.css`, `buy.js` | The night flight on top of the Buy page (`/listing`). The first two sit together in the Embed right under the title bar there, filled in the same way as the homepage's. `jp.js` loads the third only when the page has a `.jb` block |
| `flight.js` | The flight itself, used by the homepage (moved by scrolling) and the Buy page (moves by itself with `fly(k)`) |
| `sc/` | The rendered landscapes behind the page tops |
| `home/` | The homepage pictures and the flight data |

Both lines point at one fixed commit, so nothing on the website changes until that commit is changed in Lofty.

To change the look:

1. Edit the files here and commit to `main`.
2. Open each changed file once at its new jsDelivr address, so the first visitor doesn't wait for it.
3. Put the first 10 characters of the new commit in both boxes (once in Style, twice in Script) and press Save. Then read a live page's HTML and check that all three changed, because the Style box can look updated and still save the old text.
4. If `open.*`, `skies.js`, `home.css` or a first picture changed, run `python3 site/tools/frontpage.py <commit>`, commit, put `site/embed/front.html` in the first Embed on the hidden page `/test-page`, publish, look at it, then do the same on Home. **The commit has to be the same in three places: the Style box, the Script box and this Embed.** If `buy.html` or `buy.css` changed, do the same with the Embed under the title bar on the Buy page.
5. Look at the live site at phone, tablet and computer widths.

**The homepage opening** (`open.*`, `skies.js`). One swipe or one press of the button starts the flight, and it finishes by itself: through the O, down through the clouds, over Bend at night. The homes, prices, photos and the count come from the site's own MLS search while the page is open, with `data/lights.json` as the quick first copy, so nothing in it is typed in by hand. A home's street photo comes live from the USGS National Map when a visitor opens that home.

- First pictures: `home/on-*.avif` (night) and `home/od-*.avif` (sunrise) for screens from square to wide (`w`, and `w3` for sharp ones), upright tablets (`m`) and phones (`t`). Each is as wide as the screen and much taller than it, so it fits every shape: `--rise` in `open.css` puts its horizon where the live drawing has it. They are what a visitor sees before the flight is ready, and all that they see with reduced motion, data saver, a slow connection or no graphics chip.
- **A phone held upright** gets five photos, night to sunrise: `on-t`, `o1-t`, `o2-t`, `o3-t`, `od-t` (1320 pixels wide, and `-t2` at 880). They melt one into the next and stay until something moves, because the live drawing can't be as sharp as an iPhone's screen while it runs. The live drawing takes over with the first swipe.
- **Smooth while it moves, sharp when it rests.** While something moves, `pace` keeps the size at which the device still makes 60 pictures a second. Standing still, on a touch screen or once the lights are there, the picture is drawn once at the screen's own sharpness and then left alone (`sharpen` and `soften` in `open.js`). The canvas has to keep its last picture for that (`hold`), or Safari may show black. A computer's first view keeps moving with the pointer.
- **The photos have to match the live drawing exactly.** If the letters, the light or the camera changes, draw them again with `site/tools/stills_open.py` and pack them with `site/tools/pack.py`. The option `shift` in `flight.js` moves the lens up or down instead of tilting the camera. That is why a photo and the live drawing agree on every screen shape; the Buy page doesn't use it.
- On an upright phone the picture hangs from the words (`--words` is their height, `--rise` lifts the picture), so the big letters can't run into the headline. The slider and the search box aren't in the first view there; a link leads to the search further down.
- Some visitors get Lofty's cookie notice. `notice()` in `open.js` measures it and lifts the buttons above it.
- MLS photos can carry a label in a corner ("Digitally Altered", "ODS"). The listing at the end is shown whole, under the header, for that reason. Don't crop it.
- `open.js` measures the header (`roof`), which is 72 px on phones and 88 px on computers. James's name and number stay clear of everything.

**The header is pinned with `position: sticky` on phones and tablets, never `fixed`.** Opened from a link in Messages, iPhone Safari left the fixed header hanging 89 points too low (James's screenshots of December 23, 2026), while everything sticky sat right. Two things go with it in `jp.css`: the menu locks the page with `overflow` on `html` and leaves it there afterwards, so `html[style*=overflow]>body` keeps the body from becoming a scroller of its own, which would unpin the header and both flights. And the menu button answers on 48 pixels, with the X where the lines were. Nothing may stretch the page sideways either (`#app{overflow-x:clip}`): Lofty's row of town photos is 2,300 pixels long on phones and sometimes loses its `swiper` class, so never use that class in a rule; use `.swiper-wrapper`.

**The Buy page.** The question on it is always the page's own text. The flight never draws it (`F.mute`), because two copies can't be kept in line on every phone. The flight is only shown when the visitor hasn't searched yet. `buy.html` decides that before the page is painted (the `onload` on its style tag sets `.jb-off` on `html`) and `buy.js` runs the same test while the page is open. Lofty writes the three counties, the map zoom and page 1 into the address by itself, so those don't count as a search. If one test changes, change the other. Lofty removes the space in front of a `br` tag, so rows of text break with CSS there. On computers and tablets the wheel moves the page until the search fills the window (`.jb-high`), then it moves the list.

To put the old look back, restore the original Style and Script text, then the original Home. The exact text of both boxes is in the website growth report, Backups tab. The homepage from before is saved in Lofty as the hidden page "Home backup Dec 23 2026" (`/home-backup-dec-23`).

The land is U.S. Geological Survey elevation and aerial imagery with the mountains drawn 1.9 times their height. The town lights follow U.S. Census Bureau streets, weighted by NASA night images. The snow, the traffic and the size of the moon are illustrated.
