/* jamespagerealtor.com homepage opening: above the clouds, down through them, every home for sale as a light, then through a window into one of them. Loaded by jp.js when the page has a .jo block. */
import { $, $$, calm, BASE, scan, bring, spare } from './jp.js';
const sec = $('.jo'), q = (s) => $(s, sec), room = q('.jo-room'), net = navigator.connection || {}, mm = (s) => matchMedia(s);
const small = mm('(max-width:820px)').matches, touch = mm('(hover:none)').matches, thin = net.saveData || /2g|3g/.test(net.effectiveType || '') || (navigator.deviceMemory && navigator.deviceMemory < 3);
const RAD = Math.PI / 180, E0 = 573, N1 = 4967, VX = 1.9, END = 6.4, CUT = 2.74;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); };
const see01 = (el, o) => { const s = el.style; s.opacity = o; s.visibility = o < .02 ? 'hidden' : 'visible'; };

/* the three framings: the still picture, the camera, the letters and the look over the valley. Places in UTM km, heights in km, angles in degrees */
const SHOT = {
  w: { w: 2400, h: 1260, f: 2861, y: .48, cam: [586, 4893, 2.95, 107.8, -1], word: { e: 635, n: 4880, em: 13, face: 105.4 }, see: [641, 4869, 2.5, 331, -7], in: [.95, .2] },
  m: { w: 1500, h: 1700, f: 1905, y: .44, cam: [586, 4893, 2.95, 106.4, -1], word: { e: 635, n: 4880, em: 12.6, face: 105.4 }, see: [642.6, 4866.2, 2.9, 331.5, -8], in: [1.1, .24] },
  t: { w: 900, h: 1800, f: 1802, y: .45, cam: [586, 4893, 2.95, 113, -1], word: { e: 628.5, n: 4874.6, em: 9.2, face: 113 }, see: [646, 4860.5, 3.5, 332, -10], in: [1.2, .3] }
};
const kind = () => mm('(max-aspect-ratio:13/20)').matches ? 't' : mm('(max-aspect-ratio:31/20)').matches ? 'm' : 'w';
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
const money = (n) => '$' + Math.round(n).toLocaleString('en-US'), some = (n, w) => n > 0 ? (+n).toLocaleString('en-US') + ' ' + w + (+n === 1 || w === 'sq ft' ? '' : 's') : '';
const plain = (s) => s.replace(/\b(AVE|DR|LOOP|ST|RD|CT|LN|PL|WAY|BLVD|CIR|HWY|TRL|PKWY|TER|PT|RDG|VW)\b/g, (w) => w[0] + w.slice(1).toLowerCase());
const find = (more, cond) => fetch('/api-site/search/realTimeListings?' + new URLSearchParams({ siteId: 190557, listingSource: 'all listings', uiConfig: '{}', timezone: 'GMT-0800', excludeMlsOrg: true, page: 1, pageSize: 20, condition: JSON.stringify(cond || COND), ...more })).then((r) => r.json()).then((j) => (j.listings && j.listings.length ? j.listings : j.house) || []).then((l) => l.filter((x) => x.listingStatus === 'Active' && x.price > 0 && +x.latitude && x.previewPicture && x.detailUrl).map((x) => { const p = utm(+x.latitude, +x.longitude); return { id: x.id, price: money(x.price), addr: plain(x.address || ''), by: x.listingProvided || '', facts: [some(x.bedrooms, 'bed'), some(x.bathrooms, 'bath'), some(x.sqft, 'sq ft')].filter(Boolean).join(', '), url: x.detailUrl, pic: x.previewPicture, e: p[0], n: p[1] }; }));
const photo = (h, w) => { const i = new Image(); i.alt = 'Photo of ' + h.addr; i.decoding = 'async'; i.src = h.pic.replace('/original_', '/w' + w + '_original_'); i.onerror = () => { i.onerror = null; i.src = h.pic; }; return i; };
const logo = () => { const l = $('.md-house .house-mls-logo'); if (!l) return ''; const c = l.cloneNode(); c.removeAttribute('class'); c.style.cssText = 'display:block;height:40px;width:auto;box-sizing:border-box;margin:16px 0 0;padding:5px 9px;background:#fff'; return c; };

const TOWN = [['bend', 'Bend', 4, '163106445/bend'], ['redmond', 'Redmond', 2, '163106446/redmond'], ['sisters', 'Sisters', 3, '163106448/sisters'], ['sunriver', 'Sunriver', 5, '163106451/sunriver'], ['lapine', 'La Pine', 6, '163106449/la-pine'], ['prineville', 'Prineville', 1, '163106447/prineville'], ['madras', 'Madras', 0, '163424392/madras']];
const BOX = [['madras', 644561, 4937940, 12], ['prineville', 668741, 4901863, 12], ['redmond', 641035, 4897872, 13], ['sisters', 611847, 4901518, 11], ['bend', 629038, 4872417, 15], ['sunriver', 620185, 4851786, 13], ['lapine', 613135, 4831054, 13]];
let DAY, LIT = [], mine = null, tags = [], asked = false;
/* today's count of homes for sale, by town and by 400 metre square: one light for each */
const today = fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/lights.json').then((r) => r.json()).then((d) => {
  if (!(d.homes > 500) || Date.now() - new Date(d.checked + 'T12:00:00') > 6 * 864e5) return; DAY = d; let s = 11; const r = () => { s = s * 16807 % 2147483647; return s / 2147483647; }, k = d.cell / 1000;
  for (let i = 0; i < d.cells.length; i += 3) for (let c = 0; c < d.cells[i + 2]; c++) LIT.push([(d.cells[i] + .08 + r() * .84) * k, (d.cells[i + 1] + .08 + r() * .84) * k, d.cells[i], d.cells[i + 1], c]);
}).catch(() => 0);

/* ---------- the words over the picture ---------- */
const text = q('.jo-text'), dial = q('.jo-time'), shade = q('.jo-shade'), lights = q('.jo-lights'), num = q('.jo-count'), says = q('#jo-n'), tip = q('.jo-tip'), nav = q('.jo-nav'), tagBox = q('.jo-tags'), card = q('.jo-card'), home = q('.jo-home'), pic = q('.jo-photo'), info = q('.jo-info');
let F, P, state = 0, u = 0, d = 0, held = false, dawn = 0, extra = 0, raf = 0, near = true, was = 0, lit = 0, free = null, town = -1, hot = -1, told = '', avg = 17, tuned = 0, first = 0, light = null;
see01(lights, 0); see01(tagBox, 0); see01(home, 0);
const setD = (v) => { d = clamp(v, 0, 1); room.style.setProperty('--d', d.toFixed(3)); if (document.activeElement !== dial || !held) dial.value = Math.round(d * 100); };
dial.addEventListener('input', () => { held = true; d = dial.value / 100; room.style.setProperty('--d', d.toFixed(3)); if (state === 3 || !F) dawnStill(true); });
/* until the live picture is there, and on devices that can't draw it, the sunrise is a second photo over the first */
let day2;
function dawnStill(now) { if (!day2) { const p = $('picture', q('.jo-stage')).cloneNode(true); $$('source', p).forEach((s) => { s.srcset = s.srcset.replace('/on-', '/od-'); }); const i = $('img', p); i.className = 'jo-still jo-dawn' + (now || calm ? ' set' : ''); i.removeAttribute('fetchpriority'); i.src = i.src.replace('/on-', '/od-'); q('.jo-view').before(p); day2 = i; } const up = () => requestAnimationFrame(() => requestAnimationFrame(() => day2.classList.add('up'))); if (day2.complete) up(); else day2.onload = up; if (now) day2.classList.add('set'); }
/* the search in the first view hands its words to the one that already answers them further down */
q('.jo-ask').addEventListener('submit', (e) => { const f = $('#askF'), i = $('#askI'), v = q('#jo-q').value.trim(); if (!f || !i) return; e.preventDefault(); if (!v) { q('#jo-q').focus(); return; } i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); f.requestSubmit(); $('.ask').scrollIntoView({ block: 'start' }); });
const retry = (t) => { if (t.dataset.again || !/jsdelivr/.test(t.currentSrc || t.src)) return; t.dataset.again = 1; $$('source', t.parentNode).forEach((s) => { s.srcset = spare(s.srcset); }); t.src = spare(t.src); };
$$('.jo-still', sec).forEach((t) => { t.addEventListener('error', () => retry(t)); if (t.complete && !t.naturalWidth) retry(t); });

function speak(k) {
  if (!DAY) { num.textContent = ''; says.textContent = 'Central Oregon at night'; tip.textContent = ''; return; }
  const on = new Date(DAY.checked + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' }).replace(' ', '\u00a0'), t = TOWN[k], n = t ? DAY.towns[t[0]] : DAY.homes; num.dataset.n = n;
  says.textContent = ''; const sr = document.createElement('span'); sr.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)'; sr.textContent = n.toLocaleString('en-US') + ' '; says.append(sr, t ? 'homes are for sale in ' + t[1] + ' as of ' + on + '.' : 'homes are for sale in Deschutes, Crook and Jefferson counties as of ' + on + '. Every gold light is one of them.');
  if (t) { tip.innerHTML = '<a href="/neighborhood/' + t[3] + '">See homes in ' + t[1] + '</a>'; } else tip.textContent = (touch ? 'Tap' : 'Click') + ' a light to look inside.';
}
function buttons() {
  nav.textContent = ''; ['All towns', ...TOWN.map((t) => t[1])].forEach((name, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = name; b.setAttribute('aria-pressed', i === town + 1); b.addEventListener('click', () => visit(i - 1)); nav.append(b); });
}
const press = () => $$('button', nav).forEach((b, i) => b.setAttribute('aria-pressed', i === town + 1));

/* ---------- the camera ---------- */
const eng = (c) => [c[0] - E0, c[2] * VX, N1 - c[1], c[3], c[4]];
function plan() {
  const S = SHOT[kind()], W = S.word, a = W.face * RAD, g = F.B.gate * W.em, A = [W.e + Math.cos(a) * g, W.n - Math.sin(a) * g], at = (km, h, p) => [A[0] + Math.sin(a) * km, A[1] + Math.cos(a) * km, h, W.face, p];
  const G = [597.8, 4886.75], hd = Math.atan2(A[0] - G[0], A[1] - G[1]) / RAD, V = S.see, b = V[3] * RAD, back = (km) => [V[0] - Math.sin(b) * km, V[1] - Math.cos(b) * km], c = S.cam;
  F.stand(W.e - E0, N1 - W.n, 1.95 * VX, W.em, W.face);
  P = { S, down: track([[0, ...c], [.5, c[0] + .75, c[1] - .33, c[2] + .01, c[3], c[4]], [1.22, ...G, 3.0, hd + 1, -1.6], [1.72, mix(G[0], A[0], .40), mix(G[1], A[1], .40) + .3, 2.88, hd, -.4], [2.18, ...at(-5, 2.8, .4)], [2.34, ...at(0, 2.73, -1.6)], [2.54, ...at(5.4, 2.46, -8)], [CUT, ...at(9.4, 2.12, -13)]]),
    over: track([[CUT, ...back(11), V[2] + 1.05, V[3] - 4, V[4] - 6.5], [3.30, ...back(2.3), V[2] + .16, V[3] - 1, V[4] - 1.3], [3.72, ...V], [4.5, ...back(-.7), V[2] - .03, V[3] + .8, V[4]]]) };
}
/* fly at a home: the distance shrinks by the same share every moment, so the approach never feels sudden */
function toward(c, h, s, end) {
  const de = h.e - c[0], dn = h.n - c[1], d0 = Math.hypot(de, dn), k = d0 * Math.pow(Math.min(1, end[0] / d0), s), a = (c[2] - h.g) * Math.pow(Math.min(1, end[1] / (c[2] - h.g)), s), t = ease(0, .75, s), aim = -Math.atan(a * VX / k) / RAD, base = -Math.atan((1 - 2 * F.hor) * Math.tan(F.fv / 2)) / RAD;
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
    const a = free.a, leg = Math.hypot(to[0] - a[0], to[1] - a[1]); c = free.home ? toward(a, free.home, s * .80, P.S.in) : blend(a, to, s); if (!free.home) c[2] += Math.sin(Math.PI * s) ** 2 * Math.min(1.1, leg * .028);
    if (free.t >= 1 && free.done) { free = null; }
  }
  return c;
}
const blend = (a, b, s) => [mix(a[0], b[0], s), mix(a[1], b[1], s), mix(a[2], b[2], s), a[3] + turn(a[3], b[3]) * s, mix(a[4], b[4], s)];
let last = null;
function visit(k) { if (state !== 2) return; close(true); town = town === k ? -1 : k; press(); speak(town); lit = Math.max(lit, .999); const p = town < 0 ? null : F.path[TOWN[town][2] + 1]; free = { a: last, to: p && [p[0] + E0, N1 - p[2], p[1] / VX, p[3], F.hor > .46 ? -1.2 : 0], t: 0, d: 3, u, done: town < 0 }; }
function leave() { if (!free || (free.done && !free.home)) return; close(true); if (town >= 0) { town = -1; press(); speak(-1); } free = { a: last, t: 0, d: 1.8, u, done: true }; }

/* ---------- a light and the home behind it ---------- */
let seq = 0, back = null;
async function look(h, ask) {
  const me = ++seq; back = document.activeElement; const H = place({ e: h.e, n: h.n }); free = { a: last, home: H, t: 0, d: 2.6, u }; pickAt(H);
  try { if (ask) { const got = await ask(); if (me !== seq) return; if (!got) throw 0; h = got; H.to = [h.e, h.n]; pickAt(h); } show(h); } catch (e) { if (me === seq) { card.innerHTML = '<div><p>I couldn\u2019t open that one. If you\u2019d like to see every home for sale, start here.</p><a href="/listing">See all homes</a></div>'; shut(); } }
}
function shut() { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Close'); b.textContent = '\u00d7'; b.addEventListener('click', () => { leave(); if (back && back.isConnected) back.focus({ preventScroll: true }); }); card.append(b); card.hidden = false; }
function show(h) {
  card.textContent = ''; const i = photo(h, 600), v = document.createElement('div'), p = (t, c) => { const e = document.createElement('p'); e.textContent = t; if (c) e.className = c; v.append(e); }, a = document.createElement('a'); i.className = 'p';
  p(h.price, 'n'); if (h.facts) p(h.facts); p(h.addr); p(h.by, 'b'); a.href = h.url; a.textContent = 'See this home'; v.append(a); card.append(i, v); shut(); $('button', card).focus({ preventScroll: true });
}
function close(now) { seq++; if (!card.hidden) card.hidden = true; if (F && F.gold) F.gold.pick[3] = 0; }
const pickAt = (h) => { F.gold.pick = [h.e - E0, N1 - h.n, 0, 0]; light = h; };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !card.hidden) leave(); });
/* the light nearest to a point on the screen */
function nearest(x, y, r) {
  if (!F || !F.VP) return -1; const m = F.VP, cam = F.cam, A = F.gold.at, W = F.cw, H = F.ch; let best = r * r, hit = -1;
  for (let i = 0; i < F.gold.n; i++) { const X = A[i * 4], Z = A[i * 4 + 2], dx = X - cam[0], dz = Z - cam[2], Y = A[i * 4 + 1] - (dx * dx + dz * dz) / 12742 * VX, w = m[3] * X + m[7] * Y + m[11] * Z + m[15]; if (w < .2) continue; const a = ((m[0] * X + m[4] * Y + m[8] * Z + m[12]) / w * .5 + .5) * W - x, b = (.5 - (m[1] * X + m[5] * Y + m[9] * Z + m[13]) / w * .5) * H - y, d2 = a * a + b * b; if (d2 < best) { best = d2; hit = i; } }
  return hit;
}
const open2 = (i) => { const l = LIT[i], k = DAY.cell / 1000, e = l[0] + E0, n = N1 - l[1]; look({ e, n }, async () => { const a = geo(l[2] * k + E0, N1 - l[3] * k), b = geo((l[2] + 1) * k + E0, N1 - (l[3] + 1) * k), m = .0006, all = await find({ mapSearch: true, rect: [a[0] + m, a[1] - m, b[0] - m, b[1] + m].map((v) => v.toFixed(5)).join() }); if (!all.length) return null; all.forEach((h) => place(h)); const inside = all.filter((h) => Math.floor((h.e - E0) / k) === l[2] && Math.floor((N1 - h.n) / k) === l[3]).sort((x, y) => x.id - y.id); const got = inside[l[4]]; if (got && !taken.has(i)) { taken.add(i); l[0] = got.e - E0; l[1] = N1 - got.n; F.settle(i, l[0], l[1]); got.i = i; } return got || all.sort((x, y) => Math.hypot(x.e - e, x.n - n) - Math.hypot(y.e - e, y.n - n))[0]; }); };
const live = () => state === 2 && u > 3.1 && u < 4.7 && lit > .5 && DAY;
const xy = (e) => { const r = q('.jo-view').getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
let down0 = null;
q('.jo-stage').addEventListener('pointerdown', (e) => { down0 = [e.clientX, e.clientY]; });
q('.jo-stage').addEventListener('click', (e) => { if (!live() || !down0 || Math.hypot(e.clientX - down0[0], e.clientY - down0[1]) > 10) return; const i = nearest(...xy(e), touch ? 44 : 30); if (i >= 0) open2(i); else if (!card.hidden) leave(); });
if (!calm) sec.addEventListener('pointermove', (e) => { if (!F || e.pointerType === 'touch') return; F.px = e.clientX / innerWidth * 2 - 1; F.py = e.clientY / innerHeight * 2 - 1; if (live()) { hot = e.target === q('.jo-view') ? nearest(...xy(e), 26) : -1; sec.classList.toggle('hot', hot >= 0); } });

/* prices on a few homes in view */
async function price() {
  if (asked || !DAY) return; asked = true;
  try { const l = await find({ mapSearch: true, rect: '44.118,-121.372,44.026,-121.248', pageSize: small ? 18 : 30 }); tagBox.textContent = ''; tags = l.map((h) => { settle(place(h)); const b = document.createElement('button'); b.type = 'button'; b.className = 'jo-tag'; b.textContent = h.price; b.setAttribute('aria-label', h.price + ', ' + h.addr); b.style.display = 'none'; b.addEventListener('click', () => look(h)); tagBox.append(b); return { h, b }; }); } catch (e) { tags = []; }
}
let rects = { at: 0 };
function label(o) {
  if (o < .02 || !tags.length) return; const now = performance.now(); if (now - rects.at > 250) rects = { at: now, said: q('.jo-say').getBoundingClientRect(), nav: nav.getBoundingClientRect(), off: room.getBoundingClientRect(), bx: card.hidden ? null : card.getBoundingClientRect() }; const top = innerWidth < 1180 ? 74 : 108, foot = rects.nav.top - rects.off.top - 12, max = small ? 4 : 7, used = [];
  const { said, off, bx } = rects;
  tags.forEach((t) => {
    const p = F.where(t.h.e * 1000, t.h.n * 1000, t.h.g * 1000, .05), L = small ? 26 : 38; let ok = p && !p.hid && p.on && used.length < max; if (ok) { const x = p.x, y = p.y - L - 36, w = 92; ok = x > 14 && x < F.cw - w - 14 && y > top && !(x < said.right - off.left + 18 && p.y > said.top - off.top - 8) && y < foot && !(bx && x + w > bx.left - off.left - 8 && p.y > bx.top - off.top - 8) && !used.some((k) => Math.abs(k[0] - x) < w + 14 && Math.abs(k[1] - y) < 46); if (ok) { used.push([x, y]); t.b.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; t.b.style.setProperty('--l', L + 'px'); } }
    if (ok !== t.on) { t.on = ok; t.b.style.display = ok ? '' : 'none'; }
  });
}

/* ---------- the live picture ---------- */
const flat = () => { state = 3; sec.classList.remove('on'); if (F) F.ready = false; see01(lights, 0); see01(tagBox, 0); see01(home, 0); see01(text, 1); see01(shade, 1); if (!held) { dawnStill(); setD(1); } };
const wait = setTimeout(() => { if (state < 2 && !held) { dawnStill(); setTimeout(() => { if (state < 2) setD(1); }, calm ? 0 : 5000); } }, 6500);
async function begin() {
  state = 1; let c = q('.jo-view');
  try {
    if (thin || calm) throw 0;
    await bring('flight.js'); await bring('skies.js'); const K = window.CentralOregonFlight, g = BASE + 'home/geo/', s = small ? 's/' : '';
    F = new K(c, { height: g + 'height.webp', maps: g + s + 'maps.avif', region: g + s + 'region.avif', night: g + 'night.json', water: g + 'water.webp', crest: g + 'crest.webp', moon: g + 'moon.webp', fine: g + s + 'sis.avif', towns: BOX.map((b) => ({ src: g + s + b[0] + '.avif', box: [b[1], b[2], b[1] + b[3] * 1000, b[2] + b[3] * 1000] })) }, Object.assign({ pixels: small ? 800000 : 2100000, frame: (w, h) => { const S = SHOT[kind()]; return { f: Math.max(w / S.w, h / S.h) * S.f, h: S.y }; } }, self.JO_OPT));
    F.auto = false; F.show = 99; const me = F; c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (F === me && state === 2) flat(); });
    await document.fonts.load('600 80px myFont-CrimsonText-SemiBold').catch(() => 0);
    const all = F.load(), ready = new Promise((ok) => { const w = setInterval(() => { if (me.ready) { clearInterval(w); ok(); } }, 40); }); all.catch(() => 0); await Promise.race([all, ready]);
    const fine = F.pic(F.files.fine).catch(() => 0); await F.airUp(Object.assign({ size: small ? 1024 : 2048, steps: small ? 40 : 56 }, self.JO_AIR)); const bm = await fine; if (bm) F.finer(bm, 588, 4894, 22, 28); await today; F.homes(LIT); buttons(); speak(-1);
    find({ pageSize: 1 }).then((l) => { if (l[0]) enter(l[0]); }).catch(() => 0);
    /* one frame behind the still picture first, so the hand over is not where the work happens */
    plan(); F.cam0 = 0; F.view = (dt) => eng(last = camera(u, dt)); if (day2) { d = 1; } state = 2; was = 0; set(0); F.draw(performance.now()); await new Promise((ok) => requestAnimationFrame(ok));
    if (state !== 2) return; clearTimeout(wait); const at = () => { if (state !== 2 || first) return; const r = sec.getBoundingClientRect(); if (r.bottom < innerHeight * .4) return; first = performance.now(); F.t0 = first / 1000 + .6; sec.style.setProperty('--n', END + 1); sec.classList.add('on'); scan(); removeEventListener('scroll', at); }; at(); if (!first) addEventListener('scroll', at, { passive: true }); wake();
    if (self.JOT) self.JOT({ F, set: (t, D, L) => { u = t; if (D !== undefined) { held = true; setD(D); } if (L !== undefined) lit = L; }, get: () => ({ u, d, lit, town, free, cam: last, clock: F.clock, tags: tags.filter((t) => t.on).length, lights: LIT.length, mine, scale: F.scale, avg }), visit, open2, leave, frame });
  } catch (e) { if (self.JOT) console.log('opening', e && e.message || e); flat(); }
}
/* the home at the end: his own listing when he has one, otherwise the first on the list */
function enter(h) {
  mine = settle(place(h)); pic.textContent = ''; pic.append(photo(h, 1200)); q('.jo-price').textContent = h.price; const f = q('.jo-facts'); f.textContent = ''; [h.addr, h.facts, h.by].filter(Boolean).forEach((t) => f.append(t, document.createElement('br'))); const a = document.createElement('a'); a.href = h.url; a.textContent = 'See this home'; f.append(a, logo());
}
/* everything about one moment, by how many screens have been scrolled */
function set(t) {
  const G = F.gold, S = F.S, low = t < CUT; let k = 30.2 + 1.5 * (1 - Math.pow(1 - d, 1.7)) + extra; if (d > .9) k += ease(.3, 2.4, t) * .08; k = low ? mix(k, Math.min(k, 29.9), ease(2.44, 2.70, t)) : 18.6; F.clock = k;
  const m = ease(2.36, 2.62, t) * (1 - ease(2.72, 3.02, t)), e = S ? S.e : -20, n = clamp((e + 7) / 7, 0, 1); F.sea.cov = low ? 1 : 0; F.sea.go = Math.abs(t - CUT); F.sea.warm = DAY ? .13 * ease(2.58, 2.84, t) : 0; F.sea.mist = S ? [0, 1, 2].map((i) => (S.zen[i] * 1.9 + S.hor[i] * .5) * .42 + S.sc[i] * .10 + S.mc[i] * .16 + S.glo[i] * .05).concat(m) : [0, 0, 0, 0];
  const by = ease(4.85, 5.35, t); F.near = 1 - .97 * Math.max(ease(4.5, 5.1, t), free && free.home ? ease(0, .8, free.t) : 0); F.expo = low ? mix(1, .82 - .10 * ease(1.2, 2.4, t), n) : 1 - .52 * by; F.sat = .13; F.dip = low ? .08 : 0; if (F.word) F.word.up = low ? 1 : 0; F.street = low ? 1 : DAY ? .10 : 1; G.gain = low ? 0 : 1.1 + 1.7 * by; G.wave = [62, 87.3, 1 + 104 * Math.pow(clamp(lit, 0, 1), 1.7), 7];
  const l = light; G.pick[3] = l && free && free.home ? 1 : 0;
}
let slow = 0, sharp = 1, saving = false;
function pace(now) {
  if (slow) { if (avg > slow * .88) { F.scale = sharp; saving = true; } slow = 0; tuned = now; }
  else if (avg > (saving ? 50 : 25) && F.scale > .5) { slow = avg; sharp = F.scale; F.scale *= .8; tuned = now; }
  else if (avg < 12.5 && F.scale < 1 && now - tuned > 6000) { F.scale = Math.min(1, F.scale * 1.1); tuned = now; }
}
let kindWas = kind();
function frame(now) {
  raf = near && state === 2 ? requestAnimationFrame(frame) : 0; const gap = now - (was || now), dt = Math.min(.1, gap / 1000); was = now; if (state !== 2 || !F.ready || !first) return;
  const h = room.clientHeight, r = sec.getBoundingClientRect(), to = clamp(-r.top / h, 0, END); u += (to - u) * (1 - Math.exp(-dt * 5.2)); if (Math.abs(to - u) < 3e-4) u = to; paint(now, dt, gap);
}
function paint(now, dt, gap) {
  const kk = kind(); if (kk !== kindWas) { kindWas = kk; plan(); }
  if (!held && dawn < 1 && now - first > 500) { dawn = d >= 1 ? 1 : Math.min(1, dawn + dt / 8); setD(Math.max(d, ease(0, 1, dawn))); } if (d >= 1 && !held) extra = Math.min(.14, extra + dt * .0016);
  if (u > 1.4) price(); if (u > 2.78) lit = Math.min(1, lit + dt / 3.6); else if (u < 2.72) lit = 0;
  if (free && !(free.done && !free.home) && Math.abs(u - free.u) > .2) leave();
  if (free && (u < 2.84 || u > 4.75)) { free = null; close(true); if (town >= 0) { town = -1; press(); speak(-1); } }
  set(u); const t = u, r = ease(5.22, 5.86, t), open = !!(mine && mine.price);
  if (r < 1 || !open) F.draw(now);
  if (gap && gap < 200) { avg = avg * .94 + gap * .06; tuned = tuned || now; if (now - tuned > 1500) pace(now); }
  see01(text, 1 - ease(.06, .40, t)); const L = ease(3.16, 3.52, t) * (1 - ease(4.42, 4.66, t)), full = card.hidden || !small ? 1 : 0; see01(lights, L * full); see01(tagBox, L * ease(.55, .85, lit) * (town < 0 && !(free && free.home) ? 1 : 0)); see01(shade, Math.max(1 - ease(.1, .6, t), L * .9)); label(+tagBox.style.opacity);
  if (DAY) { const n = +num.dataset.n, s = Math.round(n * (town < 0 ? ease(0, .92, lit) : 1)).toLocaleString('en-US'); if (s !== told) { told = s; num.textContent = s; } }
  /* the light becomes a window, the window becomes the room */
  if (open && t > 5.0) { const W = F.cw, H = F.ch, p = F.where(mine.e * 1000, mine.n * 1000, mine.g * 1000, .05) || { x: W / 2, y: H / 2 }, R = Math.hypot(Math.max(p.x, W - p.x), Math.max(p.y, H - p.y)) + 4, s = home.style; if (r < 1) { s.setProperty('--x', p.x.toFixed(1) + 'px'); s.setProperty('--y', p.y.toFixed(1) + 'px'); } s.setProperty('--r', (r < 1 ? R * r * r : R * 1.6).toFixed(1) + 'px'); s.setProperty('--f', (1 - ease(5.36, 5.62, t)).toFixed(3)); s.setProperty('--g', (ease(5.20, 5.34, t) * (1 - ease(5.62, 5.86, t))).toFixed(3)); see01(home, 1); inside(t, W, H); } else see01(home, 0);
}
/* once inside, the photo settles into its own full frame so nothing in it is cut off */
function inside(t, W, H) { const e = ease(5.90, 6.34, t), top = innerWidth < 1180 ? 54 : 88, fw = W <= 820 || H > W ? W : Math.min(W * .74, (H - top) * 1.5), fh = fw / 1.5, s = pic.firstElementChild && pic.firstElementChild.style, m = (a, b) => mix(a, b, e).toFixed(1) + 'px'; if (!s) return; s.setProperty('left', m(0, W - fw)); s.setProperty('top', m(0, top)); s.setProperty('width', m(W, fw), 'important'); s.setProperty('height', m(H, fh), 'important'); s.scale = (1.16 - .16 * ease(5.2, 6.3, t)).toFixed(4); home.style.setProperty('--in', ease(6.0, 6.36, t).toFixed(3)); }
const wake = () => { if (!raf && near && state === 2) { was = 0; raf = requestAnimationFrame(frame); } };

/* on a phone the picture gives its memory back once the visitor is well into the page, and is there again when they return */
let away = 0;
function park() { if (state !== 2 || near) return; const c = q('.jo-view'), n = c.cloneNode(false); state = 4; F.kill(); F = null; n.style.opacity = ''; c.replaceWith(n); }
new IntersectionObserver((l) => { near = l[l.length - 1].isIntersecting; clearTimeout(away); if (near) { if (state === 4) location.hash === '' && restart(); wake(); } else if (small) away = setTimeout(park, 20000); }).observe(sec);
async function restart() { state = 1; try { const c = q('.jo-view'), K = window.CentralOregonFlight; if (!K) throw 0; first = 0; dawn = 1; extra = 0; asked = false; tags = []; await begin(); } catch (e) { flat(); } }
const start = () => setTimeout(begin, 60); if (document.readyState === 'complete') start(); else addEventListener('load', start);
