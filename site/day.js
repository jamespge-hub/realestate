/* "A day from here", at /#a-day: pick a home and the homepage's 3D map drives a day from it. A ski day, a golf day or a bike day: coffee, the mountain or course or trail, a brewery, dinner and home, along the real roads, with drive times.
   - Drive times are worked out in the visitor's browser from the roads of OpenStreetMap (data/roads.bin.gz, made by scripts/build_roads.py). No address is sent to anyone for that.
   - It uses the map that is already open (self.JOH in open.js), so it is not another map load at Google. Without a map there is the same day as a list.
   - Nothing about who lives where. */
import { list, match, find, slug, shell, bye as houseBye } from './myhome.js';
const $ = (s, r) => (r || document).querySelector(s), wait = (ms) => new Promise((ok) => setTimeout(ok, ms)), root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, NUM = '541.280.3400', TEL = '+15412803400';
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, button = (c, x, f) => { const b = el('button', c, x); b.type = 'button'; b.addEventListener('click', f); return b; };
const until = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { const v = f(); if (v) return v; await wait(120); } return null; };

/* ---------- the places ---------- */
/* Every business here was open when it was checked on December 25, 2026. Points come from the State of Oregon's address list. If one closes, change it here and nowhere else */
const P = (n, y, x, say) => ({ n, y, x, say });
const SMITH = P('Smith Rock State Park', 44.3672, -121.1361, 'Walk or climb above the Crooked River.');
const TOWNS = [
  { k: 'Bend', y: 44.0582, x: -121.3142, coffee: P('Thump Coffee', 44.0576, -121.3127, 'Coffee in downtown Bend.'), dinner: P('Pizza Mondo', 44.05838, -121.31504, 'Dinner on Wall Street in downtown Bend.'), park: P('The Deschutes River Trail', 44.0389, -121.3247, 'Walk along the water through the middle of Bend.') },
  { k: 'Redmond', y: 44.2741, x: -121.1739, coffee: P('Tite Knot Craft Coffee', 44.2704, -121.1784, 'Coffee near downtown Redmond.'), dinner: P('Diego\u2019s Spirited Kitchen', 44.27282, -121.17446, 'Dinner on Sixth Street in downtown Redmond.'), park: SMITH },
  { k: 'Sisters', y: 44.2911, x: -121.5492, coffee: P('Sisters Coffee Company', 44.29029, -121.55214, 'Coffee in downtown Sisters.'), dinner: P('The Open Door', 44.29033, -121.55266, 'Dinner in downtown Sisters.'), park: P('Whychus Creek', 44.2878, -121.5437, 'A walk by the creek on the edge of town.') },
  { k: 'Prineville', y: 44.2999, x: -120.8345, coffee: P('Golden Coffee Co.', 44.30393, -120.84776, 'Coffee in downtown Prineville.'), dinner: P('Blue Duck Saloon', 44.3345, -120.88629, 'Dinner just outside Prineville.'), park: SMITH },
  { k: 'Madras', y: 44.6335, x: -121.1295, coffee: P('Midtown Coffee Company', 44.63506, -121.12923, 'Coffee in downtown Madras.'), dinner: P('The Spot', 44.63294, -121.12934, 'Dinner in downtown Madras.'), park: SMITH },
  { k: 'Sunriver', y: 43.8740, x: -121.4370, coffee: P('Brewed Awakenings', 43.87313, -121.43682, 'Coffee in the Village at Sunriver.'), dinner: P('South Bend Bistro', 43.87329, -121.43756, 'Dinner in the Village at Sunriver.'), park: P('Benham Falls', 43.9308, -121.4117, 'A short walk along the Deschutes River to the falls.') },
  { k: 'La Pine', y: 43.6704, x: -121.5036, coffee: P('Harvest Depot', 43.66941, -121.50509, 'Coffee and breakfast at the diner in La Pine.'), dinner: P('Wetlands Taphouse', 43.66662, -121.50737, 'Dinner from the food trucks in La Pine.'), park: P('LaPine State Park', 43.7686, -121.5346, 'Trails and river access under the pines.') }
];
/* the closest one to the home wins, so a home near the edge of town isn't sent downtown for coffee */
const COFFEE = [...TOWNS.map((t) => t.coffee), P('Backporch Coffee Roasters', 44.23704, -121.21261, 'Coffee at the Village at Ridgeview in Redmond.'), P('Tite Knot Craft Coffee, South', 44.23749, -121.21339, 'Coffee in southwest Redmond.'), P('Redmond Coffee Company', 44.24151, -121.19086, 'Coffee in an old train station in Redmond.'), P('Coffee Depot', 44.26973, -121.19099, 'Coffee on the west side of Redmond.'), P('Bentley\u2019s Coffee', 44.29059, -121.17423, 'Coffee on the north side of Redmond.'), P('Thump Coffee, York Drive', 44.05573, -121.35814, 'Coffee where Thump roasts it, on the west side of Bend.'), P('WildRoots Coffeehouse, Labiche Lane', 44.06377, -121.34428, 'Coffee on the west side of Bend.'), P('Riverwoods Coffee', 43.99232, -121.33679, 'Coffee on the south side of Bend.'), P('Brewed Awakenings, 27th Street', 44.05407, -121.26417, 'Coffee on the east side of Bend.'), P('Haven Bagel and Coffee', 44.03612, -121.26433, 'Bagels and coffee on the southeast side of Bend.'), P('Lone Pine Coffee Roasters, Cushing Drive', 44.06534, -121.26474, 'Coffee on the northeast side of Bend.'), P('WildRoots Coffeehouse, Lancaster Street', 44.09177, -121.29596, 'Coffee on the north side of Bend.')];
const BREW = [P('Sunriver Brewing, Redmond Pub', 44.23704, -121.21261, 'at the Village at Ridgeview in Redmond'), P('Deschutes Brewery Public House', 44.05949, -121.31147, 'in downtown Bend'), P('Wild Ride Brewing', 44.27389, -121.17299, 'in downtown Redmond'), P('Three Creeks Brewing', 44.28516, -121.53494, 'in Sisters'), P('Wild Ride Brewing, Prineville', 44.30265, -120.82868, 'in Prineville'), P('Initiative Brewing, The Fortress', 44.62611, -121.131, 'in Madras'), P('Sunriver Brewing Company', 43.8728, -121.4366, 'in the Village at Sunriver'), P('Legend Cider Company', 43.67555, -121.50077, 'in La Pine')];
const BACH = P('Mt. Bachelor', 44.0026, -121.6780, 'First chair at Mt. Bachelor.'), HOODOO = P('Hoodoo Ski Area', 44.4086, -121.8710, 'A day on the slopes at Santiam Pass.');
const DAYS = {
  ski: { name: 'Ski day', from: 7, stay: 5.5, brew: 'Food and local beer after the lifts', at: [BACH, HOODOO] },
  golf: { name: 'Golf day', from: 8, stay: 4.2, brew: 'Lunch and local beer', park: true, at: [P('Juniper Golf Course', 44.23169, -121.19115, 'Eighteen holes just south of Redmond.'), P('Lost Tracks Golf Club', 43.98921, -121.30915, 'Eighteen holes in the pines south of Bend.'), P('Aspen Lakes Golf Course', 44.29838, -121.48599, 'Eighteen holes with red cinder bunkers near Sisters.'), P('Meadow Lakes Golf Course', 44.29712, -120.85326, 'Eighteen holes beside the Crooked River in Prineville.'), P('Quail Run Golf Course', 43.75728, -121.49088, 'Eighteen holes in the pines near La Pine.')] },
  bike: { name: 'Bike day', from: 8, stay: 2.8, brew: 'Lunch and local beer', park: true, at: [P('Phil\u2019s Trailhead', 44.0434, -121.3860, 'The best known mountain bike trails around Bend.'), P('The Peterson Ridge Trail', 44.2829, -121.5497, 'Mountain biking in the pines, right from Sisters.'), P('The Maston trails', 44.21056, -121.31813, 'Mountain biking through junipers above the Deschutes River.'), P('The Lower 66 trails', 44.29655, -120.86676, 'Mountain biking on the edge of Prineville.')] }
};
const ALSO = [['Redmond Airport', [[44.2541, -121.1610]]], ['The nearest St. Charles hospital', [[44.0676, -121.2689], [44.2893, -121.1680], [44.3110, -120.8330], [44.6330, -121.1240]]]];
const season = () => { const m = new Date().getMonth(); return m > 10 || m < 4 ? 'ski' : 'golf'; };

/* ---------- the roads ---------- */
let roads = null;
const net = () => roads || (roads = (async () => {
  const u = new URL('../data/roads.bin.gz', import.meta.url).href; let r = await fetch(u).catch(() => null); if (!r || !r.ok) r = await fetch(u.replace('cdn.jsdelivr.net/gh/jamespge-hub/realestate@', 'raw.githubusercontent.com/jamespge-hub/realestate/')); if (!r.ok) throw r.status;
  let B = await r.arrayBuffer(); { const h = new Uint8Array(B, 0, 2); if (h[0] === 31 && h[1] === 139) B = await new Response(new Blob([B]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
  const v = new DataView(B), nN = v.getUint32(0, true), nE = v.getUint32(4, true), nS = v.getUint32(8, true), Q = [0, 1, 2, 3].map((i) => v.getFloat64(12 + i * 8, true)); let o = 44; const get = (T, n) => { const s = n * T.BYTES_PER_ELEMENT, a = new T(B.slice(o, o + s)); o += s; return a; };
  const a = get(Uint32Array, nE), b = get(Uint32Array, nE), ny = get(Uint16Array, nN), nx = get(Uint16Array, nN), t = get(Uint16Array, nE), c = get(Uint16Array, nE), sy = get(Uint16Array, nS), sx = get(Uint16Array, nS), from = new Uint32Array(nE + 1), LA = (q) => Q[0] + q / 65535 * Q[2], LO = (q) => Q[1] + q / 65535 * Q[3], adj = Array.from({ length: nN }, () => []);
  for (let i = 0; i < nE; i++) { from[i + 1] = from[i] + (c[i] >> 1); adj[a[i]].push(i, b[i]); if (!(c[i] & 1)) adj[b[i]].push(i, a[i]); }
  return { nN, a, b, t, adj, y: (i) => LA(ny[i]), x: (i) => LO(nx[i]), shape: (e, back) => { const p = []; for (let i = from[e]; i < from[e + 1]; i++) p.push([LA(sy[i]), LO(sx[i])]); return back ? p.reverse() : p; } };
})().catch((e) => { roads = null; throw e; }));
const km = (a, b) => Math.hypot((a[0] - b[0]) * 111.13, (a[1] - b[1]) * 80.1);
function near(g, p) { let m = 0, d = 1e9; for (let i = 0; i < g.nN; i++) { const q = km([g.y(i), g.x(i)], p); if (q < d) { d = q; m = i; } } return [m, d]; }
/* the quickest way from one point to every other, by time (Dijkstra, with a heap) */
function spread(g, p) {
  const [s, off] = near(g, p), D = new Float64Array(g.nN).fill(Infinity), via = new Int32Array(g.nN).fill(-1), prev = new Int32Array(g.nN).fill(-1), H = [[0, s]]; D[s] = 0;
  while (H.length) {
    const [d, x] = H[0], l = H.pop(); if (H.length) { H[0] = l; let i = 0; for (;;) { let k = 2 * i + 1; if (k >= H.length) break; if (k + 1 < H.length && H[k + 1][0] < H[k][0]) k++; if (H[k][0] >= H[i][0]) break; [H[k], H[i]] = [H[i], H[k]]; i = k; } }
    if (d > D[x]) continue; const A = g.adj[x]; for (let j = 0; j < A.length; j += 2) { const y = A[j + 1], w = d + g.t[A[j]]; if (w < D[y]) { D[y] = w; via[y] = A[j]; prev[y] = x; H.push([w, y]); let i = H.length - 1; while (i) { const q = (i - 1) >> 1; if (H[q][0] <= H[i][0]) break; [H[q], H[i]] = [H[i], H[q]]; i = q; } } }
  }
  /* the bit between the road and the door, at 15 miles an hour */
  const mins = (q) => { const [e, o2] = near(g, q); return D[e] / 600 + (off + o2) / 24 * 60; };
  const way = (q) => { const [e] = near(g, q), P = [q]; let x = e; while (x >= 0) { P.push([g.y(x), g.x(x)]); const v = via[x]; if (v < 0) break; P.push(...g.shape(v, g.b[v] === x && g.a[v] === prev[x])); x = prev[x]; } P.push(p); P.reverse(); let L = 0; for (let i = 1; i < P.length; i++) L += km(P[i - 1], P[i]); return { pts: P, miles: L / 1.609344 }; };
  return { mins, way };
}

/* ---------- the day ---------- */
const clock = (h) => { const m = Math.round(h * 12) * 5, H = Math.floor(m / 60) % 24; return (H % 12 || 12) + ':' + String(m % 60).padStart(2, '0') + (H < 12 ? ' AM' : ' PM'); }, min = (m) => Math.max(1, Math.round(m)), long = (m) => { m = min(m); return m < 60 ? m + (m === 1 ? ' minute' : ' minutes') : Math.floor(m / 60) + (m < 120 ? ' hour' : ' hours') + (m % 60 ? ' ' + m % 60 + ' min' : ''); }, mi = (x) => (x < 10 ? Math.max(.1, x).toFixed(1).replace(/\.0$/, '') : Math.round(x)) + (x.toFixed(1) === '1.0' ? ' mile' : ' miles');
/* close enough to walk: under about half a mile. A little longer than the straight line, at 5 km an hour */
const foot5 = (a, b) => { const d = km(a, b); return d < .65 ? d * 1.2 / 5 * 60 : 0; };
let base = null;
async function plan(o, kind) {
  const g = await net(); if (!base || base.y !== o.y || base.x !== o.x) base = { y: o.y, x: o.x, S: spread(g, [o.y, o.x]) }; const S0 = base.S, best = (l, f) => l.slice().sort((a, b) => f(a) - f(b))[0], m0 = (p) => S0.mins([p.y, p.x]), D = DAYS[kind], town = best(TOWNS, m0), home = [o.y, o.x], coffee = best(COFFEE, (p) => { const w = foot5(home, [p.y, p.x]); return w ? w / 100 : 1 + m0(p); });
  /* the closest one. Mt. Bachelor is the big mountain, so Hoodoo has to be a good deal closer to win */
  const act = best(D.at, (p) => m0(p) - (p === BACH ? 15 : 0)), SA = spread(g, [act.y, act.x]), brew = best(BREW, (p) => SA.mins([p.y, p.x]) + m0(p)), set = self.JOH && JOH.sunset || 18.5;
  const stops = [{ ...coffee, stay: .6 }, { ...act, stay: D.stay }, { ...brew, say: D.brew + ' ' + brew.say + '.', stay: 1.2 }, ...(D.park ? [{ ...town.park, stay: 1.2 }] : []), { ...town.dinner, stay: 1.2, eat: true }, { n: o.line || 'Home', y: o.y, x: o.x, home: true, say: '' }];
  let at = [o.y, o.x], h = D.from; for (const s of stops) { const to = [s.y, s.x], f = foot5(at, to); s.fromHome = at[0] === o.y && at[1] === o.x; if (f) { s.walk = true; s.mins = f; s.miles = km(at, to) * 1.2 / 1.609344; s.pts = [at, to]; } else { const q = s.fromHome ? S0 : spread(g, at), w = q.way(to); s.mins = q.mins(to); s.miles = w.miles; s.pts = w.pts; } if (s.eat) h = Math.max(h, 17.5 - s.mins / 60); s.leave = h; s.arrive = h + s.mins / 60; h = s.arrive + (s.stay || 0); /* on foot from home: back home for the car */ if (s.walk && s.fromHome) h += s.mins / 60; else at = to; }
  const far = kind === 'ski' ? [[(act === BACH ? HOODOO : BACH).n, m0(act === BACH ? HOODOO : BACH)]] : [];
  return { stops, set, also: [...far, ...ALSO.map(([n, l]) => [n, Math.min(...l.map((q) => S0.mins(q)))])] };
}

/* ---------- the look ---------- */
const css = el('style'); css.textContent = `
#app .dy-r{position:absolute;left:0;top:0;width:100%!important;height:100%!important;max-width:none!important;z-index:1;pointer-events:none}
#app .mh-p.dy .t{display:flex;align-items:baseline;gap:12px;margin:0 0 6px!important;font:600 17px/1.3 var(--sans)!important;color:#fff!important;font-variant-numeric:tabular-nums}
#app .mh-p.dy .bars{display:flex;gap:6px;margin:14px 0 0}#app .mh-p.dy .bars i{flex:1;height:3px;background:rgba(255,255,255,.26);overflow:hidden}#app .mh-p.dy .bars i::before{content:"";display:block;height:100%;background:#fff;transform:scaleX(var(--v,0));transform-origin:0 50%}
#app .mh-p.dy .nx{min-height:48px;margin:0;padding:0 22px;border:2px solid #fff;border-radius:0;background:none;color:#fff;font:600 16px/1 var(--sans);cursor:pointer}
#app .mh-p.dy .acts{display:flex;flex-wrap:wrap;gap:0 24px}#app .mh-p.dy>div+div:not(.x){margin-top:12px}
:is(#app .mh-p.dy,dialog.jp-ask.dy-d) .kinds{display:flex;gap:8px;margin:0 0 4px}:is(#app .mh-p.dy,dialog.jp-ask.dy-d) .kd{flex:1;min-height:52px;margin:0;padding:0 6px;border:2px solid #fff;border-radius:0;background:#fff;color:#0e0e0e;font:600 17px/1.1 var(--sans);cursor:pointer}#app .mh-p.dy.end .kd{min-height:44px;background:none;color:#fff;font-size:16px}dialog.jp-ask.dy-d .kinds{margin:18px 0 0!important}dialog.jp-ask.dy-d .kd{border:2px solid #0e0e0e!important;background:#fff!important;color:#0e0e0e!important}@media(hover:hover){#app .mh-p.dy .kd:hover{background:var(--red);border-color:var(--red);color:#fff}}
.dy-l{list-style:none;margin:10px 0 0!important;padding:0!important}.dy-l li{display:grid;grid-template-columns:78px minmax(0,1fr) auto;gap:10px;margin:0!important;padding:7px 0!important;border-top:1px solid rgba(255,255,255,.2);font:500 16px/1.35 var(--sans);font-variant-numeric:tabular-nums}.dy-l b{font-weight:600}.dy-l span:last-child{white-space:nowrap}
.dy-f{margin:10px 0 0!important;font:400 14px/1.45 var(--sans)!important}#app .mh-p.dy .dy-f{color:#c4c4c8!important}#app .mh-p.dy .dy-f a{color:inherit!important}
dialog.jp-ask.dy-d .dy-l li{border-color:#ddd;color:#0e0e0e}dialog.jp-ask.dy-d .dy-f{color:#5c5c5c}
dialog.jp-ask.dy-a .tw{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0}dialog.jp-ask.dy-a .tw button{width:auto;min-height:44px;margin:0;padding:0 16px;border:2px solid #0e0e0e;border-radius:0;background:#fff;color:#0e0e0e;font:600 16px/1 var(--sans);cursor:pointer}dialog.jp-ask.dy-a .tw button:hover{background:#0e0e0e;color:#fff}
#app .jo.dy-e .jo-pad{visibility:hidden!important}#app .mh-p.dy.end{max-height:calc(100svh - 190px);overflow:auto;overscroll-behavior:contain}
dialog.jp-ask.dy-d .dy-go{margin:14px 0 4px!important}
.dy-w{position:fixed;z-index:2147483000;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));max-width:420px;margin:0 auto;padding:18px 20px;box-sizing:border-box;background:#0e0e0e;color:#fff;border-top:3px solid #C8102E}.dy-w p{margin:0 0 12px!important;color:#fff!important;font:600 18px/1.35 var(--sans)!important}.dy-w button{min-height:44px;margin:0;padding:0 18px;border:2px solid #fff;border-radius:0;background:none;color:#fff;font:600 16px/1 var(--sans);cursor:pointer}
@media(max-width:767px){#app .mh-p.dy.end{padding-top:14px;gap:0}#app .mh-p.dy.end h2{font-size:23px!important}#app .mh-p.dy.end .dy-l{margin-top:6px!important}#app .mh-p.dy.end .dy-l li{grid-template-columns:70px minmax(0,1fr) auto;gap:8px}#app .mh-p.dy.end .dy-f{margin-top:6px!important;font-size:13px!important}#app .mh-p.dy{padding-top:16px;padding-bottom:20px}#app .mh-p.dy h2{font-size:30px!important}#app .mh-p.dy.end .dy-l li{padding:5px 0!important;font-size:15px}#app .mh-p.dy.end .go{min-height:52px;margin-top:10px}#app .mh-p.dy .nx{min-height:44px}}
@media(min-width:900px){#app .mh-p.dy .acts{justify-content:flex-end}#app .mh-p.dy.end{align-items:start}}
`; document.head.append(css);

/* ---------- on the map ---------- */
let panel, pin, line, run = 0, now = null, A, D, y0 = -1;
const stepH = () => { const s = $('.jo-step'), r = $('.jo-room').getBoundingClientRect(), b = s && s.getBoundingClientRect(); return b && b.height ? Math.max(0, r.bottom - b.top) : 0; };
const middle = () => { const [, H] = JOH.size(), r = JOH.roof(), p = panel.offsetHeight + stepH(); return Math.min(.62, Math.max(.16, (r + (H - r - p) * .6) / H)); };
function board() {
  if (!panel) { panel = el('div', 'mh-p dy'); pin = el('div', 'mh-pin'); pin.append(el('b')); line = el('canvas', 'dy-r'); line.setAttribute('aria-hidden', 'true'); $('.jo-room').append(line, panel, pin); }
  $('.jo').classList.add('mh'); JOH.panel = panel; let on = null;
  JOH.tick = () => {
    if (!now) return; const h = now.pin, p = h && JOH.where(h), ok = !!(p && p.on && JOH.ready() && p.y < JOH.size()[1] - stepH() - panel.offsetHeight - 6), show = ok ? 'visible' : 'hidden'; if (ok) pin.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)'; if (pin.style.visibility !== show) pin.style.visibility = show;
    panel.style.bottom = stepH() + 'px'; const off = !JOH.ready() || !$('.jo-card').hidden; if (off !== on) { on = off; panel.classList.toggle('off', off); line.style.visibility = off ? 'hidden' : ''; } if (!off) draw(); if (now.beat) now.beat();
  };
}
/* the road itself, drawn over the map: white under red, and only where no hill is in front of it */
function draw() {
  const [W, H] = JOH.size(), k = Math.min(2, devicePixelRatio || 1); if (line.width !== Math.round(W * k) || line.height !== Math.round(H * k)) { line.width = Math.round(W * k); line.height = Math.round(H * k); } const c = line.getContext('2d'); c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H); if (!now.road) return; c.lineJoin = c.lineCap = 'round';
  const P = now.road.map((h) => { const p = JOH.where(h); return p && !p.hid && p.x > -W && p.x < 2 * W && p.y > -H && p.y < 2 * H ? [p.x, p.y] : null; });
  for (const [w, col] of [[9, 'rgba(255,255,255,.95)'], [5, '#C8102E']]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); let up = true; for (const p of P) { if (!p) { up = true; continue; } if (up) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]); up = false; } c.stroke(); }
}
function write(top, h, says, acts, end) {
  panel.textContent = ''; panel.classList.toggle('end', !!end); $('.jo').classList.toggle('dy-e', !!end); const l = el('div'), r = el('div'), t = el('h2', '', h), x = el('button', 'x', '\u00d7'); t.tabIndex = -1; x.type = 'button'; x.setAttribute('aria-label', 'Close and go back to the whole map'); x.addEventListener('click', bye); if (top) l.append(el('p', 't', top)); l.append(t); [].concat(says).filter(Boolean).forEach((q) => l.append(q.nodeType ? q : el('p', '', q))); acts.forEach((n) => r.append(n)); panel.append(l, r, x); panel.style.bottom = stepH() + 'px'; return t;
}
const thin = (p, n) => { if (p.length <= n) return p; const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + km(p[i - 1], p[i])); const out = []; let k = 0; for (let i = 0; i < n; i++) { const x = L[L.length - 1] * i / (n - 1); while (k < p.length - 2 && L[k + 1] < x) k++; const f = (x - L[k]) / ((L[k + 1] - L[k]) || 1); out.push([p[k][0] + (p[k + 1][0] - p[k][0]) * f, p[k][1] + (p[k + 1][1] - p[k][1]) * f]); } return out; };

const calmer = (s) => s.replace(/\b[A-Z]{2,}\b/g, (w) => /^(NW|NE|SW|SE|US|OR)$/.test(w) ? w : w[0] + w.slice(1).toLowerCase());
/* the 3D map can take a good while on a phone. As long as it is still coming, wait for it and say so; the list is one press away. Only the time somebody is looking counts */
async function mapped(gone) {
  let t = 0, w = null, out = ''; const end = (v) => { if (w) w.remove(); return v; };
  for (;;) {
    if (gone()) return end('gone'); if (out) return end(out);
    if (self.JOH) { if (JOH.flat()) return end('no'); JOH.map(); if (JOH.ready()) return end('yes'); } else if (t > 12000 && !$('.jo')) return end('no');
    if (t > 90000) return end('no'); if (t > 1800 && !w) { w = el('div', 'dy-w'); w.setAttribute('role', 'status'); w.append(el('p', '', 'Getting the 3D map ready for your flyover'), button('', 'Show the list instead', () => { out = 'no'; })); document.body.append(w); }
    await wait(120); if (!document.hidden) t += 120;
  }
}
async function go(o, kind) {
  o = { ...o, line: calmer(o.line) };
  const me = ++run, gone = () => me !== run; if (A && A.open) A.close(); houseBye(); now = { ...o }; y0 = y0 < 0 ? scrollY : y0; if (o.key !== undefined) history.replaceState(history.state, '', '#a-day=' + o.key + (kind ? '~' + kind : '')); let k = kind; const ready = net(); ready.catch(() => 0);
  const map = await mapped(gone); if (gone()) return;
  let H0 = null, all = null; if (map === 'yes') { H0 = JOH.place(o.y, o.x); if (!JOH.inside(H0)) H0 = null; }
  if (!H0) { k = k || season(); try { all = await plan(o, k); } catch (e) { all = null; } if (!gone()) flat(o, all, k); return; }
  /* the way there gives the roads time to load */
  board(); now.pin = H0; JOH.house = H0; $('b', pin).textContent = 'Home'; JOH.hour(k ? DAYS[k].from : 9); const picked = k ? Promise.resolve(k) : new Promise((ok) => { write('', 'A day from ' + o.line, 'What kind of day do you want?', [choose('', ok)]); }); if (k) write('', o.line, 'Working out the drives from here.', []);
  const leg = (f) => new Promise((ok) => { let t = 0; const end = () => { clearInterval(t); ok(); }; f(end); t = setInterval(() => { if (gone() || now && now.skip) end(); }, 80); });
  await leg((f) => JOH.down(H0, middle(), f)); if (gone()) return; JOH.rest(); k = await picked; if (gone()) return; if (o.key !== undefined) history.replaceState(history.state, '', '#a-day=' + o.key + '~' + k); JOH.hour(DAYS[k].from); try { all = await plan(o, k); } catch (e) { if (gone()) return; flat(o, null, k); return; } if (gone()) return;
  if (calm) { close0(o, all, H0, k); return; }
  let prev = o.line; for (let i = 0; i < all.stops.length; i++) {
    const s = all.stops[i], P = thin([...s.pts], 320).map((p) => JOH.spot(p[0], p[1])), T = JOH.place(s.y, s.x); if (!JOH.inside(T)) continue; P[P.length - 1] = T; const bars = () => { const b = el('div', 'bars'); b.setAttribute('aria-hidden', 'true'); all.stops.forEach((x, j) => { const e = el('i'); e.style.setProperty('--v', j < i ? 1 : 0); b.append(e); }); return b; };
    now.road = P; now.pin = T; now.skip = false; JOH.house = T; $('b', pin).textContent = s.home ? 'Home' : s.n; const b = bars();
    write(clock(s.leave), s.home ? 'Home by ' + clock(s.arrive) : s.n, [(s.walk ? 'A ' + min(s.mins) + ' minute walk from ' : long(s.mins) + ' from ') + (s.fromHome ? 'home' : prev.replace(/^The /, 'the ')) + (s.walk ? '.' : ', ' + mi(s.miles) + '.'), b], [Object.assign(el('div', 'acts'), {})]);
    const ts = $('.t', panel), bar = b.children[i], acts = $('.acts', panel); acts.append(button('nx', i < all.stops.length - 1 ? 'Next stop' : 'See the day', () => { now.skip = true; }));
    JOH.hour(Math.min(23.8, s.arrive)); now.beat = () => { const v = JOH.along(); if (now.stay) return; ts.textContent = clock(s.leave + (s.arrive - s.leave) * v); bar.style.setProperty('--v', (v * .8).toFixed(3)); };
    now.stay = false; await leg((f) => JOH.trail(P, T, middle(), f)); if (gone()) return; now.beat = null; now.stay = true; ts.textContent = clock(s.arrive); bar.style.setProperty('--v', 1); const say = $('p:not(.t)', panel); if (s.say && !now.skip) say.textContent = s.say; prev = s.n;
    if (!now.skip) await leg((f) => JOH.linger(T, middle(), s.home ? 1.4 : 3, f)); if (gone()) return; if (now.skip && i < all.stops.length - 1) now.skip = false;
  }
  close0(o, all, H0, k);
}
function choose(not, then) { const w = el('div', 'kinds'); const first = season(); Object.keys(DAYS).filter((x) => x !== not).sort((a, b) => (b === first) - (a === first)).forEach((x) => w.append(button('kd', DAYS[x].name, () => then(x)))); return w; }
const rows = (all) => { const u = el('ul', 'dy-l'); all.stops.forEach((s) => { const li = el('li'); li.append(el('span', '', clock(s.arrive)), el('b', '', s.home ? 'Back home' : s.n), el('span', '', min(s.mins) + (s.walk ? ' min walk' : ' min'))); u.append(li); }); return u; };
const foot = (all) => { const p = el('p', 'dy-f'); p.append(all.also.map(([n, m]) => n.replace(/^The nearest /, '') + ' ' + min(m) + ' min').join(', ') + '. Estimated times, without traffic or snow. Check hours before you go. Roads: '); const a = el('a', '', '\u00a9 OpenStreetMap'); a.href = 'https://www.openstreetmap.org/copyright'; a.target = '_blank'; a.rel = 'noopener'; p.append(a, '.'); return p; };
/* the whole day on one card, and one thing to do about it */
function acts(o, k) {
  const a = el('a', 'go', 'Ask me about living here'), c = button('re', 'Copy this day\u2019s link', async () => { const u = location.origin + '/#a-day=' + (o.key !== undefined ? o.key : slug(o)) + '~' + k; try { if (navigator.share && matchMedia('(hover:none)').matches) await navigator.share({ title: 'A day from ' + o.line, url: u }); else { await navigator.clipboard.writeText(u); c.textContent = 'Copied'; setTimeout(() => { c.textContent = 'Copy this day\u2019s link'; }, 2400); } } catch (e) { /* they closed it */ } });
  a.href = 'sms:' + TEL + '?body=' + encodeURIComponent('Hi James, I just looked at a day from ' + o.line + '. '); a.dataset.ask = o.line; const w = el('div', 'acts'); w.append(c, button('re', 'Try another home', askFor)); return [choose(k, (x) => go(o, x)), a, w];
}
function close0(o, all, H0, k) {
  now.beat = null; now.skip = false; now.road = null; now.pin = H0; JOH.house = H0; $('b', pin).textContent = 'Home'; const t = write('', DAYS[k].name + ' from ' + o.line, [rows(all), foot(all)], acts(o, k), true); JOH.linger(H0, middle(), 2.4, () => { if (now) JOH.rest(); }); t.focus({ preventScroll: true });
}
/* no map on this device, or not yet: the same day as a list. If the map turns up after all, the flyover is one press away */
function flat(o, all, k) {
  if (panel) { panel.remove(); pin.remove(); line.remove(); panel = pin = line = null; JOH.off(); $('.jo').classList.remove('mh'); }
  if (D) D.remove(); D = shell('dy-d mh-n', DAYS[k].name + ' from ' + o.line); if (all) { D.append(rows(all), foot(all)); } else D.append(el('p', 's', 'I couldn\u2019t work out the drives just now. Please try again in a moment, or call me at ' + NUM + '.')); const a = el('a', 'fly', 'Ask me about living here'); a.href = 'sms:' + TEL; a.dataset.ask = o.line; a.style.cssText = 'display:flex;align-items:center;justify-content:center;text-decoration:none;box-sizing:border-box'; a.addEventListener('click', () => D.close()); D.append(a); if (all) { const c = choose(k, (x) => { const d = D; go(o, x); d.close(); }); a.before(c); } const me = run, d = D; D.addEventListener('close', () => { clearInterval(late); if (me === run) { now = null; clean(); } }); D.showModal(); const late = setInterval(() => { if (!all || !self.JOH || !JOH.ready() || !d.open) return; clearInterval(late); const b = button('fly dy-go', 'Play the flyover', () => { go(o, k); d.close(); }); $('.dy-l', d).before(b); }, 400);
}

/* ---------- which home? ---------- */
function askFor() {
  if (!A) {
    A = shell('mh-a dy-a', 'A day from your next home'); const f = el('form'), i = el('input'), l = el('label', '', 'An address'), b = el('button', '', 'Show me the day'), ul = el('ul', 'l'), e = el('p', 'e'), tw = el('div', 'tw'); i.id = 'dyI'; l.htmlFor = 'dyI'; i.type = 'text'; i.autocomplete = 'off'; i.placeholder = 'House number and street'; i.maxLength = 120; b.type = 'submit'; e.setAttribute('role', 'status');
    TOWNS.forEach((t) => tw.append(button('', t.k, () => go({ line: 'downtown ' + t.k, town: t.k, y: t.y, x: t.x, key: t.k.toLowerCase().replace(' ', '-') })))); f.append(l, i, ul, b); A.append(el('p', 's', 'Pick a home, then a ski day, a golf day or a bike day. You\u2019ll see the coffee shop, the brewery, dinner and every drive in between.'), f, e, el('p', 'n', 'No address yet? Start from a town.'), tw); let me = 0, t = 0; const pick = (o) => go({ ...o, key: slug(o) });
    const look = async (sent) => { const v = i.value, m = /^\s*(\d{1,6})\s+(\S.*)$/.exec(v), id = ++me; if (!m) { ul.textContent = ''; if (sent) e.textContent = 'Start with the house number, then the street.'; return; } let r; try { r = match(await list(+m[1]), v); } catch (x) { if (id === me && sent) e.textContent = 'The address list isn\u2019t answering. Please try again in a moment.'; return; } if (id !== me) return; e.textContent = ''; if (sent && r.length === 1) { pick(r[0]); return; } ul.textContent = ''; r.slice(0, 5).forEach((o) => { const li = el('li'), k = button('', o.line, () => pick(o)); k.append(el('span', '', o.town ? o.town + ', Oregon' : 'Oregon')); li.append(k); ul.append(li); }); if (sent) e.textContent = r.length ? 'Which one is it?' : 'I can\u2019t find that one. Check the number, or type only the first part of the street name.'; };
    i.addEventListener('input', () => { clearTimeout(t); e.textContent = ''; t = setTimeout(look, 180); }); f.addEventListener('submit', (x) => { x.preventDefault(); clearTimeout(t); look(true); }); A.addEventListener('close', () => { if (!now) clean(); });
  }
  net().catch(() => 0); if (!A.open) A.showModal(); if (matchMedia('(hover:hover)').matches) $('#dyI', A).focus(); else $('h2', A).focus({ preventScroll: true });
}
const clean = () => { if (/^#a-day\b/.test(location.hash)) history.replaceState(history.state, '', location.pathname + location.search); };
function bye() { run++; now = null; const s = $('.jo'); if (s) s.classList.remove('mh', 'dy-e'); if (panel) { panel.remove(); pin.remove(); line.remove(); panel = pin = line = null; if (self.JOH) { JOH.hour(-1); JOH.off(); } } clean(); y0 = -1; }
async function start() {
  if (self.JPDAY) { const o = self.JPDAY; self.JPDAY = null; go({ ...o, key: slug({ line: o.line, town: o.town || '' }) }); return; }
  const m = /^#a-day(?:=([^~]+)(?:~(\w+))?)?$/.exec(location.hash), kind = m && DAYS[m[2]] ? m[2] : undefined; if (!m || now) return; if (!m[1]) { askFor(); return; } let v = m[1]; try { v = decodeURIComponent(v); } catch (e) { /* as it is */ } v = v.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); const t = TOWNS.find((x) => x.k.toLowerCase() === v); if (t) { go({ line: 'downtown ' + t.k, town: t.k, y: t.y, x: t.x, key: v.replace(' ', '-') }, kind); return; }
  net().catch(() => 0); let o = null; try { o = await find(v); } catch (e) { /* the list isn't answering */ } if (o) go({ ...o, key: slug(o) }, kind); else askFor();
}
addEventListener('hashchange', start); addEventListener('jp:day', (e) => { if (e.detail) { self.JPDAY = e.detail; start(); } }); start();
