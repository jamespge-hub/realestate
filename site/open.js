/* jamespagerealtor.com homepage opening: above the clouds, down through them, every home for sale as a light, then through a window into one of them. Loaded by jp.js when the page has a .jo block. */
import { $, $$, calm, BASE, scan, bring, spare } from './jp.js';
self.JOK = 1;
const sec = $('.jo'), q = (s) => $(s, sec), room = q('.jo-room'), net = navigator.connection || {}, mm = (s) => matchMedia(s);
const small = mm('(max-width:820px)').matches, touch = mm('(hover:none)').matches, thin = net.saveData || /2g|3g/.test(net.effectiveType || '') || (navigator.deviceMemory && navigator.deviceMemory < 3);
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
const RAD = Math.PI / 180, E0 = 573, N1 = 4967, VX = 1.9, END = 6.4, CUT = 2.74;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); };
const see01 = (el, o) => { const s = el.style; s.opacity = o; s.visibility = o < .02 ? 'hidden' : 'visible'; };

/* the three framings, all as wide as the screen, with sky and clouds to spare above and below: the still picture and the row of its horizon, the camera, the letters and the look over the valley. Places in UTM km, heights in km, angles in degrees */
const SHOT = {
  w: { say: 'Central Oregon', w: 2400, h: 2530, hz: 1215, f: 2861, cam: [585.8, 4897, 3.42, 119.3, -1], word: { e: 630.01, n: 4872.18, h: 2.30, em: 6.1, face: 119.3 }, see: [641, 4869, 2.5, 331, -7], in: [.42, .25], at: [.60, .30] },
  m: { say: 'Central\nOregon', w: 1300, h: 2020, hz: 890, f: 1905, cam: [585.8, 4897, 3.42, 134.0, -1], word: { e: 622.29, n: 4861.80, h: 2.30, em: 9.6, face: 134.0 }, see: [642.6, 4866.2, 2.9, 331.5, -8], in: [.46, .27], at: [.62, .33] },
  t: { say: 'Central\nOregon', w: 900, h: 2200, hz: 810, f: 1802, cam: [585.8, 4897, 3.42, 131.0, -1], word: { e: 624.09, n: 4863.77, h: 2.30, em: 7.1, face: 131.0 }, see: [646, 4860.5, 3.5, 332, -10], in: [.46, .29], at: [.60, .36] }
};
const kind = () => self.JO_KIND || (mm('(max-width:600px) and (orientation:portrait),(max-aspect-ratio:13/20)').matches ? 't' : mm('(max-aspect-ratio:19/20)').matches ? 'm' : 'w');
/* a smooth line through [time, ...values] */
const track = (K) => {
  const n = K.length, M = K.map((k, i) => { if (!i || i === n - 1) return k.map(() => 0); const a = K[i - 1], b = K[i + 1]; return k.map((v, j) => (b[j] - a[j]) / (b[0] - a[0])); });
  return (t) => { let i = 0; while (i < n - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], s = clamp((t - a[0]) / h, 0, 1), s2 = s * s, s3 = s2 * s; return a.slice(1).map((v, j) => { const k = j + 1; return (2 * s3 - 3 * s2 + 1) * v + (s3 - 2 * s2 + s) * h * M[i][k] + (3 * s2 - 2 * s3) * b[k] + (s3 - s2) * h * M[i + 1][k]; }); };
};
const turn = (a, b) => ((b - a + 540) % 360 + 360) % 360 - 180;
/* latitude and longitude to the map's own metres, and back */
function utm(la, lo) { const a = 6378137, f = 1 / 298.257223563, k = .9996, e = f * (2 - f), ep = e / (1 - e), p = la * RAD, l = (lo + 123) * RAD, n = a / Math.sqrt(1 - e * Math.sin(p) ** 2), t = Math.tan(p) ** 2, c = ep * Math.cos(p) ** 2, A = l * Math.cos(p), m = a * ((1 - e / 4 - 3 * e * e / 64 - 5 * e ** 3 / 256) * p - (3 * e / 8 + 3 * e * e / 32 + 45 * e ** 3 / 1024) * Math.sin(2 * p) + (15 * e * e / 256 + 45 * e ** 3 / 1024) * Math.sin(4 * p) - 35 * e ** 3 / 3072 * Math.sin(6 * p)); return [(k * n * (A + (1 - t + c) * A ** 3 / 6) + 500000) / 1000, k * (m + n * Math.tan(p) * (A * A / 2 + (5 - t + 9 * c + 4 * c * c) * A ** 4 / 24)) / 1000]; }
function geo(e, n) { let la = 44, lo = -121.3; for (let i = 0; i < 5; i++) { const p = utm(la, lo); la += (n - p[1]) / 111.1; lo += (e - p[0]) / (111.3 * Math.cos(la * RAD)); } return [la, lo]; }

/* ---------- homes ---------- */
const COND = { location: { county: ['Deschutes, OR', 'Crook, OR', 'Jefferson, OR'] }, listingstatus: ['Active'], propertytype: ['Single Family Home', 'Condo', 'Townhouse', 'Mobile Home', 'Manufactured Home', 'Multi-Family'] };
const money = (n) => '$' + Math.round(n).toLocaleString('en-US'), some = (n, w) => n > 0 ? (+n).toLocaleString('en-US') + '\u00a0' + w + (+n === 1 || w !== 'bed' && w !== 'bath' ? '' : 's') : '';
const plain = (s) => s.replace(/\b(AVE|DR|LOOP|ST|RD|CT|LN|PL|WAY|BLVD|CIR|HWY|TRL|PKWY|TER|PT|RDG|VW)\b/g, (w) => w[0] + w.slice(1).toLowerCase());
const find = (more, cond) => fetch('/api-site/search/realTimeListings?' + new URLSearchParams({ siteId: 190557, listingSource: 'all listings', uiConfig: '{}', timezone: 'GMT-0800', excludeMlsOrg: true, page: 1, pageSize: 20, condition: JSON.stringify(cond || COND), ...more })).then((r) => r.json()).then((j) => (j.listings && j.listings.length ? j.listings : j.house) || []).then((l) => l.filter((x) => x.listingStatus === 'Active' && x.price > 0 && +x.latitude && x.previewPicture && x.detailUrl).map((x) => { const p = utm(+x.latitude, +x.longitude); return { id: x.id, price: money(x.price), addr: plain(x.address || ''), by: x.listingProvided || '', facts: [some(x.bedrooms, 'bed'), some(x.bathrooms, 'bath'), some(x.sqft, 'sq\u00a0ft')].filter(Boolean).join(', '), url: x.detailUrl, pic: x.previewPicture, e: p[0], n: p[1] }; }));
const photo = (h, w) => { const i = new Image(); i.alt = 'Photo of ' + h.addr; i.decoding = 'async'; i.src = h.pic.replace('/original_', '/w' + w + '_original_'); i.onerror = () => { i.onerror = null; i.src = h.pic; }; return i; };
const logo = () => { const l = $('.md-house .house-mls-logo'); if (!l) return ''; const c = l.cloneNode(); c.removeAttribute('class'); c.style.cssText = 'display:block;height:40px;width:auto;box-sizing:border-box;margin:16px 0 0;padding:5px 9px;background:#fff'; return c; };

/* Bend, Redmond and Sisters first, then by population */
const TOWN = [['bend', 'Bend', [635.2, 4879.7, 265], '163106445/bend'], ['redmond', 'Redmond', [645.7, 4903.8, 250], '163106446/redmond'], ['sisters', 'Sisters', [615.7, 4905.2, 221], '163106448/sisters'], ['prineville', 'Prineville', [672.7, 4907.5, 253], '163106447/prineville'], ['madras', 'Madras', [648.4, 4943.9, 267], '163424392/madras'], ['lapine', 'La Pine', [620.6, 4836.6, 336], '163106449/la-pine'], ['sunriver', 'Sunriver', [625.5, 4859.3, 301], '163106451/sunriver']];
const BOX = [['madras', 644561, 4937940, 12], ['prineville', 668741, 4901863, 12], ['redmond', 641035, 4897872, 13], ['sisters', 611847, 4901518, 11], ['bend', 629038, 4872417, 15], ['sunriver', 620185, 4851786, 13], ['lapine', 613135, 4831054, 13]];
/* a computer or phone without a real graphics chip keeps the still picture */
let can; const able = () => can === undefined ? (can = capable()) : can;
function capable() { if (thin || calm || !self.WebGL2RenderingContext) return false; if (self.JO_OPT) return true; const g = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (!g) return false; const r = g.getExtension('WEBGL_debug_renderer_info'), x = g.getExtension('WEBGL_lose_context'), soft = r && /swiftshader|llvmpipe|software|basic render/i.test(g.getParameter(r.UNMASKED_RENDERER_WEBGL)); if (x) x.loseContext(); return !soft; }
/* the map's files. They start coming right away; the page block may have asked for them already */
const GEO = BASE + 'home/geo/', S0 = small ? 's/' : '', FILES = { height: GEO + 'height.webp', maps: GEO + S0 + 'maps.avif', region: GEO + S0 + 'region.avif', night: GEO + 'night.json', water: GEO + 'water.webp', crest: GEO + 'crest.webp', moon: GEO + 'moon.webp', fine: GEO + S0 + 'sis.avif' };
let warmed = false;
function warm() { if (warmed || thin || calm || !self.WebGL2RenderingContext) return; warmed = true; const K = self.JPF = self.JPF || {}; Object.values(FILES).forEach((f) => { if (!K[f]) { K[f] = fetch(f, { priority: 'low' }); K[f].catch(() => 0); } }); ['flight.js', 'skies.js'].forEach((f) => { const l = document.createElement('link'); l.rel = 'modulepreload'; l.href = BASE + f; document.head.append(l); }); }
if (able()) warm();
let DAY, LIT = [], mine = null;
const ask = q('.jo-fly');
/* today's count of homes for sale, by town and by 400 metre square: one light for each */
const today = fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/lights.json').then((r) => r.json()).then((d) => {
  if (!(d.homes > 500) || Date.now() - new Date(d.checked + 'T12:00:00') > 6 * 864e5) return; DAY = d; ask.textContent = 'See ' + d.homes.toLocaleString('en-US') + ' homes for sale'; let s = 11; const r = () => { s = s * 16807 % 2147483647; return s / 2147483647; }, k = d.cell / 1000;
  for (let i = 0; i < d.cells.length; i += 3) for (let c = 0; c < d.cells[i + 2]; c++) LIT.push([(d.cells[i] + .08 + r() * .84) * k, (d.cells[i + 1] + .08 + r() * .84) * k, d.cells[i], d.cells[i + 1], c]);
}).catch(() => 0);

/* ---------- the words over the picture ---------- */
const text = q('.jo-text'), dial = q('.jo-time'), shade = q('.jo-shade'), lights = q('.jo-lights'), num = q('.jo-count'), says = q('#jo-n'), tip = q('.jo-tip'), nav = q('.jo-nav'), tagBox = q('.jo-tags'), card = q('.jo-card'), home = q('.jo-home'), pic = q('.jo-photo'), spot = q('.jo-spot'), tap = touch ? 'Tap' : 'Click';
let F, P, state = 0, u = 0, d = 0, held = false, dawn = 0, extra = 0, raf = 0, near = true, was = 0, lit = 0, free = null, town = -1, hot = -1, told = '', avg = 17, tuned = 0, first = 0, light = null;
/* on an upright phone the picture hangs from the words, so their real height has to be known. The live picture then stands exactly where the photo does */
const first1 = q('.jo-still'), rise = () => first1.getBoundingClientRect().top - room.getBoundingClientRect().top;
function words() { if (kind() !== 't') return; const h = text.firstElementChild.getBoundingClientRect().height; if (h > 80) { sec.style.setProperty('--words', h.toFixed(1) + 'px'); if (F) F.lay = ''; } }
/* some visitors get Lofty's cookie notice above the call bar. Whatever has to be tapped stands clear of it until it is answered */
let ck = 0; function notice() { const e = document.querySelector('.cookie-authority'), b = e && e.getBoundingClientRect(), H = innerHeight, h = b && innerWidth < 1180 && H >= 640 && b.height > 30 && b.height < H * .45 && b.top > H * .4 && b.top < H ? Math.max(0, Math.round(H - b.top - 58)) : 0; if (h !== ck) { ck = h; sec.style.setProperty('--ck', h + 'px'); sec.classList.toggle('ck', h > 0); words(); } }
setInterval(() => { if (near && !document.hidden) notice(); }, 700);
words(); if (document.fonts) document.fonts.ready.then(words); addEventListener('resize', words);
q('.jo-find').addEventListener('click', (e) => { const i = $('#askI'), a = $('.ask'); if (!i || !a) return; e.preventDefault(); scrollTo({ top: a.getBoundingClientRect().top + scrollY - roof(), behavior: 'instant' }); i.focus({ preventScroll: true }); });
see01(lights, 0); see01(tagBox, 0); see01(home, 0);
const setD = (v) => { d = clamp(v, 0, 1); sec.style.setProperty('--d', d.toFixed(3)); shine(); if (document.activeElement !== dial || !held) dial.value = Math.round(d * 100); };
dial.addEventListener('input', () => { held = true; d = dial.value / 100; sec.style.setProperty('--d', d.toFixed(3)); if (state === 3 || !F) dawnStill(true); shine(); });
/* the sunrise in photos, laid over the first one. A phone held upright gets three more in between, each as sharp as its screen, so the light really climbs; other screens get the one at the end, for when the live picture isn't there */
const layers = [], five = () => kind() === 't' && !thin && !calm; let risen = false, ready5 = false; sec.style.setProperty('--d', '0');
function layer(name, at, slow) {
  const p = $('picture', q('.jo-stage')).cloneNode(true), i = $('img', p), l = { p, i, at, ok: false }; $$('source', p).forEach((s, n) => { if (at < 1 && n) s.remove(); else s.srcset = s.srcset.replace(/\/on-/g, '/' + name + '-'); });
  i.className = 'jo-still jo-dawn' + (at < 1 ? ' jo-mid' : '') + (slow ? '' : ' set'); i.removeAttribute('fetchpriority'); i.style.opacity = 0; if (at < 1) i.removeAttribute('srcset'); else i.srcset = i.srcset.replace(/\/on-/g, '/' + name + '-'); i.src = at < 1 ? 'data:image/gif;base64,R0lGODlhAQABAAAAACw=' : i.src.replace('/on-', '/' + name + '-'); layers.push(l); layers.sort((a, b) => a.at - b.at); q('.jo-view').before(...layers.map((x) => x.p));
  return new Promise((ok) => { const done = () => (i.decode ? i.decode() : Promise.resolve()).catch(() => 0).then(() => { l.ok = i.naturalWidth > 1; requestAnimationFrame(() => { shine(); ok(l); }); }); if (i.complete && i.naturalWidth) done(); else { i.onload = done; i.addEventListener('error', () => { if (i.dataset.again) ok(l); retry(i); }); } });
}
function shine() { let from = 0; const up = kind() === 't'; layers.forEach((l) => { if (!l.ok || (l.at < 1 && !up)) return; l.i.style.opacity = clamp((d - from) / (l.at - from), 0, 1).toFixed(3); from = l.at; }); }
function dawnStill(now) { const l = layers.find((x) => x.at === 1); if (!l) layer('od', 1, !now && !calm); else if (now) l.i.classList.add('set'); else if (!calm) { l.i.classList.remove('set'); shine(); } }
/* the search in the first view hands its words to the one that already answers them further down */
q('.jo-ask').addEventListener('submit', (e) => { const f = $('#askF'), i = $('#askI'), v = q('#jo-q').value.trim(); if (!f || !i) return; e.preventDefault(); if (!v) { q('#jo-q').focus(); return; } i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); f.requestSubmit(); $('.ask').scrollIntoView({ block: 'start' }); });
const retry = (t) => { if (t.dataset.again || !/jsdelivr/.test(t.currentSrc || t.src)) return; t.dataset.again = 1; [t, ...$$('source', t.parentNode)].forEach((s) => { if (s.srcset) s.srcset = s.srcset.split(', ').map(spare).join(', '); }); t.src = spare(t.src); };
$$('.jo-still', sec).forEach((t) => { t.addEventListener('error', () => retry(t)); if (t.complete && !t.naturalWidth) retry(t); });

function speak(k) {
  if (!DAY) { num.textContent = ''; says.textContent = 'Central Oregon at night'; tip.textContent = ''; return; }
  const on = new Date(DAY.checked + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' }).replace(' ', '\u00a0'), t = TOWN[k], n = t ? DAY.towns[t[0]] : DAY.homes; num.dataset.n = n;
  says.textContent = ''; const sr = document.createElement('span'); sr.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)'; sr.textContent = n.toLocaleString('en-US') + ' '; says.append(sr, t ? 'homes are for sale in ' + t[1].replace(' ', '\u00a0') + ' as of ' + on + '.' : 'homes are for sale in Deschutes, Crook and Jefferson counties as of ' + on + '. Every gold light is one of them.');
  const b = document.createElement('button'), a = document.createElement('a'); b.type = 'button'; b.className = 'jo-try'; b.append(document.createElement('i'), tap + ' any light to see the home'); b.addEventListener('click', example); tip.textContent = ''; tip.append(b); if (t) { a.href = '/neighborhood/' + t[3] + '/'; a.textContent = 'All homes in ' + t[1]; tip.append(a); }
}
function buttons() {
  nav.textContent = ''; ['All towns', ...TOWN.map((t) => t[1])].forEach((name, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = name; b.setAttribute('aria-pressed', i === town + 1); b.addEventListener('click', () => visit(i - 1)); nav.append(b); });
}
const press = () => $$('button', nav).forEach((b, i) => { b.setAttribute('aria-pressed', i === town + 1); if (i === town + 1) nav.scrollTo({ left: b.offsetLeft - nav.offsetLeft - nav.clientWidth / 2 + b.offsetWidth / 2, behavior: calm ? 'instant' : 'smooth' }); });

/* ---------- the camera ---------- */
const eng = (c) => [c[0] - E0, c[2] * VX, N1 - c[1], c[3], c[4]];
function plan() {
  const S = SHOT[kind()], W = S.word, a = W.face * RAD, g = F.B.gate[0] * W.em, gh = W.h + F.B.gate[1] * W.em / VX, A = [W.e + Math.cos(a) * g, W.n - Math.sin(a) * g], c = S.cam, hd = Math.atan2(A[0] - c[0], A[1] - c[1]) / RAD, h0 = hd * RAD, at = (km, h, p) => [A[0] + Math.sin(h0) * km, A[1] + Math.cos(h0) * km, h, hd, p], way = (k) => [mix(c[0], A[0], k), mix(c[1], A[1], k)];
  const V = S.see, b = V[3] * RAD, back = (km) => [V[0] - Math.sin(b) * km, V[1] - Math.cos(b) * km];
  F.stand(W.e - E0, N1 - W.n, W.h * VX, W.em, W.face);
  P = { S, down: track([[0, ...c], [.5, ...way(.02), c[2], c[3], c[4]], [1.22, ...way(.30), 3.36, hd, -1.4], [1.72, ...way(.62), mix(3.36, gh, .5), hd, -.6], [2.18, ...at(-5, gh - .02, .2)], [2.34, ...at(0, gh - .04, -2.4)], [2.54, ...at(5.4, mix(gh, 2.12, .46), -10)], [CUT, ...at(9.4, 2.12, -14)]]),
    over: track([[CUT, ...back(11), V[2] + 1.05, V[3] - 4, V[4] - 6.5], [3.30, ...back(2.3), V[2] + .16, V[3] - 1, V[4] - 1.3], [3.72, ...V], [4.5, ...back(-.7), V[2] - .03, V[3] + .8, V[4]]]) };
}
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
  let c = t < CUT ? P.down(t) : P.over(Math.min(t, 4.5)); if (t > 4.5 && mine) c = toward(c, mine, clamp((t - 4.5) / .95, 0, 1), P.S.in);
  if (free) {
    free.t = calm ? 1 : Math.min(1, free.t + dt / free.d); const s = ease(0, 1, free.t); const to = free.to || c;
    if (free.home && free.home.to) { const h = free.home, w = 1 - Math.exp(-dt * 3); h.e = mix(h.e, h.to[0], w); h.n = mix(h.n, h.to[1], w); place(h); }
    const a = free.a, leg = Math.hypot(to[0] - a[0], to[1] - a[1]); c = free.home ? toward(a, free.home, s, P.S.at, small ? .34 : .47) : blend(a, to, s); if (!free.home) c[2] += Math.sin(Math.PI * s) ** 2 * Math.min(1.1, leg * .028);
    if (free.t >= 1 && free.done) { free = null; }
  }
  return c;
}
const blend = (a, b, s) => [mix(a[0], b[0], s), mix(a[1], b[1], s), mix(a[2], b[2], s), a[3] + turn(a[3], b[3]) * s, mix(a[4], b[4], s)];
let last = null;
/* where the camera stands to look over a town: the town in the middle, the mountains behind it */
function over([e, n, a]) { const wide = kind() === 'w', D = wide ? 13 : 9.5, up = wide ? 1.3 : 1.5, r = a * RAD; return [e - Math.sin(r) * D, n - Math.cos(r) * D, F.ground(e - E0, N1 - n) + up, a, -Math.atan(up * VX / D) / RAD + Math.atan(2 * ((wide ? .60 : .45) - F.hor) * Math.tan(F.fv / 2)) / RAD]; }
function visit(k) { if (state !== 2) return; close(); town = town === k ? -1 : k; near3(town); press(); speak(town); lit = Math.max(lit, .999); free = { a: last, to: town < 0 ? null : over(TOWN[town][2]), t: 0, d: 2.6, done: town < 0 }; }
/* back out: to the town that was open, or to the whole valley */
function leave(all) { if (!free || (free.done && !free.home)) return; const k = free.home && !all ? town : -1; close(); if (k >= 0) { town = -1; visit(k); return; } if (town >= 0) { town = -1; press(); speak(-1); } free = { a: last, t: 0, d: all ? 1.1 : 1.7, done: true }; near3(-1); }

/* ---------- a light and the home behind it ---------- */
let seq = 0, back = null;
/* the real streets around one home, straight from the survey's photo service: a quick picture first, then a sharper one. Until they arrive the wider photo stays */
const seen = new Map(); let around = '', put = null;
async function streets(h, from) {
  const r = small ? .44 : .70, a = Math.atan2(h.e - from[0], h.n - from[1]), e = Math.round((h.e + Math.sin(a) * r * .22) * 50) / 50, n = Math.round((h.n + Math.cos(a) * r * .22) * 50) / 50, key = e + ' ' + n; if (key === around) return; around = key; put = null;
  const get = async (px) => { let b = seen.get(key + px); if (!b) { b = await F.pic('https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?' + new URLSearchParams({ bbox: [e - r, n - r, e + r, n + r].map((v) => Math.round(v * 1000)).join(), bboxSR: 32610, imageSR: 32610, size: px + ',' + px, format: 'jpg', f: 'image' })); seen.set(key + px, b); if (seen.size > 4) { const k = seen.keys().next().value; seen.get(k).close(); seen.delete(k); } } if (key === around && !(put && put[4] > px) && !(F.qx > px && F.qn === key)) put = [b, e - r, n + r, r * 2, px, key]; };
  const all = await Promise.allSettled((small ? [1200] : [768, 1536]).map(get)); if (key === around && all.every((x) => x.status === 'rejected')) around = '';
}
/* handed to the graphics card while nobody is moving, or on the way down */
function laid(now) { if (!put || (u < 2.9 && now - busy < 400)) return; const [b, e, n, w, px, key] = put; put = null; try { F.close(b, e, n, w, F.qn === key); F.qn = key; F.qx = px; } catch (x) { around = ''; } }
const been = new Set();
async function look(h, ask) {
  const me = ++seq; if (!back) back = document.activeElement; const H = place({ e: h.e, n: h.n }), hop = last ? Math.hypot(H.e - last[0], H.n - last[1]) : 9; if (h.i !== undefined) been.add(h.i); free = { a: last, home: H, t: 0, d: hop < 3 ? 1.5 : 2.5 }; pickAt(H); see01(spot, 0);
  try { if (ask) { const got = await ask(); if (me !== seq) return; if (!got) throw 0; h = got; H.to = [h.e, h.n]; pickAt(h); } streets(h, free ? free.a : last); show(h); } catch (e) { if (me === seq) { card.innerHTML = '<div><p>I couldn\u2019t open that one. If you\u2019d like to see every home for sale, start here.</p><p class="d"><a href="/listing">See all homes</a></p></div>'; shut(); } }
}
function shut() { const b = document.createElement('button'); b.type = 'button'; b.className = 'x'; b.setAttribute('aria-label', 'Close'); b.textContent = '\u00d7'; b.addEventListener('click', () => { leave(); if (back && back.isConnected) back.focus({ preventScroll: true }); back = null; }); card.append(b); card.hidden = false; sec.classList.add('in'); }
function show(h) {
  card.textContent = ''; const i = photo(h, 700), v = document.createElement('div'), p = (t, c) => { const e = document.createElement('p'); e.textContent = t; if (c) e.className = c; v.append(e); }, a = document.createElement('a'), n = document.createElement('button'), d = document.createElement('p'); i.className = 'p';
  p(h.price, 'n'); if (h.facts) p(h.facts); p(h.addr); p(h.by, 'b'); a.href = h.url; a.textContent = 'See this home'; n.type = 'button'; n.className = 'next'; n.textContent = 'Next home'; n.addEventListener('click', next); d.className = 'd'; d.append(a, n); card.append(i, v, d); shut(); $('.x', card).focus({ preventScroll: true });
}
function close() { seq++; if (!card.hidden) card.hidden = true; sec.classList.remove('in'); if (F && F.gold) F.gold.pick[3] = 0; }
const pickAt = (h) => { F.gold.pick = [h.e - E0, N1 - h.n, 0, 0]; light = h; };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !card.hidden) { leave(); back = null; } });
/* on to the closest light ahead that hasn't been opened yet */
function next() {
  if (!light) return; const x = light.e - E0, z = N1 - light.n, hd = last[3] * RAD; let best = 1e9, hit = -1;
  for (let i = 0; i < LIT.length; i++) { if (been.has(i)) continue; const dx = LIT[i][0] - x, dz = LIT[i][1] - z, d = Math.hypot(dx, dz); if (d < .06 || d > 40) continue; const off = Math.abs(turn(hd / RAD, Math.atan2(dx, -dz) / RAD)) / 180, w = d * (1 + 3.4 * off * off); if (w < best) { best = w; hit = i; } }
  if (hit >= 0) open2(hit);
}
/* the button under the count opens one of the homes in view, a different one every time */
function example() { const on = tags.filter((t) => t.on && !been.has(t.h.i)); if (on.length) return look(on[0].h); let i = -1; for (let k = 0; k < 40 && i < 0; k++) i = nearest(F.cw * (.3 + Math.random() * .5), F.ch * (.35 + Math.random() * .3), 60); if (i >= 0) open2(i); }
/* the light nearest to a point on the screen */
function nearest(x, y, r) {
  if (!F || !F.VP) return -1; const m = F.VP, cam = F.cam, A = F.gold.at, W = F.cw, H = F.ch; let best = r * r, hit = -1;
  for (let i = 0; i < F.gold.n; i++) { const X = A[i * 4], Z = A[i * 4 + 2], dx = X - cam[0], dz = Z - cam[2], Y = A[i * 4 + 1] - (dx * dx + dz * dz) / 12742 * VX, w = m[3] * X + m[7] * Y + m[11] * Z + m[15]; if (w < .2) continue; const a = ((m[0] * X + m[4] * Y + m[8] * Z + m[12]) / w * .5 + .5) * W - x, b = (.5 - (m[1] * X + m[5] * Y + m[9] * Z + m[13]) / w * .5) * H - y, d2 = a * a + b * b; if (d2 < best) { best = d2; hit = i; } }
  return hit;
}
const open2 = (i) => { been.add(i); const l = LIT[i], k = DAY.cell / 1000, e = l[0] + E0, n = N1 - l[1]; look({ e, n }, async () => { const a = geo(l[2] * k + E0, N1 - l[3] * k), b = geo((l[2] + 1) * k + E0, N1 - (l[3] + 1) * k), m = .0006, all = await find({ mapSearch: true, rect: [a[0] + m, a[1] - m, b[0] - m, b[1] + m].map((v) => v.toFixed(5)).join() }); if (!all.length) return null; all.forEach((h) => place(h)); const inside = all.filter((h) => Math.floor((h.e - E0) / k) === l[2] && Math.floor((N1 - h.n) / k) === l[3]).sort((x, y) => x.id - y.id); const got = inside[l[4]]; if (got && !taken.has(i)) { taken.add(i); l[0] = got.e - E0; l[1] = N1 - got.n; F.settle(i, l[0], l[1]); got.i = i; } return got || all.sort((x, y) => Math.hypot(x.e - e, x.n - n) - Math.hypot(y.e - e, y.n - n))[0]; }); };
const live = () => state === 2 && u > 3.3 && u < 4.7 && lit > .4 && DAY;
const xy = (e) => { const r = q('.jo-view').getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
let down0 = null;
/* a ring around the light under the pointer or the finger */
function ring(i) { hot = i; if (i < 0) { see01(spot, 0); return; } const l = LIT[i], p = F.where((l[0] + E0) * 1000, (N1 - l[1]) * 1000, F.ground(l[0], l[1]) * 1000, .05); if (!p) return; spot.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)'; spot.classList.toggle('left', p.x > F.cw - 190); see01(spot, 1); }
const stage = q('.jo-stage');
stage.addEventListener('pointerdown', (e) => { down0 = [e.clientX, e.clientY]; if (live() && touch) ring(nearest(...xy(e), 44)); });
['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => stage.addEventListener(n, () => { if (touch) setTimeout(() => ring(-1), 260); }));
stage.addEventListener('click', (e) => { if (!live() || !down0 || Math.hypot(e.clientX - down0[0], e.clientY - down0[1]) > 10) return; const i = nearest(...xy(e), touch ? 44 : 34); if (i >= 0) open2(i); else if (!card.hidden) { leave(); back = null; } });
if (!calm && !touch) sec.addEventListener('pointermove', (e) => { if (!F || e.pointerType === 'touch') return; F.px = e.clientX / innerWidth * 2 - 1; F.py = e.clientY / innerHeight * 2 - 1; if (state === 2) { const i = live() && e.target === q('.jo-view') ? nearest(...xy(e), 34) : -1; ring(i); sec.classList.toggle('hot', i >= 0); } });

/* a photo and a price standing over a few homes in view, one for each part of the width */
const kept = new Map(); let tags = [], group = null;
async function near3(k) {
  if (!DAY || group === k) return; group = k; tags.forEach((t) => { t.on = false; t.b.style.display = 'none'; }); tags = [];
  try {
    if (!kept.has(k)) { const c = k < 0 ? null : TOWN[k][2], w = 3.6, r = c ? [...geo(c[0] - w, c[1] + w), ...geo(c[0] + w, c[1] - w)].map((v) => v.toFixed(4)).join() : '44.118,-121.372,44.026,-121.248'; kept.set(k, await find({ mapSearch: true, rect: r, pageSize: small ? 24 : 36 })); }
    if (group !== k) return; tags = kept.get(k).map((h) => { settle(place(h)); if (!h.b) { const b = document.createElement('button'), s = document.createElement('span'); b.type = 'button'; b.className = 'jo-tag'; s.textContent = h.price; b.append(s, document.createElement('i')); b.setAttribute('aria-label', 'See the home at ' + h.addr + ', ' + h.price); b.style.display = 'none'; b.addEventListener('click', () => look(h)); tagBox.append(b); h.b = b; } return { h, b: h.b, on: false }; });
  } catch (e) { kept.delete(k); group = null; }
}
/* how much of the top the site's own bar covers (72 pixels on a phone, 88 on a computer), measured, so nothing that has to be read ends up under it */
let roofed = 0, roofH = 0;
function roof() { const now = performance.now(); if (!roofH || now - roofed > 500) { roofed = now; const e = document.querySelector('.md-header .header-container'), b = e && e.getBoundingClientRect(); roofH = b && b.top < 2 && b.bottom > 40 && b.bottom < 140 ? Math.round(b.bottom) : innerWidth < 1180 ? 72 : 88; } return roofH; }
let rects = { at: 0 };
function label(o) {
  if (o < .02 || !tags.length) return; const now = performance.now(), W = F.cw, wide = W > 1000, cw = wide ? 142 : 108, ch = wide ? 126 : 100, L = wide ? [104, 52, 138, 74, 120, 60] : W > 600 ? [80, 128, 56, 104] : [74, 30, 104];
  if (now - rects.at > 250) rects = { at: now, said: q('.jo-say').getBoundingClientRect(), nav: nav.getBoundingClientRect(), off: room.getBoundingClientRect() };
  const { said, off } = rects, top = roof() + 10, foot = rects.nav.top - off.top - 14, st = said.top - off.top, sr = said.right - off.left + 16, B = W / L.length, taken = [];
  const at = (t, k, slack) => { const p = F.where(t.h.e * 1000, t.h.n * 1000, t.h.g * 1000, .05); if (!p || p.hid || !p.on) return null; const x = clamp(p.x - cw * .5, 10, W - cw - 10), y = p.y - L[k] - ch; return p.x > B * k + 8 - slack && p.x < B * (k + 1) - 8 + slack && y > top - slack && p.y < foot + slack && !(x < sr && p.y > st - 6 + slack) ? [x, y, p.x - x] : null; };
  /* the ones already there keep their place unless they drift into each other; empty places are filled around them */
  const clash = (g, m) => taken.some((q) => Math.abs(q[0] - g[0]) < cw + m && Math.abs(q[1] - g[1]) < ch + m), kept = L.map((len, k) => { const t = tags.find((t) => t.on === k + 1), g = t && at(t, k, 26); if (t && (!g || clash(g, 0))) { t.on = false; t.b.style.display = 'none'; return 0; } if (t) taken.push(g); return t && [t, g]; });
  L.forEach((len, k) => { let g = kept[k] && kept[k][1], t = kept[k] && kept[k][0]; if (!t) { t = tags.find((t) => !t.on && !been.has(t.h.i) && (g = at(t, k, 0)) && !clash(g, 8)); if (!t) return; taken.push(g); t.on = k + 1; if (!t.b.firstChild.src) t.b.prepend(photo(t.h, wide ? 320 : 260)); t.b.style.display = ''; t.b.style.setProperty('--k', k); }
    const s = t.b.style; s.transform = 'translate(' + g[0].toFixed(1) + 'px,' + g[1].toFixed(1) + 'px)'; s.setProperty('--l', len + 'px'); s.setProperty('--x', g[2].toFixed(1) + 'px'); });
}
/* until someone opens a home, lights here and there send out a ring */
let pinged = 0; const pings = calm ? [] : [0, 1, 2].map(() => { const i = document.createElement('i'); i.className = 'jo-ping'; tagBox.append(i); return i; });
function ping(now) {
  if (!pings.length || been.size || now - pinged < 620) return; pinged = now; const i = nearest(F.cw * (.06 + Math.random() * .88), F.ch * (.34 + Math.random() * .34), 70); if (i < 0) return; const l = LIT[i], p = F.where((l[0] + E0) * 1000, (N1 - l[1]) * 1000, F.ground(l[0], l[1]) * 1000, .05); if (!p || !p.on) return;
  const e = pings.shift(); pings.push(e); e.style.left = p.x + 'px'; e.style.top = p.y + 'px'; if (e.animate) e.animate([{ transform: 'translate(-50%,-50%) scale(.12)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(.34)', opacity: 1, offset: .2 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], { duration: 1700, easing: 'cubic-bezier(.2,.6,.3,1)' });
}

/* ---------- the live picture ---------- */
const html = document.documentElement, TRAVEL = 2.1, HOMES = 3.95;
/* the section is tall while the flight can run. When it can't, it goes back to one screen without moving what the visitor is looking at */
function tall(on) { if (html.classList.contains('jo-tall') === on) return; const t = sec.getBoundingClientRect(), a = t.height; html.classList.toggle('jo-tall', on); const b = sec.getBoundingClientRect().height, y = scrollY, top = y + t.top; if (!on && y > top + 4) scrollTo({ top: y >= top + a - innerHeight * .6 ? y + b - a : top, behavior: 'instant' }); else if (on && y > top + b - innerHeight * 1.2 && t.bottom < innerHeight * .75) scrollTo({ top: y + b - a, behavior: 'instant' }); }
const flat = () => { state = 3; sec.classList.remove('on', 'in'); card.hidden = true; if (F) F.ready = false; tall(false); [lights, tagBox, home, spot].forEach((e) => see01(e, 0)); see01(text, 1); see01(shade, 1); if (!held && !(five() && (ready5 || !layers.length || dawn > 0))) { dawnStill(); setD(1); } };
/* on an upright phone the photos are the first view, so they come as soon as the page has settled, and the sun is on its way before the flight has even arrived */
let rose = 0, early = 0;
function sun(now, dt) { if (held || dawn >= 1 || !(five() ? ready5 && now - rose > 700 || state === 2 && u > .02 : state === 2 && now - first > 500)) return; dawn = d >= 1 ? 1 : Math.min(1, dawn + dt / (u > .02 ? 2.6 : 8)); setD(Math.max(d, ease(0, 1, dawn))); if (dawn >= 1) setTimeout(() => layers.filter((l) => l.at < 1).forEach((l) => { l.p.remove(); layers.splice(layers.indexOf(l), 1); }), 400); }
function dawning(now) { if (held || dawn >= 1) return; if (!raf) sun(now, Math.min(.1, (now - (early || now)) / 1000)); early = now; requestAnimationFrame(dawning); }
function photosFirst() { if (!five() || layers.length || held) return; const all = Promise.all([['o1', .25], ['o2', .5], ['o3', .75]].map((l) => layer(...l))), end = layer('od', 1); end.then((l) => { if (!l.ok) return; Promise.race([all, new Promise((ok) => setTimeout(ok, 3000))]).then(() => { layers.filter((x) => !x.ok).forEach((x) => { x.p.remove(); }); for (let i = layers.length; i--;) if (!layers[i].ok) layers.splice(i, 1); ready5 = true; rose = performance.now(); shine(); requestAnimationFrame(dawning); wake(); }); }); }
if (document.readyState === 'complete') setTimeout(photosFirst, 100); else { addEventListener('load', () => setTimeout(photosFirst, 100)); setTimeout(photosFirst, 2500); }
const wait = setTimeout(() => { if (state < 2 && !held && !five()) { dawnStill(); setTimeout(() => { if (state < 2) { risen = true; setD(1); } }, calm ? 0 : 5000); } }, 6500);
/* how long one picture takes on this device: far too long means it keeps the still picture. Anything in between is settled by pace(), from real frames */
async function gauge() { const g = F.gl, b = new Uint8Array(4); let best = 1e9; for (let i = 0; i < 4; i++) { const t = performance.now(); F.draw(t); g.bindFramebuffer(g.FRAMEBUFFER, null); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, b); if (i) best = Math.min(best, performance.now() - t); await new Promise((ok) => setTimeout(ok, 0)); } return best; }
async function begin() {
  state = 1; const c = q('.jo-view');
  try {
    if (!able()) throw 0;
    warm(); await bring('flight.js'); await bring('skies.js'); const K = window.CentralOregonFlight;
    F = new K(c, { ...FILES, towns: BOX.map((b) => ({ src: GEO + S0 + b[0] + '.avif', box: [b[1], b[2], b[1] + b[3] * 1000, b[2] + b[3] * 1000] })) }, Object.assign({ pixels: small ? (apple ? 1350000 : 950000) : 4200000, samples: small ? 2 : 4, shift: true, hold: true, frame: (w, h) => { const S = SHOT[kind()], s = w / S.w; return { f: s * S.f, h: (rise() + S.hz * s) / h }; } }, self.JO_OPT));
    /* a computer starts at half of what it may draw and climbs from there while it holds 60 pictures a second */
    if (!small && !self.JO_OPT) F.scale = .71;
    F.auto = false; F.show = 99; const me = F; c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (F !== me) return; if (document.hidden) { state = 5; F.ready = false; } else if (state === 2) flat(); });
    await document.fonts.load('600 80px myFont-CrimsonText-SemiBold').catch(() => 0);
    const all = F.load(), ready = new Promise((ok) => { const w = setInterval(() => { if (me.ready) { clearInterval(w); ok(); } }, 40); }); all.then(() => { fresh++; }).catch(() => 0); await Promise.race([all, ready]);
    const fine = F.pic(F.files.fine).catch(() => 0); said = SHOT[kind()].say; await F.airUp(Object.assign({ word: said, size: small ? 1024 : 2048, steps: small ? 36 : 56, half: small ? 2.8 : 3 }, self.JO_AIR)); const bm = await fine; if (bm) F.finer(bm, 588, 4894, 22, 28); await today; F.homes(LIT); buttons(); speak(-1);
    find({ pageSize: 1 }).then((l) => { if (l[0]) enter(l[0]); }).catch(() => 0);
    /* one frame behind the still picture first, so the hand over is not where the work happens */
    plan(); F.cam0 = 0; F.view = (dt) => eng(last = camera(u, dt)); if (risen) d = 1; was = 0; set(u); F.draw(performance.now()); set(u);
    if (!self.JO_OPT) { const t = await gauge(); if (t > 150) throw 0; if (t > 12) F.scale *= .8; }
    await new Promise((ok) => requestAnimationFrame(ok)); if (state !== 1) return; state = 2; clearTimeout(wait);
    const at = () => { if (state !== 2 || first) return; const r = sec.getBoundingClientRect(); if (!html.classList.contains('jo-tall') && r.bottom < innerHeight * .4) return; if (-r.top > room.clientHeight * 1.24) { u = END; lit = 1; there = 1; } first = performance.now(); F.t0 = first / 1000 + .6; tall(true); sec.classList.add('on'); scan(); removeEventListener('scroll', at); }; at(); if (!first) addEventListener('scroll', at, { passive: true }); wake();
    if (self.JOT) self.JOT({ F, set: (t, D, L) => { u = t; v = 0; if (D !== undefined) { held = true; setD(D); } if (L !== undefined) lit = L; }, get: () => ({ u, v, d, lit, town, free, cam: last, clock: F.clock, tags: tags.filter((t) => t.on).length, lights: LIT.length, mine, scale: F.scale, avg, been: been.size, state }), visit, open2, leave, next, example, frame, stay: (x) => { stay = x; } });
  } catch (e) { if (self.JOT) console.log('opening', e && e.message || e); flat(); }
}
/* the home at the end: his own listing when he has one, otherwise the first on the list */
function enter(h) {
  mine = settle(place(h)); pic.textContent = ''; const im = photo(h, 1200); im.addEventListener('load', () => wake()); pic.append(im); q('.jo-price').textContent = h.price; home.style.setProperty('--n', h.price.length); const f = q('.jo-facts'); f.textContent = ''; [h.addr, h.facts, h.by].filter(Boolean).forEach((t) => f.append(t, document.createElement('br'))); const a = document.createElement('a'); a.href = h.url; a.textContent = 'See this home'; f.append(a, logo()); besideW = 0;
}
/* everything about one moment of the flight */
function set(t) {
  const G = F.gold, S = F.S, low = t < CUT; let k = 30.2 + 1.5 * (1 - Math.pow(1 - d, 1.7)) + extra; if (d > .9) k += ease(.3, 2.4, t) * .02; k = low ? mix(k, Math.min(k, 29.9), ease(2.44, 2.70, t)) : 18.6; F.clock = k;
  const m = ease(2.36, 2.62, t) * (1 - ease(2.72, 3.02, t)), e = S ? S.e : -20, n = clamp((e + 7) / 7, 0, 1); F.sea.cov = low ? 1 : 0; F.sea.go = Math.abs(t - CUT); F.sea.warm = DAY ? .022 * ease(2.66, 2.86, t) : 0; F.sea.mist = S ? [0, 1, 2].map((i) => (S.zen[i] * 1.9 + S.hor[i] * .5) * .42 + S.sc[i] * .10 + S.mc[i] * .16 + S.glo[i] * .05).concat(m) : [0, 0, 0, 0];
  const by = ease(4.85, 5.35, t), kv = free && free.home ? ease(.4, 1, free.t) : 0, k1 = Math.max(ease(4.75, 5.2, t), kv), g = ease(2.5, 2.98, t), mm = Math.pow(n, .7);
  F.near = 1 - .97 * Math.max(ease(4.5, 5.1, t), free && free.home ? ease(0, .8, free.t) : 0); F.bloom = low ? mix(mix(.8, .28, n), .5, ease(1.9, 2.5, t)) : 1; F.expo = low ? mix(1.15, .42, mm) : 1 - Math.max(.52 * by, .46 * kv); F.sat = 0;
  /* black, silver and champagne */
  F.lux = [1, mix(mix(.55, .72, mm), .30, g), mix(mix(.13, .22, mm), .12, g), g];
  F.dip = low ? .08 : 0; if (F.word) F.word.up = low ? 1 : 0; F.street = low || !DAY ? 1 : .10; F.lamps = low || !DAY ? 1 : Math.pow(.10 + .42 * k1, 1.6); G.gain = low ? 0 : 1.1 + 1.7 * by; G.wave = [62, 87.3, 1 + 104 * Math.pow(clamp(lit, 0, 1), 1.7), 7];
  const l = light, vis = l && free && free.home ? 1 : 0, g0 = vis ? l : mine, k0 = vis ? ease(.35, 1, free.t) : ease(4.7, 5.3, t); G.pick[3] = vis; F.glow = g0 && !low ? [g0.e - E0, N1 - g0.n, .05, k0 * 1.5] : [0, 0, 1, 0];
}
/* smooth while it moves, sharp when it rests: a device that can't hold 60 pictures a second gets a smaller one while things move; one that has only been told to save power keeps its sharpness */
let slow = 0, sharp = 1, most = 1, saving = false, sized = '', fresh = 0, dWas = -1;
function pace(now) {
  if (slow) { if (avg > slow * .88) { F.scale = sharp; saving = true; } else most = Math.min(most, sharp * .92); slow = 0; tuned = now; }
  else if (avg > (saving ? 50 : 20) && F.scale > .5) { slow = avg; sharp = F.scale; F.scale *= .8; tuned = now; }
  else if (avg < 17.6 && F.scale * 1.1 <= most && now - tuned > 1800 && now - busy > 300) { F.scale *= 1.1; tuned = now; }
}
/* 60 pictures a second are plenty on a 120 hertz screen, and 30 on a phone that nobody has touched for a while */
let busy = 0, moved = 0; ['pointermove', 'pointerdown', 'touchmove', 'keydown', 'scroll'].forEach((e) => addEventListener(e, () => { busy = performance.now(); if (e === 'scroll') moved = busy; }, { passive: true }));
/* one nudge of the scroll starts the flight; it takes its own time, slower where there is something to see, and a little faster when the visitor keeps scrolling */
let v = 0, aim = 0, there = 0, stay = null, kindWas = kind(), said = '';
const FAST = [[0, .8], [.6, 1.1], [1.2, .92], [1.6, .60], [2.26, .52], [2.42, .85], [2.7, 1.05], [3.3, .85], [3.95, .75], [4.6, .8], [5.3, .62], [6.4, .8]], pacing = (t) => { let i = 0; while (i < FAST.length - 2 && t > FAST[i + 1][0]) i++; const a = FAST[i], b = FAST[i + 1]; return mix(a[1], b[1], clamp((t - a[0]) / (b[0] - a[0]), 0, 1)); };
function fly(s, dt, now) {
  if (u > HOMES - .12) there = there || now; else if (u < 3) there = 0;
  let go = aim = stay !== null ? stay : s < .08 ? 0 : s < 1.24 || !there || (now - there < 2600 && moved < there + 300) ? HOMES : END; if (free && go !== HOMES) { leave(1); go = aim = HOMES; } const far = go - u, top = far < 0 ? 2.3 : pacing(u) * (1 + .9 * clamp((s - .35) / 1.2, 0, 1)), want = clamp(far * 3, -top, top);
  v += (want - v) * (1 - Math.exp(-dt * 5)); u += v * dt; if (Math.abs(far) < .002 && Math.abs(v) < .02) { u = go; v = 0; } else busy = now;
}
/* standing still. At the start an upright phone shows its photos and nothing is drawn at all. Anywhere else on a touch screen, and on every screen once the lights are there, the picture is drawn once at the screen's own sharpness and then left alone, which is kinder to the battery too. Its clock stops meanwhile, so nothing jumps when it moves again */
const FULL = small ? (apple ? 3500000 : 2300000) : 6200000; let settled = 0, crisp = 0, kept2 = null;
const photos = () => !F.opt.keep && ready5 && u === 0 && v === 0 && kind() === 't';
function soften(now) { settled = 0; if (!crisp) return; F.t0 += (now - crisp) / 1000; crisp = 0; F.opt.pixels = kept2.p; F.opt.samples = kept2.s; F.scale = kept2.k; }
function sharpen(now, moves) {
  if (moves || !(touch || u > 3) || F.opt.keep) { soften(now); return false; } if (crisp) return true; settled = settled || now; if (now - settled < 260) return false;
  kept2 = { p: F.opt.pixels, s: F.opt.samples, k: F.scale }; F.opt.pixels = Math.max(FULL, F.opt.pixels); F.opt.samples = Math.min(2, F.opt.samples); F.scale = 1; crisp = now; F.draw(now); return true;
}
function frame(now) {
  raf = near && state === 2 ? requestAnimationFrame(frame) : 0; if (now - (was || 0) < (small && dawn >= 1 && now - busy > 7000 ? 30 : 10)) return; const gap = now - (was || now), dt = Math.min(.1, gap / 1000); was = now; if (state !== 2 || !F.ready || !first) return;
  fly(clamp(-sec.getBoundingClientRect().top / room.clientHeight, 0, 3), dt, now); if (free && free.t < 1 || lit > 0 && lit < 1) busy = now; paint(now, dt, gap);
}
function paint(now, dt, gap) {
  const kk = kind(); if (kk !== kindWas) { kindWas = kk; if (SHOT[kk].say !== said) { said = SHOT[kk].say; F.block(said).then(plan); } plan(); }
  sun(now, dt); if (d >= 1 && !held && !touch) extra = Math.min(.05, extra + dt * .001);
  if (u > 1.4 && group === null) near3(-1); if (u > 2.78) lit = Math.min(1, lit + dt / 2.6); else if (u < 2.72) lit = 0;
  if (free && (u < 3.4 || u > 4.3)) { if (free.home || !free.done) { free = null; close(); back = null; if (town >= 0) { town = -1; press(); speak(-1); near3(-1); } } }
  laid(now); if (F.tQ && F.qk < 1) F.qk = Math.min(1, F.qk + dt / .9); if (mine && !free && u > 2.9 && u < 5.4) streets(mine, P.S.see);
  set(u); const t = u, r = ease(5.22, 5.86, t), open = !!(mine && mine.price);
  const rests = photos(), size = F.canvas.clientWidth + 'x' + F.canvas.clientHeight + 'x' + fresh, moves = u !== aim || v !== 0 || d !== dWas || !!(free && free.t < 1) || lit > 0 && lit < 1 || !!(F.tQ && F.qk < 1) || !!put || size !== sized; sized = size; dWas = d;
  sec.classList.toggle('go', !rests);
  if (rests) { soften(now); F.t0 = now / 1000; } else if (r >= 1 && open) soften(now); else if (!sharpen(now, moves)) F.draw(now);
  if (!crisp && !rests && gap && gap < 200) { avg = avg * .94 + gap * .06; tuned = tuned || now + 2500; if (now - tuned > 1500) pace(now); }
  see01(text, 1 - ease(.04, .34, t)); const L = ease(3.3, 3.62, t) * (1 - ease(4.2, 4.5, t)), inn = !card.hidden, S = L * (inn && small ? 0 : 1), T = L * ease(.5, .8, lit) * (free && free.home ? 0 : 1); see01(lights, S); see01(tagBox, T); if (T < .5) see01(spot, 0); see01(shade, Math.max(1 - ease(.1, .6, t), L * .9)); if (!(free && free.t < 1)) label(T); if (T > .9) ping(now);
  if (DAY) { const n = +num.dataset.n, s = Math.round(n * (town < 0 ? ease(0, .92, lit) : 1)).toLocaleString('en-US'); if (s !== told) { told = s; num.textContent = s; } }
  /* the light becomes a window, the window becomes the room */
  if (open && t > 5.0) { const W = F.cw, H = F.ch, p = F.where(mine.e * 1000, mine.n * 1000, mine.g * 1000, .012) || { x: W / 2, y: H / 2 }, R = Math.hypot(Math.max(p.x, W - p.x), Math.max(p.y, H - p.y)) + 4, s = home.style; if (r < 1) { s.setProperty('--x', p.x.toFixed(1) + 'px'); s.setProperty('--y', p.y.toFixed(1) + 'px'); } s.setProperty('--r', (r < 1 ? R * r * r : R * 1.6).toFixed(1) + 'px'); s.setProperty('--f', (1 - ease(5.36, 5.62, t)).toFixed(3)); s.setProperty('--g', (ease(5.20, 5.34, t) * (1 - ease(5.62, 5.86, t))).toFixed(3)); see01(home, 1); inside(t, W, H); } else see01(home, 0);
}
/* how far across the address and the brokerage reach, so the photo stays clear of them */
let besideW = 0, besideX = 0;
function beside(W) { if (besideW !== W) { besideW = W; besideX = q('.jo-facts').getBoundingClientRect().right - room.getBoundingClientRect().left + 24; } return besideX; }
/* once inside, the photo settles into a frame of its own shape, so nothing in it is cut off (MLS photos carry labels such as "Digitally Altered" in a corner) */
function inside(t, W, H) { const im = pic.firstElementChild, ar = im && im.naturalWidth ? im.naturalWidth / im.naturalHeight : 1.5, e = ease(5.90, 6.34, t), top = roof(), fw = H > W * .8 ? W : Math.min(W * .74, (H - top) * ar, W - beside(W)), fh = fw / ar, s = im && im.style, m = (a, b) => mix(a, b, e).toFixed(1) + 'px'; if (!s) return; s.setProperty('left', m(0, W - fw)); s.setProperty('top', m(0, top)); s.setProperty('width', m(W, fw), 'important'); s.setProperty('height', m(H, fh), 'important'); s.scale = (1.16 - .16 * ease(5.2, 6.3, t)).toFixed(4); home.style.setProperty('--pt', (top + fh).toFixed(0) + 'px'); home.style.setProperty('--in', ease(6.0, 6.36, t).toFixed(3)); }
const wake = () => { if (!raf && near && state === 2) { was = 0; raf = requestAnimationFrame(frame); } };
/* the button in the first view: down to the homes */
ask.addEventListener('click', (e) => { if (!html.classList.contains('jo-tall') || state > 2) return; e.preventDefault(); scrollTo({ top: scrollY + sec.getBoundingClientRect().top + room.clientHeight * .62, behavior: calm ? 'instant' : 'smooth' }); });

/* on a phone the picture gives its memory back once the visitor is well into the page, and is there again when they return */
let away = 0;
function park() { if (state !== 2 || near) return; const c = q('.jo-view'), n = c.cloneNode(false); state = 4; F.kill(); F = null; n.style.opacity = ''; c.replaceWith(n); }
new IntersectionObserver((l) => { const n = l[l.length - 1]; near = n.isIntersecting; clearTimeout(away); if (!near && n.boundingClientRect.bottom <= 90 && state === 2) { if (free) { free = null; close(); } u = END; v = 0; lit = 1; there = 1; } if (near) { if (state === 4) restart(); wake(); } else if (small) away = setTimeout(park, 20000); }, { rootMargin: '-73px 0px 0px 0px' }).observe(sec);
async function restart() { state = 1; try { if (!window.CentralOregonFlight) throw 0; first = 0; dawn = 1; extra = 0; group = null; around = ''; put = null; tags = []; kept.forEach((l) => l.forEach((h) => { h.i = undefined; if (h.b) { h.b.remove(); h.b = null; } })); taken.clear(); await begin(); } catch (e) { flat(); } }
/* phones may drop the picture while another app is open; it is drawn again when the visitor comes back */
document.addEventListener('visibilitychange', () => { if (!document.hidden && state === 2) { fresh++; wake(); } if (!document.hidden && state === 5) { const c = q('.jo-view'), n = c.cloneNode(false); n.style.opacity = ''; c.replaceWith(n); F = null; restart(); } });
if (!able()) { clearTimeout(wait); flat(); }
else { const start = () => setTimeout(begin, 60); if (document.readyState === 'complete' || !small) start(); else { let on = 0; const go = () => { if (!on) { on = 1; start(); } }; addEventListener('load', go); addEventListener('touchstart', go, { passive: true, once: true }); setTimeout(go, 2500); } }
