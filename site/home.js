/* jamespagerealtor.com homepage motion: the drone picture, the front door, the low sun and the night flight. Loaded by jp.js when the page has a .jh block. */
import { $, $$, calm, BASE, scan, bar, spare, bring } from './jp.js';
const M = BASE + 'home/', small = matchMedia('(max-width:820px)').matches, slim = matchMedia('(max-width:560px)').matches, net = navigator.connection || {}, thin = net.saveData || /2g|3g/.test(net.effectiveType || '');
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ease = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); };
const pics = (list) => list.map((u) => { const i = new Image(); i.decoding = 'async'; i.onerror = () => { i.onerror = null; i.src = spare(u); }; i.src = u; return i; }), all = (a) => a && a.every((x) => x.complete && x.naturalWidth), near = (el, k) => { const r = el.getBoundingClientRect(); return r.top < innerHeight * k && r.bottom > -innerHeight * .4; };

/* pictures written into the page: if one was turned away, ask GitHub for it */
const retry = (t) => { if (t.dataset.again || !/jsdelivr/.test(t.currentSrc || t.src)) return; t.dataset.again = 1; $$('source', t.parentNode).forEach((s) => { s.srcset = spare(s.srcset); }); t.src = spare(t.src); };
document.addEventListener('error', (e) => { if (e.target.tagName === 'IMG') retry(e.target); }, true);
/* the newer homepage opens with open.js; this file then only runs the parts further down */
$$('.jh img,.jf img').forEach((t) => { if (t.complete && !t.naturalWidth) retry(t); });

/* ---------- the opening ---------- */
const hero = $('.jh'), dial = $('.jh-time'), fly = $('.jh-fly'), still = $('.jh-still');
let n = 1, held = false, reel, pen, t0, last = 0;
const readN = () => { if (!hero) return; n = held ? 1 - dial.value / 100 : parseFloat(getComputedStyle(hero).getPropertyValue('--n')) || 0; const b = hero.getBoundingClientRect(), k = n > .42 || -b.top > b.height * .3 ? 'over' : 'sky'; if (hero.dataset.ground !== k) { hero.dataset.ground = k; bar(); } if (!held && document.activeElement !== dial) dial.value = Math.round(100 - n * 100); };
if (dial) dial.addEventListener('input', () => { held = true; hero.style.animation = 'none'; hero.style.setProperty('--n', (1 - dial.value / 100).toFixed(3)); readN(); });
if (hero && !calm && matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); hero.style.setProperty('--px', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3)); hero.style.setProperty('--py', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3)); });
const cw = slim ? 548 : 1568;
if ($('.ask')) $('.ask').dataset.ground = 'dark'; if ($('.st')) $('.st').dataset.ground = 'over';
/* real drone frames, played back and forth */
function film(now) {
  if (!all(reel) || now - last < 32) return; last = now;
  if (t0 === undefined) { t0 = now; still.style.visibility = 'hidden'; }
  const pos = calm ? 7 : 7.5 - 7.5 * Math.cos((now - t0) / 15000 * 2 * Math.PI + 1.4), a = Math.min(14, Math.floor(pos)), f = pos - a;
  const put = (base, k, o) => { if (o < .01) return; pen.globalAlpha = o; pen.drawImage(reel[base + (k > 7 ? 1 : 0)], 0, (k % 8) * 440, cw, 440, 0, 316, cw, 440); };
  pen.clearRect(0, 0, cw, 756);
  if (n < .995) { put(0, a, 1); put(0, a + 1, f); }
  put(2, a, n); put(2, a + 1, n * f); pen.globalAlpha = 1;
}

/* ---------- through the front door, into the first home on his live list ---------- */
const gate = $('.jg'); let G;
function door() {
  const card = $('.md-house .house-grid-item'), img = card && $('.house-preview img', card), src = img && (img.currentSrc || img.src || img.dataset.src || '');
  const price = card && $('.house-price', card), addr = card && $('.house-address', card), by = card && $('.house-provided', card), link = card && $('a[href*="listing-detail"]', card), logo = card && $('.house-mls-logo', card);
  if (!gate || !src || !price || !addr || !by || !link) return;
  const pic = new Image(); pic.alt = 'Photo of ' + addr.textContent.trim(); pic.src = src.replace(/\/w\d+_original_/, '/w1200_original_'); pic.onerror = () => { pic.onerror = null; pic.src = src; };
  $('.jg-photo').append(pic); $('.jg-price').textContent = price.textContent.replace(/\s+/g, '');
  const facts = $('.jg-facts'), line = (t) => { facts.append(t, document.createElement('br')); };
  line(addr.textContent.trim()); line($$('.house-basic>*', card).map((x) => x.textContent.trim()).filter(Boolean).join(', ')); line(by.textContent.trim());
  const a = document.createElement('a'); a.href = link.getAttribute('href'); a.textContent = 'See photos and details'; facts.append(a);
  if (logo) { const l = logo.cloneNode(); l.removeAttribute('class'); l.style.cssText = 'display:block;height:40px;width:auto;box-sizing:border-box;margin:16px 0 0;padding:5px 9px;background:#fff'; facts.append(l); }
  gate.classList.add('on'); G = { room: $('.jg-room'), photo: $('.jg-photo'), mask: $('.jg-mask'), lift: $('.jg-lift'), word: $('.jg-home') }; hang(); step();
}
function hang() {
  if (!G) return; const w = G.word; w.style.transform = 'none';
  const a = w.getBoundingClientRect(), o = $('.jg-o', w).getBoundingClientRect(), b = $('.jg-base', w).getBoundingClientRect(), em = parseFloat(getComputedStyle(w).fontSize);
  w.style.transformOrigin = Math.round(o.left - a.left + em * .085) + 'px ' + Math.round(b.bottom - a.top - em * .205) + 'px';
}
function step() {
  if (!G) return;
  const h = G.room.offsetHeight, w = G.room.offsetWidth, r = gate.getBoundingClientRect(), p = calm ? 1 : clamp(-r.top / (gate.offsetHeight - h), 0, 1), t = Math.min(1, p / .66);
  G.word.style.transform = 'scale(' + Math.exp(Math.pow(t, 1.5) * 3.1).toFixed(4) + ')';
  const gone = calm || p > .64; G.mask.style.opacity = 1 - clamp((p - .44) / .18, 0, 1); G.mask.style.visibility = G.lift.style.visibility = gone ? 'hidden' : 'visible';
  /* once inside, the photo settles into its own full frame so nothing in it is cut off */
  const e = ease(.56, .86, p), top = w < 1180 ? 54 : 88, fw = w <= 820 || h > w ? w : Math.min(w * .74, (h - top) * 1.5), fh = fw / 1.5, mixs = (a, b) => (a + (b - a) * e).toFixed(1) + 'px', s = G.photo.style;
  s.left = mixs(0, w - fw); s.top = mixs(0, top); s.width = mixs(w, fw); s.height = mixs(h, fh);
  G.photo.firstElementChild.style.scale = (1.2 - .2 * Math.min(1, p / .8)).toFixed(4);
  G.room.style.setProperty('--in', ease(.66, .9, p).toFixed(3));
}

/* ---------- the low sun behind the ten questions ---------- */
const low = $('.st'); let L;
if (low) { const d = document.createElement('div'); d.className = 'jl'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<img alt="" loading="lazy" decoding="async" src="' + M + (small ? 'low-t' : 'low') + '.avif">' + (small || thin ? '' : '<canvas width="1341" height="756"></canvas>'); low.prepend(d); L = { c: $('canvas', d) }; }
function glow(now) {
  if (!low || !near(low, 2.5)) return;
  if (L.c && !L.im) { L.im = pics([M + 'l0.avif', M + 'l1.avif']); L.g = L.c.getContext('2d'); return; }
  if (!L.c || !near(low, 1) || now - (L.at || 0) < 33 || !all(L.im) || (calm && L.at)) return;
  L.at = now; const pos = calm ? 5 : 5.5 - 5.5 * Math.cos(now / 9000 * Math.PI), a = Math.min(10, Math.floor(pos)), f = pos - a, put = (k, o) => { L.g.globalAlpha = o; L.g.drawImage(L.im[k > 5 ? 1 : 0], 0, (k % 6) * 756, 1341, 756, 0, 0, 1341, 756); };
  put(a, 1); if (f > .01) put(a + 1, f); L.g.globalAlpha = 1;
}
function dusk() {
  if (!low || calm || !near(low, 1.2)) return; const b = low.getBoundingClientRect(), h = innerHeight, y = innerWidth < 1180 ? 70 : 104;
  if ($('.jf')) low.style.setProperty('--dusk', ease(h * 1.2, h * .3, b.bottom).toFixed(3));
  $$('li a', low).forEach((a) => a.style.setProperty('--o', clamp((a.getBoundingClientRect().top - y) / 60, 0, 1).toFixed(2)));
}

/* ---------- the night flight ---------- */
const T = [['madras', 'Madras', 'Looking west at Mt. Jefferson', '163424392/madras', 375], ['prineville', 'Prineville', 'Looking west past Redmond and Bend', '163106447/prineville', 437], ['redmond', 'Redmond', 'Looking west at the Three Sisters', '163106446/redmond', 497], ['sisters', 'Sisters', 'Looking southwest at the Three Sisters', '163106448/sisters', 730], ['bend', 'Bend', 'Looking west at Mt. Bachelor', '163106445/bend', 725], ['sunriver', 'Sunriver', 'Looking northwest at Mt. Bachelor', '163106451/sunriver', 825], ['lapine', 'La Pine', 'Looking north at Mt. Bachelor', '163106449/la-pine', 385]];
const BOX = { madras: [644561, 4937940, 656561, 4949940], prineville: [668741, 4901863, 680741, 4913863], redmond: [641035, 4897872, 654035, 4910872], sisters: [611847, 4901518, 622847, 4912518], bend: [629038, 4872417, 644038, 4887417], sunriver: [620185, 4851786, 633185, 4864786], lapine: [613135, 4831054, 626135, 4844054] };
const sec = $('.jf'), q = (s) => $(s, sec), nav = $$('.jf-nav button'); let F, state = 0, stop = 5, awake = false, wk = 0, shown, mark, avg = 17, tuned, told, span = 'January through November 2026';
function show(k) {
  stop = k; const t = T[k]; q('.jf-price').textContent = '$' + t[4] + 'K'; q('.jf-name').textContent = 'Median sale price in ' + t[1] + ', ' + span + '.'; const a = q('.jf-link'); a.href = '/neighborhood/' + t[3]; a.textContent = 'See homes in ' + t[1]; q('.jf-look').textContent = t[2];
  nav.forEach((b, i) => b.setAttribute('aria-pressed', i === k));
}
nav.forEach((b, k) => b.addEventListener('click', () => { if (state === 2) $$('.jf-stop')[k].scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); else show(k); }));
const wake = (v) => { awake = v; const b = q('.jf-go'); b.textContent = v ? 'Back to night' : 'Wake up here'; b.setAttribute('aria-pressed', v); };
if (sec) q('.jf-go').addEventListener('click', () => wake(!awake));
const flat = () => { state = 3; sec.classList.remove('on'); if (F) F.ready = false; q('.jf-view').style.opacity = 0; q('.jf-ask').style.opacity = 1; q('.jf-foot').style.opacity = 1; q('.jf-foot').style.visibility = 'visible'; q('.jf-hint').style.opacity = 0; sec.style.setProperty('--w', 0); sec.dataset.ground = 'over'; };
async function begin() {
  state = 1; const c = q('.jf-view');
  try {
    if (thin || (navigator.deviceMemory && navigator.deviceMemory < 3)) throw 0;
    await bring('flight.js'); const K = window.CentralOregonFlight, d = M + 'geo/', s = small ? 's/' : '';
    F = new K(c, { height: d + 'height.webp', maps: d + s + 'maps.avif', region: d + s + 'region.avif', night: d + 'night.json', water: d + 'water.webp', crest: d + 'crest.webp', moon: d + 'moon.webp', towns: T.map((t) => ({ src: d + s + t[0] + '.avif', box: BOX[t[0]] })) }, { calm, top: innerWidth < 1180 ? 74 : 108, clear: 100, pixels: small ? 900000 : 2300000 });
    F.auto = true; F.p = -1; c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); flat(); });
    if (!calm) sec.addEventListener('pointermove', (e) => { F.px = e.clientX / innerWidth * 2 - 1; F.py = e.clientY / innerHeight * 2 - 1; });
    await document.fonts.load('600 80px myFont-CrimsonText-SemiBold').catch(() => 0); await F.load(); if (state === 1) { state = 2; sec.classList.add('on'); scan(); }
  } catch (e) { flat(); }
}
/* if the picture can't keep up it is drawn smaller. If that doesn't make it quicker, the device is only saving power, so it gets its sharpness back */
let slow = 0, sharp = 1, saving = false;
function pace(now) {
  if (slow) { if (avg > slow * .88) { F.scale = sharp; saving = true; } slow = 0; tuned = now; }
  else if (avg > (saving ? 50 : 25) && F.scale > .5) { slow = avg; sharp = F.scale; F.scale *= .8; tuned = now; }
  else if (avg < 12.5 && F.scale < 1 && now - tuned > 6000) { F.scale = Math.min(1, F.scale * 1.1); tuned = now; }
}
function flight(now, dt, gap) {
  if (!sec || state === 3 || !near(sec, 2.6)) return;
  if (state === 0) { begin(); return; }
  if (state !== 2 || !F.ready) return;
  const r = sec.getBoundingClientRect(), h = innerHeight; if (r.top > h || r.bottom < 0) return;
  const x = clamp(-r.top / (r.height - h), 0, 1) * 8, i = Math.min(7, Math.floor(x)), to = -1 + i + ease(.16, .84, x - i);
  F.p += calm ? Math.round(to) - F.p : (to - F.p) * (1 - Math.exp(-dt * 5.5)); if (Math.abs(to - F.p) < 4e-4) F.p = to;
  F.white = i === 7 ? ease(.72, .985, x - 7) : 0;
  const k = clamp(Math.round(F.p), 0, 6), off = Math.abs(F.p - k); if (stop !== k) show(k); if (awake && off > .36) wake(false);
  wk = calm ? +awake : clamp(wk + (awake ? dt / 5 : -dt / 2.2), 0, 1); F.wake = ease(0, 1, wk); F.late = wk >= 1 ? Math.min(.13, (F.late || 0) + dt * .006) : (F.late || 0) * F.wake;
  const m = F.p.toFixed(3) + F.wake + F.w + F.white; if (calm && m === mark) return; mark = m;
  F.draw(now); if (!shown) { shown = true; q('.jf-view').style.opacity = 1; q('.jf-ask').style.opacity = 0; }
  if (gap < 200) { avg = avg * .94 + gap * .06; tuned = tuned || now; if (now - tuned > 1500) pace(now); }
  const see = F.p > -.5 ? (1 - ease(.17, .42, off)) * (1 - F.white) : 0, foot = q('.jf-foot').style; foot.opacity = see; foot.visibility = see < .02 ? 'hidden' : 'visible';
  q('.jf-hint').style.opacity = 1 - ease(-.96, -.72, F.p); sec.style.setProperty('--w', F.white.toFixed(3)); q('.jf-line i').style.transform = 'scaleX(' + clamp((F.p + .5) / 7, 0, 1).toFixed(4) + ')';
  const g = F.white > .4 ? 'sky' : 'over'; if (sec.dataset.ground !== g) { sec.dataset.ground = g; bar(); }
  const mm = Math.round(F.clock * 60) % 1440, hr = Math.floor(mm / 60), txt = ((hr + 11) % 12 + 1) + ':' + String(mm % 60).padStart(2, '0') + (hr < 12 ? ' AM' : ' PM'); if (told !== txt) { told = txt; q('.jf-clock').textContent = txt; }
}
/* this year's medians, from the file his site already reads */
if (sec) fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/market.json').then((r) => r.json()).then((d) => {
  const y = d.towns.bend.year, mo = (s, o) => new Date(s.slice(0, 10) + 'T12:00:00').toLocaleDateString('en-US', o), a = mo(y.from, { month: 'long' }), b = mo(y.to, { month: 'long', year: 'numeric' });
  if (T.every((t) => d.towns[t[0]] && d.towns[t[0]].year.median > 5e4 && d.towns[t[0]].year.to === y.to)) { T.forEach((t) => { t[4] = Math.round(d.towns[t[0]].year.median / 1000); }); span = b.startsWith(a) ? b : a + ' through ' + b; show(stop); }
}).catch(() => 0);

/* ---------- one clock for all of it ---------- */
let was = 0, seen = 0;
function tick(now) {
  requestAnimationFrame(tick); const gap = now - (was || now); was = now;
  const r = hero && hero.getBoundingClientRect();
  if (hero && r.bottom > 0) { if (now < 9000 || held || n > 0) readN(); if (pen) film(now); }
  if (now - seen > 250) { seen = now; }
  glow(now); flight(now, Math.min(.1, gap / 1000), gap);
}
const onScroll = () => { const r = hero && hero.getBoundingClientRect(); if (hero && r.bottom > 0) { hero.style.setProperty('--sink', calm ? 0 : clamp(-r.top / (r.height * .6), 0, 1).toFixed(3)); readN(); } step(); dusk(); };
let wait = 0; addEventListener('scroll', () => { if (!wait) wait = requestAnimationFrame(() => { wait = 0; onScroll(); }); }, { passive: true });
addEventListener('resize', () => { hang(); onScroll(); });
door(); if (gate && !G) { let k = 0; const again = setInterval(() => { door(); if (G || ++k > 20) clearInterval(again); if (G) scan(); }, 500); }
scan(); onScroll(); requestAnimationFrame(tick);
/* the moving picture waits until the page itself has finished loading */
const start = () => setTimeout(() => { if (thin || !hero) return; const x = slim ? '-t.avif' : '.avif'; fly.width = cw; pen = fly.getContext('2d'); reel = pics(['d0', 'd1', 'n0', 'n1'].map((f) => M + f + x)); }, 300);
if (document.readyState === 'complete') start(); else addEventListener('load', start);
