/* jamespagerealtor.com, the lower half of the homepage. Loaded by jp.js when the page has a .jo block. Each part stands alone: when one can't run, that section stays as it was.
   1. The last section: evening comes on behind the phone number as it scrolls in (sky.js?end).  2. A picture beside each blog post.
   3. The address check: an aerial photo that flies to the address while it is typed.  4. The words for each situation, in the empty half of that section.
   5. How many homes are for sale beside the towns, the prices and the kinds of home (data/lights.json, every morning).  6. Prices by town, in order. */
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
const HERE = import.meta.url.startsWith('blob:') ? 'https://raw.githubusercontent.com/jamespge-hub/realestate/main/site/' : new URL('.', import.meta.url).href, blob = import.meta.url.startsWith('blob:');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, thin = (navigator.connection || {}).saveData, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const near = (e, f, m) => { const o = new IntersectionObserver((l) => { if (l.some((x) => x.isIntersecting)) { o.disconnect(); f(); } }, { rootMargin: m || '900px' }); o.observe(e); };
const once = (e, k) => { if (!e || e.dataset[k]) return false; e.dataset[k] = 1; return true; };

const CSS = `
/* 1 the last section */
#app .je{position:absolute;inset:0;z-index:0;overflow:hidden;opacity:0;transition:opacity 1s;background:#1b2740}
#app .je.live{opacity:1}#app .je canvas{position:absolute;left:0;top:0;width:100%!important;height:100%!important;max-width:none!important;pointer-events:none}
#app .je .je-pic{position:absolute;max-width:none!important;visibility:hidden}
#app .jp-end.eve{background:#1b2740!important}
#app .jp-end>.jp-wrap{position:relative;z-index:2}
#app .jp-end.eve :is(.jp-h2,.jp-num,p){color:#fff!important;transition:color .8s}
#app .jp-end.eve .jp-num{text-shadow:0 0 40px rgba(14,22,40,.28)}
#app .jp-end.eve .jp-peak{background:none!important;-webkit-mask:none!important;mask:none!important}
#app:has(.jo) .jp-end .jp-next{gap:12px;align-items:center}
#app:has(.jo) .jp-end .jp-next :is(a,button){display:inline-flex;align-items:center;justify-content:center;min-height:56px;padding:0 26px;margin:0;border:0;border-radius:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.75);background:rgba(14,14,14,.28);color:#fff!important;font:600 var(--t3)/1.2 var(--sans);text-decoration:none!important;cursor:pointer;transition:background .25s,color .25s}
#app:has(.jo) .jp-end .jp-next a[href^=sms]{background:#fff;color:#111!important;box-shadow:none}
@media(hover:hover){#app:has(.jo) .jp-end .jp-next :is(a,button):hover{background:#C8102E;color:#fff!important;box-shadow:none}}
@media(max-width:767px){#app:has(.jo) .jp-end .jp-next{bottom:150px}#app:has(.jo) .jp-end .jp-next button{display:none}#app:has(.jo) .jp-end .jp-next a{min-width:220px}}
/* 2 blog */
#app#app:has(.jo) .md-blog .blog-jump:has(.bl-p){display:grid!important;grid-template-columns:minmax(150px,3fr) minmax(0,9fr);column-gap:var(--gut);align-items:center;padding:22px 0!important}
#app .bl-p{display:block;overflow:hidden;aspect-ratio:3/2;background:#dfe6ea}#app .bl-p img{display:block;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;object-position:50% 42%;transition:scale 1s cubic-bezier(.2,.8,.2,1)}
#app#app:has(.jo) .md-blog .blog-jump:has(.bl-p) .blog-title{text-wrap:balance}
@media(hover:hover){#app#app:has(.jo) .md-blog .blog-jump:has(.bl-p):hover{translate:none}#app .blog-jump:hover .bl-p img{scale:1.06}#app#app:has(.jo) .md-blog .blog-jump:hover .blog-title{text-decoration:underline;text-decoration-color:var(--red);text-decoration-thickness:3px;text-underline-offset:7px}}
@media(max-width:767px){#app#app:has(.jo) .md-blog .blog-jump:has(.bl-p){grid-template-columns:104px minmax(0,1fr);column-gap:16px;align-items:start}#app .bl-p{aspect-ratio:1}#app#app:has(.jo) .md-blog .blog-jump:has(.bl-p) .blog-title{font-size:24px!important;line-height:1.12!important}#app#app:has(.jo) .md-blog .blog-jump:has(.bl-p) .blog-description{display:none!important}}
/* 3 the address check */
#app#app .tl-a.air{position:relative;isolation:isolate;display:flex!important;flex-direction:column;justify-content:flex-end;align-items:flex-start!important;gap:26px;box-sizing:border-box;min-height:clamp(560px,78vh,780px);margin:clamp(34px,3.6vw,60px) calc(var(--pad)*-1) clamp(30px,3vw,48px)!important;padding:clamp(28px,3.4vw,56px) var(--pad)!important;border:0!important;background:#1d2420!important;color:#fff!important}
#app .ar{position:absolute;inset:0;z-index:-1;overflow:hidden}#app .ar canvas{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;filter:brightness(1.22) saturate(1.12) contrast(1.04)}
#app .ar::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(12,16,14,.28),rgba(12,16,14,0) 14%,rgba(12,16,14,0) 26%,rgba(12,16,14,.76) 56%,rgba(12,16,14,.92))}
#app#app .tl-a.air :is(h3,p){color:#fff!important;max-width:30em}#app#app .tl-a.air h3{font-size:var(--s2)!important}
#app#app .tl-a.air #tlF input{flex:1!important;min-width:0}#app#app .tl-a.air #tlF{position:relative;width:100%!important;max-width:860px;margin:0!important;padding:0 8px 0 20px!important;border:0!important;background:#fff!important}
#app .ar-i{position:absolute;left:50%;top:38%;width:0;height:0;z-index:1;opacity:0;transition:opacity .4s}#app .ar-i.on{opacity:1}
#app .ar-i i{position:absolute;left:-34px;top:-34px;width:68px;height:68px;box-sizing:border-box;border:4px solid #C8102E;border-radius:50%!important;box-shadow:0 0 0 2px #fff,inset 0 0 0 2px #fff}
#app .ar-i.on i{animation:ar-in .7s cubic-bezier(.2,1.4,.4,1) both}@keyframes ar-in{from{scale:3;opacity:0}}
#app .ar-i b{position:absolute;left:50px;top:-22px;padding:0 14px;background:#fff;color:#111;font:600 var(--t3)/44px var(--sans);white-space:nowrap}
#app .ar-c{position:absolute;right:12px;top:10px;z-index:1;margin:0!important;color:#fff;font:500 13px/1.4 var(--sans);text-shadow:0 0 6px #000,0 0 2px #000}
@media(max-width:767px){#app#app .tl-a.air{min-height:640px;gap:18px}#app .ar-i{top:30%}#app .ar-i b{left:0;top:44px;translate:-50% 0;max-width:78vw;overflow:hidden;text-overflow:ellipsis}#app#app .tl-a.air #tlF{padding:0 6px 0 14px!important}#app#app .tl-a.air #tlF input{height:64px!important;padding-right:12px!important;font:500 17px/1.3 var(--sans)!important;letter-spacing:0;text-overflow:ellipsis}#app#app .tl-a.air #tlF button{padding:0 20px!important}#app .ar-c{right:auto;left:var(--pad);top:12px;font-size:12px}}
@media(prefers-reduced-motion:reduce){#app .ar-i.on i{animation:none}}
/* 4 situations */
#app .sx{display:none}
@media(min-width:1000px){#app#app .st-w:has(.sx){min-height:560px}#app .sx{display:block;position:absolute;right:var(--pad);top:50%;translate:0 -50%;width:min(38vw,620px);color:#fff}#app#app .sx p{margin:0!important;color:#fff!important;max-width:none!important;font:600 var(--s2)/1.18 var(--serif)!important;letter-spacing:-.014em!important;text-wrap:balance}
#app .sx::before{content:"";display:block;width:64px;height:3px;margin:0 0 24px;background:var(--red)}#app#app#app .st-w li>a[data-on]>b{text-decoration:underline;text-decoration-color:var(--red);text-decoration-thickness:2px;text-underline-offset:7px}}
/* 5 counts */
#app#app#app .ct{display:block;margin:5px 0 0;color:#fff;font:500 15px/1.3 var(--sans)!important;letter-spacing:-.01em!important;white-space:nowrap;font-variant-numeric:tabular-nums}
#app#app .jp-links li>a:has(.cn){display:flex!important;justify-content:space-between;gap:16px}#app .cn{color:#555;font-weight:500;font-variant-numeric:tabular-nums}
#app#app#app p.cn-n{display:block!important;visibility:visible!important;opacity:1!important;margin:16px 0 0!important;color:#555!important;font:500 var(--t2)/1.5 var(--sans)!important}
/* 6 prices */
#app#app .tb-l.rk{display:flex!important;flex-direction:column}#app .tb-l.rk li{background:#fff}`;
{ const s = el('style'); s.id = 'jp-lower'; s.textContent = CSS; document.head.append(s); }

/* ---------- 1. the evening ---------- */
function evening() {
  { const p = $('.jo-note p'), t = p && p.firstChild; if (t && t.nodeType === 3 && t.data.includes(', from my own video,')) t.data = t.data.replace(', from my own video,', ','); }
  const e = $('#app .jp-end'), hero = $('.jo-pic'), peak = e && $('.jp-peak', e), nx = e && $('.jp-next', e); if (!e || !hero || !peak) return;
  if (nx && once(nx, 'lw')) { const b = el('button', '', 'Send me a message'); b.type = 'button'; b.dataset.ask = ''; const sms = $('a[href^="sms"]', nx); sms ? sms.after(b) : nx.prepend(b); const c = $('a[href="/compare-towns"]', nx); if (c) c.remove(); }
  if (!once(e, 'lw') || calm || thin || blob) return;
  near(e, () => {
    /* only where the first screen's sky is running: the same drawing, the same photo, already loaded */
    if (!$('.jo-dusk.live') && !(self.JPFILM && document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }))) return; const box = el('div', 'je'), img = el('img', 'je-pic'); box.setAttribute('aria-hidden', 'true'); img.alt = '';
    const lay = () => { const w = hero.offsetWidth, h = hero.offsetHeight; if (!w) return; const top = peak.offsetTop + peak.offsetHeight * (innerWidth < 821 ? .15 : .06); img.style.cssText = `width:${w}px!important;height:${h}px!important;left:${hero.offsetLeft}px;top:${top}px;clip-path:${getComputedStyle(hero).clipPath}`; };
    img.crossOrigin = 'anonymous'; img.src = hero.currentSrc || hero.src; box.append(img); e.prepend(box); lay(); addEventListener('resize', lay);
    new MutationObserver(() => e.classList.toggle('eve', box.classList.contains('live'))).observe(box, { attributes: true, attributeFilter: ['class'] });
    import(HERE + 'sky.js?end').catch(() => box.remove());
  }, '700px');
}

/* ---------- 2. blog pictures: his own, matched to the town in the title ---------- */
const VIEW = [[/madras/i, 'sc/madras-w-b.avif'], [/redmond/i, 'sc/redmond-w-b.avif'], [/sisters/i, 'sc/sisters-w-b.avif'], [/sunriver/i, 'sc/sunriver-w-b.avif'], [/la pine/i, 'sc/lapine-w-b.avif'], [/prineville/i, 'sc/prineville-w-b.avif'], [/sell|cost|price|rate|market/i, 'img/old-mill.webp'], [/bend/i, 'img/bend-river.webp']], SPARE = ['img/bachelor-day.webp', 'sc/crest-w-b.avif', 'sc/bend-w-b.avif', 'img/bend-river.webp'];
function blog() {
  const used = new Set($$('#app .bl-p img').map((i) => i.dataset.v));
  $$('#app .md-blog .blog-jump').forEach((a) => { if (!once(a, 'lw')) return; const t = ($('.blog-title', a) || a).textContent, v = (VIEW.find(([r, f]) => r.test(t) && !used.has(f)) || [])[1] || SPARE.find((f) => !used.has(f)); if (!v) return; used.add(v); const p = el('span', 'bl-p'), i = el('img'); i.loading = 'lazy'; i.decoding = 'async'; i.alt = ''; i.dataset.v = v; i.onerror = () => p.remove(); i.src = HERE + v; p.append(i); a.prepend(p); });
}

/* ---------- 3. the address check, from the air ---------- */
const TILE = (z, x, y) => `https://imagery.oregonexplorer.info/arcgis/rest/services/OSIP_2022/OSIP_2022_WM/ImageServer/tile/${z}/${y}/${x}`;
const POINTS = 'https://services8.arcgis.com/8PAo5HGmvRMlF2eU/arcgis/rest/services/Oregon_Address_Points/FeatureServer/0/query?returnGeometry=true&outSR=4326&f=json&resultRecordCount=200&outFields=ADDRESS_FULL,Post_Code&where=';
const merc = (lat, lon) => [(lon + 180) / 360, .5 - Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) / (2 * Math.PI)];
function aerial() {
  const a = $('#app .tl-a'), form = $('#app #tlF'); if (!a || !form || !once(a, 'lw') || thin) return;
  near(a, () => {
    const box = el('div', 'ar'), c = el('canvas'), g = c.getContext('2d', { alpha: false }), pin = el('div', 'ar-i'), tag = el('b'), T = new Map(), small = innerWidth < 768; if (!g) return; box.setAttribute('aria-hidden', 'true'); pin.append(el('i'), tag); box.append(c, pin);
    let W = 0, H = 0, D = 1, on = false, busy = 0, raf = 0, trip = null, last = 0, tried = 0, got = 0, shown = false, leg = 0; const START = merc(44.0588, -121.3142), V = { x: START[0], y: START[1], z: small ? 15.6 : 16.2 }, queue = [];
    const FX = () => a.classList.contains('tk') && innerWidth >= 1000 ? .73 : .5, FY = () => a.classList.contains('tk') ? innerWidth >= 1000 ? .3 : 180 / Math.max(1, H) : small ? .30 : .38; /* where the pin stands (pick.js moves it clear of its list) */
    const size = () => { const r = box.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width * d), h = Math.round(r.height * d); if (!w || !h || (c.width === w && c.height === h && W)) return kick(); W = r.width; H = r.height; D = d; c.width = w; c.height = h; draw(performance.now()); /* drawn again at once, so it is never seen empty */ kick(); };
    /* newest first, six at a time; a tile that is far out of the picture when its turn comes is skipped */
    const pump = () => { while (busy < 6 && queue.length) { const t = queue.pop(); if (t.want < performance.now() - 1500) { T.delete(t.k); continue; } busy++; tried++; const i = new Image(); i.decoding = 'async'; i.onload = () => { busy--; got++; t.i = i; t.born = performance.now(); if (!shown && got > 5) show(); kick(); pump(); }; i.onerror = () => { busy--; t.bad = 1; t.used = 0; pump(); }; i.src = TILE(t.z, t.x, t.y); } };
    const tile = (z, x, y, ask) => { const k = z + '/' + x + '/' + y; let t = T.get(k); if (!t && ask) { t = { k, z, x, y }; T.set(k, t); queue.push(t); if (T.size > 700) for (const [q, o] of T) { if (T.size < 520) break; if (o.i && o.used < performance.now() - 4000) T.delete(q); } } if (t) { t.want = t.used = performance.now(); } return t; };
    const cover = (v, L, f) => { const s = 2 ** v.z * 256, n = 2 ** L, w = s / n, x0 = v.x * s - W * FX(), y0 = v.y * s - H * FY(); for (let y = Math.floor(y0 / w); y * w < y0 + H; y++) for (let x = Math.floor(x0 / w); x * w < x0 + W; x++) f(x, y, x * w - x0, y * w - y0, w); };
    function draw(now) {
      g.setTransform(D, 0, 0, D, 0, 0); g.fillStyle = '#1d2420'; g.fillRect(0, 0, W, H); const L = clamp(Math.round(V.z + (D > 1 ? .5 : .1)), 9, 19); let wait = false;
      cover(V, Math.max(9, L - 3), (x, y) => tile(Math.max(9, L - 3), x, y, true));
      cover(V, L, (x, y, X, Y, w) => { const t = tile(L, x, y, true), o = t && t.i ? clamp((now - t.born) / 260, 0, 1) : 0; if (o < 1) { wait = wait || o > 0; for (let u = 1; u < 11 && L - u > 7; u++) { const q = tile(L - u, x >> u, y >> u, false); if (q && q.i) { const m = 2 ** u, e = 256 / m; g.globalAlpha = 1; g.drawImage(q.i, (x % m) * e, (y % m) * e, e, e, X, Y, w + .6, w + .6); break; } } } if (o) { g.globalAlpha = o; g.drawImage(t.i, X, Y, w + .6, w + .6); } }); g.globalAlpha = 1; pump(); return wait;
    }
    function frame(now) {
      raf = 0; if (!on) return; const dt = Math.min(60, now - (last || now)); let more = false;
      if (trip) { if (!trip.t) trip.t = now; const p = clamp((now - trip.t) / trip.d, 0, 1); Object.assign(V, trip.at(p < .5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2)); more = true; if (p === 1) { const f = trip.end; trip = null; if (f) f(); } }
      else if (!calm && !pin.classList.contains('on')) { V.x += dt * 9e-12 * 2 ** (17 - V.z) * 2.2; more = true; if (now - last < 30) { raf = requestAnimationFrame(frame); return; } }
      last = now; if (draw(now)) more = true; if (more) raf = requestAnimationFrame(frame);
    }
    const kick = () => { if (!raf && on && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
    /* up, across and down again: the smooth path of van Wijk and Nuij, so the ground never rushes by */
    function go(x, y, z, end) {
      const w0 = W / (256 * 2 ** V.z), w1 = W / (256 * 2 ** z), a0 = { x: V.x, y: V.y, z: V.z }, dx = x - a0.x, dy = y - a0.y, d2 = dx * dx + dy * dy, d1 = Math.sqrt(d2), R = 1.3; let S, at; const Z = (w) => Math.log2(W / (256 * w));
      if (d1 < w0 * .02) { S = Math.log(w1 / w0) / R; at = (t) => ({ x: a0.x + t * dx, y: a0.y + t * dy, z: a0.z + (z - a0.z) * t }); }
      else { const b0 = (w1 * w1 - w0 * w0 + R ** 4 * d2) / (2 * w0 * R * R * d1), b1 = (w1 * w1 - w0 * w0 - R ** 4 * d2) / (2 * w1 * R * R * d1), r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1); S = (r1 - r0) / R; at = (t) => { const s = t * S, c0 = Math.cosh(r0), u = w0 / (R * R * d1) * (c0 * Math.tanh(R * s + r0) - Math.sinh(r0)); return { x: a0.x + u * dx, y: a0.y + u * dy, z: Z(w0 * c0 / Math.cosh(R * s + r0)) }; }; }
      const fin = { x, y, z }, path = at; at = (t) => t >= 1 ? fin : path(t); const Lz = clamp(Math.round(z + (D > 1 ? .5 : .1)), 9, 19), need = [], ask = (v, L) => cover(v, L, (p, q) => need.push(tile(L, p, q, true)));
      /* the photos for the whole way first (coarse ones on the way, sharp ones where it lands), and only then does it set off */
      ask(fin, Lz); [.12, .3, .5, .7, .88].forEach((t) => { const v = path(t); ask(v, clamp(Math.round(v.z) - 1, 9, 19)); }); ask(fin, Lz - 3); pump();
      const t0 = performance.now(), me = ++leg, has = () => need.filter((t) => t.i || t.bad).length / need.length, landed = () => { if (me !== leg) return; need.forEach((t) => { t.want = t.used = performance.now(); }); if (has() > .92 || performance.now() - t0 > 14000) { if (end) end(); } else setTimeout(landed, 120); };
      const hold = () => { if (me !== leg) return; need.forEach((t) => { t.want = t.used = performance.now(); }); pump(); if (has() < .8 && performance.now() - t0 < 2600) return setTimeout(hold, 80); fly(); }, fly = () => {
      if (calm) { Object.assign(V, fin); kick(); return landed(); } trip = { at, d: clamp(Math.abs(S) * 520, 1100, 4200), end: landed }; kick(); }; hold();
    }
    function show() { shown = true; a.classList.add('air'); if (!box.isConnected) { a.prepend(box); const p = el('p', 'ar-c', 'Aerial photo: State of Oregon, 2022'); a.append(p); } size(); }
    /* the address: the first one the box suggests, looked up in the State of Oregon's address points */
    let timer = 0, now = '', seq = 0; const LONG = { NW: 'NORTHWEST', NE: 'NORTHEAST', SW: 'SOUTHWEST', SE: 'SOUTHEAST', N: 'NORTH', S: 'SOUTH', E: 'EAST', W: 'WEST', ST: 'STREET', AVE: 'AVENUE', AV: 'AVENUE', RD: 'ROAD', DR: 'DRIVE', LN: 'LANE', CT: 'COURT', CIR: 'CIRCLE', PL: 'PLACE', BLVD: 'BOULEVARD', HWY: 'HIGHWAY', TRL: 'TRAIL', TER: 'TERRACE', PKWY: 'PARKWAY', LP: 'LOOP', MT: 'MOUNT', PT: 'POINT', SQ: 'SQUARE', RDG: 'RIDGE', XING: 'CROSSING' };
    /* the state writes every word out ("20782 Southeast Iron Horse Lane"), the box shortens them */
    const plain = (s) => s.toUpperCase().replace(/['\u2019.]/g, '').split(/[^A-Z0-9]+/).filter(Boolean).map((w) => LONG[w] || w).join(' ');
    async function look(words, name) {
      const m = plain(words).match(/^(\d+) (.+?)(?: (\d{5}))?$/); if (!m) return; const me = ++seq;
      try { const r = await fetch(POINTS + encodeURIComponent('Add_Number=' + m[1] + " AND County IN ('Deschutes County','Crook County','Jefferson County')"), { signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined }), j = await r.json(); if (me !== seq) return;
        const q = m[1] + ' ' + m[2], f = (j.features || []).filter((o) => { const t = plain(o.attributes.ADDRESS_FULL || ''); return t && (q === t || q.startsWith(t + ' ')) && (!m[3] || !o.attributes.Post_Code || String(o.attributes.Post_Code) === m[3]); })[0]; if (!f || !f.geometry) return;
        const [x, y] = merc(f.geometry.y, f.geometry.x); pin.classList.remove('on'); go(x, y, small ? 18.4 : 18.7, () => { if (me !== seq) return; tag.textContent = name; pin.classList.add('on'); }); } catch (e) { /* the box still works on its own */ }
    }
    const watch = () => { const o = $('[role=option]', form); if (!o) return; const t = o.textContent.trim().replace(/\s+/g, ' '); if (t === now) return; clearTimeout(timer); timer = setTimeout(() => { now = t; const street = (o.firstElementChild || o).textContent.trim(); look(t, street || t); }, 420); };
    new MutationObserver(watch).observe(form, { childList: true, subtree: true, characterData: true });
    { const r = a.getBoundingClientRect(); W = innerWidth; H = Math.max(560, r.height); } on = true; draw(performance.now());
    new IntersectionObserver((l) => { on = l[l.length - 1].isIntersecting; if (on) kick(); }, { rootMargin: '60px' }).observe(a); document.addEventListener('visibilitychange', kick); new ResizeObserver(() => { if (shown) size(); }).observe(box);
  }, '1000px');
}

/* ---------- 4. situations: the sentence that belongs to each line ---------- */
function situations() {
  const w = $('#app .st-w'); if (!w || !once(w, 'lw')) return; const L = $$('li>a', w).map((a) => [a, ($(':scope>span', a) || {}).textContent]).filter((x) => x[1] && x[1].trim()); if (L.length < 3) return;
  const x = el('div', 'sx'), p = el('p'); x.setAttribute('aria-hidden', 'true'); x.append(p); w.append(x); let cur = null, an = null;
  const set = ([a, t]) => { if (cur === a) return; if (cur) delete cur.dataset.on; const first = !cur; cur = a; a.dataset.on = 1; const put = () => { p.textContent = t.trim(); }; if (first || calm || !p.animate) return put(); if (an) an.cancel(); an = p.animate([{ opacity: 1 }, { opacity: 0, translate: '0 -8px' }], { duration: 130 }); an.onfinish = () => { put(); an = p.animate([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); }; };
  L.forEach((o) => ['pointerenter', 'focus'].forEach((k) => o[0].addEventListener(k, () => set(o)))); set(L[0]);
}

/* ---------- 5. counts ---------- */
const TOWN = { bend: 'bend', redmond: 'redmond', prineville: 'prineville', sisters: 'sisters', 'la pine': 'lapine', sunriver: 'sunriver', madras: 'madras' }; let data = null, asked = 0;
async function counts() {
  if (!asked) { asked = 1; for (const u of ['https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/lights.json', 'https://cdn.jsdelivr.net/gh/jamespge-hub/realestate@main/data/lights.json']) { try { const r = await fetch(u); if (r.ok) { data = await r.json(); break; } } catch (e) { /* the next one */ } } }
  if (!data || Date.now() - new Date(data.checked + 'T12:00:00Z') > 4 * 864e5) return; /* an old count is no count */
  $$('#app .md-featured-area a').forEach((a) => { const t = $('.site-title', a), k = t && TOWN[t.textContent.replace(/\u00a0/g, ' ').trim().toLowerCase()], n = k && data.towns[k]; if (n && !$('.ct', a)) t.append(el('span', 'ct', n.toLocaleString('en-US') + ' for sale')); });
  const B = $('#app .jp-links'), N = data.links; if (!B || !N) return; let any = 0; $$('li>a', B).forEach((a) => { if ($('.cn', a)) return; const n = N[a.textContent.trim()]; if (n) { a.append(el('span', 'cn', n.toLocaleString('en-US'))); any = 1; } });
  if (any && !$('.cn-n', B.parentElement)) B.after(el('p', 'cn-n', 'Homes for sale in Deschutes, Crook and Jefferson counties on ' + new Date(data.checked + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) + '. Source: Oregon Data Share.'));
}

/* ---------- 6. prices by town: highest first, or fastest first, and the rows trade places ---------- */
function rank() {
  const u = $('#app .tb-l'); if (!u || !once(u, 'lw')) return; const li = $$(':scope>li', u), val = (l) => parseFloat(($('em', l) || {}).textContent.replace(/[^\d.]/g, '')) || 0; if (li.length < 3) return; u.classList.add('rk'); let t = 0;
  const sort = (move) => { const money = /\$/.test(($('em', li[0]) || {}).textContent), a = li.map((l, i) => [l, val(l), i]).sort((x, y) => (money ? y[1] - x[1] : x[1] - y[1]) || x[2] - y[2]), was = li.map((l) => l.offsetTop); a.forEach(([l], i) => { l.style.order = i; }); if (move && !calm) li.forEach((l, i) => { const d = was[i] - l.offsetTop; if (d) l.animate([{ translate: `0 ${d}px` }, { translate: '0 0' }], { duration: 750, easing: 'cubic-bezier(.3,0,.1,1)' }); }); };
  sort(false); new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => sort(true), 60); }).observe(u, { childList: true, characterData: true, subtree: true });
}

const all = () => [evening, blog, aerial, situations, counts, rank].forEach((f) => { try { const p = f(); if (p && p.catch) p.catch(() => 0); } catch (e) { /* that section stays as it was */ } });
all(); addEventListener('jp:tend', all);
