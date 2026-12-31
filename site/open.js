/* jamespagerealtor.com homepage opening: Mt. Bachelor at dusk with the words behind it; night falls, every home for sale comes on as a light, then through a window into one of them. Loaded by jp.js when the page has a .jo block. */
/* its own few helpers, so it runs beside whichever version of jp.js the site has. Its files come from the folder the page block names (JPB), or from beside this file */
const BASE = self.JPB || new URL('.', import.meta.url).href, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const spare = (u) => u.replace('cdn.jsdelivr.net/gh/jamespge-hub/realestate@', 'raw.githubusercontent.com/jamespge-hub/realestate/'), /* scripts come from beside this file. BASE is whatever commit the homepage block names, which is older: until December 25, 2026 the map engine came from there and new versions of it never ran */
  HERE = import.meta.url.startsWith('blob:') ? self.JPHERE || BASE : new URL('.', import.meta.url).href, bring = (f) => import(HERE + f).catch(async () => { const r = await fetch(spare(HERE + f)); if (!r.ok) throw r.status; return import(URL.createObjectURL(new Blob([await r.text()], { type: 'text/javascript' }))); });
/* jp.js sets the header's color and looks for new things to reveal when the page scrolls */
const bar = () => dispatchEvent(new Event('scroll')), scan = bar;
self.JOK = 1; let JOH = {};
/* on a phone nothing blurs what is behind it: the map moves under these, so the blur would be worked out again for every picture, and where it isn't drawn the filters can't be read */
if (innerWidth < 1180) { const e = document.createElement('style'); e.textContent = '#app .jo .jo-seek,#app .jo .jo-seek .ln{background:#0e0e0e}#app .jo :is(.jo-seek,.jo-hour,.jo-sky,.jo-hint,.jo-pad button,.jo-sift,.jo-step){-webkit-backdrop-filter:none!important;backdrop-filter:none!important}#app .jo :is(.jo-hour,.jo-sky,.jo-hint,.jo-pad button){background-color:rgba(12,15,24,.82)!important}#app .jo .mh-p{padding-bottom:40px!important}'; document.head.append(e); }
const sec = $('.jo'), q = (s) => $(s, sec), room = q('.jo-room'), net = navigator.connection || {}, mm = (s) => matchMedia(s);
const phone = () => innerWidth < 768, small = mm('(max-width:820px)').matches, touch = mm('(hover:none)').matches, thin = net.saveData || /2g|3g/.test(net.effectiveType || '') || (navigator.deviceMemory && navigator.deviceMemory < 3);
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
/* Google's 3D needs a map key. It comes from the block (data-key), or on the hidden test page from this browser alone. Without one the map is flight.js, our own */
/* the Google map key sits in the first line of the page block. Without a real one the drawn map (flight.js) runs instead */
const real = (k) => /^AIza[\w-]{30,}$/.test(k || '') ? k : '', KEY = real(($('#jo-key') || { dataset: {} }).dataset.key) || (location.pathname.startsWith('/test-page') ? (() => { try { return real(localStorage.getItem('jp_map_key')); } catch (e) { return ''; } })() : ''), G3 = !!(KEY || self.JO_G3);
const RAD = Math.PI / 180, E0 = 573, N1 = 4967, VX = G3 ? 1 : 1.9, UP = G3 ? .014 : .05, START = 2.74, HOMES = 3.95, END = 6.4;
/* the map is the end of the opening: the page goes on right under it. Until December 25, 2026 it flew on from there into a featured listing (END, enter, inside and .jo-home still know how) */
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); };
/* a visitor who left from a home's card comes back to it: the home, the view, the filter and the time of day (jpSpot, only in this tab). "Back to map" asks for it with #map, the browser's own Back by itself. Anyone else starts at the mountain */
let RET = null; try { const v = JSON.parse(sessionStorage.getItem('jpSpot') || 'null'), n = performance.getEntriesByType('navigation')[0]; sessionStorage.removeItem('jpSpot'); if (v && v.home && (v.go || location.hash === '#map' || n && n.type !== 'navigate')) RET = v; /* Chrome calls it a reload when it drops a page it had kept for Back */ if (location.hash === '#map') history.replaceState(history.state, '', location.pathname + location.search); } catch (e) { RET = null; }
addEventListener('pageshow', (e) => { if (e.persisted) try { const v = JSON.parse(sessionStorage.getItem('jpSpot') || 'null'); if (v && v.go) { delete v.go; sessionStorage.setItem('jpSpot', JSON.stringify(v)); } } catch (x) { /* private window */ } });
const see01 = (el, o) => { const s = el.style; s.opacity = o; s.visibility = o < .02 ? 'hidden' : 'visible'; };

/* the three framings of the valley: the lens (as if the picture were w wide), where the camera stands and looks, and where a home sits when it is opened. Places in UTM km, heights in km, angles in degrees */
const SHOT = {
  w: { w: 2400, f: 2861, see: [641, 4869, 2.5, 331, -7], in: [.42, .25], at: [.60, .30] },
  m: { w: 1300, f: 1905, see: [642.6, 4866.2, 2.9, 331.5, -8], in: [.46, .27], at: [.62, .33] },
  t: { w: 900, f: 1802, see: [644, 4863.4, 4.25, 331.4, -21], in: [.46, .29], at: [.60, .36] }
};
if (G3) Object.assign(SHOT.w, { f: 3500, see: [642.8, 4879.0, 2.8, 271, -6.5], in: [.38, .20], at: [.52, .24] }), Object.assign(SHOT.m, { see: [642.0, 4879.0, 2.6, 272, -12.5], in: [.32, .17], at: [.44, .21] }), Object.assign(SHOT.t, { see: [641.6, 4878.8, 2.72, 277, -13.5], in: [.32, .19], at: [.42, .24] });
const kind = () => self.JO_KIND || (mm('(max-width:600px) and (orientation:portrait),(max-aspect-ratio:13/20)').matches ? 't' : mm('(max-aspect-ratio:19/20)').matches ? 'm' : 'w');
/* a smooth line through [time, ...values] */
const track = (K) => {
  const n = K.length, M = K.map((k, i) => { if (!i || i === n - 1) return k.map(() => 0); const a = K[i - 1], b = K[i + 1]; return k.map((v, j) => (b[j] - a[j]) / (b[0] - a[0])); });
  return (t) => { let i = 0; while (i < n - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], s = clamp((t - a[0]) / h, 0, 1), s2 = s * s, s3 = s2 * s; return a.slice(1).map((v, j) => { const k = j + 1; return (2 * s3 - 3 * s2 + 1) * v + (s3 - 2 * s2 + s) * h * M[i][k] + (3 * s2 - 2 * s3) * b[k] + (s3 - s2) * h * M[i + 1][k]; }); };
};
const turn = (a, b) => ((b - a + 540) % 360 + 360) % 360 - 180;
/* latitude and longitude to the map's own metres, and back */
/* the MLS feed gives these as text, and text + 123 is not a sum */
function utm(la, lo) { la = +la; lo = +lo; const a = 6378137, f = 1 / 298.257223563, k = .9996, e = f * (2 - f), ep = e / (1 - e), p = la * RAD, l = (lo + 123) * RAD, n = a / Math.sqrt(1 - e * Math.sin(p) ** 2), t = Math.tan(p) ** 2, c = ep * Math.cos(p) ** 2, A = l * Math.cos(p), m = a * ((1 - e / 4 - 3 * e * e / 64 - 5 * e ** 3 / 256) * p - (3 * e / 8 + 3 * e * e / 32 + 45 * e ** 3 / 1024) * Math.sin(2 * p) + (15 * e * e / 256 + 45 * e ** 3 / 1024) * Math.sin(4 * p) - 35 * e ** 3 / 3072 * Math.sin(6 * p)); return [(k * n * (A + (1 - t + c) * A ** 3 / 6) + 500000) / 1000, k * (m + n * Math.tan(p) * (A * A / 2 + (5 - t + 9 * c + 4 * c * c) * A ** 4 / 24)) / 1000]; }
function geo(e, n) { let la = 44, lo = -121.3; for (let i = 0; i < 5; i++) { const p = utm(la, lo); la += (n - p[1]) / 111.1; lo += (e - p[0]) / (111.3 * Math.cos(la * RAD)); } return [la, lo]; }

/* ---------- homes ---------- */
const COND = { location: { county: ['Deschutes, OR', 'Crook, OR', 'Jefferson, OR'] }, listingstatus: ['Active'], propertytype: ['Single Family Home', 'Condo', 'Townhouse', 'Mobile Home', 'Manufactured Home', 'Multi-Family'] };
const money = (n) => '$' + Math.round(n).toLocaleString('en-US'), some = (n, w) => n > 0 ? (+n).toLocaleString('en-US') + '\u00a0' + w + (+n === 1 || w !== 'bed' && w !== 'bath' ? '' : 's') : '';
const plain = (s) => s.replace(/\b(AVE|DR|LOOP|ST|RD|CT|LN|PL|WAY|BLVD|CIR|HWY|TRL|PKWY|TER|PT|RDG|VW)\b/g, (w) => w[0] + w.slice(1).toLowerCase());
const acres2 = (v, land) => { if (!(v > 0) || !land && v < 1) return ''; const n = v < 10 ? Math.round(v * 100) / 100 : Math.round(v); return n.toLocaleString('en-US') + '\u00a0' + (n <= 1 ? 'acre' : 'acres'); };
const find = (more, cond) => fetch('/api-site/search/realTimeListings?' + new URLSearchParams({ siteId: 190557, listingSource: 'all listings', uiConfig: '{}', timezone: 'GMT-0800', excludeMlsOrg: true, page: 1, pageSize: 20, condition: JSON.stringify(cond || COND), ...more })).then((r) => r.json()).then((j) => (j.listings && j.listings.length ? j.listings : j.house) || []).then((l) => l.filter((x) => x.listingStatus === 'Active' && x.price > 0 && +x.latitude && x.previewPicture && x.detailUrl).map((x) => { const p = utm(+x.latitude, +x.longitude); return { id: x.id, price: money(x.price), addr: plain(x.address || ''), by: x.listingProvided || '', facts: [...(x.propertyType === 'Vacant Land' ? [] : [some(x.bedrooms, 'bed'), some(x.bathrooms, 'bath')]), x.propertyType === 'Vacant Land' ? '' : some(x.sqft, 'sq\u00a0ft'), acres2((+x.lotSize || 0) / 43560, x.propertyType === 'Vacant Land')].filter(Boolean).join(', '), url: x.detailUrl, pic: x.previewPicture, city: x.city || '', cost: +x.price, beds: +x.bedrooms || 0, baths: +x.bathrooms || 0, sqft: +x.sqft || 0, lot: (+x.lotSize || 0) / 43560, year: Math.max(0, +x.builtYear || 0), days: x.daysOnList === null || x.daysOnList === undefined ? 1e9 : +x.daysOnList, kind: x.propertyType || '', land: x.propertyType === 'Vacant Land', e: p[0], n: p[1] }; }));
const photo = (h, w) => { const i = new Image(); i.alt = 'Photo of ' + h.addr; i.decoding = 'async'; i.src = h.pic.replace('/original_', '/w' + w + '_original_'); i.onerror = () => { i.onerror = null; i.src = h.pic; }; return i; };
const logo = () => { const l = $('.md-house .house-mls-logo'); if (!l) return ''; const c = l.cloneNode(); c.removeAttribute('class'); c.style.cssText = 'display:block;height:40px;width:auto;box-sizing:border-box;margin:16px 0 0;padding:5px 9px;background:#fff'; return c; };

/* Bend, Redmond and Sisters first, then by population */
const TOWN = [['bend', 'Bend', [635.2, 4879.7, 265], '163106445/bend'], ['redmond', 'Redmond', [645.7, 4903.8, 250], '163106446/redmond'], ['sisters', 'Sisters', [615.7, 4905.2, 221], '163106448/sisters'], ['prineville', 'Prineville', [672.7, 4907.5, 253], '163106447/prineville'], ['madras', 'Madras', [648.4, 4943.9, 267], '163424392/madras'], ['lapine', 'La Pine', [620.6, 4836.6, 336], '163106449/la-pine'], ['sunriver', 'Sunriver', [625.5, 4859.3, 301], '163106451/sunriver']];
const BOX = [['madras', 644561, 4937940, 12], ['prineville', 668741, 4901863, 12], ['redmond', 641035, 4897872, 13], ['sisters', 611847, 4901518, 11], ['bend', 629038, 4872417, 15], ['sunriver', 620185, 4851786, 13], ['lapine', 613135, 4831054, 13]];
/* a computer or phone without a real graphics chip keeps the still picture */
let can; const able = () => can === undefined ? (can = capable()) : can;
function capable() { if (thin || calm || !self.WebGL2RenderingContext) return false; if (self.JO_OPT) return true; const g = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (!g) return false; const r = g.getExtension('WEBGL_debug_renderer_info'), x = g.getExtension('WEBGL_lose_context'), soft = r && /swiftshader|llvmpipe|software|basic render/i.test(g.getParameter(r.UNMASKED_RENDERER_WEBGL)); if (x) x.loseContext(); return !soft; }
/* the map's files. They start coming right away; the page block may have asked for them already */
const GEO = BASE + 'home/geo/', S0 = small ? 's/' : '', FILES = G3 ? { height: GEO + 'height.webp', night: GEO + 'night.json' } : { height: GEO + 'height.webp', maps: GEO + S0 + 'maps.avif', region: GEO + 'day/' + S0 + 'region.avif', night: GEO + 'night.json', water: GEO + 'water.webp', crest: GEO + 'crest.webp', moon: GEO + 'moon.webp', fine: GEO + S0 + 'sis.avif' };
let warmed = false;
function warm() { if (warmed || thin || calm || !self.WebGL2RenderingContext) return; warmed = true; const K = self.JPF = self.JPF || {}; Object.values(FILES).forEach((f) => { if (!K[f]) { K[f] = fetch(f, { priority: 'low' }); K[f].catch(() => 0); } }); (G3 ? ['g3.js'] : ['flight.js', 'lights.js']).forEach((f) => { const l = document.createElement('link'); l.rel = 'modulepreload'; l.href = HERE + f; document.head.append(l); }); }
if (able()) warm();
let DAY, LIT = [], mine = null, FIL = null, ALL = null, HOMES3 = 0;
const ask = q('.jo-fly'), tell = (t) => { if (calm || !ask.animate) { ask.textContent = t; return; } ask.animate({ color: ['#0e0e0e', 'rgba(14,14,14,0)'] }, { duration: 140, fill: 'forwards' }).onfinish = (e) => { ask.textContent = t; e.target.cancel(); ask.animate({ color: ['rgba(14,14,14,0)', '#0e0e0e'] }, 260); }; };
/* The button goes down to the map, so it says how many homes are on the map. Where the map can't run it opens the search instead, active homes only, and says how many that search shows (LINKS in scripts/update_lights.py). No count for that search, no number */
const count = () => { if (!DAY || !ask) return; const n = document.documentElement.classList.contains('jo-tall') ? DAY.homes : DAY.links && DAY.links['All homes'], t = n > 500 ? 'See ' + n.toLocaleString('en-US') + ' homes for sale' : 'See the homes for sale'; if (t !== ask.dataset.t) { ask.dataset.t = t; if (t !== ask.textContent) tell(t); } };
if (ask) ask.href = '/listing?listingSource=all%20listings&condition=' + encodeURIComponent(JSON.stringify({ location: { county: ['Deschutes, OR', 'Crook, OR', 'Jefferson, OR'] }, listingstatus: ['Active'], propertytype: ['Single Family Home', 'Condo', 'Townhouse', 'Mobile Home', 'Manufactured Home'] })) + '&page=1';
/* today's count of homes for sale, by town and by 400 metre square: one light for each */
const today = fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/lights.json').then((r) => r.json()).then((d) => {
  if (!(d.homes > 500) || Date.now() - new Date(d.checked + 'T12:00:00') > 6 * 864e5) return; DAY = d; count(); let s = 11; const r = () => { s = s * 16807 % 2147483647; return s / 2147483647; }, k = d.cell / 1000;
  for (let i = 0; i < d.cells.length; i += 3) for (let c = 0; c < d.cells[i + 2]; c++) LIT.push([(d.cells[i] + .08 + r() * .84) * k, (d.cells[i + 1] + .08 + r() * .84) * k, d.cells[i], d.cells[i + 1], c]);
}).catch(() => 0);

/* ---------- the time of day ---------- */
/* where the sun stands over Bend, in degrees: [azimuth, height] */
function sunAt(ms) { const d = ms / 864e5 - 10957.5, g = (357.529 + .98560028 * d) * RAD, L = (280.459 + .98564736 * d + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * RAD, e = 23.439 * RAD, ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dc = Math.asin(Math.sin(e) * Math.sin(L)), H = ((18.697374558 + 24.06570982441908 * d) * 15 - 121.315) * RAD - ra, la = 44.058 * RAD, up = Math.asin(Math.sin(la) * Math.sin(dc) + Math.cos(la) * Math.cos(dc) * Math.cos(H)); return [(Math.atan2(-Math.cos(dc) * Math.sin(H), Math.sin(dc) * Math.cos(la) - Math.cos(dc) * Math.sin(la) * Math.cos(H)) / RAD + 360) % 360, up / RAD]; }
/* the clock in Bend, whatever the visitor's own says, as hours since midnight */
const hourNow = () => { const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(Date.now()), v = (t) => +p.find((x) => x.type === t).value; return v('hour') % 24 + v('minute') / 60; };
const H0 = hourNow(), T0 = Date.now(), sunH = (h) => sunAt(T0 + (h - H0) * 36e5), edge = (a, b, up) => { for (let h = a; h < b; h += 1 / 60) if ((sunH(h)[1] > -.83) === up) return h; return up ? 7 : 17; };
const RISE = edge(3, 12, true), SET = edge(12, 23, false), FROM = 0, TILL = 23 + 55 / 60;
/* it opens at the time it is in Bend right now, day or night, and keeps up with the clock until the visitor moves the slider. The slider covers the whole day, midnight to midnight */
const bright = (h) => sunH(h)[1] > 5 && h > RISE && h < SET, MORNING = (RISE + SET) / 2 - .75;
let now24 = true, tod = H0, todTo = tod, day = 1, dayWas = null;
const clock = (h) => { const m = Math.round(h * 60), H = Math.floor(m / 60) % 24; return (H % 12 || 12) + ':' + String(m % 60).padStart(2, '0') + (H < 12 ? ' AM' : ' PM'); };
const sky = q('.jo-sky'), dial = q('.jo-sky input'), sunny = (h) => sunH(h)[1] > -2.5;
function drawDial() { const a = clock(todTo), live = now24; q('.jo-sky b').textContent = live ? 'Bend right now, ' + a : a; q('.jo-now').hidden = live; dial.value = Math.round(todTo * 60); dial.setAttribute('aria-valuetext', a + (sunny(todTo) ? '' : ', night')); sky.style.setProperty('--at', (todTo - FROM) / (TILL - FROM)); const h = q('.jo-hour'); h.classList.toggle('night', !sunny(todTo)); h.setAttribute('aria-label', 'Time of day on the map, ' + a); }
/* the first screen has a slider of its own (sky.js): the map opens at the hour it was left on */
addEventListener('jp-hour', (e) => { if (e.detail < 0) q('.jo-now').click(); else hour(e.detail, true); });
function hour(h, quick) { now24 = false; todTo = clamp(h, FROM, TILL); if (quick || calm) tod = todTo; drawDial(); busy = performance.now(); wake(); }
if (sky) {
  dial.min = Math.ceil(FROM * 60); dial.max = Math.floor(TILL * 60); dial.step = 5; dial.addEventListener('input', () => hour(dial.value / 60));
  { const x = (RISE - FROM) / (TILL - FROM) * 100, y = (SET - FROM) / (TILL - FROM) * 100, c = (v) => v.toFixed(1) + '%'; sky.style.setProperty('--day', 'linear-gradient(90deg,#0d1430 ' + c(x - 9) + ',#33416b ' + c(x - 3) + ',#f09a56 ' + c(x + 1) + ',#8fc3ee ' + c(x + 6) + ',#6fb1ea ' + c(y - 8) + ',#f09a56 ' + c(y - 1) + ',#33416b ' + c(y + 4) + ',#0d1430 ' + c(y + 10) + ')'); }
  q('.jo-hour').addEventListener('click', () => { const on = sec.classList.toggle('hours'); q('.jo-hour').setAttribute('aria-expanded', on); });
  q('.jo-sun').addEventListener('click', () => { const h = hourNow(); hour(bright(h) ? h : MORNING); now24 = bright(h); drawDial(); }); q('.jo-moon').addEventListener('click', () => hour(SET + 2.2)); q('.jo-now').addEventListener('click', () => { hour(hourNow()); now24 = true; drawDial(); });
  if (RET && RET.tod >= 0) { now24 = false; tod = todTo = RET.tod; }
  setInterval(() => { if (now24) { tod = todTo = hourNow(); drawDial(); fresh++; wake(); } }, 6e4);
}

/* ---------- the first screen ---------- */
const text = q('.jo-text'), dusk = q('.jo-dusk'), pics = $$('.jo-pic', sec), shade = q('.jo-shade'), lights = q('.jo-lights'), num = q('.jo-count'), says = q('#jo-n'), all = q('.jo-all'), fine2 = q('.jo-as'), tip = q('.jo-tip'), nav = q('.jo-nav'), tagBox = q('.jo-tags'), card = q('.jo-card'), home = q('.jo-home'), pic = q('.jo-photo'), spot = q('.jo-spot'), tap = touch ? 'Tap' : 'Click';
let F, P, state = 0, u = START, raf = 0, near = true, was = 0, lit = 0, free = null, town = -1, hot = -1, told = '', avg = 17, tuned = 0, first = 0, light = null;
/* some visitors get Lofty's cookie notice above the call bar. Whatever has to be tapped stands clear of it until it is answered */
let ck = 0; function notice() { const e = document.querySelector('.cookie-authority'), b = e && e.getBoundingClientRect(), H = innerHeight, h = b && innerWidth < 1180 && H >= 640 && b.height > 30 && b.height < H * .45 && b.top > H * .4 && b.top < H ? Math.max(0, Math.round(H - b.top - 58)) : 0; if (h !== ck) { ck = h; sec.style.setProperty('--ck', h + 'px'); if (F) F.lay = ''; } }
setInterval(() => { if (near && !document.hidden) notice(); }, 700);
/* the menu that used to come after the map. A page block from before December 24, 2026 still carries it. The section's height is in jp.css, so it is right from the first moment */
if (q('.jo-stop')) q('.jo-stop').remove();
drawDial(); see01(sky, 0); see01(q('.jo-hour'), 0); see01(q('.jo-pad'), 0); see01(q('.jo-hint'), 0); q('.jo-seek').hidden = true; see01(lights, 0); see01(tagBox, 0); see01(home, 0); see01(shade, 0);
/* the search in the first view hands its words to the one that already answers them further down */
q('.jo-ask').addEventListener('submit', (e) => { const f = $('#askF'), i = $('#askI'), v = q('#jo-q').value.trim(); if (!f || !i) return; e.preventDefault(); if (!v) { q('#jo-q').focus(); return; } i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); f.requestSubmit(); $('.ask').scrollIntoView({ block: 'start' }); });
/* a picture that was turned away is asked for at GitHub */
const retry = (t) => { if (t.dataset.again || !/jsdelivr/.test(t.currentSrc || t.src)) return; t.dataset.again = 1; [t, ...$$('source', t.parentNode)].forEach((s) => { if (s.srcset) s.srcset = s.srcset.split(', ').map(spare).join(', '); }); t.src = spare(t.src); };
pics.forEach((t) => { t.addEventListener('error', () => retry(t)); if (t.complete && !t.naturalWidth) retry(t); });
/* the small print goes under the search */
{ const n = $('.jo-note'), a = $('.ask-c'); if (n && a) a.append(n); }
/* night falls: the camera leans in, the words go down behind the mountain, the light goes, and the valley comes up through the dark. The movement itself is written in open.css (.blue, .night), so the phone's compositor runs it and it can't stutter while the map loads. dim, 0 to 1, keeps the time. Until the map has arrived it waits at the blue hour, with the mountain and today's count on the screen */
const BLUE = .6; let dim = 0, veil = 1, early = false;
function nightfall(down, dt) {
  const on = state === 2 && !!first && (!G3 || F.seen), to = !down ? 0 : on ? 1 : BLUE, c = sec.classList; if (dim !== to) dim = calm ? to : dim < to ? Math.min(to, dim + dt / 1.3) : Math.max(to, dim - dt / .85);
  c.toggle('day', day > .5); c.toggle('blue', !!down); c.toggle('night', !!down && on); const w = on ? 1 - ease(START + .06, START + .52, u) : 1; if (w !== veil) { veil = w; see01(dusk, w); }
  if (down && !on && dim > .42 && DAY && !early) { early = true; speak(-1); c.add('early'); see01(lights, 1); see01(shade, .9); } if (!down && early && !on) { early = false; see01(lights, 0); see01(shade, 0); }
}

const dot = () => 'red\u00a0dot';
function speak(k) {
  tip.textContent = ''; all.hidden = true; fine2.textContent = ''; if (!DAY) { num.textContent = ''; num.style.minWidth = ''; says.textContent = 'Homes for sale in Central Oregon'; return; }
  const on = new Date(DAY.checked + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' }).replace(' ', '\u00a0'), t = TOWN[k], N = FIL ? (t ? FIL.towns[k] : FIL.homes.length) : t ? DAY.towns[t[0]] : DAY.homes; num.dataset.n = N;
  /* the number keeps the room it will need, so nothing beside it moves while it counts */
  num.style.minWidth = ''; num.textContent = N.toLocaleString('en-US'); num.style.minWidth = Math.ceil(num.offsetWidth) + 'px'; told = '';
  says.textContent = ''; const sr = document.createElement('span'); sr.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)'; sr.textContent = N.toLocaleString('en-US') + ' '; says.append(sr, FIL ? noun(N) + (N === 1 ? ' matches' : ' match') + (t ? ' in ' + t[1].replace(' ', '\u00a0') : '') + '.' + (t || N < 2 ? '' : ' Each\u00a0' + dot() + '\u00a0is\u00a0one.') : t ? 'homes for sale in ' + t[1].replace(' ', '\u00a0') + '.' : 'homes for sale. Each\u00a0' + dot() + '\u00a0is\u00a0one.'); fine2.textContent = FIL ? '' : (t ? 'As of ' : 'Deschutes, Crook and Jefferson counties as of ') + on + '.';
  const b = document.createElement('button'), up = state === 2; b.type = 'button'; b.className = 'jo-try'; b.disabled = !up; b.append(document.createElement('i'), up ? FIL ? (small ? 'See a match' : FIL.want.land ? 'See a matching listing' : 'See a matching home') : tap + ' any ' + dot() + (small && G3 ? '' : ' to see the home') : 'Finding the homes'); b.addEventListener('click', example); tip.append(b); if (t) { all.href = '/neighborhood/' + t[3] + '/'; all.textContent = 'All homes in ' + t[1]; all.hidden = false; }
  if (up && G3 && phone() && !FIL) { says.textContent = ''; says.append(sr, t ? 'homes in ' + t[1].replace(' ', '\u00a0') : 'homes for sale'); fine2.textContent = tap + ' any ' + dot() + ' to see one'; all.hidden = true; b.remove(); } else if (FIL && phone()) { says.textContent = ''; says.append(sr, noun(N) + (N === 1 ? ' matches' : ' match') + (t ? ' in ' + t[1].replace(' ', '\u00a0') : '')); }
  if (FIL) { all.href = FIL.link(k); all.textContent = 'See ' + (N === 1 ? 'it' : 'them') + ' as a list'; all.hidden = !N; b.disabled = !N; }
  /* without a filter the first button goes to a homeowner. On a computer it takes the place of the example, whose words move into the line beside the count */
  if (up && G3 && !FIL) { if (!phone()) says.lastChild.textContent = says.lastChild.textContent.replace(/ Each.*$|\.$/, '') .replace(/\.$/, '') + '. ' + tap + '\u00a0any\u00a0' + dot() + '.'; b.remove(); tip.append(flyButton()); }
  if (up && G3) tip.append(seekButton());
}
function buttons() {
  nav.textContent = ''; ['All towns', ...TOWN.map((t) => t[1])].forEach((name, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = name; b.append(document.createElement('span')); b.setAttribute('aria-pressed', i === town + 1); b.addEventListener('click', () => visit(i - 1)); nav.append(b); }); tally();
}
function tally() { $$('button span', nav).forEach((n, i) => { n.textContent = FIL ? ' ' + (i ? FIL.towns[i - 1] : FIL.homes.length).toLocaleString('en-US') : ''; n.parentNode.classList.toggle('none', !!FIL && !(i ? FIL.towns[i - 1] : FIL.homes.length)); }); }
const press = () => $$('button', nav).forEach((b, i) => { b.setAttribute('aria-pressed', i === town + 1); if (i === town + 1) nav.scrollTo({ left: b.offsetLeft - nav.offsetLeft - nav.clientWidth / 2 + b.offsetWidth / 2, behavior: calm ? 'instant' : 'smooth' }); });

/* ---------- the camera ---------- */
const eng = (c) => [c[0] - E0, c[2] * VX, N1 - c[1], c[3], c[4]];
function plan() {
  const S = SHOT[kind()], V = S.see, b = V[3] * RAD, back = (km) => [V[0] - Math.sin(b) * km, V[1] - Math.cos(b) * km];
  if (G3) { P = { S, over: track([[START, ...back(5.5), V[2] + 2.4, V[3] - 26, V[4] - 24], [3.30, ...back(1.6), V[2] + .55, V[3] - 9, V[4] - 7], [3.72, ...V], [4.5, ...back(-.5), V[2] - .12, V[3] + 5, V[4] + 1]]) }; return; }
  P = { S, over: track([[START, ...back(9), V[2] + .95, V[3] - 3, V[4] - 4.6], [3.30, ...back(2.3), V[2] + .16, V[3] - 1, V[4] - 1.1], [3.72, ...V], [4.5, ...back(-.7), V[2] - .03, V[3] + .8, V[4]]]) };
}
/* where the horizon stands: high enough on an upright phone for the count, the button and the towns to have the ground under them */
function lens(w, h) { const k = kind(), S = SHOT[k], s = w / S.w, sv = text.offsetHeight; return { f: s * S.f, h: (k === 't' ? Math.min(0, sv - ck - 338 - 878 * s) + 810 * s + 34 : k === 'm' ? .44 * h : Math.min(.48 * h, sv - 188 - 106 * s)) / h }; }
/* fly at a home: the distance shrinks by the same share every moment, so the approach never feels sudden */
function toward(c, h, s, end, y0 = .5) {
  const de = h.e - c[0], dn = h.n - c[1], d0 = Math.hypot(de, dn), k = d0 * Math.pow(Math.min(1, end[0] / d0), s), a = (c[2] - h.g) * Math.pow(Math.min(1, end[1] / (c[2] - h.g)), s), t = ease(0, .75, s), aim = -Math.atan(a * VX / k) / RAD, base = -Math.atan(2 * (y0 - F.hor) * Math.tan(F.fv / 2)) / RAD;
  return [h.e - de / d0 * k, h.n - dn / d0 * k, h.g + a, c[3] + turn(c[3], Math.atan2(de, dn) / RAD) * t, mix(c[4], aim - base, t)];
}
/* the light of a home whose exact place is known moves there from somewhere in its square */
const taken = new Set();
function settle(h, n) {
  if (!DAY || h.i !== undefined) return h; const k = DAY.cell / 1000, x = h.e - E0, z = N1 - h.n, X = Math.floor(x / k), Z = Math.floor(z / k); let hit = -1;
  for (let i = 0; i < LIT.length; i++) if (LIT[i][2] === X && LIT[i][3] === Z && !taken.has(i) && (hit < 0 || LIT[i][4] === n)) hit = i;
  if (hit >= 0) { taken.add(hit); LIT[hit][0] = x; LIT[hit][1] = z; F.settle(hit, x, z); h.i = hit; } return h;
}
const place = (h) => { h.g = F.ground(h.e - E0, N1 - h.n); return h; };
function camera(t, dt) {
  let c = P.over(Math.min(t, 4.5));
  /* the horizon always sits just under the header, whatever the shape of the screen */
  if (G3 && F.fv) { const f = F.ch / 2 / Math.tan(F.fv / 2), y = roof() + (innerWidth > 767 ? .10 * F.ch : Math.min(96, F.ch * .13)), w = -Math.atan((F.ch * F.hor - y) / f) / RAD; c[4] += (w - P.S.see[4]) * ease(3.0, 3.72, t); } if (t > 4.5 && mine) c = toward(c, mine, clamp((t - 4.5) / .95, 0, 1), P.S.in);
  /* on the way to a visitor's own house (myhome.js) */
  if (free && free.house) { const f = free; if (JOH.stop) dt = 0; /* on a day's flight: easier on the last stretch while the ground there is still coming in, four seconds at the most */ if (JOH.held && f.trip) { const slow = f.t > .55 && F.busy && f.late < 4; f.rate += ((slow ? .5 : 1) - f.rate) * (1 - Math.exp(-dt * 3)); f.late += dt * (1 - f.rate); } f.t = calm ? 1 : Math.min(1, f.t + dt / f.d * (f.rate || 1)); if (f.t >= 1 && f.then) { const g = f.then; f.then = null; setTimeout(g); } { const c = f.way(f.raw ? f.t : ease(0, 1, f.t)); if (dt > .001 && last) f.v = [0, 1, 2].map((i) => (c[i] - last[i]) / dt); return c; } }
  if (free) {
    free.t = calm ? 1 : Math.min(1, free.t + dt / free.d); const s = ease(0, 1, free.t), to = free.to || c;
    if (free.home && free.home.to) { const h = free.home, w = 1 - Math.exp(-dt * 3); h.e = mix(h.e, h.to[0], w); h.n = mix(h.n, h.to[1], w); place(h); }
    const a = free.a, leg = Math.hypot(to[0] - a[0], to[1] - a[1]); c = free.home ? toward(a, free.home, s, P.S.at, small ? .34 : .47) : blend(a, to, s); if (!free.home) c[2] += Math.sin(Math.PI * s) ** 2 * Math.min(1.1, leg * .028);
    if (free.t >= 1 && free.done) { free = null; }
  }
  return c;
}
const blend = (a, b, s) => [mix(a[0], b[0], s), mix(a[1], b[1], s), mix(a[2], b[2], s), a[3] + turn(a[3], b[3]) * s, mix(a[4], b[4], s)];
let last = null;
/* Google's credit line, as its rules ask */
function credit(t) { q('.jo-credit span').textContent = t; q('.jo-credit').hidden = false; }
/* where the camera stands to look over a town: the town in the middle, the mountains behind it */
function frame3(k) {
  const t = TOWN[k][2]; if (!FIL) return t; const l = FIL.homes.filter((h) => h.city === TOWN[k][1]), by = (e, n, d) => l.filter((h) => Math.hypot(h.e - e, h.n - n) < d); if (!l.length || by(t[0], t[1], 2.2).length >= 5) return t;
  /* few of them are in town: look at the place where the most of them stand close together */
  let best = null, most = -1; for (const h of l) { const c = by(h.e, h.n, 3).length - Math.hypot(h.e - t[0], h.n - t[1]) * .03; if (c > most) { most = c; best = h; } } const g = by(best.e, best.n, 3), e = g.reduce((a, h) => a + h.e, 0) / g.length, n = g.reduce((a, h) => a + h.n, 0) / g.length, d = Math.max(...g.map((h) => Math.hypot(h.e - e, h.n - n))); return [e, n, t[2], clamp((d + .7) / 2.3, .7, 1.5)];
}
function over([e, n, a, m = 1]) { const wide = kind() === 'w', D = (G3 ? (wide ? 5.6 : 4.2) : wide ? 13 : 9.5) * m, up = (G3 ? (wide ? 1.05 : 1.15) : wide ? 1.3 : 1.5) * Math.pow(m, 1.1), r = a * RAD; return [e - Math.sin(r) * D, n - Math.cos(r) * D, F.ground(e - E0, N1 - n) + up, a, -Math.atan(up * VX / D) / RAD + Math.atan(2 * ((wide ? .60 : .45) - F.hor) * Math.tan(F.fv / 2)) / RAD]; }
function visit(k) { if (state !== 2) return; close(); town = town === k ? -1 : k; near3(town); press(); speak(town); lit = Math.max(lit, .999); free = { a: last, to: town < 0 ? null : over(frame3(town)), t: 0, d: 2.6, done: town < 0 }; }
/* back out: to the town that was open, or to the whole valley */
function leave(all) { if (!free || (free.done && !free.home)) return; const k = free.home && !all ? town : -1; close(); if (free.home && !all && k < 0 && hand.back) { hand.goal = hand.back; hand.cur = hand.back.slice(); hand.back = null; free = { a: last, to: hand.cur, t: 0, d: 1.5, done: false, hand: true }; return; } if (k >= 0) { town = -1; visit(k); return; } if (town >= 0) { town = -1; press(); speak(-1); } free = { a: last, t: 0, d: all ? 1.1 : 1.7, done: true }; near3(-1); }

/* ---------- a light and the home behind it ---------- */
let seq = 0, back = null;
/* the real streets around one home, straight from the survey's photo service: a quick picture first, then a sharper one. Until they arrive the wider photo stays */
const seen = new Map(); let around = '', put = null;
async function streets(h, from) {
  if (G3) return;
  const r = small ? .44 : .70, a = Math.atan2(h.e - from[0], h.n - from[1]), e = Math.round((h.e + Math.sin(a) * r * .22) * 50) / 50, n = Math.round((h.n + Math.cos(a) * r * .22) * 50) / 50, key = e + ' ' + n; if (key === around) return; around = key; put = null;
  const get = async (px) => { let b = seen.get(key + px); if (!b) { b = await F.pic('https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?' + new URLSearchParams({ bbox: [e - r, n - r, e + r, n + r].map((v) => Math.round(v * 1000)).join(), bboxSR: 32610, imageSR: 32610, size: px + ',' + px, format: 'jpg', f: 'image' })); seen.set(key + px, b); if (seen.size > 4) { const k = seen.keys().next().value; seen.get(k).close(); seen.delete(k); } } if (key === around && !(put && put[4] > px) && !(F.qx > px && F.qn === key)) put = [b, e - r, n + r, r * 2, px, key]; };
  const all = await Promise.allSettled((small ? [1200] : [768, 1536]).map(get)); if (key === around && all.every((x) => x.status === 'rejected')) around = '';
}
/* handed to the graphics card while nobody is moving, or on the way down */
function laid(now) { if (!put || (u < 2.9 && now - busy < 400)) return; const [b, e, n, w, px, key] = put; put = null; try { F.close(b, e, n, w, F.qn === key); F.qn = key; F.qx = px; } catch (x) { around = ''; } }
const been = new Set();
async function look(h, ask) {
  const me = ++seq; if (!back) back = document.activeElement; const H = place({ e: h.e, n: h.n }), hop = last ? Math.hypot(H.e - last[0], H.n - last[1]) : 9; if (h.i !== undefined) been.add(h.i); if (free && free.hand) hand.back = (free.t < 1 ? free.to : hand.goal).slice(); else if (!(free && free.home)) hand.back = null; free = { a: last, home: H, t: 0, d: hop < 3 ? 1.5 : 2.5 }; pickAt(H); see01(spot, 0);
  try { if (ask) { const got = await ask(); if (me !== seq) return; if (!got) throw 0; h = got; H.to = [h.e, h.n]; pickAt(h); } streets(h, free ? free.a : last); show(h); } catch (e) { if (me === seq) { card.innerHTML = '<div><p>I couldn\u2019t open that one. If you\u2019d like to see every home for sale, start here.</p><p class="d"><a href="/listing">See all homes</a></p></div>'; shut(); } }
}
function shut() { const b = document.createElement('button'); b.type = 'button'; b.className = 'x'; b.setAttribute('aria-label', 'Close'); b.textContent = '\u00d7'; b.addEventListener('click', () => { leave(); if (back && back.isConnected) back.focus({ preventScroll: true }); back = null; }); card.append(b); card.hidden = false; sec.classList.add('in'); }
/* what the way back needs, kept the moment a link on the card is used */
card.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="/"],a[href^="http"]'); if (!a || !shown || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
  try { sessionStorage.setItem('jpSpot', JSON.stringify({ home: { ...shown, i: undefined, b: undefined }, back: hand.back, town, tod: now24 ? -1 : todTo, at: location.pathname, len: history.length })); } catch (x) { /* private window */ }
  if (new URL(a.href).origin === location.origin) { e.preventDefault(); lay(a.href, shown); }
});
/* ---------- a home's page on top of the map ---------- */
/* The map never leaves: the page opens in a layer over it and "Back to map" only takes the layer away, so nothing loads again (a reload cost seconds, and one of the paid map loads). The address bar shows the home's own address, so a refresh or a shared link opens the real page. Homes and the two tools stay in the layer; every other link takes over the whole window */
const STAYS = /^\/(listing-detail\/|check-an-address|cash-to-close)/; let over3 = null;
function lay(url, h) {
  if (over3) lift(); const d = document.createElement('div'), b = document.createElement('button'), f = document.createElement('iframe'), w = document.createElement('p'), home0 = location.pathname + location.search, name0 = document.title, y = scrollY;
  d.className = 'jo-over'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', h ? h.addr : 'Home for sale'); b.type = 'button'; b.className = 'bk'; b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11.5 5.5L5 12l6.5 6.5"/></svg>Back to map'; w.className = 'wt'; w.textContent = 'Opening ' + (h ? h.addr.split(',')[0] : 'the page'); f.title = h ? h.addr : 'Home for sale';
  d.append(b, w, f); over3 = { d, f, y, home0, name0, at: url, len: 0 }; const me = over3; if (!(history.state && history.state.jpOver)) history.pushState({ jpOver: url }, '', url); me.len = history.length;
  b.addEventListener('click', () => { /* photos opened inside leave steps of their own in the history: then the address is put back by hand */ if (history.length === me.len) history.back(); else { history.replaceState(null, '', me.home0); lift(); } });
  const seen4 = () => { if (me === over3 && !d.classList.contains('on')) { d.classList.add('on'); try { f.contentWindow.focus(); } catch (x) { /* not ours */ } } };
  const t = setInterval(() => { if (me !== over3) { clearInterval(t); return; } try { if (f.contentDocument.documentElement.classList.contains('jp-ok')) { clearInterval(t); seen4(); } } catch (x) { clearInterval(t); } }, 60);
  f.addEventListener('load', () => {
    if (me !== over3) return; seen4(); let u, D; try { u = f.contentWindow.location; D = f.contentDocument; if (u.href === 'about:blank') return; } catch (x) { return; } if (!STAYS.test(u.pathname)) { location.assign(u.href); return; }
    if (u.pathname !== new URL(me.at, location).pathname) { me.at = u.href; history.replaceState({ jpOver: u.href }, '', u.href); } document.title = D.title || name0; D.documentElement.style.overscrollBehavior = 'none';
    D.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target && a.target !== '_self') return; const v = new URL(a.href, u.href); if (!/^http/.test(v.protocol) || v.pathname === u.pathname && v.hash || v.origin === location.origin && STAYS.test(v.pathname)) return; e.preventDefault(); location.assign(v.href); });
  });
  f.src = url; document.body.append(d); b.focus({ preventScroll: true });
}
function lift() {
  const o = over3; if (!o) return; over3 = null; if (Math.abs(scrollY - o.y) > 1) scrollTo({ top: o.y, behavior: 'instant' }); o.d.remove(); document.title = o.name0; try { sessionStorage.removeItem('jpSpot'); } catch (x) { /* private window */ }
  hand.t = -1e4; was = 0; fresh++; busy = performance.now(); wake(); const a = $('.d a', card); if (a) a.focus({ preventScroll: true });
}
addEventListener('popstate', (e) => { const u = e.state && e.state.jpOver; if (u && !over3 && state === 2) lay(u, shown); else if (!u && over3) lift(); });
let shown = null;
/* back again: first the view the home was picked from, then the home. A filter goes on before the home opens, so "Next home" keeps to it */
function retake() {
  const r = RET, t0 = Date.now(); let set0 = false, set1 = false; const w = setInterval(() => {
    if (Date.now() - t0 > 30000) { RET = null; clearInterval(w); return; } if (!first || !last || !live() || free && free.home) return; const wait = !!again || tried && !FIL && used(want) > 0; if (wait && G3 && !F.seen) return;
    if (!set0) { set0 = true; if (r.back) { hand.goal = r.back.slice(); hand.cur = r.back.slice(); hand.still = 1; free = { a: hand.goal, to: hand.cur, t: 1, d: 1, done: false, hand: true }; } else if (r.town >= 0) { town = r.town; near3(town); press(); speak(town); free = { a: last, to: over(frame3(town)), t: 1, d: 1, done: false }; } wake(); return; }
    if (wait && Date.now() - t0 < 20000) { set1 = true; return; }
    RET = null; clearInterval(w); const h = ALL && ALL.find((x) => x.id === r.home.id) || settle(place({ ...r.home })); look(h); if (free) { if (wait || set1) free.d = 1.3; else free.t = 1; } wake();
  }, 120);
}
function show(h) {
  shown = h; let p2 = null;
  card.textContent = ''; const i = photo(h, 700), v = document.createElement('div'), p = (t, c) => { const e = document.createElement('p'); e.textContent = t; if (c) e.className = c; v.append(e); }, a = document.createElement('a'), n = document.createElement('button'), d = document.createElement('p'); i.className = 'p';
  p(h.price, 'n'); if (h.facts) p(h.facts); p(h.addr); p(h.by, 'b'); a.href = h.url; a.textContent = 'Photos and details'; n.type = 'button'; n.className = 'next'; n.textContent = (h.land ? 'Next one' : 'Next home') + ' \u2192'; n.addEventListener('click', next); d.className = 'd'; d.append(a);
  /* the address tool needs a house number, so land without one only gets the question link */
  const at = h.addr.replace(/\u00a0/g, ' ').trim(), m = document.createElement('p'), t = document.createElement('a'); if (/^[1-9]\d*\s+\S/.test(at)) { const c = document.createElement('a'); c.className = 'chk'; c.href = '/check-an-address-central-oregon#a=' + encodeURIComponent(at); c.textContent = 'Zoning and utilities'; c.addEventListener('click', () => { try { sessionStorage.setItem('jpMap', '1'); const v = +h.price.replace(/\D/g, ''); if (v) sessionStorage.setItem('jpPrice', v); } catch (e) { /* private window */ } }); d.append(c); }
  /* a text message on a phone; ask.js opens the short form everywhere else */
  t.href = 'sms:+15412803400?body=' + encodeURIComponent('Hi James, I have a question about ' + at + ' (' + h.price + ').'); t.dataset.ask = at; { const y = document.createElement('button'); y.type = 'button'; y.className = 'next dy'; y.innerHTML = '<b>See drives to skiing, golf and coffee</b><span>A 3D flyover from this home, with drive times</span>'; y.addEventListener('click', () => { const g = geo(h.e, h.n); dispatchEvent(new CustomEvent('jp:day', { detail: { line: at.split(',')[0], town: (at.split(',')[1] || '').trim(), y: g[0], x: g[1] } })); }); if (/^[1-9]/.test(at)) p2 = y; } t.textContent = (matchMedia('(hover:none) and (pointer:coarse)').matches ? 'Text' : 'Ask') + ' James about this ' + (h.land ? 'land' : 'home'); m.className = 'm'; m.append(t, n); if (p2) { const w = document.createElement('p'); w.className = 'm'; w.append(p2); p2 = w; }
  card.append(i, v, d, m); if (p2) card.append(p2); shut(); $('.x', card).focus({ preventScroll: true });
}
function close() { seq++; if (!card.hidden) card.hidden = true; sec.classList.remove('in'); if (F && F.gold) F.gold.pick[3] = 0; }
const pickAt = (h) => { F.gold.pick = [h.e - E0, N1 - h.n, 0, 0]; light = h; };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && over3) { $('.bk', over3.d).click(); return; } if (e.key === 'Escape' && !card.hidden) { leave(); back = null; } });
/* on to the closest light ahead that hasn't been opened yet */
function next() {
  if (!light) return; const x = light.e - E0, z = N1 - light.n, hd = last[3] * RAD; let best = 1e9, hit = -1;
  for (let i = 0; i < LIT.length; i++) { if (been.has(i) || F.to && !F.to[i]) continue; const dx = LIT[i][0] - x, dz = LIT[i][1] - z, d = Math.hypot(dx, dz); if (d < .06 || d > 40) continue; const off = Math.abs(turn(hd / RAD, Math.atan2(dx, -dz) / RAD)) / 180, w = d * (1 + 3.4 * off * off); if (w < best) { best = w; hit = i; } }
  if (hit >= 0) open2(hit);
}
/* the button under the count opens one of the homes in view, a different one every time */
function example() {
  /* with filters on, only ever a home that matches: one in view first, then the closest in this town, then anywhere */
  if (FIL) { const c = across(last, [0, 4]), out = (h) => { const p = F.where(h.e * 1000, h.n * 1000, h.g * 1000, UP); return p && p.on && !p.hid && p.x > 0 && p.x < F.cw && p.y > roof() && p.y < F.ch * .85 ? 0 : 1; }, all = FIL.homes.filter((h) => town < 0 || h.city === TOWN[town][1]), left = all.filter((h) => !been.has(h.i)), l = (left.length ? left : all.length ? all : FIL.homes).map((h) => [out(h) * 1e3 + Math.hypot(h.e - c[0], h.n - c[1]), h]).sort((a, b) => a[0] - b[0]); if (l.length) look(l[0][1]); return; }
  const on = tags.filter((t) => t.on && !been.has(t.h.i)); if (on.length) return look(on[0].h); let i = -1; for (let k = 0; k < 40 && i < 0; k++) i = nearest(F.cw * (.3 + Math.random() * .5), F.ch * (.35 + Math.random() * .3), 60); if (i >= 0) open2(i);
}
/* the light nearest to a point on the screen */
function nearest(x, y, r) {
  if (!F || !F.VP) return -1; const m = F.VP, cam = F.cam, A = F.gold.at, W = F.cw, H = F.ch; let best = r * r, hit = -1;
  for (let i = 0; i < F.gold.n; i++) { if (F.to && !F.to[i]) continue; const X = A[i * 4], Z = A[i * 4 + 2], dx = X - cam[0], dz = Z - cam[2], Y = A[i * 4 + 1] - (dx * dx + dz * dz) / 12742 * VX, w = m[3] * X + m[7] * Y + m[11] * Z + m[15]; if (w < .2) continue; const a = ((m[0] * X + m[4] * Y + m[8] * Z + m[12]) / w * .5 + .5) * W - x, b = (.5 - (m[1] * X + m[5] * Y + m[9] * Z + m[13]) / w * .5) * H - y, d2 = a * a + b * b; if (d2 < best) { best = d2; hit = i; } }
  return hit;
}
const open2 = (i) => { been.add(i); if (LIT[i][5]) { look(LIT[i][5]); return; } const l = LIT[i], k = DAY.cell / 1000, e = l[0] + E0, n = N1 - l[1]; look({ e, n }, async () => { const a = geo(l[2] * k + E0, N1 - l[3] * k), b = geo((l[2] + 1) * k + E0, N1 - (l[3] + 1) * k), m = .0006, all = await find({ mapSearch: true, rect: [a[0] + m, a[1] - m, b[0] - m, b[1] + m].map((v) => v.toFixed(5)).join() }); if (!all.length) return null; all.forEach((h) => place(h)); const inside = all.filter((h) => Math.floor((h.e - E0) / k) === l[2] && Math.floor((N1 - h.n) / k) === l[3]).sort((x, y) => x.id - y.id); const got = inside[l[4]]; if (got && !taken.has(i)) { taken.add(i); l[0] = got.e - E0; l[1] = N1 - got.n; F.settle(i, l[0], l[1]); got.i = i; } return got || all.sort((x, y) => Math.hypot(x.e - e, x.n - n) - Math.hypot(y.e - e, y.n - n))[0]; }); };
const live = () => state === 2 && u > 3.3 && u < 4.25 && lit > .4 && DAY;
const xy = (e) => { const r = q('.jo-view').getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
let down0 = null;
/* ---------- moving around by hand ---------- */
/* The map has a place it is going to (goal) and a place it is (cur), and follows closely. The hand only ever moves the goal, by the size the ground has where it was grabbed, so nothing on the way can push back. On a phone one finger still scrolls the page and slides the map sideways; two fingers move, zoom and turn it */
const hand = { on: false, v: [0, 0], t: 0, p: new Map(), goal: null, cur: null, k: 30, still: 0, back: null, ate: 0 }, pad2 = q('.jo-pad'), hint = q('.jo-hint'); let hintAt = 0;
/* the opening view is as far out as the map goes: TOP is how high its camera stands */
const LOW = .17, TOP = () => P && P.over ? P.over(HOMES)[2] : 2.8, agl = (c) => Math.max(LOW * .6, c[2] - F.ground(c[0] - E0, N1 - c[1])), px2 = () => F.ch / 2 / Math.tan(F.fv / 2);
/* the closer to the ground, the more the view looks down, the way a person leans over a map */
const lookDown = (h) => { const x = clamp(Math.log(1.5 / h) / Math.log(1.5 / .3), 0, 1); return -30 * x * x * (3 - 2 * x); };
function take() { if (free && free.hand && free.t >= 1 && hand.goal) return hand.goal; const c = last.slice(), o = F.off || [0, 0]; c[3] += o[0]; c[4] += o[1]; hand.still = 1; hand.goal = c.slice(); hand.cur = c.slice(); free = { a: c, to: hand.cur, t: 1, d: 1, done: false, hand: true }; return hand.goal; }
/* from the camera to the ground under a point of the screen, sideways and ahead, for a height, a tilt and level ground. Never closer to the horizon than a few degrees */
function reach(x, y, h, tilt, low = .14) { const f = px2(), a = tilt * RAD, rx = (x - F.cw / 2) / f, ry = Math.max((y - F.ch * F.hor) / f, Math.tan(a + low)), t = h / (ry * Math.cos(a) - Math.sin(a)); return [rx * t, (Math.cos(a) + ry * Math.sin(a)) * t]; }
const across = (c, r) => { const a = c[3] * RAD; return [c[0] + r[0] * Math.cos(a) + r[1] * Math.sin(a), c[1] - r[0] * Math.sin(a) + r[1] * Math.cos(a)]; };
const keep = (c) => { c[0] = clamp(c[0], 582, 690); c[1] = clamp(c[1], 4820, 4960); c[2] = clamp(c[2], F.ground(c[0] - E0, N1 - c[1]) + LOW, 6); c[4] = clamp(c[4], -70, 1); return c; };
/* the ground under a point of the screen: where it is, and how high the camera stands above it */
function under2(c, x, y) { let h = agl(c), at; for (let i = 0; i < 4; i++) { at = across(c, reach(x, y, h, c[4])); h = mix(h, Math.max(LOW * .6, c[2] - F.ground(clamp(at[0], 575, 695) - E0, N1 - clamp(at[1], 4815, 4965))), .8); } return [at, h]; }
/* slide by a number of screen pixels. The ground stays under the pointer, except far out, where one pixel would be hundreds of yards: there the pace is held back */
function slide(c, dx, dy, y, h = agl(c)) { const r = reach(F.cw / 2, y, h, c[4], .055), d = Math.min(Math.hypot(r[1], h), h * 18), D = Math.min(d, h * 8.5), a = c[3] * RAD, s = -dx * d / px2(), w = dy * D / px2() * clamp(D / h, 1, 8.5), e = s * Math.cos(a) + w * Math.sin(a), n = -s * Math.sin(a) + w * Math.cos(a); c[0] += e; c[1] += n; keep(c); return [e, n]; }
/* f under 1 comes closer; turned in degrees; the ground at (x, y) stays where it is */
function about(c, x, y, f, by) { const [at, h] = under2(c, x, y), g = c[2] - h, H = clamp(h * f, Math.min(h, LOW), Math.max(h, TOP() - g)); if (f !== 1) { c[4] = clamp(c[4] + lookDown(H) - lookDown(h), -70, 1); } c[3] += by; const o = across([0, 0, 0, c[3]], reach(x, y, H, c[4])); c[0] = at[0] - o[0]; c[1] = at[1] - o[1]; c[2] = g + H; return keep(c); }
function tilt(c, by) { const x = F.cw / 2, y = F.ch * .66, [at, h] = under2(c, x, y); c[4] = clamp(c[4] + by, -70, -2); const o = across([0, 0, 0, c[3]], reach(x, y, h, c[4])); c[0] = at[0] - o[0]; c[1] = at[1] - o[1]; keep(c); }
const blown = () => !!self.visualViewport && visualViewport.scale > 1.02;
function touchMap() { hand.t = busy = performance.now(); if (sec.classList.contains('hours')) { sec.classList.remove('hours'); q('.jo-hour').setAttribute('aria-expanded', false); } if (!hint.classList.contains('off')) hint.classList.add('off'); if (town >= 0) { town = -1; press(); speak(-1); } wake(); }
/* once the map rests in a new place, the homes there get their photos */
function here() { if (!free || !free.hand || hand.on || !hand.goal) return; const m = across(hand.goal, reach(F.cw / 2, F.ch * .55, agl(hand.goal), hand.goal[4])), e = Math.round(m[0] / 1.5) * 1.5, n = Math.round(m[1] / 1.5) * 1.5; near3('p' + e + ',' + n, [e, n]); }
let hereT = 0; const soonHere = () => { clearTimeout(hereT); hereT = setTimeout(here, 450); };
/* once per picture: let go of, the map runs on a little and comes to rest */
function drift(dt, now) {
  if (!free || !free.hand) { hand.still = Math.max(0, hand.still - dt * .5); hand.v = [0, 0]; return; } hand.still = 1; if (free.t < 1 || !hand.goal) return; const g = hand.goal, c = hand.cur;
  if (!hand.on && (hand.v[0] || hand.v[1])) { g[0] += hand.v[0] * dt; g[1] += hand.v[1] * dt; keep(g); const k = Math.exp(-dt * 4); hand.v = [hand.v[0] * k, hand.v[1] * k]; if (Math.hypot(...hand.v) < agl(g) * .02) hand.v = [0, 0]; }
  const w = calm ? 1 : 1 - Math.exp(-dt * hand.k), dy = turn(c[3], g[3]); let far = Math.abs(dy) + Math.abs(g[4] - c[4]); for (const i of [0, 1, 2]) { far += Math.abs(g[i] - c[i]) * 20; c[i] += (g[i] - c[i]) * w; } c[3] += dy * w; c[4] += (g[4] - c[4]) * w; if (far > .01) hand.t = busy = now;
}
function nudge(f, by, x = F.cw / 2, y = F.ch * .7) { if (!live() || free && free.home) return; touchMap(); const c = take(); hand.v = [0, 0]; hand.k = 7; about(c, x, y, f, by); soonHere(); }
if (G3) {
  pad2.hidden = false; hint.textContent = 'Drag to move around'; sec.classList.add('g3');
  $$('button', pad2).forEach((b, i) => b.addEventListener('click', () => nudge([.68, 1.47, 1, 1][i], [0, 0, 35, -35][i])));
  const st = q('.jo-stage'), ok = () => live() && !(free && free.home), mid = () => { const a = [...hand.p.values()]; return [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2, Math.max(20, Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1])), Math.atan2(a[1][1] - a[0][1], a[1][0] - a[0][0]) / RAD]; };
  const down = (e) => { if (!ok() || e.button > 2 || e.button === 1) return; const p = xy(e); if (e.pointerType === 'mouse') hand.p.clear(); hand.p.set(e.pointerId, p); hand.turns = e.button === 2 || e.shiftKey || e.ctrlKey && e.pointerType === 'mouse'; hand.v = [0, 0]; hand.at = hand.was = p; hand.trail = [[e.timeStamp, 0, 0]]; hand.finger = e.pointerType === 'touch'; if (hand.p.size === 1) hand.skip = false; if (hand.p.size === 2) hand.two = mid(); };
  [st, tagBox].forEach((x) => x.addEventListener('pointerdown', down)); st.addEventListener('contextmenu', (e) => { if (ok()) e.preventDefault(); }); sec.addEventListener('dragstart', (e) => { if (live()) e.preventDefault(); });
  addEventListener('pointermove', (e) => {
    if (!hand.p.has(e.pointerId)) return; if (e.pointerType === 'mouse' && !e.buttons && e.isTrusted) { up(e); return; } const p = xy(e); hand.p.set(e.pointerId, p); if (!ok()) return;
    if (hand.p.size === 2) { if (blown()) return; const m = mid(), o = hand.two, c = take(); hand.on = true; hand.k = 24; touchMap(); about(c, o[0], o[1], clamp(o[2] / m[2], .8, 1.25), -turn(o[3], m[3])); slide(c, m[0] - o[0], m[1] - o[1], m[1]); hand.two = m; return; }
    if (hand.p.size > 2 || hand.skip) return;
    if (!hand.on) { const ax = Math.abs(p[0] - hand.at[0]), ay = Math.abs(p[1] - hand.at[1]); if (Math.hypot(ax, ay) < (hand.finger ? 9 : 5)) return; if (hand.finger && blown()) { hand.skip = true; return; } hand.on = true; hand.was = hand.at; hand.y = hand.at[1]; hand.h = under2(take(), ...hand.at)[1]; sec.classList.add('grab'); ring(-1); if (e.isTrusted) try { st.setPointerCapture(e.pointerId); } catch (x) { /* already let go */ } }
    touchMap(); const c = hand.goal, dx = p[0] - hand.was[0], dy = p[1] - hand.was[1]; hand.was = p; hand.k = 30;
    if (hand.turns) { about(c, F.cw / 2, F.ch * .66, 1, dx * .22); tilt(c, -dy * .12); return; }
    const g = slide(c, dx, dy, p[1] - dy / 2, hand.h); hand.trail.push([e.timeStamp, ...g]); if (hand.trail.length > 12) hand.trail.shift();
  }, { passive: true });
  function up(e) {
    if (!hand.p.delete(e.pointerId)) return; if (hand.p.size) { hand.was = hand.at = [...hand.p.values()][0]; hand.h = agl(hand.goal); hand.trail = []; return; } if (!hand.on) return;
    hand.on = false; hand.ate = performance.now(); sec.classList.remove('grab'); const T = e.timeStamp, r = (hand.trail || []).filter((x) => T - x[0] < 90); hand.v = [0, 0];
    if (r.length > 2 && !hand.turns && !calm && e.type === 'pointerup') { const s = Math.max(.03, (T - r[0][0]) / 1000), top = agl(hand.goal) * 5; let x = 0, y = 0; r.slice(1).forEach((k) => { x += k[1]; y += k[2]; }); x /= s; y /= s; const l = Math.hypot(x, y), k = l > top ? top / l : 1; hand.v = [x * k * .8, y * k * .8]; }
    soonHere(); wake();
  }
  addEventListener('pointerup', up); addEventListener('pointercancel', up); st.addEventListener('dblclick', (e) => { if (ok() && nearest(...xy(e), 34) < 0) nudge(.5, 0, ...xy(e)); });
  /* letting go after a move is not a click on whatever is under the pointer */
  sec.addEventListener('click', (e) => { if (performance.now() - hand.ate < 250 && e.target.closest('.jo-stage,.jo-tags')) { e.stopPropagation(); e.preventDefault(); } }, true);
  /* on a trackpad: a pinch zooms the map, a sideways swipe slides it, and up and down still scrolls the page */
  const wheel = (e) => { if (!ok()) return; const side = Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.3; if (!e.ctrlKey && !side) return; e.preventDefault(); touchMap(); const c = take(); hand.v = [0, 0]; hand.k = 16; if (e.ctrlKey) about(c, ...xy(e), clamp(Math.exp(e.deltaY * .009), .8, 1.25), 0); else slide(c, -clamp(e.deltaX, -90, 90), 0, F.ch * .62); soonHere(); };
  [st, tagBox].forEach((x) => x.addEventListener('wheel', wheel, { passive: false }));
  /* Two fingers belong to the map, never to the page. An iPhone decides about its own zoom the moment the second finger lands, and Chrome there ignores the page's zoom settings, so it is told no right then, wherever on the homepage the fingers are (James asked for the whole page, December 23, 2026). Only a page that was already blown up when the fingers came down lets them through, so it can be pinched back */
  const firm = { passive: false }, no = (e) => { if (e.cancelable) e.preventDefault(); }; let let2 = false, tap2 = [0, 0, 0];
  document.addEventListener('touchstart', (e) => { if (e.touches.length === 1) { let2 = blown(); down1 = [e.touches[0].clientX, e.touches[0].clientY]; } if (!let2 && e.touches.length > 1) no(e); }, firm);
  /* one finger on the map moves the map, every way. The page still scrolls from the words and buttons under it, from the header, and with the arrow */
  document.addEventListener('touchmove', (e) => { if (!let2 && (e.touches.length > 1 || sec.classList.contains('hands') && e.target.closest && e.target.closest('.jo-stage,.jo-tags'))) no(e); }, firm);
  ['gesturestart', 'gesturechange'].forEach((n) => document.addEventListener(n, (e) => { if (!let2) no(e); }, firm));
  sec.addEventListener('wheel', (e) => { if (e.ctrlKey) no(e); }, firm);
  /* two quick taps would blow the page up as well. On the map they come closer instead; buttons keep their quick taps */
  let down1 = [0, 0]; document.addEventListener('touchend', (e) => {
    if (e.touches.length || e.changedTouches.length !== 1) { tap2 = [0, 0, 0]; return; } const t = e.changedTouches[0], x = t.clientX, y = t.clientY; if (Math.hypot(x - down1[0], y - down1[1]) > 12) { tap2 = [0, 0, 0]; return; }
    const twice = e.timeStamp - tap2[0] < 330 && Math.hypot(x - tap2[1], y - tap2[2]) < 34; tap2 = twice ? [0, 0, 0] : [e.timeStamp, x, y]; if (!twice || e.target.closest && e.target.closest('button,a,input,select,label')) return; no(e); if (e.target.closest && e.target.closest('.jo-stage') && ok()) { const q2 = xy(t); if (nearest(...q2, 44) < 0) nudge(.6, 0, ...q2); }
  }, firm);
  addEventListener('keydown', (e) => { if (!live() || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName)) return; const k = { '+': .68, '=': .68, '-': 1.47 }[e.key]; if (k) nudge(k, 0); });
}
/* a ring around the light under the pointer or the finger */
function ring(i) { hot = i; if (i < 0) { see01(spot, 0); return; } const l = LIT[i], p = F.where((l[0] + E0) * 1000, (N1 - l[1]) * 1000, F.ground(l[0], l[1]) * 1000, UP); if (!p) return; spot.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)'; spot.classList.toggle('left', p.x > F.cw - 190); see01(spot, 1); }
const stage = q('.jo-stage');
stage.addEventListener('pointerdown', (e) => { down0 = [e.clientX, e.clientY]; if (live() && touch) ring(nearest(...xy(e), 44)); });
['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => stage.addEventListener(n, () => { if (touch) setTimeout(() => ring(-1), 260); }));
stage.addEventListener('click', (e) => { if (!live() || !down0 || Math.hypot(e.clientX - down0[0], e.clientY - down0[1]) > 10) return; const i = nearest(...xy(e), touch ? 44 : 34); if (i >= 0) open2(i); else if (!card.hidden) { leave(); back = null; } });
if (!calm && !touch) sec.addEventListener('pointermove', (e) => { if (!F || e.pointerType === 'touch') return; if (!G3) F.px = e.clientX / innerWidth * 2 - 1, F.py = e.clientY / innerHeight * 2 - 1; if (state === 2 && !hand.on) { const i = live() && e.target === q('.jo-view') ? nearest(...xy(e), 34) : -1; ring(i); sec.classList.toggle('hot', i >= 0); } });

/* ---------- the visitor's own search ---------- */
/* Every active home comes from the site's own MLS search once, in the background. From then on the map answers while a slider is still moving: a dot that doesn't match goes out, and the numbers follow. Nothing is stored; a new visit asks again */
const seek = q('.jo-seek'), ACRE = 43560, KINDS = { House: ['Single Family Home'], Townhome: ['Townhouse'], Condo: ['Condo'], Manufactured: ['Mobile Home', 'Manufactured Home'], Multifamily: ['Multi-Family'] };
const K3 = (v) => v >= 1e6 ? '$' + v / 1e6 + 'M' : '$' + v / 1e3 + 'K', AC = { .25: '\u00bc', .5: '\u00bd' };
const RANGE = { price: { t: 'Price', any: 'Any price', at: [0, ...[50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 900, 1000, 1250, 1500, 2000, 2500, 3000, 4000].map((v) => v * 1e3)], say: K3, get: (h) => h.cost, p: 'price', k: 1 }, lot: { t: 'Acres', any: 'Any lot', at: [0, .1, .25, .5, 1, 2, 5, 10, 20, 40, 80, 160], say: (v) => AC[v] || String(v), get: (h) => h.lot, p: 'lotsize', k: ACRE, u: ' acres' }, sqft: { t: 'Square feet', any: 'Any size', at: [0, 750, 1000, 1250, 1500, 1750, 2000, 2250, 2500, 3000, 3500, 4000, 5000], say: (v) => v.toLocaleString('en-US'), get: (h) => h.sqft, p: 'sqft', k: 1, u: ' sq\u00a0ft' } };
const full3 = (n) => [0, RANGE[n].at.length], blank = () => ({ land: '', price: full3('price'), lot: full3('lot'), sqft: full3('sqft'), beds: '', baths: '', garage: '', kinds: [], year: '', days: '' });
let want = blank(); const garages = {};
/* the filter is still on when a visitor comes back from the list */
let again = null; try { const v = JSON.parse(sessionStorage.getItem('jpWant') || 'null'), n = performance.getEntriesByType('navigation')[0]; if (v && n && (RET || n.type === 'back_forward')) again = { ...blank(), ...v }; else sessionStorage.removeItem('jpWant'); } catch (e) { again = null; }
const lo = (w, n) => RANGE[n].at[w[n][0]], hi = (w, n) => w[n][1] >= RANGE[n].at.length ? Infinity : RANGE[n].at[w[n][1]], moved3 = (w, n) => w[n][0] > 0 || w[n][1] < RANGE[n].at.length;
const used = (w) => w.land ? 1 + ['price', 'lot'].filter((n) => moved3(w, n)).length + (w.days ? 1 : 0) : ['price', 'lot', 'sqft'].filter((n) => moved3(w, n)).length + [w.beds, w.baths, w.garage, w.kinds.length, w.year, w.days].filter(Boolean).length;
const fits = (h, w, but) => h.land === !!w.land && ['price', 'lot', 'sqft'].every((n) => { if (n === but || w.land && n === 'sqft' || !moved3(w, n)) return true; const v = RANGE[n].get(h); return v > 0 && v >= lo(w, n) - 1e-4 && v <= hi(w, n) + 1e-4; }) && (!w.days || h.days <= +w.days) && (!!w.land || h.beds >= +w.beds && h.baths >= +w.baths && (!+w.year || h.year >= +w.year) && (!w.kinds.length || w.kinds.some((k) => KINDS[k].includes(h.kind))) && (!w.garage || !!(garages[w.garage] && garages[w.garage].has && garages[w.garage].has(h.id))));
function cond(w, k = -1) { const c = { ...COND }; if (w.land) { c.propertytype = ['Vacant Land']; w = { ...blank(), price: w.price, lot: w.lot, days: w.days }; } if (w.kinds.length) c.propertytype = w.kinds.flatMap((n) => KINDS[n]); for (const n of ['price', 'lot', 'sqft']) if (moved3(w, n)) { const f = RANGE[n], a = lo(w, n), b = hi(w, n); c[f.p] = (a ? Math.round(a * f.k) : '') + ',' + (b < Infinity ? Math.round(b * f.k) : ''); } if (w.beds) c.beds = w.beds + ','; if (w.baths) c.baths = w.baths + ','; if (w.garage) c.garagespace = w.garage + ','; if (w.year) c.yearbuilt = w.year + ','; if (w.days) c.daysonsite = ',' + w.days; if (k >= 0) c.location = { city: [TOWN[k][1] + ', OR'] }; return c; }
const inside3 = (h) => h.e > 575 && h.e < 696 && h.n > 4815 && h.n < 4966, one3 = (l) => [...new Map(l.map((h) => [h.id, h])).values()];
/* the whole list, a page at a time on a phone and four at once on a computer */
let coming = null, tried = false;
function everyHome() {
  return coming = coming || (async () => { const size = small ? 250 : 500, page = (i) => find({ mapSearch: true, page: i, pageSize: size }); let l = []; const n = Math.ceil((DAY.homes + 60) / size); if (small) for (let i = 1; i <= n; i++) l.push(...await page(i)); else l = (await Promise.all(Array.from({ length: n }, (x, i) => page(i + 1)))).flat(); l = one3(l).filter(inside3); if (l.length < DAY.homes * .9) throw 0; while (free && free.home || hand.on) await new Promise((ok) => setTimeout(ok, 200)); settleAll(l); })().catch((e) => { coming = null; throw e; });
}
function settleAll(l) {
  const k = DAY.cell / 1000; l.forEach((h, i) => { h.i = i; place(h); }); ALL = l; HOMES3 = l.length; LIT = l.map((h) => { const x = h.e - E0, z = N1 - h.n; return [x, z, Math.floor(x / k), Math.floor(z / k), 0, h]; }); DAY.homes = l.length; TOWN.forEach((t) => { DAY.towns[t[0]] = l.filter((h) => h.city === t[1]).length; }); DAY.checked = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
  been.clear(); taken.clear(); light = null; F.homes(LIT); fresh2(); if (state === 2) speak(town);
}
/* land for sale comes the first time someone asks for it, and joins the same list. Until then, and whenever homes are shown, its dots are out */
let landing = null;
function everyLot() {
  return landing = landing || (async () => { const c = { ...COND, propertytype: ['Vacant Land'] }, size = small ? 250 : 500, n = Math.ceil(((await SEARCH(c)).counts || 0) / size); if (!n) throw 0; const l = one3((await Promise.all(Array.from({ length: n }, (x, i) => find({ mapSearch: true, page: i + 1, pageSize: size }, c)))).flat()).filter(inside3); if (!l.length) throw 0;
    const k = DAY.cell / 1000, on = Array.from(F.to), at = ALL.length; l.forEach((h, i) => { h.i = at + i; place(h); const x = h.e - E0, z = N1 - h.n; ALL.push(h); LIT.push([x, z, Math.floor(x / k), Math.floor(z / k), 0, h]); }); F.homes(LIT); F.to.fill(0); F.to.set(on); F.on.set(F.to); landing.ok = true; })().catch((e) => { landing = null; throw e; });
}
const SEARCH = (c) => fetch('/api-site/search/realTimeListings?' + new URLSearchParams({ siteId: 190557, listingSource: 'all listings', uiConfig: '{}', timezone: 'GMT-0800', excludeMlsOrg: true, page: 1, pageSize: 1, condition: JSON.stringify(c) })).then((r) => r.json());
/* new photos for the homes that are lit now */
function fresh2() { kept.clear(); tags.forEach((t) => { if (FIL && !fits(t.h, FIL.want) || !FIL && (t.h.land || !ALL.includes(t.h))) { t.on = false; t.b.style.display = 'none'; } }); const c = tags.length && free && free.hand; group = null; if (c) here(); else near3(town, town < 0 ? [635.2, 4879.7] : frame3(town)); fresh++; busy = performance.now(); wake(); }
const noun = (n) => FIL && FIL.want.land ? (n === 1 ? 'land listing' : 'land listings') : n === 1 ? 'home' : 'homes';
const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h10M19 7h2M3 17h2M11 17h10"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg>';
const roofIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M6 10v10h12V10"/></svg>';
function flyButton() { const b = document.createElement('button'); b.type = 'button'; b.className = 'jo-sift jo-mine'; b.innerHTML = roofIcon + '<span>What\u2019s your home worth?</span>'; b.addEventListener('click', () => { location.hash = '#my-house'; }); return b; }
{ const s = document.createElement('style'); s.textContent = '#app#app .jo.g3 .jo-mine{background:var(--red)!important;color:#fff!important;box-shadow:none}#app .jo-mine span{display:block;text-align:left;line-height:1.15}#app .jo-mine small{display:block;margin-top:3px;font:500 13px/1.15 var(--sans);color:#fff}#app#app .jo.g3 .jo-mine+.jo-sift{background:#fff!important;color:#0e0e0e!important;box-shadow:none}@media(hover:hover){#app#app .jo.g3 .jo-mine:hover{background:#fff!important;color:#0e0e0e!important}#app .jo-mine:hover small{color:#0e0e0e}#app#app .jo.g3 .jo-mine+.jo-sift:hover{background:var(--red)!important;color:#fff!important}}@media(max-width:767px){#app#app .jo.g3 .jo-mine,#app#app .jo.g3 .jo-mine+.jo-sift{flex:1 1 auto;justify-content:center;padding:0 8px!important;gap:8px;font-size:15px!important}#app .jo-mine svg,#app .jo-mine+.jo-sift svg{width:19px;height:19px}}'; document.head.append(s); }
function seekButton() { const b = document.createElement('button'), n = FIL ? used(FIL.want) : 0; b.type = 'button'; b.className = 'jo-sift'; b.innerHTML = icon; b.append(n ? 'Filters' : 'Filter homes'); if (n) { const i = document.createElement('b'); i.textContent = n; b.append(i); } b.setAttribute('aria-expanded', !seek.hidden); b.addEventListener('click', () => seek.hidden ? openSeek() : shutSeek()); return b; }
/* what a pair of sliders says */
function words3(n) { const f = RANGE[n], [a, b] = want[n], N = f.at.length, end = b < N ? f.at[b] : f.at[a], u = n === 'lot' && end <= 1 ? ' acre' : f.u || ''; if (!moved3(want, n)) return f.any; if (!a) return 'Up to ' + f.say(f.at[b]) + u; if (b >= N) return f.say(f.at[a]) + u + ' and up'; return f.say(f.at[a]) + ' to ' + f.say(f.at[b]) + u; }
let freshT = 0, askG = 0;
/* the answer to the search as it stands, on the map, in the count and in the panel */
function answer() {
  const w = want, n = used(w); $('.wipe', seek).disabled = !n;
  if (!ALL) { $('.go', seek).textContent = 'Loading the homes'; $('.go', seek).disabled = true; return; }
  if (w.land && !(landing && landing.ok)) { const b = $('.go', seek); b.textContent = 'Loading the land'; b.disabled = true; if (!landing) everyLot().then(answer, () => { want.land = ''; draw3(); answer(); b.textContent = 'Land didn\u2019t load. Try again.'; }); return; }
  if (!w.land && w.garage && !garages[w.garage]) { const g = w.garage, me = ++askG; $('.go', seek).textContent = 'Checking garages'; $('.go', seek).disabled = true; garages[g] = (async () => { const c = { ...COND, garagespace: g + ',' }, l = await Promise.all((small ? [1, 2, 3, 4, 5, 6, 7, 8] : [1, 2, 3, 4]).map((p) => find({ mapSearch: true, page: p, pageSize: small ? 250 : 500 }, c))); garages[g] = new Set(l.flat().map((h) => h.id)); })().catch(() => { delete garages[g]; want.garage = ''; draw3(); }).then(() => answer()); return; }
  if (!w.land && w.garage && !garages[w.garage].has) return;
  if (n) { const homes = ALL.filter((h) => fits(h, w)); FIL = { want: w, homes, towns: TOWN.map((t) => homes.filter((h) => h.city === t[1]).length), link: (t) => '/listing?' + new URLSearchParams({ listingSource: 'all listings', condition: JSON.stringify(cond(w, t)) }) }; } else FIL = null;
  F.light((i) => FIL ? fits(ALL[i], w) : !ALL[i].land); const N = FIL ? FIL.homes.length : HOMES3, b = $('.go', seek); $('.what', seek).textContent = noun(N) + (N === 1 ? ' matches' : ' match'); b.textContent = N ? 'See ' + N.toLocaleString('en-US') + ' ' + noun(N) : 'Nothing matches yet. Widen a range.'; b.disabled = !N; $('.sum', seek).textContent = N.toLocaleString('en-US');
  for (const r of ['price', 'lot', 'sqft']) { const f = RANGE[r], c = new Array(f.at.length).fill(0); for (const h of ALL) if (fits(h, w, r)) { const v = f.get(h); if (!(v > 0)) continue; let i = f.at.length - 1; while (i && v < f.at[i]) i--; c[i]++; } const m = Math.max(1, ...c); $$('[data-r=' + r + '] .bars i', seek).forEach((e, i) => { e.style.transform = 'scaleY(' + (c[i] ? .06 + .94 * Math.pow(c[i] / m, .7) : .02).toFixed(3) + ')'; }); }
  speak(town); tally(); busy = performance.now(); fresh++; wake(); clearTimeout(freshT); freshT = setTimeout(fresh2, 260); tags.forEach((t) => { if (FIL && !fits(t.h, w)) { t.on = false; t.b.style.display = 'none'; } });
  try { n ? sessionStorage.setItem('jpWant', JSON.stringify(w)) : sessionStorage.removeItem('jpWant'); } catch (e) { /* private window */ }
}
let due3 = 0; const soon3 = () => { if (!due3) due3 = requestAnimationFrame(() => { due3 = 0; answer(); }); };
function draw3() {
  for (const n of ['price', 'lot', 'sqft']) { const e = $('[data-r=' + n + ']', seek), N = RANGE[n].at.length, [a, b] = want[n]; $('.a', e).value = a; $('.b', e).value = b; $('output', e).textContent = words3(n); e.classList.toggle('set', moved3(want, n)); e.style.setProperty('--a', a / N); e.style.setProperty('--b', b / N); $$('.bars i', e).forEach((x, i) => x.classList.toggle('in', i >= a && i < b)); $('.a', e).setAttribute('aria-valuetext', a ? RANGE[n].say(RANGE[n].at[a]) : 'No minimum'); $('.b', e).setAttribute('aria-valuetext', b < N ? RANGE[n].say(RANGE[n].at[b]) : 'No maximum'); $('.a', e).style.zIndex = a > N / 2 ? 3 : 2; }
  $$('[data-k]', seek).forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === 'kinds' ? want.kinds.includes(b.dataset.v) : want[b.dataset.k] === b.dataset.v)); seek.classList.toggle('land', !!want.land); $('b', spot).textContent = want.land ? 'See this land' : 'See this home';
}
function buildSeek() {
  const rg = (n) => { const f = RANGE[n], N = f.at.length; return '<div class="rg" role="group" aria-label="' + f.t + '" data-r="' + n + '"><div class="hd"><span>' + f.t + '</span><output></output></div><div class="bars" aria-hidden="true">' + '<i></i>'.repeat(N) + '</div><div class="tr"><i></i><input class="a" type="range" min="0" max="' + N + '" aria-label="Lowest ' + f.t.toLowerCase() + '"><input class="b" type="range" min="0" max="' + N + '" aria-label="Highest ' + f.t.toLowerCase() + '"></div></div>'; };
  const row = (n, h, l, c) => '<div class="ln ' + (c || '') + '" role="group" aria-label="' + h + '"><span>' + h + '</span><div>' + l.map(([v, t]) => '<button type="button" data-k="' + n + '" data-v="' + v + '">' + t + '</button>').join('') + '</div></div>', plus = (m) => [['', 'Any'], ...Array.from({ length: m }, (x, i) => [i + 1, i + 1 + '+'])];
  seek.innerHTML = '<div class="top"><h2 tabindex="-1"><b class="sum"></b> <span class="what"></span></h2><button type="button" class="x" aria-label="Close filters">\u00d7</button></div><div class="swap" role="group" aria-label="What to show"><button type="button" data-k="land" data-v="">Homes</button><button type="button" data-k="land" data-v="1">Land</button></div><div class="mid">' + rg('price') + row('beds', 'Beds', plus(5), 'hm') + row('baths', 'Baths', plus(4), 'hm') + rg('lot') + rg('sqft') + row('kinds', 'Home type', Object.keys(KINDS).map((k) => [k, k]), 'wrap hm') + row('garage', 'Garage', plus(3), 'hm') + row('year', 'Built', [['', 'Any'], [1990, '1990+'], [2010, '2010+'], [2020, '2020+']], 'hm') + row('days', 'New', [['', 'Any'], [7, '7 days'], [14, '14 days'], [30, '30 days']]) + '</div><div class="end"><button type="button" class="wipe">Clear</button><button type="button" class="go"></button></div>';
  seek.addEventListener('input', (e) => { const r = e.target.closest('.rg'); if (!r) return; const n = r.dataset.r, N = RANGE[n].at.length, v = +e.target.value; if (e.target.classList.contains('a')) want[n][0] = Math.min(v, want[n][1] - 1); else want[n][1] = Math.max(v, want[n][0] + 1); want[n] = [clamp(want[n][0], 0, N - 1), clamp(want[n][1], 1, N)]; draw3(); soon3(); });
  seek.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.classList.contains('x') || b.classList.contains('go')) shutSeek(); else if (b.classList.contains('wipe')) { want = blank(); draw3(); answer(); } else if (b.dataset.k) { const v = b.dataset.v; if (b.dataset.k === 'kinds') want.kinds = want.kinds.includes(v) ? want.kinds.filter((x) => x !== v) : [...want.kinds, v]; else want[b.dataset.k] = v; draw3(); answer(); } });
  seek.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); shutSeek(); } });
}
function openSeek() { if (!live()) return; if (free && free.home) leave(); if (!seek.firstChild) buildSeek(); seek.hidden = false; sec.classList.add('seeks'); draw3(); answer(); if (!ALL) everyHome().then(answer, () => { const b = $('.go', seek); b.textContent = 'That didn\u2019t load. Close this and try again.'; }); $('h2', seek).focus({ preventScroll: true }); const b = q('.jo-sift'); if (b) b.setAttribute('aria-expanded', true); }
function shutSeek(quiet) { if (seek.hidden) return; seek.hidden = true; sec.classList.remove('seeks'); const b = q('.jo-sift'); if (b) { b.setAttribute('aria-expanded', false); if (!quiet) b.focus({ preventScroll: true }); } if (!quiet) soonFar(); }
/* nothing that matches is in this view: the button offers the town that has the most. The map never leaves by itself */
function soonFar() { const from = town; setTimeout(() => { if (!FIL || !FIL.homes.length || !seek.hidden || town !== from || free && free.t < 1) return; const seen2 = FIL.homes.some((h) => { const p = F.where(h.e * 1000, h.n * 1000, h.g * 1000, UP); return p && p.on && p.y > 0 && p.y < F.ch * .8; }), here2 = town >= 0 && FIL.towns[town] > 0, t = here2 ? town : FIL.towns.indexOf(Math.max(...FIL.towns)), top = FIL.towns[t], b = q('.jo-try'); if (seen2 || !top || !b) return; const c = b.cloneNode(false); c.append(document.createElement('i'), 'Fly to ' + TOWN[t][1] + ', ' + top + (top === 1 ? ' match' : ' matches')); c.addEventListener('click', () => { town = -1; visit(t); }); b.replaceWith(c); }, 300); }

/* a photo and a price standing over a few homes in view, one for each part of the width */
const kept = new Map(); let tags = [], group = null;
async function near3(k, at) {
  if (!DAY || group === k) return; group = k; if (!at) { tags.forEach((t) => { t.on = false; t.b.style.display = 'none'; }); tags = []; }
  try {
    if (ALL) { const c = at || (k < 0 ? [635.2, 4879.7] : frame3(k)), far = (h) => Math.hypot(h.e - c[0], h.n - c[1]); kept.set(k, (FIL ? FIL.homes : ALL).filter((h) => FIL || h.cost >= 1e5 && !h.land).map((h) => [far(h), h]).sort((a, b) => a[0] - b[0]).slice(0, k < 0 ? 240 : 90).map((x) => x[1])); }
    if (!kept.has(k)) { const c = at || (k < 0 ? null : TOWN[k][2]), w = 3.6, r = c ? [...geo(c[0] - w, c[1] + w), ...geo(c[0] + w, c[1] - w)].map((v) => v.toFixed(4)).join() : '44.118,-121.372,44.026,-121.248'; kept.set(k, await find({ mapSearch: true, rect: r, pageSize: small ? 24 : 36 })); }
    if (group !== k) return; const stay2 = tags.filter((t) => t.on), ids = new Set(stay2.map((t) => t.h.id)); /* shares of a cabin and homes without land keep their dot, but don't stand in for the town */ tags = stay2.concat(kept.get(k).filter((h) => !ids.has(h.id) && (FIL || !(h.cost < 1e5))).map((h) => { settle(place(h)); if (!h.b) { const b = document.createElement('button'), s = document.createElement('span'); b.type = 'button'; b.className = 'jo-tag'; s.textContent = h.price; b.append(s, document.createElement('i')); b.setAttribute('aria-label', 'See the home at ' + h.addr + ', ' + h.price); b.style.display = 'none'; b.addEventListener('click', () => look(h)); tagBox.append(b); h.b = b; } return { h, b: h.b, on: false }; }));
  } catch (e) { kept.delete(k); group = null; }
}
/* how much of the top the site's own bar covers (72 pixels on a phone, 88 on a computer), measured, so nothing that has to be read ends up under it */
let roofed = 0, roofH = 0;
function roof() { const now = performance.now(); if (!roofH || now - roofed > 500) { roofed = now; const e = document.querySelector('.md-header .header-container'), b = e && e.getBoundingClientRect(); roofH = b && b.top < 2 && b.bottom > 40 && b.bottom < 140 ? Math.round(b.bottom) : innerWidth < 1180 ? 72 : 88; } return roofH; }
/* where the horizon crosses the middle of the picture, so photos of homes never stand in front of the mountains */
const skyline = () => { const v = F.fv / 2, p = last ? last[4] * RAD : 0; return F.ch * F.hor + F.ch / 2 / Math.tan(v) * Math.tan(p); };
let rects = { at: 0 }, steep = false; const t9 = () => u > 3.5 && u < 4.25 && !!free && !free.home;
function label(o) {
  if (o < .02 || !tags.length) return; const now = performance.now(), W = F.cw, wide = W > 1000, cw = wide ? 142 : 108, ch = wide ? 126 : 100, L = G3 ? (wide ? [46, 24, 62, 34, 54, 28] : W > 600 ? [40, 60, 28, 50] : [30]) : wide ? [104, 52, 138, 74, 120, 60] : W > 600 ? [80, 128, 56, 104] : [74, 30, 104];
  if (now - rects.at > 250) rects = { at: now, said: (JOH.panel || q('.jo-say')).getBoundingClientRect(), wide: Math.max(...[q('.jo-say').lastElementChild, tip.lastElementChild].map((e) => e ? e.getBoundingClientRect().right : 0)), sky: G3 && W > 767 && sky.style.visibility !== 'hidden' ? sky.getBoundingClientRect() : {}, nav: (JOH.panel || nav).getBoundingClientRect(), pad: q('.jo-pad').getBoundingClientRect(), hint: hint.style.visibility === 'hidden' ? {} : hint.getBoundingClientRect(), off: room.getBoundingClientRect() };
  const { said, off } = rects, top = Math.max(roof() + (W > 767 ? 10 : 14), G3 ? skyline() + (W > 767 ? 40 : 22) : 0), foot = (W > 767 ? rects.nav.top - 14 : said.top - 8) - off.top, st = said.top - off.top, sr = rects.wide - off.left + 16, B = W / L.length, me = JOH.house && F.where(JOH.house.e * 1000, JOH.house.n * 1000, JOH.house.g * 1000, UP), taken = me ? [[me.x - cw / 2, me.y - ch + 6]] : [];
  const at = (t, k, slack) => { const p = F.where(t.h.e * 1000, t.h.n * 1000, t.h.g * 1000, UP); if (!p || p.hid || !p.on) return null; const x = clamp(p.x - cw * .5, 10, W - cw - 10), y = p.y - L[k] - ch; return p.x > B * k + 8 - slack && p.x < B * (k + 1) - 8 + slack && y > top - slack && p.y < foot + slack && !(x < sr && p.y > st - 6 + slack) && ![rects.pad, rects.hint, rects.sky].some((r) => r.width && x + cw > r.left - off.left - 10 && y < r.bottom - off.top + 10 && p.y > r.top - off.top - 12) ? [x, y, p.x - x] : null; };
  /* the ones already there keep their place unless they drift into each other; empty places are filled around them */
  const clash = (g, m) => taken.some((q) => Math.abs(q[0] - g[0]) < cw + m && Math.abs(q[1] - g[1]) < ch + m), kept = L.map((len, k) => { const t = tags.find((t) => t.on === k + 1), g = t && at(t, k, 26); if (t && (!g || clash(g, 0))) { t.on = false; t.b.style.display = 'none'; return 0; } if (t) taken.push(g); return t && [t, g]; });
  L.forEach((len, k) => { let g = kept[k] && kept[k][1], t = kept[k] && kept[k][0]; if (!t) { t = tags.find((t) => !t.on && !been.has(t.h.i) && (g = at(t, k, 0)) && !clash(g, 8)); if (!t) return; taken.push(g); t.on = k + 1; if (!t.b.firstChild.src) { const b = t.b, i = photo(t.h, wide ? 320 : 260), go = () => b.classList.remove('wait'); b.classList.add('wait'); b.prepend(i); if (i.decode) i.decode().then(go, go); else i.addEventListener('load', go); setTimeout(go, 2500); } t.b.style.display = ''; t.b.style.setProperty('--k', k); }
    const s = t.b.style; s.transform = 'translate(' + g[0].toFixed(1) + 'px,' + g[1].toFixed(1) + 'px)'; s.setProperty('--l', len + 'px'); s.setProperty('--x', g[2].toFixed(1) + 'px'); });
}
/* until someone opens a home, lights here and there send out a ring */
let pinged = 0; const pings = calm ? [] : [0, 1, 2].map(() => { const i = document.createElement('i'); i.className = 'jo-ping'; tagBox.append(i); return i; });
function ping(now) {
  if (!pings.length || been.size || now - pinged < 620) return; pinged = now; const i = nearest(F.cw * (.06 + Math.random() * .88), F.ch * (.34 + Math.random() * .34), 70); if (i < 0) return; const l = LIT[i], p = F.where((l[0] + E0) * 1000, (N1 - l[1]) * 1000, F.ground(l[0], l[1]) * 1000, UP); if (!p || !p.on) return;
  const e = pings.shift(); pings.push(e); e.style.left = p.x + 'px'; e.style.top = p.y + 'px'; if (e.animate) e.animate([{ transform: 'translate(-50%,-50%) scale(.12)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(.34)', opacity: 1, offset: .2 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], { duration: 1700, easing: 'cubic-bezier(.2,.6,.3,1)' });
}

/* ---------- the live picture ---------- */
const html = document.documentElement, TRAVEL = 2;
/* the section is tall while the flight can run. When it can't, it goes back to one screen without moving what the visitor is looking at */
function tall(on) { if (html.classList.contains('jo-tall') === on) return; const t = sec.getBoundingClientRect(), a = t.height; html.classList.toggle('jo-tall', on); count(); const b = sec.getBoundingClientRect().height, y = scrollY, top = y + t.top; if (!on && y > top + 4) scrollTo({ top: y >= top + a - innerHeight * .6 ? y + b - a : top, behavior: 'instant' }); else if (on && y > top + b - innerHeight * 1.2 && t.bottom < innerHeight * .75) scrollTo({ top: y + b - a, behavior: 'instant' }); }
/* no map on this device: the first screen is a picture with a button, and the page goes on under it */
const flat = () => { state = 3; sec.classList.remove('on', 'in', 'early', 'hands'); card.hidden = true; if (F) F.ready = false; tall(false); [lights, sky, q('.jo-hour'), pad2, hint, tagBox, home, spot, shade].forEach((e) => see01(e, 0)); dim = 0; early = false; veil = 0; nightfall(0, 0); signs(0); };
/* how long one picture takes on this device: far too long means it keeps the still picture. Anything in between is settled by pace(), from real frames */
async function gauge() { const g = F.gl, b = new Uint8Array(4); let best = 1e9; for (let i = 0; i < 4; i++) { const t = performance.now(); F.draw(t); g.bindFramebuffer(g.FRAMEBUFFER, null); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, b); if (i) best = Math.min(best, performance.now() - t); await new Promise((ok) => setTimeout(ok, 0)); } return best; }
async function begin() {
  state = 1; const c = q('.jo-view');
  try {
    if (!able()) throw 0;
    warm(); let K; if (G3) K = (await bring('g3.js')).default; else { await bring('flight.js'); await bring('lights.js'); K = window.CentralOregonFlight; }
    F = new K(c, { ...FILES, towns: BOX.map((b) => ({ src: GEO + 'day/' + S0 + b[0] + '.avif', box: [b[1], b[2], b[1] + b[3] * 1000, b[2] + b[3] * 1000] })) }, Object.assign({ pixels: small ? (apple ? 1700000 : 1100000) : 4200000, samples: small ? 2 : 4, inset: small ? 1024 : 2048, later: true, shift: true, hold: true, frame: lens }, G3 ? { key: KEY, small, phone, samples: 0, credit, fail: () => flat() } : {}, self.JO_OPT));
    /* a computer starts at half of what it may draw and climbs from there while it holds 60 pictures a second */
    if (!small && !self.JO_OPT) F.scale = .71;
    F.auto = false; F.show = 99; const me = F; c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (F !== me) return; if (document.hidden) { state = 5; F.ready = false; } else if (state === 2) flat(); });
    const all = F.load(), ready = new Promise((ok) => { const w = setInterval(() => { if (me.ready) { clearInterval(w); ok(); } }, 40); }); all.then(() => { fresh++; wake(); }).catch(() => 0); await Promise.race([all, ready]);
    const fine = G3 ? 0 : F.pic(F.files.fine).catch(() => 0); F.lightsUp(); const bm = await fine; if (bm) F.finer(bm, 588, 4894, 22, 28); await today; F.homes(LIT); if (ALL && F.light) F.light((i) => FIL ? fits(ALL[i], FIL.want) : !ALL[i].land); buttons();
    if (!G3) {
    const dayPic = (f) => me.pic(GEO + 'day/' + f), ok = () => F === me && me.ready;
    /* the valley around Bend comes before the map is shown when it can; everything else sharpens once the visitor is there */
    const V = dayPic(S0 + 'valley.avif').then((b) => { if (ok()) { me.valley(b, 624, 4889, 24); fresh++; wake(); } }).catch(() => 0); if (!self.JO_OPT) await Promise.race([V, new Promise((o) => setTimeout(o, 2500))]); else await V;
    sharper = async () => { sharper = null; const put = (g) => { if (ok()) { g(); fresh++; wake(); } }; if (!small) await dayPic('region-4k.avif').then((b) => put(() => me.photo(b))).catch(() => 0); for (const i of [2, 3, 1, 0, 6, 5, 4]) await me.pic(me.files.towns[i].src).then((b) => put(() => me.inset(b, i))).catch(() => 0); };
    }
    /* one frame behind the photo first, so the hand over is not where the work happens */
    plan(); F.view = (dt) => eng(last = camera(u, dt)); was = 0; set(u); F.draw(performance.now()); set(HOMES); F.draw(performance.now());
    if (!self.JO_OPT && !G3) { const t = await gauge(); if (t > 150) throw 0; if (t > 12) F.scale *= .8; }
    await new Promise((ok) => requestAnimationFrame(ok)); if (state !== 1) return; state = 2;
    const at = () => { if (state !== 2 || first) return; const r = sec.getBoundingClientRect(); if (!html.classList.contains('jo-tall') && r.bottom < innerHeight * .4) return; if (-r.top > room.clientHeight * .7) { u = HOMES; dim = 1; lit = 1; there = 1; } else if (RET) { u = HOMES; dim = 1; lit = 1; there = 1; retake(); } first = performance.now(); F.t0 = first / 1000 + .6; tall(true); sec.classList.add('on'); speak(-1); scan(); removeEventListener('scroll', at); setTimeout(() => near3(-1), 1200); }; at(); if (!first) addEventListener('scroll', at, { passive: true }); wake();
    if (self.JOT) self.JOT({ F, SHOT, plan, set: (t, D, L) => { u = t; v = 0; dim = t > START ? 1 : 0; if (L !== undefined) lit = L; }, get: () => ({ u, v, n: dim, veil, lit, town, free, cam: last, clock: F.clock, tags: tags.filter((t) => t.on).length, lights: LIT.length, mine, scale: F.scale, avg, been: been.size, state, raf: !!raf }), visit, open2, leave, next, example, frame, stay: (x) => { stay = x; wake(); } });
  } catch (e) { if (self.JOT) console.log('opening', e && e.message || e); flat(); }
}
/* the home at the end: his own listing when he has one, otherwise the first on the list */
function enter(h) {
  mine = settle(place(h)); pic.textContent = ''; const im = photo(h, 1200); im.addEventListener('load', () => wake()); pic.append(im); q('.jo-price').textContent = h.price; home.style.setProperty('--n', h.price.length); const f = q('.jo-facts'); f.textContent = ''; [h.addr, h.facts, h.by].filter(Boolean).forEach((t) => f.append(t, document.createElement('br'))); const a = document.createElement('a'); a.href = h.url; a.textContent = 'See this home'; f.append(a, logo()); besideW = 0;
}
/* everything about one moment of the flight. Black, silver and champagne */
function set(t) {
  const G = F.gold, by = ease(4.85, 5.35, t), kv = free && free.home ? ease(.4, 1, free.t) : 0, k1 = Math.max(ease(4.75, 5.2, t), kv); F.clock = 18.6;
  F.sun = sunH(tod); const e = F.sun[1]; F.day = day = smooth(-1, 5, e);
  F.near = 1 - .97 * Math.max(ease(4.5, 5.1, t), free && free.home ? ease(0, .8, free.t) : 0); if (hand.still) F.near *= 1 - hand.still; F.bloom = 1 - .85 * day; F.expo = (1 - Math.max(.52 * by, .46 * kv) * (1 - day)) * (1 - .56 * smooth(1, 12, e)); F.sat = .04 * day; F.lux = [1 - smooth(-7, -1.5, e), .30, .12, 1]; F.dip = 0;
  F.street = DAY ? .10 : 1; F.lamps = DAY ? Math.pow(.10 + .42 * k1, 1.6) : 1; G.gain = 1 - ease(5.0, 5.3, t); G.wave = [62, 87.3, 1 + 104 * Math.pow(clamp(lit, 0, 1), 1.7), 7];
  const l = light, vis = l && free && free.home ? 1 : 0, g0 = vis ? l : mine, k0 = vis ? ease(.35, 1, free.t) : ease(4.7, 5.3, t); G.pick[3] = vis; F.glow = g0 ? [g0.e - E0, N1 - g0.n, .05, k0 * 1.5 * (1 - day)] : [0, 0, 1, 0];
  if (G3) sec.classList.toggle('gold', e > -6 && day <= .5);
  if (day > .5 !== dayWas) { dayWas = day > .5; if (state === 2 && first) { speak(town); full = true; } }
}
const kv2 = () => free && free.home && free.t > .3;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/* smooth while it moves, sharp when it rests: a device that can't hold 60 pictures a second gets a smaller one while things move; one that has only been told to save power keeps its sharpness */
let slow = 0, sharp = 1, most = 1, saving = false, sized = '', fresh = 0;
function pace(now) {
  if (slow) { if (avg > slow * .88) { F.scale = sharp; saving = true; } else most = Math.min(most, sharp * .92); slow = 0; tuned = now; }
  else if (avg > (saving ? 50 : 20) && F.scale > .5) { slow = avg; sharp = F.scale; F.scale *= .8; tuned = now; }
  else if (avg < 17.6 && F.scale * 1.1 <= most && now - tuned > 1800 && now - busy > 300) { F.scale *= 1.1; tuned = now; }
}
/* 60 pictures a second are plenty on a 120 hertz screen, and 30 on a phone that nobody has touched for a while */
let sharper = null, busy = 0, moved = 0; ['pointermove', 'pointerdown', 'touchmove', 'keydown', 'scroll'].forEach((e) => addEventListener(e, () => { busy = performance.now(); if (e === 'scroll') { moved = busy; wake(); } }, { passive: true }));
/* on the way back up the first screen's button waits until the map's own button and towns are gone (u > START + .5 below), or the two lie on top of each other */
/* one nudge of the scroll brings the night; it takes its own time, and a little less when the visitor keeps scrolling */
let full = false, v = 0, aim = START, there = 0, stay = null, kindWas = kind();
const FAST = [[START, 1.9], [3.1, 1.9], [3.5, 1.5], [3.95, 1.1], [4.6, .8], [5.3, .62], [6.4, .8]], pacing = (t) => { let i = 0; while (i < FAST.length - 2 && t > FAST[i + 1][0]) i++; const a = FAST[i], b = FAST[i + 1]; return mix(a[1], b[1], clamp((t - a[0]) / (b[0] - a[0]), 0, 1)); };
const NUDGE = .035;
/* the ways on from the first screen and from the map */
const roll = (y) => scrollTo({ top: y, behavior: calm ? 'instant' : 'smooth' }), from0 = () => scrollY + sec.getBoundingClientRect().top;
/* one strip at the bottom of every screen says the way back and the way on, and does it when it is pressed */
const step = q('.jo-step'), upB = $('.up', step), dnB = $('.dn', step), swipes = matchMedia('(hover:none)').matches; let at4 = -2;
/* on to the next section that is really on the page: my listings, or the search on the longer page. A hidden section has no place to go to */
const shows = (c) => { const e = $(c); return e && e.offsetHeight > 40 ? e : null; }, below = () => { const h = shows('.tl:has(.tk)') || shows('.hm'), e = h || shows('.ask'); roll(e ? scrollY + e.getBoundingClientRect().top - roof() - (h ? 0 : 28) : from0() + sec.offsetHeight - roof()); };
const WAY = [
  [swipes ? 'Swipe up for more' : 'Scroll down for more', '', below],
  [swipes ? 'Swipe up to see homes for sale' : 'Scroll down to see homes for sale', '', () => roll(from0() + room.clientHeight * .62)],
  [html.classList.contains('six') || self.JPSIX || self === top ? 'Next: tools to try' : 'Next: ask me a question', 'Back to the start', below, () => roll(from0())]];
function signs(s) {
  const n = !html.classList.contains('jo-tall') || state > 2 ? 0 : (state === 2 && first ? aim < 3 : s < NUDGE) ? 1 : 2;
  if (n === at4) return; at4 = n; const [a, b] = WAY[n]; dnB.firstChild.textContent = a; upB.lastChild.innerHTML = b.replace(/^Back(.*)/, 'Back<b>$1</b>'); upB.hidden = !b;
}
const go4 = (i) => { hand.t = -1e4; const f = WAY[Math.max(0, at4)][i]; if (f) f(); };
dnB.addEventListener('click', () => go4(2)); upB.addEventListener('click', () => go4(3)); signs(0);
function fly(s, dt, now) {
  if (u > HOMES - .12) there = there || now; else if (u < 3) there = 0;
  let go = aim = stay !== null ? stay : s < NUDGE ? START : HOMES; if (free && go !== HOMES) { leave(1); go = aim = HOMES; } if (go > START && u === START && (dim < .2 || G3 && !F.seen)) return;
  const far = go - u, top = far < 0 ? 2.3 : pacing(u) * (1 + .9 * clamp((s - .35) / 1.2, 0, 1)), want = clamp(far * 4, -top, top);
  v += (want - v) * (1 - Math.exp(-dt * 8)); u += v * dt; if (Math.abs(far) < .002 && Math.abs(v) < .02 || u < START) { u = Math.max(go, START); v = 0; } else busy = now;
}
/* standing still. While the photo covers it nothing is drawn at all. Once the lights are there, the picture is drawn once at the screen's own sharpness and then left alone, which is kinder to the battery too. Its clock stops meanwhile, so nothing jumps when it moves again */
const FULL = small ? (apple ? 3900000 : 2300000) : 6200000; let settled = 0, crisp = 0, kept2 = null;
const covered = () => !F.opt.keep && u === START && v === 0;
function soften(now) { settled = 0; if (!crisp) return; F.t0 += (now - crisp) / 1000; crisp = 0; F.opt.pixels = kept2.p; F.opt.samples = kept2.s; F.scale = kept2.k; }
function sharpen(now, moves) {
  if (moves || F.opt.keep) { soften(now); return false; } if (crisp) return true; settled = settled || now; if (now - settled < 260) return false;
  kept2 = { p: F.opt.pixels, s: F.opt.samples, k: F.scale }; F.opt.pixels = Math.max(FULL, F.opt.pixels); F.opt.samples = Math.min(2, F.opt.samples); F.scale = 1; crisp = now; F.draw(now); return true;
}
/* the finger on the first screen, or the mouse on its button, is the visitor asking for the map: it starts then, not once the page has moved. Someone who does neither still costs no map load */
const soon = () => { if (G3 && F && state === 2 && !F.begun && html.classList.contains('jo-tall')) { F.start(); wake(); } };
room.addEventListener('touchstart', soon, { passive: true }); [ask, dnB].forEach((b) => b.addEventListener('pointerenter', soon));
function frame(now) {
  if (over3) { raf = 0; return; } raf = near ? requestAnimationFrame(frame) : 0; if (now - (was || 0) < (small && now - busy > 7000 ? 30 : 10)) return; const gap = now - (was || now), dt = Math.min(.1, gap / 1000); was = now;
  if (G3 && F && state === 2 && !F.begun && html.classList.contains('jo-tall') && -sec.getBoundingClientRect().top > 8) F.start();
  if (G3 && F && F.begun && !F.seen && state === 2) { F.draw(now); busy = now; }
  const s = state === 3 || !html.classList.contains('jo-tall') ? 0 : clamp(-sec.getBoundingClientRect().top / room.clientHeight, 0, 5), on = state === 2 && F.ready && first;
  if (on) fly(s, dt, now); signs(s); nightfall(s >= NUDGE || on && (stay > START || u > START + .5) ? 1 : 0, dt); if (on) { if (free && free.t < 1 || lit > 0 && lit < 1) busy = now; paint(now, dt, gap); }
  /* nothing left to move on the first screen: stop until the next touch */
  if (raf && !dim && s < NUDGE && (!on || covered() && aim === START)) { cancelAnimationFrame(raf); raf = 0; }
}
function paint(now, dt, gap) {
  const turning = tod !== todTo; if (turning) { const g = todTo - tod; tod = Math.abs(g) < .01 ? todTo : tod + clamp(g * (1 - Math.exp(-dt * 7)), -dt * 5, dt * 5); busy = now; if (tod === todTo) drawDial(); }
  const kk = kind(); if (kk !== kindWas) { kindWas = kk; plan(); }
  if (sharper && u > 3.8 && v === 0) sharper();
  if (u > 2.92) lit = Math.min(1, lit + dt / 1.5); else if (u < 2.88) lit = 0;
  if (free && (u < 3.4 || u > 4.3)) { if (free.home || !free.done) { free = null; close(); back = null; if (town >= 0) { town = -1; press(); speak(-1); near3(-1); } } }
  drift(dt, now); laid(now); if (F.tQ && F.qk < 1) F.qk = Math.min(1, F.qk + dt / .9); if (mine && !free && u > 2.9 && u < 5.4) streets(mine, P.S.see);
  set(u); if (G3 && last) { const y = skyline(), m = roof(), z = t9() && y < m * (steep ? 1.2 : 1); if (z !== steep) { steep = z; sec.classList.toggle('steep', z); } } const t = u, r = ease(5.22, 5.86, t), open = !!(mine && mine.price), g = t > 4.98 ? 'dark' : t > 4.36 ? 'clear' : day > .5 && kv2() ? 'dark' : day > .5 && veil < .5 && !steep ? 'sky' : 'clear'; if (sec.dataset.ground !== g) { sec.dataset.ground = g; bar(); }
  const rests = covered(), size = F.canvas.clientWidth + 'x' + F.canvas.clientHeight + 'x' + fresh, moves = turning || hand.on || hand.v[0] !== 0 || hand.v[1] !== 0 || G3 && now - hand.t < 900 || F.busy || F.fading || u !== aim || v !== 0 || !!(free && free.t < 1) || lit > 0 && lit < 1 || !!(F.tQ && F.qk < 1) || !!put || !!JOH.held || size !== sized; sized = size;
  { const o = r >= 1 && open ? 0 : 1, c = q('.jo-credit'); if (c.dataset.o !== '' + o) { c.dataset.o = o; see01(c, o); } } /* no credit where no map shows */
  if (rests) { soften(now); F.t0 = now / 1000; } else if (r >= 1 && open) soften(now); else if (!sharpen(now, moves)) F.draw(now);
  if (!crisp && !rests && gap && gap < 200) { avg = avg * .94 + gap * .06; tuned = tuned || now + 2500; if (now - tuned > 1500 && !JOH.held) pace(now); }
  const L = ease(3.30, 3.58, t) * (1 - ease(4.2, 4.5, t)) * (G3 && !F.seen ? 0 : 1), inn = !card.hidden, S = early && t < 3.7 ? 1 : L * (inn && small ? 0 : 1), T = L * ease(.5, .8, lit) * (free && (free.home || free.house) ? 0 : 1); see01(lights, S); see01(sky, L * (inn ? 0 : 1)); see01(q('.jo-hour'), L * (inn ? 0 : 1)); { const h2 = G3 && touch && !!live() && !(free && free.home); if (h2 !== sec.classList.contains('hands')) sec.classList.toggle('hands', h2); } see01(pad2, L * (inn ? 0 : 1)); { const m = pad2.children[1], full2 = !(free && !free.home) || last[2] >= TOP() - .03; if (m.disabled !== full2) m.disabled = full2; } if (L > .9 && !hintAt) hintAt = now; if (L < .5 && !seek.hidden) shutSeek(true); if (again && L > .9 && lit > .99 && !F.busy && live()) { const v = again; again = null; tried = true; if (!seek.firstChild) buildSeek(); want = v; draw3(); everyHome().then(() => { draw3(); answer(); }).catch(() => { want = blank(); draw3(); }); } if (G3 && !small && !tried && !coming && !ALL && L > .9 && lit > .99 && hintAt && now - hintAt > 2500 && !F.busy) { tried = true; everyHome().catch(() => 0); } see01(hint, L * (inn || !seek.hidden || hintAt && now - hintAt > (phone() ? 4500 : 7000) ? 0 : 1)); see01(tagBox, T); if (T < .5) see01(spot, 0); see01(shade, (early && t < 3.7 ? 1 : L) * .9); if (early && t > 3.7) { early = false; sec.classList.remove('early'); } if (!(free && (free.t < 1 || free.house))) label(T); if (T > .9) ping(now);
  if (JOH.tick) JOH.tick();
  if (early) full = true; else if (t < 2.9) full = false; if (DAY) { const N = +num.dataset.n, s = Math.round(N * (town < 0 && !full ? ease(0, .92, lit) : 1)).toLocaleString('en-US'); if (s !== told) { told = s; num.textContent = s; } }
  /* the light becomes a window, the window becomes the room */
  if (open && t > 5.0) { const W = F.cw, H = F.ch, p = F.where(mine.e * 1000, mine.n * 1000, mine.g * 1000, .012) || { x: W / 2, y: H / 2 }, R = Math.hypot(Math.max(p.x, W - p.x), Math.max(p.y, H - p.y)) + 4, s = home.style; if (r < 1) { s.setProperty('--x', p.x.toFixed(1) + 'px'); s.setProperty('--y', p.y.toFixed(1) + 'px'); } s.setProperty('--r', (r < 1 ? R * r * r : R * 1.6).toFixed(1) + 'px'); s.setProperty('--f', (1 - ease(5.36, 5.62, t)).toFixed(3)); s.setProperty('--g', (ease(5.20, 5.34, t) * (1 - ease(5.62, 5.86, t))).toFixed(3)); see01(home, 1); inside(t, W, H); } else see01(home, 0);
}
/* how far across the address and the brokerage reach, so the photo stays clear of them */
let besideW = 0, besideX = 0;
function beside(W) { if (besideW !== W) { besideW = W; besideX = q('.jo-facts').getBoundingClientRect().right - room.getBoundingClientRect().left + 24; } return besideX; }
/* once inside, the photo settles into a frame of its own shape, so nothing in it is cut off (MLS photos carry labels such as "Digitally Altered" in a corner) */
function inside(t, W, H) { const im = pic.firstElementChild, ar = im && im.naturalWidth ? im.naturalWidth / im.naturalHeight : 1.5, e = ease(5.90, 6.34, t), top = roof(), fw = H > W * .8 ? W : Math.min(W * .74, (H - top) * ar, W - beside(W)), fh = fw / ar, s = im && im.style, m = (a, b) => mix(a, b, e).toFixed(1) + 'px'; if (!s) return; s.setProperty('left', m(0, W - fw)); s.setProperty('top', m(0, top)); s.setProperty('width', m(W, fw), 'important'); s.setProperty('height', m(H, fh), 'important'); s.scale = (1.16 - .16 * ease(5.2, 6.3, t)).toFixed(4); home.style.setProperty('--pt', (top + fh).toFixed(0) + 'px'); home.style.setProperty('--in', ease(6.0, 6.36, t).toFixed(3)); }
const wake = () => { if (!raf && near && !over3) { was = 0; raf = requestAnimationFrame(frame); } };
/* the button in the first view: down to the homes */
ask.addEventListener('click', (e) => { if (!html.classList.contains('jo-tall') || state > 2) return; e.preventDefault(); scrollTo({ top: scrollY + sec.getBoundingClientRect().top + room.clientHeight * .62, behavior: calm ? 'instant' : 'smooth' }); });

/* on a phone the picture gives its memory back once the visitor is well into the page, and is there again when they return */
let away = 0;
/* Google's map isn't thrown away: a new one would count as another map load. It is pointed at the empty sky, so the engine lets go of the streets and houses the usual way, and the picture shrinks. The next look brings them back with the same session */
function doze() {
  const me = F, t = F.tiles, L = t && t.lruCache, k = F.c3, p = F.opt.pixels, s = F.scale; soften(performance.now()); F.opt.pixels = 40000; F.scale = 1; F.resize(); F.opt.pixels = p; F.scale = s; fresh++; if (!L || !k) return;
  const a = L.minBytesSize, b = L.maxBytesSize; L.minBytesSize = 4e7; L.maxBytesSize = 6e7; let n = 0; const w = setInterval(() => { if (F !== me || near || ++n > 14) { clearInterval(w); L.minBytesSize = a; L.maxBytesSize = b; return; } k.matrixWorld.makeRotationX(Math.PI).setPosition(0, 0, 2e5); k.matrixWorldInverse.copy(k.matrixWorld).invert(); t.update(); }, 100);
}
function park() { if (state !== 2 || near) return; if (G3) { doze(); return; } const c = q('.jo-view'), n = c.cloneNode(false); state = 4; F.kill(); F = null; n.style.opacity = ''; c.replaceWith(n); }
/* a phone keeps the homepage at its own size, and goes back to it if it was blown up. (A tag of its own: jp.js looks after the site's) */
const lens2 = touch ? document.createElement('meta') : null; if (lens2) lens2.name = 'Viewport';
function hold(on) { if (!lens2 || !G3) return; html.classList.toggle('jo-hold', on); const c = 'width=device-width, initial-scale=1' + (on ? ', minimum-scale=1, maximum-scale=1' : ', maximum-scale=5'); if (lens2.content !== c) lens2.content = c; if (!lens2.isConnected) document.head.append(lens2); }
new IntersectionObserver((l) => { if (over3) return; const n = l[l.length - 1]; near = n.isIntersecting; hold(true); clearTimeout(away); if (!near && n.boundingClientRect.bottom <= 90 && state === 2) { if (free) { free = null; close(); } u = HOMES; v = 0; dim = 1; lit = 1; there = 1; } if (near) { if (state === 4) restart(); wake(); } else if (small) away = setTimeout(park, 20000); }, { rootMargin: '-73px 0px 0px 0px' }).observe(sec);
async function restart() { state = 1; try { if (!G3 && !window.CentralOregonFlight) throw 0; first = 0; group = null; around = ''; put = null; tags = []; kept.forEach((l) => l.forEach((h) => { h.i = undefined; if (h.b) { h.b.remove(); h.b = null; } })); taken.clear(); await begin(); } catch (e) { flat(); } }
/* phones may drop the picture while another app is open; it is drawn again when the visitor comes back */
document.addEventListener('visibilitychange', () => { if (!document.hidden && state === 2) { fresh++; wake(); } if (!document.hidden && state === 5) { const c = q('.jo-view'), n = c.cloneNode(false); n.style.opacity = ''; c.replaceWith(n); F = null; restart(); } });
/* ---------- a visitor's own house (myhome.js, at /#my-house) ---------- */
/* The map somebody already has open does the flying, so a house costs nothing extra at Google. down: close over the roof. round: back out and around, until the homes for sale nearby are in the picture; from there on the hand has the map again. y is where the house sits on the screen, 0 to 1 */
JOH = self.JOH = {
  ready: () => near && !!live() && (!G3 || F.seen), flat: () => state === 3, map: () => { const y = scrollY - from0(), H = room.clientHeight; if (y + 1 < H * .5 || y > sec.offsetHeight - H + 8) scrollTo({ top: from0() + room.clientHeight * .62, behavior: 'instant' }); },
  place: (la, lo) => { const p = utm(la, lo); return place({ e: p[0], n: p[1] }); }, inside: (h) => inside3(h), homes: () => everyHome().then(() => ALL), look, busy: () => !!F.busy, going: () => !!(free && free.house && (free.t < 1 || free.wait)),
  /* is this very address on the market (active or pending) right now? */
  listed: (la, lo, num) => (la = +la, lo = +lo, 1) && fetch('/api-site/search/realTimeListings?' + new URLSearchParams({ siteId: 190557, listingSource: 'all listings', uiConfig: '{}', timezone: 'GMT-0800', excludeMlsOrg: true, page: 1, pageSize: 40, mapSearch: true, rect: [la + .0012, lo - .0016, la - .0012, lo + .0016].map((v) => v.toFixed(5)).join(), condition: JSON.stringify({ ...COND, listingstatus: ['Active', 'Pending'] }) })).then((r) => r.json()).then((j) => ((j.listings && j.listings.length ? j.listings : j.house) || []).some((x) => parseInt(x.address, 10) === num && Math.hypot((x.latitude - la) * 111000, (x.longitude - lo) * 80000) < 90)),
  daylight: () => { if (!bright(todTo)) hour(MORNING); }, where: (h) => F && F.where(h.e * 1000, h.n * 1000, h.g * 1000, UP), size: () => [F.cw, F.ch], roof,
  down(h, y, then) { close(); town = -1; press(); tags.forEach((t) => { t.on = false; t.b.style.display = 'none'; }); tags = []; group = 'house'; const a = last.slice(), o = F.off || [0, 0]; a[3] += o[0]; a[4] += o[1]; hand.still = 1; const D = Math.hypot(h.e - a[0], h.n - a[1]), end = small ? [.27, .24] : [.36, .25]; free = { house: h, a, t: 0, d: clamp(2.8 + Math.log2(1 + D) * .62, 3, 6), way: (s) => toward(a, h, s, end, y), then, wait: true }; busy = performance.now(); wake(); },
  round(h, y, then) {
    if (!free || !free.house) return; const a = last.slice(), de = a[0] - h.e, dn = a[1] - h.n, D0 = Math.hypot(de, dn), U0 = a[2] - h.g, z0 = Math.atan2(de, dn), D1 = small ? 1.25 : 1.55, U1 = small ? .78 : .66, by = Math.atan(2 * (y - F.hor) * Math.tan(F.fv / 2)) / RAD;
    free = { house: h, a, t: 0, d: 5.2, wait: true, way: (s) => { const D = D0 * Math.pow(D1 / D0, s), U = U0 * Math.pow(U1 / U0, s), z = z0 + 62 * RAD * s, e = h.e + Math.sin(z) * D, n = h.n + Math.cos(z) * D; return [e, n, Math.max(h.g + U, F.ground(e - E0, N1 - n) + LOW), z / RAD + 180, -Math.atan(U * VX / D) / RAD + by]; }, then: () => { if (free && free.house) { free.wait = false; take(); } then(); } }; busy = performance.now(); wake();
  },
  /* a day from one home (day.js): along a road, the camera behind and above, higher the longer the drive; then a slow turn over the stop */
  hour: (h) => { if (h < 0) { if (q('.jo-now')) q('.jo-now').click(); } else hour(h); }, now: () => hourNow(), sunset: SET, spot: (la, lo) => { const p = utm(la, lo); return place({ e: p[0], n: p[1] }); }, along: () => free && free.house ? free.seen ? free.seen(free.t) : ease(0, 1, free.t) : 1,
  /* from one place to the next: up, across and down again, at a speed that looks the same all the way. High up there is little to fetch, so nothing has to pop in */
  /* the camera never comes to rest on the way (December 26, 2026): it is still going round the last stop when it sets off and already going round the next when it gets there. Somebody who taps ahead in mid-air is carried on by the speed they had */
  trail(from, h, y, then, wide = 1) {
    const f0 = free, cut = f0 && f0.trip && f0.t < 1 && f0.v ? f0.v : null, w0 = cut ? 0 : JOH.spin || 0; close(); town = -1; group = 'house'; hand.still = 1; const de = h.e - from.e, dn = h.n - from.n, L = Math.max(.02, Math.hypot(de, dn)), a = last.slice(), dx = from.e - a[0], dy = from.n - a[1], D0 = Math.max(.05, Math.hypot(dx, dy)), z0 = Math.atan2(dx, dy) / RAD, U0 = Math.max(.05, a[2] - from.g), D1 = (small ? 1.05 : 1.25) * wide, U1 = (small ? .52 : .47) * wide, Dm = Math.max(D0, D1, .9 + L * .52), Um = Math.max(U0, U1, .55 + L * .3), by = Math.atan(2 * (y - F.hor) * Math.tan(F.fv / 2)) / RAD, off0 = a[4] - (-Math.atan(U0 * VX / D0) / RAD + by), yaw = turn(z0, a[3]), dir = turn(z0, Math.atan2(de, dn) / RAD), /* a little from the side, so the arc is seen as an arc */ dur = clamp(3.4 + Math.log2(1 + L) * .8, 3.4, 7.6), most = dur * 8, swing = clamp(dir - Math.sign(dir || 1) * 38 * ease(.3, 4, L), -most, most);
    const bump = (s) => Math.sin(Math.PI * s) ** 1.4, grow = (p, q, m, s) => { const b = Math.exp(mix(Math.log(p), Math.log(q), s)); return b * Math.pow(m / Math.sqrt(p * q), bump(s)); }, N = 160, go = [0]; for (let i = 1; i <= N; i++) go.push(go[i - 1] + grow(D0, D1, Dm, (i - .5) / N)); const along = (s) => { const x = clamp(s, 0, 1) * N, i = Math.min(N - 1, Math.floor(x)); return mix(go[i], go[i + 1], x - i) / go[N]; };
    const lift = clamp(L * .2, .05, 7), M = 72, pts = Array.from({ length: M + 1 }, (_, i) => { const t = i / M; return [mix(from.e, h.e, t) - E0, mix(from.g, h.g, t) + .014 + lift * 4 * t * (1 - t), N1 - mix(from.n, h.n, t)]; }); if (F.route) F.route(pts); if (F.dp) F.dp.visible = false; /* the homes for sale would only be in the way */
    const w1 = 6 * (Math.sign(swing) || 1), A = 1.3, spin = (T) => { const x = Math.min(T, A), y2 = Math.max(0, T - dur + A); return w0 * (x - x * x / (2 * A)) + w1 * y2 * y2 / (2 * A); };
    const way = (t) => { const s = ease(0, 1, t), T = t * dur, q = along(s), r = ease(0, .9, s), on = cut ? .45 * (1 - Math.exp(-T / .45)) * (1 - ease(0, .6, t)) : 0, z = z0 + swing * r + spin(T), D = grow(D0, D1, Dm, s), U = grow(U0, U1, Um, s), g = mix(from.g, h.g, q), e = mix(from.e, h.e, q) - Math.sin(z * RAD) * D, n = mix(from.n, h.n, q) - Math.cos(z * RAD) * D, up = Math.max(g + U, F.ground(e - E0, N1 - n) + LOW + .1), k = 1 - ease(0, .4, s); return [e + (on && cut[0] * on), n + (on && cut[1] * on), up + (on && cut[2] * on), z + yaw * k, -Math.atan((up - g) * VX / D) / RAD + by + off0 * k]; };
    free = { house: h, a, t: 0, d: dur, trip: true, raw: true, seen: (t) => along(ease(0, 1, t)), rate: 1, late: 0, wait: true, way: (t) => { if (F.head) F.head(along(ease(0, 1, t))); return way(t); }, then: () => { JOH.spin = w1; if (F.ahead) F.ahead(null); then(); } }; if (F.ahead) F.ahead(eng(way(1))); busy = performance.now(); wake(); return L;
  },
  /* while a day is being flown the picture keeps one size: changing it costs a visible hitch */
  steady(on) { if (on === !!JOH.held) return; JOH.held = on; JOH.stop = false; JOH.spin = 0; if (F && F.dp) F.dp.visible = !on; const t = F && F.tiles; if (on) { soften(performance.now()); if (small) F.scale = Math.min(F.scale, .85); if (t) { JOH.err = t.errorTarget; t.errorTarget *= 1.25; if (F.fades) F.fades.fadeDuration = 480; } } else { tuned = performance.now(); if (t && JOH.err) t.errorTarget = JOH.err; if (F && F.fades) F.fades.fadeDuration = 260; if (F && F.route) { F.route(null); F.ahead(null); } } },
  /* on round the stop at the same pace, a little closer; the last time it comes to rest */
  linger(h, y, sec2, then, end) {
    if (!last) return; const a = last.slice(), dx = h.e - a[0], dy = h.n - a[1], D = Math.max(.05, Math.hypot(dx, dy)), z = Math.atan2(dx, dy), U = a[2] - h.g, by = a[4] + Math.atan(U * VX / D) / RAD, w = JOH.spin || 6; free = { house: h, a, t: 0, d: sec2, raw: true, seen: (t) => t, wait: true, way: (t) => { const T = t * sec2, g = end ? w * (T - T * T / (2 * sec2)) : w * T, v = z + g * RAD, k = 1 - .06 * ease(0, 1, t), e = h.e - Math.sin(v) * D * k, n = h.n - Math.cos(v) * D * k; return [e, n, Math.max(h.g + U, F.ground(e - E0, N1 - n) + LOW), a[3] + g, -Math.atan(U * VX / (D * k)) / RAD + by]; }, then: () => { JOH.spin = end ? 0 : w; then(); } }; busy = performance.now(); wake();
  },
  rest: () => { if (free && free.house) { free.wait = false; take(); } },
  near: (h) => near3('h' + h.e.toFixed(3) + ',' + h.n.toFixed(3), [h.e, h.n]),
  off() { JOH.stop = false; JOH.steady(false); JOH.panel = JOH.house = JOH.tick = null; if (free) leave(true); wake(); }
};

if (!able()) flat();
else { const start = () => setTimeout(begin, 60); if (RET && html.classList.contains('jo-tall')) { /* straight to the map: the browser's own scroll place is worth nothing before the map has its height */ const y0 = () => scrollTo({ top: scrollY + sec.getBoundingClientRect().top + room.clientHeight * .62, behavior: 'instant' }), auto = history.scrollRestoration; history.scrollRestoration = 'manual'; y0(); addEventListener('load', () => { if (sec.getBoundingClientRect().top > -8) y0(); setTimeout(() => { history.scrollRestoration = auto; }, 1500); }); }
  if (document.readyState === 'complete' || !small || RET) start(); else { let on = 0; const go = () => { if (!on) { on = 1; start(); } }; addEventListener('load', go); addEventListener('touchstart', go, { passive: true, once: true }); setTimeout(go, 2500); } }

/* hidden test page only: a place for James to paste the map key. It stays in his own browser */
if (location.pathname.startsWith('/test-page') && !KEY) { const f = document.createElement('form'); f.style.cssText = 'position:fixed;z-index:9999;left:50%;top:120px;transform:translateX(-50%);width:min(440px,90vw);box-sizing:border-box;padding:24px;background:#fff;color:#0e0e0e;font:500 16px/24px sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.5)'; f.innerHTML = '<label for="jp-key" style="display:block;margin-bottom:12px">Paste the Google map key here, then press Show the map.</label><input id="jp-key" type="password" autocomplete="off" style="width:100%;height:46px;box-sizing:border-box;padding:0 12px;border:2px solid #0e0e0e;background:#fff;color:#0e0e0e;font-size:16px"><button style="margin-top:12px;width:100%;height:48px;border:0;background:#C8102E;color:#fff;font:600 16px sans-serif">Show the map</button>'; f.addEventListener('submit', (e) => { e.preventDefault(); const v = f.querySelector('input').value.trim(); if (/^AIza[\w-]{30,}$/.test(v)) { localStorage.setItem('jp_map_key', v); location.reload(); } else f.querySelector('label').textContent = 'That does not look like a map key. It starts with AIza. Try copying it again.'; }); document.body.append(f); }
