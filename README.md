# Data feed for jamespagerealtor.com

`data/rates.json` holds current national average mortgage rates. A GitHub Action refreshes it every day, and the website reads it directly.

| Loan | Source |
|---|---|
| 30 and 15 year fixed | Freddie Mac Primary Mortgage Market Survey (weekly) |
| FHA, VA, jumbo | Optimal Blue Mortgage Market Indices, retrieved from FRED, Federal Reserve Bank of St. Louis (daily) |

If a source fails or returns an unlikely number, the last good value stays and GitHub emails the repository owner. These are averages, not rate quotes.

`data/market.json` holds town sale medians computed from the MLS sold homes shown on jamespagerealtor.com (Oregon Data Share), the FHFA home price index for the Bend area and Census county populations (both via FRED). Only medians and counts are saved, never individual listings.

`data/facts.json` (`scripts/update_facts.py`) holds census home values and rent, Portland State University's certified population, building permits, the airport's airlines and routes, and the state rent cap. Each comes from the agency's own file or page, daily, with no key.

**No typed numbers (James, December 25, 2026).** Every figure on an information page is fed by these files through `site/live.js`, or it is worded without a number and links to its source. If the sales feed can't be reached, the sales pages say so instead of showing old figures. Blog posts are dated articles and carry a line that says so. Laws and rules (well tests, probate limits, ADU sizes) are not fed.

`data/guess.json` names the five homes a day for the Guess the Price game (`site/guess.js`, at `/#guess`), for today and the next two days: listing numbers, towns and wide price bands only. `scripts/update_guess.py` picks them in the daily update; a day that has begun never changes. The page reads the homes themselves from the site's own feed while someone plays. The rules the game keeps to (Oregon Data Share, section 5-3) are at the top of `site/guess.js`.

## The look of jamespagerealtor.com (`site/`)

`site/` holds the shared look of the website, live since December 23, 2026. Lofty loads it from two places in Settings > Tools > Custom Style & Script:

- Style, first line: `@import url(https://cdn.jsdelivr.net/gh/jamespge-hub/realestate@<commit>/site/jp%2Ecss);`
- Script: `import("https://cdn.jsdelivr.net/gh/jamespge-hub/realestate@<commit>/site/jp.js")`, followed by a `.catch(...)` that gets the same file from `raw.githubusercontent.com/jamespge-hub/realestate/<commit>/site/`

**Never write a file name that ends in dot css in the Style box, not even in a comment.** Lofty then treats the whole box as a link and prints the code as text at the top of every page. That is why the address says `jp%2Ecss`, which is the same file. Saving either box changes the live website at once, without Publish.

**Two sources.** jsDelivr delivers the files. It sometimes turns away visitors on busy shared networks, so every file has a second source: the same commit straight from GitHub. `jp.js` handles that for the styles, scripts and pictures (`spare`, `bring`, `dress`, `load`), `home.js` for the homepage pictures and `flight.js` for its data. If both sources fail, `jp.js` does nothing and the page keeps Lofty's own plain look. It knows the styles arrived when the CSS variable `--coal` exists, so never define `--coal` anywhere but `jp.css`.

| File | What it does |
|---|---|
| `jp.css` | The look of every page: header, page tops, headings, forms, tables, questions, listings, footer. The header shows Engel & Völkers Bend under his name (Oregon advertising rule OAR 863-015-0125): keep it |
| `jp.js` | The landscape and big word at the top of every page, the header ink, the ending with the phone number, the browser tab mark |
| `pages.js` | What single pages need on top of the look, from the Site Inspector report of December 23, 2026: keyboard and screen reader help for the menu, photo viewer keys, Back on the search results, texts that name the home, acres for land, the Start button on the tools, retries for the address report, the page for wrong addresses, and snow and wildfire answers in the homepage's question box. `jp.js` loads it from its own commit and sends `jp:tend` when it has gone over a page. The matching styles are at the end of `jp.css` (the height of the Buy page's flight on phones is set there too, over the one in `buy.css`) |
| `ask.js` | The Ask James button (computers: bottom right, in place of Lofty's round photo; phones and tablets: in the bottom bar, in place of Text) and its short form. The form goes through Lofty's `siteLeadForm`, and Follow Up Boss gets the question too (tested December 24, 2026). Email and the terms box are required by Lofty. Any element with `data-ask="..."` opens it. Lofty's three extra questions are closed for this form only. `pages.js` loads it and adds the three contact lines on the homepage (`.jp-line`) |
| `myhome.js` | "Fly to my house", at `/#my-house`, from the "Fly to my house" button on the map (`flyButton` in `open.js`) and behind "Guess my home's price" once today's game is played (`jp.js` loads it when that is asked for). Finds a typed address in the state's address points, flies the open map to it (`JOH` in `open.js`), counts the homes for sale nearby and sends "What would mine list for?" through Lofty's form. It adds no map load at Google. `/#my-house=<address>` is a link to one house: it opens with a short note from James (the notes are in `NOTE`) and flies there; `/#house-link` makes those links. A home that is for sale gets its listing instead of the question. Without a map it shows a USGS photo |
| `addr.js` | Street names in normal capitals, and the NW, NE, SW or SE the MLS feed leaves out. The direction comes from the state's address points and is added only when number, street and ZIP all match and agree. About 1 home in 5 has no match there and keeps the feed's address. Answers are kept in the visitor's browser (`jpAddr`) |
| `open.html`, `open.css` | The homepage opening: Mt. Bachelor at dusk with "Central Oregon" standing behind it, then night with a light for every home for sale, then James's own listing. `tools/frontpage.py` joins them with the shared rules in `home.css` into `embed/front.html`, which is the first Embed on Home |
| `open.js`, `lights.js` | What the opening does (nightfall, homes, cards, towns) and the lights it adds to `flight.js`. `jp.js` loads them only when the page has a `.jo` block |
| `home.html`, `home.css`, `home.js` | The homepage opening from the night of December 22, 2026, now only on the hidden page "Home backup Dec 23 2026". `home.css` also holds the rules for the homepage's other sections. The finished block is kept in `embed/home-before.html` |
| `buy.html`, `buy.css`, `buy.js` | The night flight on top of the Buy page (`/listing`). The first two sit together in the Embed right under the title bar there, filled in the same way as the homepage's. `jp.js` loads the third only when the page has a `.jb` block |
| `flight.js` | The flight itself, used by the homepage (moved by scrolling) and the Buy page (moves by itself with `fly(k)`) |
| `sc/` | The rendered landscapes behind the page tops. `PRE` in `jp.js` holds a 28 dot copy of each one, shown in the first instant; make them again if a landscape changes. `warm()` fetches the next page's top while a link is being pressed, and `still()` holds a photo under the Bend guide's film |
| `home/` | The homepage pictures and the flight data |

Both lines point at one fixed commit, so nothing on the website changes until that commit is changed in Lofty.

To change the look:

1. Edit the files here and commit to `main`.
2. Open each changed file once at its new jsDelivr address, so the first visitor doesn't wait for it.
3. Put the first 10 characters of the new commit in both boxes (once in Style, twice in Script) and press Save. Then read a live page's HTML and check that all three changed, because the Style box can look updated and still save the old text.
4. If `open.html`, `open.css`, `lights.js`, `home.css` or a first picture changed, run `python3 site/tools/frontpage.py <commit>`, commit, put `site/embed/front.html` in the first Embed on the hidden page `/test-page`, publish, look at it, then do the same on Home. The Embed only has to change when its own HTML or CSS does: since December 24, 2026 `jp.js` loads `home.js`, `open.js` and `buy.js` from its own commit, so a script change needs the Script box alone. If `buy.html` or `buy.css` changed, do the same with the Embed under the title bar on the Buy page.
5. Look at the live site at phone, tablet and computer widths.

**The homepage opening** (`open.*`, `lights.js`). The first screen is a photo, real type and one button. One swipe or one press of the button and night falls: the words go down behind the mountain, the light goes, and every home for sale comes on as a gold light. The homes, prices, photos and the count come from the site's own MLS search while the page is open, with `data/lights.json` as the quick first copy, so nothing in it is typed in by hand. A home's street photo comes live from the USGS National Map when a visitor opens that home.

- **One drawing for every screen.** The words run from margin to margin and the photo hangs from them, so the summit always stands in front of the same letters. All of it is worked out in `open.css` from a few numbers (`--y0`, `--wy`, `--wh`, `--sy`, `--pw`). There are two layouts: upright (`max-aspect-ratio:19/20`, two lines) and wide (one line).
- **The words are outlines, not a font.** They sit in `open.html` as two `svg` paths made from Crimson Text Regular (open licence) by `tools/hero/word.py`, so they are there with the first paint, sharp at any size, and can't move when a font arrives. The same words are in the page as real text for search engines and screen readers.
- **The mountain** is the photo, cut along its ridge with `clip-path` and standing in front of the words. The sky behind them is not in the photo: it is a gradient in `open.css` (`--sky`) with the photo's own colors, so it stays smooth on a phone's screen. Until the photo has arrived the mountain is a dark shape, so the first instant already looks finished.
- **The photo** is Mt. Bachelor from James's own homepage video: about 80 neighboring frames joined into one sharp still (`tools/hero/fuse.py`), the ridge traced (`ridge.py`), the light turned to dusk, and saved as `home/ht*.avif` (upright: 750, 880, 1320 and 1800 wide) and `home/hw*.avif` (wide: 1600, 2400 and 3456) by `make.py`. `make.py` also writes the two ridge outlines and the sky's colors that go into `open.css`.
- **Nightfall is written in CSS** (`.blue`, then `.night`), so the phone's compositor runs it and it can't stutter while the map loads. If the visitor is quicker than the map, it waits at the blue hour with the mountain, today's count and "Turning on the lights". The screen is never empty.
- The opening ends with the map. The menu "Where would you like to go next?" (out on December 24, 2026) and the flight into a featured listing (out on December 25, 2026) were taken out at James's request. The section's height is at the end of `jp.css`, because the live page block still carries the old one.
- With reduced motion, data saver, a slow connection or no graphics chip there is no map: the photo stays, the button leads to `/listing`, and the page is one screen tall there.
- **Smooth while it moves, sharp when it rests.** While something moves, `pace` keeps the size at which the device still makes 60 pictures a second. Standing still, the picture is drawn once at the screen's own sharpness and then left alone (`sharpen` and `soften` in `open.js`). The canvas has to keep its last picture for that (`hold`), or Safari may show black. While the photo covers the map nothing is drawn at all.
- The header is see-through over the photo and the night (`data-ground="clear"`, no shade behind it) and turns solid before a photo of a home comes near it.
- Some visitors get Lofty's cookie notice. `notice()` in `open.js` measures it and lifts the buttons above it.
- MLS photos can carry a label in a corner ("Digitally Altered", "ODS"). The listing at the end is shown whole, under the header, for that reason. Don't crop it.
- `tools/test/` holds the checks: `hero.py` (the first screen at any size), `look.py` (the lights as sharp as a phone shows them), `walk.py` (a visitor's whole path), `impatient.py` (someone quicker than the map) and `film.py` with `strip.py` (the motion, frame by frame). They run a saved copy of the live homepage in WebKit, the iPhone's engine, with the unpublished files swapped in (`rig.py`).
- `open.js` measures the header (`roof`), which is 72 px on phones and 88 px on computers. James's name and number stay clear of everything.

**The header is pinned with `position: sticky` on phones and tablets, never `fixed`.** Opened from a link in Messages, iPhone Safari left the fixed header hanging 89 points too low (James's screenshots of December 23, 2026), while everything sticky sat right. Two things go with it in `jp.css`: the menu locks the page with `overflow` on `html` and leaves it there afterwards, so `html[style*=overflow]>body` keeps the body from becoming a scroller of its own, which would unpin the header and both flights. And the menu button answers on 48 pixels, with the X where the lines were. Nothing may stretch the page sideways either (`#app{overflow-x:clip}`): Lofty's row of town photos is 2,300 pixels long on phones and sometimes loses its `swiper` class, so never use that class in a rule; use `.swiper-wrapper`.

**Brand check (December 23, 2026).** `plain()` in `jp.js` gives Lofty's own plain pages (terms, data request, accessibility, James's agent page) the same top as every other page; their words are in `PLAIN`. `pages.js` swaps every stock photo still named in Lofty for James's own pictures (`OWN`, `TOWN`; files in `img/` and `sc/`), so a new stock photo in Lofty needs a line there or, better, its own upload. The rules: buttons are black on light and white on dark, red is only an accent, links are black with a red line, corners are square, maps are grey. They sit at the end of `jp.css`.

**Text sizes.** There are eight, as variables at the top of `jp.css`: `--t1` 13, `--t2` 15, `--t3` 17, `--t4` 20 for text and `--s1`, `--s2`, `--h2`, `--h1` for headings. Use one of these for anything new. Only the big artwork numbers (phone number, listing price and home count on Home, homes in reach on Compare Cities) stand outside them.

**Listing and sold pages (December 23, 2026).** `pages.js` renames and sorts Lofty's facts, hides repeats (`.jp-no`), and works out the monthly payment at the site's own rate from `data/rates.json`. The HOA fee stands beside the payment and is never added to it, because the feed doesn't say if it is monthly, quarterly or yearly. On phones the longer facts wait behind "See all the facts". Photos are cropped from the right and bottom, so the MLS label "Digitally Altered" stays readable: keep `object-position:0 0`. The school rating slider stays hidden (Fair Housing).

**The forms** (`forms()` in `jp.js`). Lofty keeps a send button grey until the terms box is ticked and never says so, so a line under the button does. A visitor's extra answers and the Compare Cities numbers are added to the message itself, because Follow Up Boss shows Lofty's own extra fields under code names. The home value form's second step needs 700 px beside the title on computers.

**The Buy page.** The question on it is always the page's own text. The flight never draws it (`F.mute`), because two copies can't be kept in line on every phone. The flight is only shown when the visitor hasn't searched yet. `buy.html` decides that before the page is painted (the `onload` on its style tag sets `.jb-off` on `html`) and `buy.js` runs the same test while the page is open. Lofty writes the three counties, the map zoom and page 1 into the address by itself, so those don't count as a search. If one test changes, change the other. Lofty removes the space in front of a `br` tag, so rows of text break with CSS there. On computers and tablets the wheel moves the page until the search fills the window (`.jb-high`), then it moves the list.

To put the old look back, restore the original Style and Script text, then the original Home. The exact text of both boxes is in the website growth report, Backups tab. The homepage from before is saved in Lofty as the hidden page "Home backup Dec 23 2026" (`/home-backup-dec-23`).

The land is U.S. Geological Survey elevation and aerial imagery with the mountains drawn 1.9 times their height. The town lights follow U.S. Census Bureau streets, weighted by NASA night images. The snow, the traffic and the size of the moon are illustrated. The opening from the afternoon of December 23, 2026, with silver letters above the clouds, is in commit `6fce9527a3`.

## Google 3D map (branch `google-3d`, on the hidden test page)

`g3.js` is a second engine for the homepage map: Google Photorealistic 3D Tiles drawn with three.js and 3d-tiles-renderer, with our own sky, light by the time of day, street lamps and red dots. It answers to the same calls as `flight.js`, so `open.js` uses either one. Source: `tools/g3/g3.js`. Build: `npm i` there, then `npx esbuild g3.js --bundle --format=esm --minify --target=es2022 --outfile=../../g3.js`.

- **The key is never in this repository.** The block carries it in `data-key`, or on `/test-page` the visitor's own browser does. It only works on jamespagerealtor.com and only for the Map Tiles API.
- **One paid load a visit.** Google is asked for nothing until the visitor starts the map (`F.start()`).
- Google's name and its credit line (`.jo-credit`) have to stay on the picture.
- Heights here are true (`VX` is 1). `flight.js` stretches them 1.9 times.
- Without a key the map is `flight.js` with the daylight ground in `home/geo/day`: Copernicus Sentinel-2, June 10, 2024, with detail from USGS aerial photos.


**A home's card on the map** (`show()` in `open.js`) links to the home, to the address tool with the address filled in (`/check-an-address-central-oregon#a=...`, only when there is a house number) and to Ask James. The address tool scrolls to its answer when nobody typed (`ANSWER` in `pages.js`).

**Back to map.** A home's page and the two tools open in a layer on top of the map (`lay()` and `lift()` in `open.js`, `.jo-over` in `open.css`), so the map never unloads: going back takes no loading and no paid map load. The address bar shows the page's own address. Links to other pages take over the whole window. The spot is also saved in `sessionStorage` (`jpSpot`). It is only needed when the page really was left, for example after a refresh: `pages.js` then shows its own "Back to map" strip, and the homepage opens at that home again (`RET`, `retake()`) when reached by that strip or the browser's Back.

**The date 06/11/2024 in the MLS notice** is Lofty's own record for Oregon Datashare (`page.mlsOrgs[0].date`). It isn't in this repo.

## The Google key on the homepage (read before replacing the homepage's opening block)

The first line of the opening block is `<i id="jo-key" data-key="..." hidden></i>`. On the live homepage James has typed his Google map key there. `site/embed/front.html` only has the placeholder `PASTEKEYHERE`, and the key must never be saved in this repo. **Whoever replaces the live block has to keep the key that is in it**, or the map falls back to the drawn one (`flight.js`). `open.js` brings its own helpers and takes its files from the commit named in the block (`JPB`), so the block can move ahead of the site-wide `jp.js`.

Lofty's own pages (`/mortgage-calculator`, `/mortgage-lender`, `/snapshot`, `/agents`, `/sitemap`, missing pages) get their page top from `PLAIN` in `site/jp.js`. The calculator opens at the 30 year rate in `data/rates.json` instead of Lofty's 3.85%.

## Homepage order (December 25, 2026)
The visual order is set in the last block of `site/jp.css`: first screen, question box, My Listings, reviews with the Google rating, James, the game, prices by town, homes by town with price and home type, situations, tools, blog, contact. Two Lofty blocks each hold two parts that stand in different places, so their wrappers use `display:contents`; every part inside them needs its own `order`, or it jumps to the top of the page. The contact panel has one before and after `jp.js` converts it. `/listing` says how many of the homes are active (`pages.js`, from `data/lights.json`).
To preview a style change on the real page: put it in `site/draft.css` on the branch `draft` and open the page in Lofty's editor. `jp.js` loads that file only there, never for visitors. Addresses in it have to be complete (`https://...`). When it's right, move it to the end of `jp.css` and empty the draft.
