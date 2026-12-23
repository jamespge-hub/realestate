/* jamespagerealtor.com Buy page: the night flight above the home search, and the few things the search needs with a flight on top of it. Loaded by jp.js when the page has a .jb block. */
import { $, $$, calm, BASE, scan, bar, bring } from './jp.js';
const root = document.documentElement, sec = $('.jb'), q = (s) => $(s, sec), mq = (s) => matchMedia(s), net = navigator.connection || {};
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
const thin = net.saveData || /2g|3g/.test(net.effectiveType || '') || (navigator.deviceMemory && navigator.deviceMemory < 3), small = mq('(max-width:820px)').matches, wide = mq('(min-width:768px)'), tall = mq('(orientation:portrait)');
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ease = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); };
/* a search in the address means the visitor already knows what they want: no flight, straight to the homes. Lofty writes the three counties, the map zoom and page 1 into the address by itself, so those don't count. The style tag in buy.html runs the same test before the page is painted. */
const picked = () => { try { const s = new URLSearchParams(location.search), c = JSON.parse(s.get('condition') || '{}'), l = c.location || {}; return +s.get('page') > 1 || Object.keys(c).some((k) => k !== 'location') || Object.keys(l).some((k) => k !== 'county' || l[k].length !== 3) || [...s.keys()].some((k) => !/^(listingSource|condition|uiConfig|zoom|page)$|^(utm_|mc_|_|gclid|gbraid|wbraid|fbclid|msclkid)/.test(k)); } catch (e) { return true; } };

const T = [['madras', 'Madras', 'Looking west at Mt. Jefferson', 375], ['prineville', 'Prineville', 'Looking west past Redmond and Bend', 437], ['redmond', 'Redmond', 'Looking west at the Three Sisters', 497], ['sisters', 'Sisters', 'Looking southwest at the Three Sisters', 730], ['bend', 'Bend', 'Looking west at Mt. Bachelor', 725], ['sunriver', 'Sunriver', 'Looking northwest at Mt. Bachelor', 825], ['lapine', 'La Pine', 'Looking north at Mt. Bachelor', 385]];
const BOX = { madras: [644561, 4937940, 656561, 4949940], prineville: [668741, 4901863, 680741, 4913863], redmond: [641035, 4897872, 654035, 4910872], sisters: [611847, 4901518, 622847, 4912518], bend: [629038, 4872417, 644038, 4887417], sunriver: [620185, 4851786, 633185, 4864786], lapine: [613135, 4831054, 626135, 4844054] };
const ROWS = { t: [['Where do you', 'want to', 'wake up?']], w: [['Where do you want', 'to wake up?']] };
const HOLD = 5.4, ASK = 3.6;
let F, state = 0, at = -1, tour = !calm, still = false, mine = false, held = 0, lap = 0, awake = false, wk = 0, was = 0, share = 0, raf = 0, redraw = false, avg = 17, tuned = 0, told, lit = 0, span = ['January through November 2026', 'Jan through Nov 2026'], away;

/* ---------- the words over the picture ---------- */
const words = q('.jb-ask'), row = q('.jb-row'), hint = q('.jb-hint'), play = q('.jb-play'), see = q('.jb-see');
const nav = $$('.jb-nav a').map((a, k) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'jb-t'; b.textContent = T[k][1]; b.append(document.createElement('i')); b.setAttribute('aria-pressed', 'false'); T[k].href = a.getAttribute('href'); a.replaceWith(b); return b; });
function show(k) {
  if (k < 0) return; const t = T[k]; q('.jb-price').textContent = '$' + t[3] + 'K';
  q('.jb-says').innerHTML = 'Median sale price<span class="l"> in ' + t[1] + ', ' + span[0] + '.</span><span class="s">, ' + span[1] + '.</span>'; see.href = t.href; see.textContent = 'See homes in ' + t[1]; q('.jb-look').textContent = t[2]; row.dataset.k = k;
}
const fill = (k, f) => nav.forEach((b, i) => b.style.setProperty('--f', i === k ? f : 0));
const press = (k) => nav.forEach((b, i) => b.setAttribute('aria-pressed', i === k));
const see01 = (el, o) => { el.style.opacity = o; el.style.visibility = o < .02 ? 'hidden' : 'visible'; };
/* the button says what it will do: pause while the flight is running by itself, play the rest of the time */
function label() { const on = tour && !still; play.setAttribute('aria-pressed', on); play.setAttribute('aria-label', on ? 'Pause the flight' : 'Play the flight'); }
const wake = (v) => { awake = v; const b = q('.jb-go'); b.textContent = v ? 'Back to night' : 'Wake up here'; };

/* ---------- where to fly ---------- */
function go(k, own) {
  if (own) { tour = false; mine = true; row.setAttribute('aria-live', 'polite'); label(); }
  if (k === at) return; at = k; held = 0; lap++; press(k); fill(k, own ? 1 : 0);
  if (state === 2) F.fly(k); else { show(k); see01(row, k < 0 ? 0 : 1); see01(hint, k < 0 ? 1 : 0); see01(words, k < 0 ? 1 : 0); if (state === 1) mine = true; }
}
nav.forEach((b, k) => b.addEventListener('click', () => go(k, true)));
q('.jb-go').addEventListener('click', () => { tour = false; mine = true; label(); fill(at, 1); wake(!awake); });
play.addEventListener('click', () => { if (tour && !still) still = true; else { still = false; tour = true; held = 1e3; lap = 0; row.setAttribute('aria-live', 'off'); if (awake) wake(false); } label(); });
if (calm) play.hidden = true;
const about = q('.jb-about'); document.addEventListener('click', (e) => { if (!about.contains(e.target)) about.open = false; }); document.addEventListener('keydown', (e) => { if (e.key === 'Escape') about.open = false; });
see01(row, 0); label();

/* ---------- the flight ---------- */
const flat = () => { state = 3; sec.classList.remove('on'); if (F) F.ready = false; play.hidden = true; show(Math.max(at, 0)); see01(row, at < 0 ? 0 : 1); see01(hint, at < 0 ? 1 : 0); see01(words, at < 0 ? 1 : 0); fill(at, 1); };
async function begin() {
  state = 1; let c = q('.jb-view');
  try {
    if (thin) throw 0;
    await bring('flight.js'); const K = window.CentralOregonFlight, d = BASE + 'home/geo/', s = small ? 's/' : '';
    F = new K(c, { height: d + 'height.webp', maps: d + s + 'maps.avif', region: d + s + 'region.avif', night: d + 'night.json', water: d + 'water.webp', crest: d + 'crest.webp', moon: d + 'moon.webp', towns: T.map((t) => ({ src: d + s + t[0] + '.avif', box: BOX[t[0]] })) }, { calm, dusk: 17.3, pixels: small ? (apple ? 2000000 : 1100000) : 2300000 });
    F.auto = true; F.soft = true; F.mute = true; F.p = -1; const mineF = F; c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (F === mineF && state === 2) flat(); });
    await document.fonts.load('600 80px myFont-CrimsonText-SemiBold').catch(() => 0);
    /* it can start before the sharp town pictures are in; they arrive while the question is still up */
    const all = F.load(), ready = new Promise((ok) => { const w = setInterval(() => { if (mineF.ready) { clearInterval(w); ok(); } }, 40); }); all.catch(() => 0); await Promise.race([all, ready]);
    if (state === 1) { state = 2; was = 0; const k = at; lit = performance.now() + 1500; F.t0 = lit / 1000; setup(); F.draw(performance.now()); sec.classList.add('on'); if (k >= 0) { at = -1; go(k, true); } else see01(row, 0); scan(); }
  } catch (e) { flat(); }
}
const setup = () => { F.opt.rows = tall.matches ? ROWS.t : ROWS.w; F.opt.top = parseFloat(getComputedStyle(sec).getPropertyValue('--top')) || 108; F.opt.clear = F.opt.top - 22; };
/* the question is only ever the page's own text, so there is one set of words and it is as sharp as the screen. The picture never draws it (F.mute) */
/* if the picture can't keep up it is drawn smaller. If that doesn't make it quicker, the device is only saving power, so it gets its sharpness back */
let slow = 0, sharp = 1, saving = false;
function pace(now) {
  if (slow) { if (avg > slow * .88) { F.scale = sharp; saving = true; } slow = 0; tuned = now; }
  else if (avg > (saving ? 50 : 25) && F.scale > .5) { slow = avg; sharp = F.scale; F.scale *= .8; tuned = now; }
  else if (avg < 12.5 && F.scale < 1 && now - tuned > 6000) { F.scale = Math.min(1, F.scale * 1.1); tuned = now; }
}
function frame(now) {
  raf = share > 0 && state < 3 ? requestAnimationFrame(frame) : 0;
  const gap = now - (was || now), dt = Math.min(.1, gap / 1000); was = now; if (state !== 2 || !F.ready) return;
  if (F.hop || wk !== +awake) mine = mine || !still; else if (still) mine = false;
  if (still && !mine && !redraw) return; redraw = false;
  if (tour && !still && !F.hop && share > .34) {
    held += dt; const stay = at < 0 ? ASK : HOLD; if (at >= 0) fill(at, Math.min(1, held / stay));
    if (held > stay) { if (at < 6) go(at + 1); else { if (lap > 2) { tour = false; label(); } go(-1); } }
  }
  wk = calm ? +awake : clamp(wk + (awake ? dt / 5 : -dt / 2.2), 0, 1); F.wake = ease(0, 1, wk); F.late = wk >= 1 ? Math.min(.13, (F.late || 0) + dt * .006) : (F.late || 0) * F.wake;
  F.draw(now);
  if (gap < 200) { avg = avg * .94 + gap * .06; tuned = tuned || now; if (now - tuned > 1500) pace(now); }
  const k = clamp(Math.round(F.p), 0, 6), off = Math.abs(F.p - k), o = F.p > -.5 ? 1 - ease(.17, .42, off) : 0; if ((o < .02 || calm) && +row.dataset.k !== Math.max(at, 0)) show(Math.max(at, 0));
  see01(row, o); see01(hint, 1 - ease(.03, .3, F.p + 1)); see01(words, 1 - ease(.02, .24, F.p + 1));
  const mm = Math.round(F.clock * 60) % 1440, hr = Math.floor(mm / 60), txt = ((hr + 11) % 12 + 1) + ':' + String(mm % 60).padStart(2, '0') + (hr < 12 ? ' AM' : ' PM'); if (told !== txt) { told = txt; q('.jb-clock').textContent = txt; }
}
/* on a phone the picture gives its memory back once the visitor is well into the homes, and is there again when they return */
function park() { if (state !== 2 || share > 0) return; const c = q('.jb-view'), n = c.cloneNode(false); sec.classList.remove('on'); state = 0; F.kill(); F = null; c.replaceWith(n); n.style.opacity = ''; tour = false; still = false; at = -1; press(-1); fill(-1, 0); wake(false); wk = 0; see01(row, 0); see01(hint, 1); see01(words, 1); label(); }

/* ---------- the search below ---------- */
/* the place where the search fills the window under the header */
const S = () => $('.md-search'), end = () => { const s = S(); return s ? Math.min(root.scrollHeight - innerHeight, Math.round(s.getBoundingClientRect().top + scrollY - 88)) : 0; }, high = () => wide.matches && !gone && scrollY < end() - 2;
let gone = false, up;
function edge() { const h = high(); if (h !== up) { up = h; root.classList.toggle('jb-high', h); } }
const glide = () => scrollTo({ top: end(), behavior: calm ? 'auto' : 'smooth' });
/* a new search while the page is open: the flight steps aside and the homes stay where they are on the screen */
function aside() { gone = true; const s = S(), a = s ? s.getBoundingClientRect().top : 0; root.classList.add(wide.matches ? 'jb-gone' : 'jb-off'); root.classList.remove('jb-high'); if (s && a < innerHeight * .6) scrollBy(0, s.getBoundingClientRect().top - a); else scrollTo(0, 0); share = 0; scan(); }

function start() {
  if (picked()) { root.classList.add('jb-off'); return; }
  show(0); label();
  new IntersectionObserver((l) => {
    share = l[l.length - 1].intersectionRatio; clearTimeout(away);
    if (share > 0) { if (state === 0) begin(); if (!raf) { was = 0; raf = requestAnimationFrame(frame); } } else if (small) away = setTimeout(park, 15000);
    root.classList.toggle('jb-seen', share > .02);
  }, { threshold: [0, .03, .2, .35, .5, 1] }).observe(sec);
  if (!calm && mq('(hover:hover)').matches) sec.addEventListener('pointermove', (e) => { if (!F || performance.now() < lit) return; F.px = e.clientX / innerWidth * 2 - 1; F.py = (e.clientY / sec.offsetHeight) * 2 - 1; });
  addEventListener('resize', () => { if (F) setup(); redraw = true; edge(); });
  addEventListener('scroll', edge, { passive: true }); edge();
  document.addEventListener('wheel', (e) => { const s = S(); if (s && s.contains(e.target) && !e.ctrlKey && high()) e.stopPropagation(); }, { capture: true, passive: true });
  document.addEventListener('focusin', (e) => { const s = S(); if (s && s.contains(e.target) && e.target.matches('input') && high()) glide(); });
  document.addEventListener('click', (e) => { const s = S(); if (s && s.contains(e.target) && !e.target.closest('a[href]') && high()) glide(); });
  const eye = setInterval(() => { if (picked()) { clearInterval(eye); aside(); } }, 300);
  /* this year's medians, from the file his site already reads */
  fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/market.json').then((r) => r.json()).then((d) => {
    const y = d.towns.bend.year, mo = (s, o) => new Date(+s.slice(0, 4), s.slice(5, 7) - 1, 15).toLocaleDateString('en-US', o), say = (m) => { const a = mo(y.from, { month: m }), b = mo(y.to, { month: m, year: 'numeric' }); return b.startsWith(a) ? b : a + ' through ' + b; };
    if (T.every((t) => d.towns[t[0]] && d.towns[t[0]].year.median > 5e4 && d.towns[t[0]].year.to === y.to)) { T.forEach((t) => { t[3] = Math.round(d.towns[t[0]].year.median / 1000); }); span = [say('long'), say('short')]; show(Math.max(at, 0)); }
  }).catch(() => 0);
}
start();
