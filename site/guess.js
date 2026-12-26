/* "Guess the Price": five homes for sale a day, the same five for everyone, then "Now try to stump me", which sends a homeowner's address to James.
   Opens over any page at #guess, from [data-guess] and from its band on the homepage, which is the first question of the day: is this home listed for more or less than a round number? Which homes: data/guess.json (scripts/update_guess.py). What they are and cost: the site's own feed, asked at the moment of playing.
   MLS rules this keeps to (Oregon Data Share, section 5-3): every home shows its listing office and the MLS as the source, homes are picked by town and price only, nothing about a listing is changed, and "Show me the price" is always there, so a price is never locked away.
   Loaded by pages.js. */
if (self.JPGUESS) await new Promise(() => {}); self.JPGUESS = 1;
const $ = (s, r) => (r || document).querySelector(s), root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const NUM = '541.280.3400', LINK = 'jamespagerealtor.com/#guess', LO = 150000, HI = 2e7;
const mem = (v) => { try { if (v) localStorage.setItem('jpGuess', JSON.stringify(v)); return JSON.parse(localStorage.getItem('jpGuess') || 'null') || {}; } catch (e) { return v || {}; } };
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' }), nice = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
const before = (d) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() - 1); return x.toISOString().slice(0, 10); };
const usd = (n) => '$' + Math.round(n).toLocaleString('en-US'), size = (n) => n < 1e6 ? 5000 : n < 2e6 ? 25000 : n < 5e6 ? 50000 : 250000, at = (v) => { const n = LO * Math.pow(HI / LO, v / 1000), s = size(n); return Math.round(n / s) * s; };
const spot = (n) => Math.max(0, Math.min(100, Math.log(n / LO) / Math.log(HI / LO) * 100)), hit = (g, a) => g > 0 && Math.abs(g / a - 1) <= .1;
const plain = (s) => (s || '').replace(/\b(AVE|DR|LOOP|ST|RD|CT|LN|PL|WAY|BLVD|CIR|HWY|TRL|PKWY|TER|PT|RDG|VW)\b/g, (w) => w[0] + w.slice(1).toLowerCase());

const CSS = `
&{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#0e0e0e;color:#fff;font:400 16px/1.5 var(--sans);overflow:hidden auto;overscroll-behavior:contain;text-align:left}
&::backdrop{background:#0e0e0e}
& *{box-sizing:border-box;min-width:0}& [hidden]{display:none!important}
& :is(h2,h3,p,ul,li){margin:0;padding:0;color:inherit;letter-spacing:normal}& :is(h2,h3){font-family:var(--serif);font-weight:400;line-height:1.05;text-wrap:balance}
& :is(button,input){font:inherit;color:inherit;border-radius:0;text-transform:none;letter-spacing:normal;margin:0}
& :focus-visible{outline:3px solid #fff;outline-offset:3px}& :is(h2,h3)[tabindex]{outline:0!important}
& .go{display:flex;align-items:center;justify-content:center;width:100%;min-height:56px;height:auto;padding:14px 24px;border:0;background:#fff;color:#0e0e0e;font:600 17px/1.3 var(--sans);text-align:center;text-decoration:none;cursor:pointer}
& .go:disabled{background:#2a2a2a;color:#a5a5a5;cursor:default}
@media(hover:hover){& .go:not(:disabled):hover{background:var(--red);color:#fff}& .stump .go:not(:disabled):hover{background:#0e0e0e}}
& .top{position:absolute;z-index:4;inset:0 0 auto;display:flex;align-items:center;gap:16px;height:60px;padding:0 66px 0 20px;font:400 22px/1 var(--serif)}
& .top small{margin-left:auto;font:500 14px/1 var(--sans)}& .top button{width:48px;height:48px;padding:0;border:0;background:none;font:300 34px/1 var(--sans);cursor:pointer}& .top .x{position:fixed;z-index:5;top:6px;right:8px;background:rgba(14,14,14,.72)}
& .start{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:100%;padding:96px 20px calc(28px + env(safe-area-inset-bottom));background:linear-gradient(rgba(14,14,14,.35),rgba(14,14,14,.1) 30%,#0e0e0e 78%),var(--pic) 54% 0/cover #29313e}
& .start h2{font-size:clamp(54px,15vw,112px);line-height:.92;margin-bottom:16px}& .start p{max-width:36ch;margin-bottom:22px;font-size:18px}
& .game{display:grid;grid-template-rows:minmax(200px,1fr) auto;min-height:100%;height:100%}
& .pic{position:relative;overflow:hidden;background:#1a1a1a}& .pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .3s}& .pic img.on{opacity:1}
& .pic img.far{inset:-40px;width:calc(100% + 80px);height:calc(100% + 80px);object-fit:cover;filter:blur(26px) brightness(.5)}
& .pic::after{content:"";position:absolute;inset:0 0 auto;height:96px;background:linear-gradient(rgba(14,14,14,.75),transparent)}
& .desk{display:flex;flex-direction:column;gap:10px;padding:16px 20px calc(12px + env(safe-area-inset-bottom))}
& .dots{display:flex;gap:6px}& .dots i{flex:1;height:4px;background:#3a3a3a}& .dots .now{background:#fff}& .dots .hit{background:var(--red)}& .dots .miss{background:#8a8a8a}
& .town{font-size:29px}& .facts{color:#e4e4e4;font-size:15px;line-height:1.4}& .by{color:#b9b9b9;font-size:13px;line-height:1.35;margin-top:2px}& .by a{color:#fff;text-decoration:underline;text-underline-offset:3px}
& .price{font:400 clamp(46px,13vw,76px)/1 var(--serif);font-variant-numeric:lining-nums;text-align:center}& .cap{min-height:23px;margin-top:2px;text-align:center;font-size:15px;color:#c4c4c4}& .cap b{color:#fff;font-weight:600}
& .pull{display:grid;grid-template-columns:48px 1fr 48px;gap:12px;align-items:center;height:56px}& .pull button{width:48px;height:48px;padding:0;border:1px solid #8a8a8a;background:none;font-size:24px;line-height:1;cursor:pointer}
& input[type=range]{-webkit-appearance:none;appearance:none;display:block;width:100%;height:48px;padding:0;border:0;background:none;box-shadow:none;cursor:grab;touch-action:pan-y}
& input[type=range]::-webkit-slider-runnable-track{height:4px;background:#777}& input[type=range]::-moz-range-track{height:4px;background:#777}
& input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:36px;height:36px;margin-top:-16px;border:0;border-radius:50%;background:var(--red);box-shadow:0 0 0 4px #fff}
& input[type=range]::-moz-range-thumb{width:36px;height:36px;border:0;border-radius:50%;background:var(--red);box-shadow:0 0 0 4px #fff}
& .track{position:relative;height:56px;margin:0 34px}& .track::before{content:"";position:absolute;inset:26px -14px auto;height:4px;background:#777}
& .track i{position:absolute;top:19px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:#fff}& .track .ask-i{background:var(--red);box-shadow:0 0 0 3px #fff}
& .track span{position:absolute;transform:translateX(-50%);font-size:13px;line-height:16px;white-space:nowrap}& .track .ask-t{bottom:0}
& .skip{align-self:center;min-height:40px;padding:4px 12px;border:0;background:none;font-size:14px;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
& .bit{position:absolute;z-index:3;left:50%;bottom:0;width:9px;height:15px;animation:jpg-pop 1.5s cubic-bezier(.15,.7,.4,1) forwards}
@keyframes jpg-pop{70%{opacity:1}to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
& .res{display:grid;gap:32px;max-width:1160px;margin:auto;padding:88px 20px 44px}
& .score{font-size:clamp(74px,22vw,150px);line-height:.85}& .say{margin-top:16px;max-width:38ch;font-size:18px}
& .send{display:grid;gap:10px;margin-top:24px}& .msg{padding:16px;background:#1d1d1d;font:500 15px/1.55 var(--sans);white-space:pre-wrap;overflow-wrap:anywhere}
& .rows{list-style:none}& .rows li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 16px;padding:12px 0;border-top:1px solid #3a3a3a;list-style:none}& .rows a{color:#fff;font:400 21px/1.2 var(--serif);text-decoration:underline;text-decoration-color:var(--red);text-decoration-thickness:2px;text-underline-offset:5px}& .rows b{font:400 22px/1.2 var(--serif);text-align:right}& .rows small{font-size:13px;line-height:1.4;color:#b9b9b9}& .rows small+small{text-align:right}& .rows .hit small+small{color:#fff;font-weight:600}
& .stump{padding:56px 20px 60px;background:var(--red)}& .stump>div{display:grid;gap:28px;max-width:1160px;margin:auto}& .stump h3{font-size:clamp(56px,16vw,120px);line-height:.88}& .stump .big{max-width:38ch;margin-top:18px;font-size:18px}
& form{display:grid;gap:16px;margin:0}& form label{display:block;margin:0;font:600 15px/1.4 var(--sans);color:#fff}
& form input:not([type=checkbox]){display:block;width:100%;height:50px;margin-top:2px;padding:0;border:0;border-bottom:2px solid #fff;background:none;box-shadow:none;color:#fff;font:400 18px/1.4 var(--sans)}& form input::placeholder{color:#fff;opacity:.78}
& .t{display:grid;grid-template-columns:26px 1fr;gap:12px;align-items:start}& .t input{appearance:auto;-webkit-appearance:auto;width:24px;height:24px;margin:0;accent-color:#0e0e0e}& .t label{font-weight:400;font-size:14px}& .t a{color:#fff;text-decoration:underline}
& .err{min-height:0;font-weight:600}& .fine{font-size:13px;line-height:1.5}
& .foot{max-width:1160px;margin:auto;padding:26px 20px 44px;color:#b9b9b9;font-size:13px}& .foot b{display:block;margin-bottom:8px;color:#fff;font-weight:500;font-size:15px}
@media(min-width:800px){& .start{padding:120px 56px 64px;background-position:0 0,50% 0}& .start .go{width:260px}& .game{grid-template:1fr/minmax(0,1.5fr) minmax(380px,1fr)}& .desk{justify-content:center;gap:18px;padding:84px 44px 40px}& .town{font-size:42px}& .facts{font-size:17px}& .res{grid-template-columns:1fr 1.15fr;gap:72px;padding:120px 40px 72px}& .stump{padding:84px 40px}& .stump>div{grid-template-columns:1fr 1.15fr;gap:72px}}
@media(max-width:799px) and (max-height:700px){& .desk{gap:5px;padding-top:12px}& .town{font-size:25px}& .price{font-size:44px}& .pull,& .track{height:50px}& .track::before{top:23px}& .track i{top:16px}}
@media(max-height:560px){& .game{height:auto;grid-template-rows:240px auto}}
@media(prefers-reduced-motion:reduce){& *{animation:none!important;transition:none!important}}
`.replace(/&(?=[ :{])/g, 'dialog.jp-guess.jp-guess');

let D, day = '', homes = [], S, raf = 0, pushed = false, from = null, coming = null, watch = 0, lead = null, redo = null;
const SITE = (self.JPGBASE || new URL('.', import.meta.url).href), BASE = SITE.startsWith('blob:') ? 'https://cdn.jsdelivr.net/gh/jamespge-hub/realestate@main/site/' : SITE;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };

/* ---------- the homes ---------- */
const ask = (city, a, b) => fetch('/api-site/search/realTimeListings?' + new URLSearchParams({ siteId: 190557, listingSource: 'all listings', uiConfig: '{}', timezone: 'GMT-0800', excludeMlsOrg: true, page: 1, pageSize: 200, condition: JSON.stringify({ location: { city: [city + ', OR'] }, listingstatus: ['Active'], propertytype: ['Single Family Home', 'Condo', 'Townhouse', 'Mobile Home', 'Manufactured Home'], price: a + ',' + b }) })).then((r) => r.json()).then((j) => (j.listings || []).filter((x) => x.listingStatus === 'Active' && x.price > 0 && x.previewPicture && x.detailUrl && +x.sqft > 400));
const asked = {}, once = (h) => { const k = h.city + h.band; return asked[k] = asked[k] || ask(h.city, ...h.band).catch((e) => { delete asked[k]; throw e; }); };
const some = (n, w) => (+n).toLocaleString('en-US') + ' ' + w + (+n === 1 ? '' : 's');
function facts(x) { const lot = (+x.lotSize || 0) / 43560; return [+x.bedrooms > 0 && some(x.bedrooms, 'bed'), +x.bathrooms > 0 && some(x.bathrooms, 'bath'), (+x.sqft).toLocaleString('en-US') + ' sq ft', lot >= .1 && (lot < 10 ? Math.round(lot * 100) / 100 : Math.round(lot)).toLocaleString('en-US') + (lot <= 1 ? ' acre' : ' acres'), +x.builtYear > 1800 && 'built in ' + x.builtYear].filter(Boolean).join(', '); }
const shape = (x) => ({ id: String(x.id), town: x.city, facts: facts(x), a: +x.price, addr: plain(x.address), by: x.listingProvided || '', url: x.detailUrl, pic: x.previewPicture, w: x.previewPicture.replace('/original_', '/w1200_original_') });
const pick = (h, l, five, taken) => l.find((x) => String(x.id) === h.id) || l.filter((x) => !five.some((f) => f.id === String(x.id)) && !taken.has(x.id)).sort((a, b) => a.id - b.id)[0];
const plan = async () => {
  const j = await fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/' + (self.JPGREF || 'main') + '/data/guess.json').then((r) => { if (!r.ok) throw r.status; return r.json(); });
  const d = today(); return { d, five: j.days[d] || j.days[Object.keys(j.days).sort().pop()] };
};
async function load() {
  const { d, five } = await plan(); day = d;
  const taken = new Set(), got = await Promise.all(five.map(once));
  /* a home that went off the market since this morning gives its place to the first one by number in the same town and price range, so that's the same for everyone too */
  homes = five.map((h, k) => { const x = pick(h, got[k], five, taken); if (x) taken.add(x.id); return x; }).filter(Boolean).map(shape);
  if (homes.length < 3) throw 0;
}

/* ---------- the window ---------- */
function build() {
  const s = el('style'); s.textContent = CSS; document.head.append(s);
  D = el('dialog', 'jp-guess'); D.setAttribute('aria-label', 'Guess the Price'); const small = innerWidth / innerHeight < 1;
  D.innerHTML = '<div class="top"><span>James Page</span><small></small><button type="button" class="x" aria-label="Close the game">\u00d7</button></div>'
    + '<div class="start"><h2 tabindex="-1">Guess the Price</h2><p>Five homes for sale in Central Oregon. Get within 10% of the asking price and it counts. Everyone gets the same five, and there are new ones every morning.</p><button type="button" class="go play">Play today\u2019s five</button></div>'
    + '<div class="game" hidden><div class="pic"></div><div class="desk"><div class="dots" aria-hidden="true"></div><div><h2 class="town" tabindex="-1"></h2><p class="facts"></p><p class="by"></p></div><div><p class="price"></p><p class="cap" aria-live="polite"></p></div>'
    + '<div class="pull"><button type="button" class="less" aria-label="Lower">\u2212</button><input type="range" class="bar" min="0" max="1000" step="0.5" aria-label="Your guess"><button type="button" class="more" aria-label="Higher">+</button></div>'
    + '<div class="track" aria-hidden="true" hidden><i class="you-i"></i><span class="you-t">You</span><i class="ask-i"></i><span class="ask-t">Asking</span></div><button type="button" class="go lock"></button><button type="button" class="skip">Show me the price</button></div></div>'
    + '<div class="over" hidden><div class="res"><div><h2 class="score" tabindex="-1"></h2><p class="say"></p><div class="send"><p class="msg"></p><button type="button" class="go share">Text it to a friend</button></div></div><ul class="rows"></ul></div>'
    + '<div class="stump"><div><div><h3 tabindex="-1">Now try to stump me.</h3><p class="big">Give me your address and I\u2019ll guess what your home would list for. You\u2019ll get a number, plus a short video of how I got there, within one business day.</p></div><div class="mine"></div></div></div>'
    + '<div class="foot"><b>James Page, Engel & V\u00f6lkers Bend, ' + NUM + '</b>Homes shown are listed by the offices named with them. Source: Oregon Data Share. This information is for your personal, non-commercial use to find a home you may want to buy. It is deemed reliable but not guaranteed accurate by the MLS. Homes are picked at random by town and price range.</div></div>';
  $('.start', D).style.setProperty('--pic', 'url("' + BASE + 'home/' + (small ? 'ht' : 'hw') + '.avif")'); $('.top small', D).textContent = nice(today());
  document.body.append(D); form();
  $('.x', D).addEventListener('click', () => D.close());
  D.addEventListener('close', () => { cancelAnimationFrame(raf); root.style.overflow = ''; if (location.hash === '#guess') { if (pushed) history.back(); else history.replaceState(history.state, '', location.pathname + location.search); } pushed = false; if (redo) redo(); if (from && from.isConnected) from.focus({ preventScroll: true }); });
  $('.play', D).addEventListener('click', () => play()); const bar = $('.bar', D); bar.addEventListener('input', () => { S.moved = true; paint(); });
  const nudge = (q) => { const n = at(+bar.value); let v = +bar.value; do v += q * .5; while (v > 0 && v < 1000 && at(v) === n); bar.value = v; S.moved = true; paint(); };
  $('.less', D).addEventListener('click', () => nudge(-1)); $('.more', D).addEventListener('click', () => nudge(1));
  $('.lock', D).addEventListener('click', () => { if (S.shown) next(); else if (S.moved) give(at(+bar.value)); }); $('.skip', D).addEventListener('click', () => give(0));
  $('.share', D).addEventListener('click', share);
}
const view = (v) => { for (const k of ['start', 'game', 'over']) $('.' + k, D).hidden = k !== v; D.scrollTop = 0; };
/* `way` is the answer given on the homepage: more, less, show (the price) or look (the photo) */
async function play(way) {
  const b = $('.play', D); b.disabled = true; b.textContent = 'Getting today\u2019s homes';
  try { await (coming = coming || load()); } catch (e) { coming = null; b.disabled = false; b.textContent = 'Try again'; $('.start p', D).textContent = 'Today\u2019s homes didn\u2019t load. Give it another try in a minute.'; return; }
  b.disabled = false; b.textContent = 'Play today\u2019s five';
  S = { i: 0, g: [], moved: false, shown: false }; homes.slice(0, 2).forEach((h) => { new Image().src = h.w; }); round();
  if (!way || !lead || homes[0].id !== lead.id) return;
  if (way === 'show') { give(0); return; }
  if (way !== 'look') { const up = homes[0].a > lead.line; S.hint = (up === (way === 'more') ? 'You\u2019re right, it\u2019s ' : 'It\u2019s actually ') + (up ? 'more' : 'less') + ' than ' + usd(lead.line) + '. How much?'; $('.bar', D).value = spot(lead.line) * 10; paint(); }
}
function paint() { const n = at(+$('.bar', D).value); $('.price', D).textContent = S.moved ? usd(n) : '$ ?'; $('.bar', D).setAttribute('aria-valuetext', usd(n)); $('.cap', D).textContent = S.moved ? 'Your guess for the asking price' : S.hint || 'Drag to guess the asking price'; $('.lock', D).textContent = S.moved ? 'Lock it in' : 'Drag the red dot first'; $('.lock', D).disabled = !S.moved; }
function dots() { const d = $('.dots', D); d.textContent = ''; homes.forEach((h, k) => d.append(el('i', k < S.g.length ? (hit(S.g[k], h.a) ? 'hit' : 'miss') : k === S.i ? 'now' : ''))); }
function round() {
  const h = homes[S.i], box = $('.pic', D); view('game'); S.moved = S.shown = false; S.hint = ''; box.textContent = '';
  ['far', ''].forEach((c) => { const i = el('img', c); i.alt = c ? '' : 'Photo of a home for sale in ' + h.town; i.onload = () => i.classList.add('on'); i.onerror = () => { i.onerror = null; i.src = h.pic; }; i.src = h.w; box.append(i); });
  if (homes[S.i + 1]) new Image().src = homes[S.i + 1].w;
  $('.town', D).textContent = h.town; $('.facts', D).textContent = h.facts; $('.by', D).textContent = h.by; $('.pull', D).hidden = $('.skip', D).hidden = false; $('.track', D).hidden = true; $('.bar', D).value = 280; dots(); paint(); $('.town', D).focus({ preventScroll: true });
}
function give(g) {
  const h = homes[S.i], d = g - h.a, off = Math.abs(d) / h.a, pc = off < .005 ? 0 : Math.max(1, Math.round(off * 100)), T = calm || !g ? 1 : 1500, t0 = performance.now(), lock = $('.lock', D), put = (k, n) => { $('.' + k + '-i', D).style.left = $('.' + k + '-t', D).style.left = spot(n) + '%'; };
  S.g[S.i] = g; S.shown = true; $('.pull', D).hidden = $('.skip', D).hidden = true; $('.track', D).hidden = false; $('.you-i', D).hidden = $('.you-t', D).hidden = !g; if (g) put('you', g); lock.disabled = true; lock.textContent = 'And it\u2019s listed for\u2026'; $('.cap', D).textContent = '';
  const step = (t) => {
    const k = Math.min(1, Math.max(0, (t - t0) / T)), n = LO * Math.pow(h.a / LO, 1 - Math.pow(1 - k, 3)); $('.price', D).textContent = usd(k < 1 ? Math.round(n / 1000) * 1000 : h.a); put('ask', n); if (k < 1) { raf = requestAnimationFrame(step); return; }
    dots(); const c = $('.cap', D); c.textContent = ''; if (g) c.append(el('b', '', off <= .03 ? 'Nailed it.' : off <= .1 ? 'That counts.' : off <= .25 ? 'Close, but no.' : 'Not this one.'), pc ? ' You were ' + pc + '% ' + (d > 0 ? 'over.' : 'under.') : ' You were right on it.'); else c.textContent = 'That\u2019s the asking price.';
    const by = $('.by', D), a = el('a', '', h.addr); a.href = h.url; a.target = '_blank'; a.rel = 'noopener'; by.textContent = ''; by.append(a, el('br'), h.by);
    lock.disabled = false; lock.textContent = S.i < homes.length - 1 ? 'Next home' : 'See your score'; lock.focus({ preventScroll: true }); if (off <= .1 && !calm) party();
  }; raf = requestAnimationFrame(step);
}
function party() { for (let k = 0; k < 34; k++) { const b = el('span', 'bit'); b.style.cssText = `background:${['#C8102E', '#fff', '#ffd792'][k % 3]};--x:${(Math.random() - .5) * 520}px;--y:${-80 - Math.random() * 300}px;--r:${Math.random() * 900}deg;animation-delay:${Math.random() * .12}s`; b.onanimationend = () => b.remove(); $('.pic', D).append(b); } }
function next() {
  if (++S.i < homes.length) { round(); return; }
  const m = mem(); mem({ day, run: m.day === day ? m.run : m.day === before(day) ? (m.run || 0) + 1 : 1, rows: homes.map((h, k) => ({ town: h.town, addr: h.addr, by: h.by, url: h.url, a: h.a, g: S.g[k] })) }); finish();
}
function finish() {
  const m = mem(), R = m.rows, n = R.filter((r) => hit(r.g, r.a)).length, N = R.length; view('over'); $('.score', D).textContent = n + ' out of ' + N;
  $('.say', D).textContent = (n === N ? 'You got every one. You could do this for a living.' : n >= N - 1 ? 'You know this market.' : n >= 2 ? 'Not bad. This market isn\u2019t easy to read.' : n ? 'One down, and that\u2019s a start.' : 'That was a tough five.') + (m.run > 1 ? ' That\u2019s ' + m.run + ' days in a row.' : '') + ' There are five new ones tomorrow morning.';
  const u = $('.rows', D); u.textContent = ''; R.forEach((r) => { const l = el('li', hit(r.g, r.a) ? 'hit' : ''), a = el('a', '', r.addr); a.href = r.url; a.target = '_blank'; a.rel = 'noopener'; l.append(a, el('b', '', usd(r.a)), el('small', '', [r.g && 'You said ' + usd(r.g), r.by].filter(Boolean).join('. ')), el('small', '', !r.g ? 'Skipped' : hit(r.g, r.a) ? 'Counts' : 'Missed')); u.append(l); });
  $('.msg', D).textContent = 'Guess the Price, ' + nice(m.day) + '\n' + R.map((r) => hit(r.g, r.a) ? '\u25cf' : '\u25cb').join(' ') + '  ' + n + ' out of ' + N + '\nBeat me: ' + LINK; $('.score', D).focus({ preventScroll: true });
}
async function share() {
  const t = $('.msg', D).textContent, b = $('.share', D), say = (x) => { b.textContent = x; setTimeout(() => { b.textContent = 'Text it to a friend'; }, 2400); };
  if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ text: t.replace(LINK, 'https://' + LINK) }); } catch (e) { /* closed */ } return; }
  try { await navigator.clipboard.writeText(t.replace(LINK, 'https://' + LINK)); say('Copied. Paste it in a text.'); } catch (e) { getSelection().selectAllChildren($('.msg', D)); say('Selected. Copy it from above.'); }
}

/* ---------- "Now try to stump me": the same door as ask.js, so it lands in Follow Up Boss the same way ---------- */
function form() {
  const box = $('.mine', D); if (!self.siteLeadForm || !siteLeadForm.init) { const a = el('a', 'go', 'Text me your address'); a.href = 'sms:+15412803400'; box.append(a, el('p', 'fine', NUM)); return; }
  box.innerHTML = '<form data-lead-form><label>Your address<input class="ad" type="text" autocomplete="street-address" placeholder="Street and town" maxlength="160" required></label><label>Something Zillow doesn\u2019t know about it<input class="se" type="text" placeholder="New roof, a view, a goat" maxlength="300"></label><input type="hidden" name="question">'
    + '<label>Name<input name="fullname" type="text" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" placeholder="Where I send the guess" required></label><label>Phone, if you\u2019d rather get a text<input name="phone" type="tel" autocomplete="tel" placeholder="Optional" data-lead-phone></label>'
    + '<div class="t" data-lead-consents><input id="jpgT" type="checkbox" data-lead-consent="d2"><label for="jpgT">By checking this box, I agree to the <a href="/site/privacy-terms#terms-of-service" target="_blank">Terms of Service</a> and <a href="/site/privacy-terms#privacy-policy" target="_blank">Privacy Policy</a> of this website.</label></div>'
    + '<button type="submit" class="go">Ask James to price your home</button><p class="err" role="status"></p><p class="fine">It\u2019s an opinion of price, not an appraisal.</p></form>';
  const f = $('form', box), say = (t) => { $('.err', f).textContent = t; }, busy = (on) => { const b = $('.go', f); b.textContent = on ? 'Sending\u2026' : 'Ask James to price your home'; b.disabled = on; clearInterval(watch); };
  $('#jpgT', f).required = !root.hasAttribute('data-lead-logged-in');
  f.addEventListener('submit', () => { say(''); const s = $('.se', f).value.trim(); f.question.value = 'Stump James: guess what my home would list for | ' + $('.ad', f).value.trim() + (s ? ' | They added: ' + s : '') + ' | Sent from the Guess the Price game'; }, true);
  siteLeadForm.init(f, { on: {
    submit: () => { busy(true); const t0 = Date.now(); watch = setInterval(() => { const more = $('.questionnaire-pop .icon-close'); if (more) { more.click(); return; } const w = [...document.querySelectorAll('.pop-sign-log')].find((x) => x.getBoundingClientRect().height > 100); if (w) { busy(false); from = null; D.close(); } else if (Date.now() - t0 > 20000) { busy(false); say('That\u2019s taking too long. You can call or text me at ' + NUM + '.'); } }, 250); },
    fieldError: (x) => { busy(false); say(x.message || 'Please check the ' + x.name + ' field.'); if (x.element && x.element.type !== 'hidden') x.element.focus(); },
    error: (x) => { busy(false); say(x && x.code === 'consent-required' ? 'Please check the box above so I can get your address.' : 'That didn\u2019t go through. Please call or text me at ' + NUM + '.'); },
    success: () => { busy(false); f.hidden = true; const h = el('h3', '', 'Challenge accepted.'), p = el('p', 'big', 'I\u2019ll take a look at your home and send you the guess within one business day.'); h.tabIndex = -1; h.style.fontSize = 'clamp(44px,11vw,72px)'; box.append(h, p); h.focus(); }
  } });
}

/* ---------- coming and going ---------- */
function open(way) { if (D && D.open) return; if (!D) build(); from = document.activeElement; const m = mem(); root.style.overflow = 'hidden'; D.showModal(); if (m.day === today() && m.rows) { finish(); if (way === 'stump') { const h = $('.stump h3', D); h.scrollIntoView({ block: 'start' }); D.scrollTop -= 84; h.focus({ preventScroll: true }); } } else { if (way === 'stump') way = ''; if (day && day !== today()) coming = null; view('start'); $('.start h2', D).focus({ preventScroll: true }); coming = coming || load(); coming.catch(() => { coming = null; }); if (way) play(way); } }
const look = () => { if (location.hash === '#guess') open(); else if (D && D.open) { pushed = false; D.close(); } };
addEventListener('hashchange', look);
addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('[data-guess]'); if (!a || e.metaKey || e.ctrlKey) return; e.preventDefault(); if (location.hash !== '#guess') { pushed = true; history.pushState(history.state, '', '#guess'); } open(a.dataset.guess); }, true);
addEventListener('popstate', () => setTimeout(look));

/* the homepage: a band above the prices by town. It asks the first question of the day with the home's own photo, so there is something to be wrong about before anyone opens the game. The round number is always 15% or more from the price, and never the price. Once today's five are played it shows the score and asks for the player's own address */
const LOOK = `&{display:block;width:100%;margin:0;box-sizing:border-box;background:var(--red);color:#fff}& *{box-sizing:border-box}
&>div{display:grid;gap:0}& .q{padding:34px var(--pad) 40px}& .hd{padding:40px var(--pad) 22px}&:not(.on) .q{padding-top:0}
& h2{margin:0!important;color:#fff!important;font:400 clamp(48px,13.4vw,60px)/.95 var(--serif)!important;letter-spacing:-.015em!important}
& p{margin:0!important;color:#fff!important;font:400 17px/1.5 var(--sans)!important}& .hd p{margin-top:10px!important}
& figure{position:relative;margin:0;aspect-ratio:3/2;overflow:hidden;background:#1a1a1a;cursor:pointer}& figure img{position:absolute;inset:0;display:block;width:100%!important;height:100%!important;object-fit:cover}
& .ask-m{margin:0!important;color:#fff!important;font:400 clamp(33px,9vw,40px)/1.08 var(--serif)!important;text-wrap:balance}
& .fx{margin-top:12px!important}& .by{margin-top:18px!important;font-size:14px!important}
& .two{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:24px}
& .two button,& .one{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;min-height:68px;margin:0;padding:0 24px;border:0;border-radius:0;background:#fff;color:#0e0e0e;font:600 21px/1 var(--sans);cursor:pointer}
& .one{min-height:58px;margin-top:24px;font-size:17px}& .two svg{width:20px;height:20px;fill:none;stroke:var(--red);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
& .see{min-height:44px;margin:10px 0 0;padding:0;border:0;background:none;color:#fff;font:500 15px/1 var(--sans);text-decoration:underline;text-underline-offset:5px;cursor:pointer}
& .num{margin:0!important;color:#fff!important;font:400 clamp(66px,19vw,120px)/.9 var(--serif)!important}
& :focus-visible{outline:3px solid #fff!important;outline-offset:3px}
@media(hover:hover){& :is(.two button,.one):hover{background:#0e0e0e;color:#fff}& .two button:hover svg{stroke:#fff}}
@media(min-width:900px){&.on>div{grid-template:auto 1fr/minmax(0,1.35fr) minmax(400px,1fr)}&.on figure{grid-area:1/1/3/2;aspect-ratio:auto;min-height:clamp(520px,44vw,680px)}& .hd{padding:64px var(--pad) 0 56px}& .q{align-self:end;padding:36px var(--pad) 56px 56px}& h2{font-size:clamp(56px,5vw,84px)!important}& .ask-m{font-size:clamp(36px,2.9vw,48px)!important}&:not(.on) :is(.hd,.q){padding-left:var(--pad)}&:not(.on) .one{width:260px}}
`.replace(/&(?=[ :.>{])/g, '#app .jp-gband.jp-gband');
const arrow = (d) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>', btn = (c, way, x, d) => { const b = el('button', c); b.type = 'button'; b.dataset.guess = way; if (d) b.innerHTML = arrow(d); b.append(x); return b; };
/* the address goes to the map first: it flies to the house, and the form comes after (myhome.js) */
const home = () => { const b = el('button', 'one', 'What would your home list for?'); b.type = 'button'; b.addEventListener('click', () => { location.hash = '#my-house'; }); return b; };
const line = (h) => { const n = h.a * (+h.id.slice(-1) % 2 ? 1.22 : .8), s = n < 1e6 ? 25000 : n < 3e6 ? 100000 : 250000; return Math.round(n / s) * s; };
/* (known by its prices by town, so it also shows in Lofty's editor) */
(function band(n) {
  const w = $('#app .tb-w'), at = w && (w.closest('.md-custom-code') || w); if (!w) { if (n < 40) setTimeout(band, 500, n + 1); return; } if ($('.jp-gband')) return;
  const s = el('style'), b = el('section', 'jp-gband'), i = el('div'); s.textContent = LOOK; b.setAttribute('aria-label', 'Guess the Price'); b.style.order = getComputedStyle(at).order; b.append(i); document.head.append(s); at.before(b);
  redo = () => {
    const m = mem(), done = m.day === today() && m.rows, hd = el('div', 'hd'), q = el('div', 'q'); i.textContent = ''; b.classList.toggle('on', !done && !!lead);
    if (done) { const k = m.rows.filter((r) => hit(r.g, r.a)).length; hd.append(el('h2', '', 'Guess the Price')); q.append(el('p', 'num', k + ' out of ' + m.rows.length), el('p', 'fx', (m.run > 1 ? 'That\u2019s ' + m.run + ' days in a row. ' : '') + 'Now give me your address and I\u2019ll guess what your home would list for.'), home(), btn('see', '', 'See your score and share it'), el('p', 'by', 'There are five new homes tomorrow morning.')); i.append(hd, q); return; }
    hd.append(el('h2', '', 'Guess the Price'));
    if (!lead) { q.append(el('p', '', 'Five homes for sale in Central Oregon, new ones every morning. How close can you get to the asking price?'), btn('one', '', 'Play today\u2019s five')); i.append(hd, q); return; }
    hd.append(el('p', '', 'Here\u2019s the first of today\u2019s five.'));
    const f = el('figure'), g = el('img'), two = el('div', 'two'); f.dataset.guess = 'look'; g.alt = 'Photo of a home for sale in ' + lead.town; g.decoding = 'async'; g.onerror = () => { g.onerror = null; g.src = lead.pic; }; g.src = lead.w; f.append(g);
    two.append(btn('', 'less', 'Less', 'M12 5v14M5.5 12.5L12 19l6.5-6.5'), btn('', 'more', 'More', 'M12 19V5M5.5 11.5L12 5l6.5 6.5'));
    q.append(el('h3', 'ask-m', 'Is this ' + lead.town + ' home listed for more or less than ' + usd(lead.line) + '?'), el('p', 'fx', lead.facts), two, btn('see', 'show', 'Just show me the price'), el('p', 'by', lead.by + (/[.]$/.test(lead.by) ? '' : '.') + ' Source: Oregon Data Share.')); i.append(hd, f, q);
  };
  redo(); const get = async () => { try { const { five } = await plan(), x = pick(five[0], await once(five[0]), five, new Set()); if (!x) return; const h = shape(x); h.line = line(h); lead = h; if (!D || !D.open) redo(); } catch (e) { /* the plain band stays */ } };
  if (!self.IntersectionObserver) { get(); return; } const o = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); get(); } }, { rootMargin: '1600px 0px' }); o.observe(b);
})(0);
look();
