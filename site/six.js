/* jamespagerealtor.com, the homepage in six moments: film, map, my listings, James, the address check, the evening. Live since December 25, 2026.
   Every word on it comes from the page itself; the sections it leaves out are hidden, not removed. */
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], root = document.documentElement;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const HERE = import.meta.url.startsWith('blob:') ? 'https://raw.githubusercontent.com/jamespge-hub/realestate/main/site/' : new URL('.', import.meta.url).href;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, thin = (navigator.connection || {}).saveData, tall = matchMedia('(max-aspect-ratio:19/20)').matches, phone = matchMedia('(max-width:767px)').matches, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
self.JPSIX = 1; root.classList.add('six');
const Q = 'html.six #app#app#app#app';
const CSS = `
${Q} :is(.ask,.md-blog,.tb,.st,.md-featured-area,.jp-gband,section:has(.jp-links)),${Q} .md-custom-code:has(.st),${Q} .md-custom-code:has(.tl) :has(>p>a[href*="homes.com"]){display:none!important}
html.six.six-hm #app#app#app#app .md-house{display:none!important}
${Q} .jo-head{position:absolute!important;width:1px!important;height:1px!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;clip-path:inset(50%)!important}
${Q}>.jo-note,${Q} main>.jo-note{order:28;display:block!important;margin:0!important;padding:26px var(--pad) 0!important;max-width:none!important;background:#0e0e0e!important;color:#bbb!important}${Q} .jo-note *{color:#bbb!important}${Q} .jo-note p{max-width:78ch}
html.six.six-game #app#app#app#app .jp-gband{display:block!important;order:20!important}
/* Lofty fills these two only once they are on screen, so they wait unseen at the top until the section about James has read them */
html.six:not(.six-raw) #app#app#app#app :is(.md-testimonial,.md-cta-tc-sc){position:absolute!important;top:0!important;left:0!important;width:100%!important;height:100vh!important;margin:0!important;overflow:hidden!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important;z-index:-1!important}
html.six.six-me #app#app#app#app :is(.md-testimonial,.md-cta-tc-sc){display:none!important}
${Q} .tl-w>:not(.tl-a){display:none!important}
/* 1 film */
html.six-film #app#app#app#app .jo-dusk>.jo-word{display:none!important}
.fm{position:absolute;inset:0;z-index:1;overflow:hidden;background:#2a1a24 center/cover no-repeat;color:#fff;transition:opacity .9s,visibility .9s;pointer-events:none}
.jo:is(.blue,.night) .fm{opacity:0;visibility:hidden}
#app .fm video{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;opacity:0;transition:opacity .5s}#app .fm.on video{opacity:1}
.fm::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(10,10,14,.46),rgba(10,10,14,0) 24%,rgba(10,10,14,0) 42%,rgba(10,10,14,.74))}
.fm-t{position:absolute;z-index:2;left:var(--pad);right:var(--pad);bottom:calc(64px + 56px + clamp(48px,5.2vw,92px))}
#app .fm-t span{display:block;margin:0 0 clamp(10px,1.2vw,20px);font:600 clamp(20px,1.9vw,34px)/1.2 var(--sans);letter-spacing:-.012em;color:#fff}
#app .fm-t svg{display:block;width:100%;height:auto;overflow:visible;fill:#fff}#app .fm-t svg.t{display:none}
.fm-p{position:absolute;z-index:2;right:max(var(--pad),250px);bottom:74px;display:flex;align-items:center;gap:18px;font:600 var(--t3)/1.2 var(--sans)}
.fm-p i{display:flex;gap:6px}.fm-p s{display:block;width:34px;height:3px;background:rgba(255,255,255,.38);overflow:hidden}.fm-p s::before{content:"";display:block;height:100%;background:#fff;transform:scaleX(var(--v,0));transform-origin:0 50%}
#app .jo-text{z-index:3}
@media(max-aspect-ratio:19/20){#app .fm-t svg.t{display:block}#app .fm-t svg.w{display:none}.fm-t{bottom:calc(64px + 56px + 112px)}.fm-p{display:none}.fm::after{background:linear-gradient(rgba(10,10,14,.5),rgba(10,10,14,0) 20%,rgba(10,10,14,.12) 30%,rgba(10,10,14,.5) 48%,rgba(10,10,14,.62) 66%,rgba(10,10,14,.86))}}
@media(max-width:1179px),(max-height:520px){.fm-p{display:none}}
/* 1, the usual opening: the film plays once between two looks at Mt. Bachelor, under the page's own title */
.fm.hy{z-index:1;background:none;opacity:0;visibility:hidden}.fm.hy.on{opacity:1;visibility:visible}.jo:is(.blue,.night) .fm.hy{opacity:0;visibility:hidden}
#app .fm.hy video{opacity:1;transition:none}
.fm.hy::after{background:linear-gradient(rgba(10,10,14,.56),rgba(10,10,14,.36) 44%,rgba(10,10,14,.04) 62%,rgba(10,10,14,.62))}
#app .jo-day{transition:opacity .6s}#app .jo-day.off{opacity:0;pointer-events:none}
#app .fm-w{position:absolute;z-index:2;color:#fff;font:600 var(--t3)/1.3 var(--sans);text-shadow:0 1px 14px rgba(0,0,0,.6)}
@media(max-height:360px){#app .jo-word svg{width:78%!important;height:auto!important}}
.fm-t span{text-shadow:0 1px 18px rgba(0,0,0,.45)}
/* 3 my listings */
${Q} .hm{order:3;display:block;position:relative;background:#0e0e0e;color:#fff;margin:0;padding:0}
.hm-1{position:relative;height:calc(100vh + (var(--n) - 1)*85vh)}
.hm-s{position:sticky;top:0;height:100vh;overflow:hidden;background:#0e0e0e}
#app .hm-s a{position:absolute;inset:0;color:#fff!important;text-decoration:none!important}
#app .hm img.ph{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;object-position:0 0}
.hm-g{position:absolute;inset:88px 0 0;overflow:hidden}.hm-s .sh{position:absolute;inset:88px 0 0;background:linear-gradient(rgba(10,10,12,0) 44%,rgba(10,10,12,.88))}
.hm-t{position:absolute;left:var(--pad);right:var(--pad);bottom:clamp(72px,5.6vw,96px);display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:20px 60px;padding-right:200px}
#app#app .hm-t :is(p,h3){margin:0!important;color:#fff!important}
#app#app .hm-t .st8{font:600 var(--t3)/1.3 var(--sans)!important}
#app#app .hm-t h3{font:600 clamp(72px,11.5vw,220px)/.86 var(--serif)!important;letter-spacing:-.045em!important;margin:10px 0 18px!important}
#app#app .hm-t .ad{font:600 clamp(20px,1.9vw,32px)/1.25 var(--sans)!important;letter-spacing:-.012em}
#app#app .hm-t .fa{font:500 var(--t3)/1.5 var(--sans)!important;margin-top:4px!important}
#app#app .hm-t .by{display:flex;align-items:center;gap:14px;margin-top:14px!important;font:500 14px/1.4 var(--sans)!important}
#app .hm-t .by img{height:30px!important;width:auto!important;background:#fff;padding:4px 7px}
.hm-b{display:inline-flex;align-items:center;justify-content:center;width:350px;box-sizing:border-box;min-height:56px;padding:0 28px;background:#fff;color:#111;font:600 var(--t3)/1.2 var(--sans);white-space:nowrap;transition:background .25s,color .25s}
@media(hover:hover){.hm-s a:hover .hm-b{background:var(--red);color:#fff}}
.hm-d{position:absolute;z-index:2;right:calc(var(--pad) + 200px);width:350px;box-sizing:border-box;bottom:calc(clamp(72px,5.6vw,96px) + 72px);min-height:56px;margin:0;padding:0 26px;border:2px solid #fff;border-radius:0;background:rgba(14,14,14,.35);color:#fff;font:600 var(--t3)/1.2 var(--sans);white-space:nowrap;cursor:pointer}@media(hover:hover){.hm-d:hover{background:#fff;color:#111}}
.hm-c{position:absolute;right:var(--pad);top:104px;font:600 var(--t3)/1 var(--sans);font-variant-numeric:tabular-nums;text-shadow:0 0 14px rgba(0,0,0,.6)}
@media(min-width:768px) and (max-width:1179px){.hm-t{padding-right:0;gap:20px 40px}.hm-d{right:var(--pad)}}
@media(max-width:767px){
.hm-1{height:auto}.hm-s{position:relative;height:auto;padding:0 0 46px}#app .hm-s a{position:relative;inset:auto;display:block}
.hm-g{position:static;display:flex;overflow:auto hidden;scroll-snap-type:x mandatory;scrollbar-width:none;gap:3px}.hm-g::-webkit-scrollbar{display:none}
#app .hm img.ph{position:static;flex:0 0 94vw;width:94vw!important;height:auto!important;aspect-ratio:1.12;scroll-snap-align:start}
.hm-s .sh,.hm-c{display:none}.hm-t{position:static;display:block;padding:24px var(--pad) 0}#app#app .hm-t h3{font-size:24vw!important}.hm-d{position:static;display:block;width:calc(100% - 2*var(--pad));margin:10px var(--pad) 0;background:none}.hm-b{margin-top:22px;width:100%;box-sizing:border-box;justify-content:center}}
/* 4 James */
${Q} .me{order:4;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);position:relative;margin:0;padding:0;background:#0e0e0e;color:#fff}
.me-p{position:sticky;top:0;height:100vh;overflow:hidden}.me-p i{position:absolute;inset:0;background:var(--im) 50% 18%/cover no-repeat}
.me-r>div{box-sizing:border-box;min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:120px var(--pad) 120px clamp(40px,5.4vw,110px)}
#app#app .me :is(h2,p,blockquote){margin:0!important;padding:0!important;border:0!important;background:none!important;color:#fff!important}
#app#app .me h2{font:600 clamp(84px,11vw,210px)/.84 var(--serif)!important;letter-spacing:-.05em!important;margin:0 0 clamp(26px,2.6vw,48px)!important}
#app#app .me .big{font:600 clamp(30px,3.2vw,60px)/1.12 var(--serif)!important;letter-spacing:-.022em!important;text-wrap:pretty}
#app#app .me .mid{font:600 clamp(26px,2.35vw,44px)/1.22 var(--serif)!important;letter-spacing:-.016em!important;text-wrap:pretty}
#app#app .me .who{font:600 var(--t3)/1.5 var(--sans)!important;margin-top:28px!important}
#app .me a{color:#fff!important;font:600 var(--t3)/1.6 var(--sans);text-decoration:underline;text-decoration-color:var(--red);text-decoration-thickness:2px;text-underline-offset:7px;margin-top:30px;align-self:flex-start}
@media(max-width:767px){${Q} .me{display:block}.me-p{position:relative;height:118vw}.me-r>div{min-height:0;padding:56px var(--pad)}.me-r>div+div{padding-top:18px}#app#app .me h2{font-size:26vw!important;margin-top:-1.05em!important;position:relative}}
/* 5 the address */
${Q} .tl{order:5!important;padding:0!important;background:#0e0e0e!important}
${Q} .tl .tl-a{margin:0!important;min-height:100vh!important;min-height:100svh!important;padding:120px var(--pad) clamp(64px,7vw,120px)!important;background:#1d2420!important;box-sizing:border-box;display:flex!important;flex-direction:column;justify-content:flex-end;align-items:flex-start!important;border:0!important}
${Q} .tl .tl-a h3{font:600 clamp(52px,7.4vw,140px)/.9 var(--serif)!important;letter-spacing:-.04em!important;max-width:9.5em!important;color:#fff!important;text-shadow:0 2px 40px rgba(0,0,0,.35)}
${Q} .tl .tl-a p:not(.ar-c){color:#fff!important}
/* 6 and the way to the rest */
${Q} .jp-end{order:24!important}${Q} .md-footer{order:30!important}
${Q} .lk{order:26;display:flex;flex-wrap:wrap;gap:14px 38px;margin:0;padding:44px var(--pad) 0;background:#0e0e0e}
#app .lk :is(a,button){padding:8px 0;border:0;background:none;color:#fff!important;font:600 var(--t3)/1.3 var(--sans);text-decoration:none!important;cursor:pointer}#app .lk :is(a,button):hover{box-shadow:inset 0 -2px var(--red)}
`;
{ const s = el('style'); s.textContent = CSS; document.head.append(s); }

/* ---------- 1. the film ---------- */
const tallNow = () => matchMedia('(max-aspect-ratio:19/20)').matches;
const SHOTS = [['Pilot Butte, Bend', 0], ['The Deschutes River, Bend', 2.55], ['Mt. Bachelor', 5.05], ['The Old Mill District, Bend', 7.55], ['Bend at sunset', 10.05]], LONG = 12.7;
function film() {
  if (!self.JPFILM) return; root.classList.add('six-film');
  const d = $('.jo-dusk'), w = $('.jo-word'); if (!d || !w || $('.fm')) return; const n = tall ? 't' : 'w', f = el('div', 'fm'), t = el('div', 'fm-t'), p = el('div', 'fm-p'), b = el('b', '', SHOTS[0][0]), bars = el('i'); f.setAttribute('aria-hidden', 'true');
  f.style.backgroundImage = `url(${HERE}film/film-${n}.jpg)`; t.append(el('span', '', ($('span', w) || {}).textContent || '')); $$('svg', w).forEach((s) => t.append(s.cloneNode(true))); SHOTS.forEach(() => bars.append(el('s'))); p.append(b, bars); f.append(t, p); d.after(f);
  /* the words and the place name are stood on the button itself, wherever the bars at the bottom of a phone have pushed it */
  const fly = $('.jo-fly'), stand = () => { if (!fly || !f.isConnected) return; const F = f.getBoundingClientRect(), B = fly.getBoundingClientRect(); if (!F.height || !B.height || /\b(night|blue)\b/.test($('.jo').className)) return; t.style.width = ''; const tag = $('span', t); tag.style.display = ''; const up = F.bottom - B.top; const w = t.offsetWidth; if (tallNow()) t.style.bottom = up + 24 + w * .078 + 'px'; else { p.style.bottom = F.bottom - (B.top + B.height / 2) - p.offsetHeight / 2 + 'px'; t.style.bottom = up + 14 + w * .037 + 'px'; } { /* never up into the menu: first the small line goes, then the words get smaller */ const over = () => F.top + 76 - t.getBoundingClientRect().top; if (over() > 0) tag.style.display = 'none'; const o = over(); if (o > 0) t.style.width = Math.max(.4, 1 - o / t.offsetHeight) * w + 'px'; } };
  stand(); [100, 400, 1000, 2000, 4000].forEach((x) => setTimeout(stand, x)); addEventListener('resize', stand); if (self.ResizeObserver && fly) { const ro = new ResizeObserver(stand); ro.observe(f); ro.observe(fly); const bar = $('#jp-mbar'); if (bar) ro.observe(bar); } if (document.fonts) document.fonts.ready.then(stand);
  if (calm || thin) { p.remove(); return; }
  const v = el('video'); v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'auto'; v.src = `${HERE}film/film-${n}.mp4`; f.prepend(v);
  v.addEventListener('playing', () => f.classList.add('on'), { once: true }); const play = () => { const q = v.play(); if (q) q.catch(() => 0); }; play(); let raf = 0, seen = true, last = -1; const S = $$('s', bars);
  const tick = () => { raf = 0; const c = v.currentTime; let k = 0; SHOTS.forEach((s, i) => { if (c >= s[1]) k = i; }); S.forEach((s, i) => s.style.setProperty('--v', i < k ? 1 : i > k ? 0 : clamp((c - SHOTS[k][1]) / ((SHOTS[k + 1] ? SHOTS[k + 1][1] : LONG) - SHOTS[k][1]), 0, 1).toFixed(3))); if (k !== last) { last = k; b.textContent = SHOTS[k][0]; } if (seen && !v.paused) raf = requestAnimationFrame(tick); };
  v.addEventListener('playing', () => { if (!raf) tick(); }); const sec = $('.jo'), look = () => { seen = there && !/\b(night|blue)\b/.test(sec.className) && !document.hidden; if (seen) { play(); if (!raf) tick(); } else v.pause(); }; let there = true;
  new IntersectionObserver((l) => { there = l[l.length - 1].isIntersecting; look(); }).observe(f); new MutationObserver(look).observe(sec, { attributes: true, attributeFilter: ['class'] }); document.addEventListener('visibilitychange', look); addEventListener('touchstart', () => { if (seen && v.paused) play(); }, { passive: true });
}

/* the day passes (sky.js), the film plays through once, and Mt. Bachelor comes back. A hand on the slider, or the map, ends it early */
let shown = false;
function both() {
  if (self.JPFILM || shown || calm || thin) return; const d = $('.jo-dusk'), w = $('.jo-word', d), sec = $('.jo'); if (!d || !w || $('.fm', d)) return;
  const n = tall ? 't' : 'w', f = el('div', 'fm hy'), b = el('b', 'fm-w'), v = el('video'); f.setAttribute('aria-hidden', 'true'); v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'none'; v.src = `${HERE}film/film-${n}.mp4`; { const c = w.cloneNode(true); c.style.zIndex = 2; f.append(v, c, b); } d.append(f); /* over the mountain too, with its own copy of the title in the same place */
  const T0 = performance.now(); let on = false, over = false, done = 0, k = -1;
  const covered = () => /\b(night|blue)\b/.test(sec.className), sky = (x) => dispatchEvent(new CustomEvent('jp:film', { detail: x }));
  const put = () => { const y = $('.jo-day', sec), r = y && y.getBoundingClientRect(), F = f.getBoundingClientRect(); if (!r || !r.height) { b.textContent = ''; return; } b.style.left = r.left - F.left + 'px'; b.style.top = r.top - F.top + 'px'; };
  const end = () => { if (over) return; over = shown = true; clearInterval(t); sky(false); const y = $('.jo-day', sec); setTimeout(() => { f.classList.remove('on'); if (y) y.classList.remove('off'); }, on ? 250 : 0); setTimeout(() => { v.pause(); v.removeAttribute('src'); v.load(); f.remove(); }, 1600); };
  v.addEventListener('timeupdate', () => { let i = 0; SHOTS.forEach((s, j) => { if (v.currentTime >= s[1]) i = j; }); if (i !== k) { k = i; b.textContent = SHOTS[i][0]; put(); } }); v.addEventListener('ended', end); v.addEventListener('error', () => { if (v.getAttribute('src')) end(); }); addEventListener('resize', put);
  const start = () => { on = true; const q = v.play(); (q || Promise.resolve()).then(() => { if (over) return; f.classList.add('on'); const y = $('.jo-day', sec); if (y) y.classList.add('off'); setTimeout(() => { if (!over) sky(true); }, 1000); }).catch(end); };
  const t = setInterval(() => {
    if (!d.isConnected) { clearInterval(t); over = true; sky(false); return; } const day = d.dataset.day, live = d.classList.contains('live');
    if (day === 'mine' || covered() || (scrollY > innerHeight * .9)) return end();
    if (on) { if (document.hidden) v.pause(); else if (v.paused && !v.ended) v.play().catch(end); return; }
    if (live && v.preload === 'none') { v.preload = 'auto'; v.load(); }
    if (document.hidden) return; if (live && day === 'done') { done = done || performance.now(); if (performance.now() - done > 1500 && v.readyState > 2) start(); if (performance.now() - done > 12000 && !on) end(); }
    else if (!live && performance.now() - T0 > 9000) start(); /* a device that can't draw the sky goes from the photo to the film */
  }, 200);
}

/* ---------- 3. my listings, one home at a time ---------- */
const COUNTY = { county: ['Deschutes, OR', 'Crook, OR', 'Jefferson, OR'] }; let homes = null; const SPOT = {};
async function more(price, id) {
  try { const r = await fetch('/api-site/search/realTimeListings?' + new URLSearchParams({ siteId: 190557, listingSource: 'all listings', uiConfig: '{}', timezone: 'GMT-0800', excludeMlsOrg: true, page: 1, pageSize: 40, condition: JSON.stringify({ location: COUNTY, price: price + ',' + price }) })), j = await r.json(), x = (j.listings || []).find((l) => String(l.id) === id); if (x && x.latitude && x.longitude) SPOT[id] = [+x.latitude, +x.longitude]; return ((x && x.pictureList) || []).map((p) => typeof p === 'string' ? p : p && (p.url || p.src || p.pictureUrl)).filter(Boolean); } catch (e) { return []; }
}
function listings() {
  const A = $$('.md-house article').filter((a) => $('a[href*="/listing-detail/"]', a) && $('img', a)); if (!A.length || homes) return; const app = $('#app'); homes = el('section', 'hm'); homes.dataset.ground = 'dark'; homes.setAttribute('aria-label', 'My listings');
  A.slice(0, 4).forEach((a, k) => {
    const link = $('a[href*="/listing-detail/"]', a), href = link.getAttribute('href'), id = (href.match(/listing-detail\/(\d+)/) || [])[1], im = $('.house-preview img', a) || $('img', a), price = (($('.house-price', a) || {}).textContent || '').replace(/\s+/g, ''), addr = ($('h3', a) || {}).textContent || '', words = $$('p', a).map((p) => p.textContent.trim()), by = (words.find((x) => /^Listed by/i.test(x)) || '') + '. Source: Oregon Datashare.', status = (($('.house-status', a) || {}).textContent || '').trim(), facts = [...new Set($$('span,p,li,div', a).filter((x) => x.children.length < 2).map((x) => (x.textContent.trim().match(/^([\d,.]+)\s*(Beds?|Baths?|SqFt)\b/i) || [])[0]).filter(Boolean).map((x) => x.replace(/\s+/g, ' ').replace(/SqFt/i, 'square feet').replace(/Bed/, 'bed').replace(/Bath/, 'bath')))], logo = $$('img', a).find((i) => i !== im && /datashare|data share/i.test(i.alt || ''));
    const one = el('div', 'hm-1'), s = el('div', 'hm-s'), l = el('a'), g = el('div', 'hm-g'), t = el('div', 'hm-t'), c = el('div'), src = im.currentSrc || im.src || im.dataset.src; l.href = href; one.style.setProperty('--n', 1);
    const pic = (u, i) => { const x = el('img', 'ph'); x.alt = i ? '' : addr.trim(); x.loading = i ? 'lazy' : 'eager'; x.decoding = 'async'; x.src = u; x.onerror = () => x.remove(); g.append(x); return x; }; pic(src, 0);
    c.append(el('p', 'st8', 'My listing' + (status ? ', ' + status.toLowerCase() : '')), el('h3', '', price), el('p', 'ad', addr.trim()), el('p', 'fa', facts.join(', '))); const y = el('p', 'by', by); if (logo) { const o = logo.cloneNode(); o.removeAttribute('style'); o.onerror = () => o.remove(); y.append(o); } c.append(y); t.append(c, el('span', 'hm-b', 'See photos and details')); l.append(g, el('span', 'sh'), t); s.append(l); { const y = el('button', 'hm-d', 'See drives to skiing, golf and coffee'); y.type = 'button'; y.addEventListener('click', () => { /* the address as it reads on the page right now: the feed's own version leaves out SW and shouts AVE */ const addr = $('.ad', t).textContent.trim(), line = addr.split(',')[0].trim(), p = SPOT[id]; if (p) dispatchEvent(new CustomEvent('jp:day', { detail: { line, town: (addr.split(',')[1] || '').trim(), y: p[0], x: p[1] } })); else location.hash = '#a-day=' + addr.replace(/,?\s*OR\b.*$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }); s.append(y); } one.append(s); homes.append(one);
    more(price.replace(/\D/g, ''), id).then((P) => { const have = src.split('?')[0].split('/').pop(), N = P.filter((u) => u.split('?')[0].split('/').pop() !== have).slice(0, phone ? 6 : 3); if (P[0] && phone === false) { /* the feed's own picture is the larger one */ const big = new Image(); big.onload = () => { if (big.naturalWidth > (g.firstChild.naturalWidth || 0)) g.firstChild.src = big.src; }; big.src = P[0]; } N.forEach((u, i) => pic(u, i + 1)); if (!phone && N.length) { one.style.setProperty('--n', N.length + 1); const cnt = el('span', 'hm-c'); s.append(cnt); one._c = cnt; } roll(); });
  });
  app.append(homes); root.classList.add('six-hm'); dispatchEvent(new Event('jp:six')); roll();
}
/* each photo wipes up over the one before as the page moves */
let rq = 0; const roll = () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; if (!homes || phone) return; const H = innerHeight; $$('.hm-1', homes).forEach((o) => { const r = o.getBoundingClientRect(); if (r.bottom < -H || r.top > H * 1.5) return; const P = $$('.ph', o), z = -r.top / (H * .85); P.forEach((p, i) => { const v = i ? clamp((z - i + 1 - .15) / .7, 0, 1) : 1, e = v * v * (3 - 2 * v); p.style.clipPath = i ? `inset(${((1 - e) * 100).toFixed(2)}% 0 0 0)` : ''; p.style.visibility = i && !v ? 'hidden' : ''; }); if (o._c) o._c.textContent = (clamp(Math.round(z), 0, P.length - 1) + 1) + ' / ' + P.length; }); }); }; addEventListener('scroll', roll, { passive: true }); addEventListener('resize', roll);

/* ---------- 4. James, and what his clients say, in the words already on the page ---------- */
let me = null, why = 'no block';
function james() {
  const b = $('.md-cta-tc-sc'), im = b && $('.img-column', b); if (!im || me) return; const bg = getComputedStyle(im).backgroundImage, url = bg && bg !== 'none' ? bg : ($('img', im) ? `url("${$('img', im).src}")` : ''), P = $$('p', b).map((p) => p.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean), said = P.find((x) => /I have always believed/i.test(x)); why = `portrait ${url ? 'yes' : 'no'}, words ${said ? 'yes' : 'no'}, reviews ${$$('.md-testimonial .comment').length}`; if (!url || !said) return;
  const R = []; $$('.md-testimonial .comment').forEach((c) => { const t = c.textContent.trim(), box = c.closest('.review-slider-item,.swiper-slide,li') || c.parentElement, who = ($('[class*=name]', box) || {}).textContent || ''; if (t && !R.some((r) => r[0] === t)) R.push([t, who.trim()]); }); if (!R.length) return;
  me = el('section', 'me'); me.dataset.ground = 'dark'; me.setAttribute('aria-label', 'James Page'); const p = el('div', 'me-p'), i = el('i'), r = el('div', 'me-r'); i.style.setProperty('--im', url); i.setAttribute('role', 'img'); i.setAttribute('aria-label', 'James Page'); p.append(i);
  const one = el('div'), h = el('h2', '', 'James Page'), first = (said.match(/I have always believed.*?\.(?=\s|$)/i) || [said])[0], a = el('a', '', 'More about me'); a.href = '/about'; one.append(h, el('p', 'big', first), el('p', 'who', (P.find((x) => /Real Estate Advisor/i.test(x)) || 'Real Estate Advisor, Engel & Völkers Bend').replace(/\s*\|\s*/, ', ')), a); r.append(one);
  R.slice(0, 3).forEach(([t, w], k, all) => { const d = el('div'); d.append(el('blockquote', t.length > 260 ? 'mid' : 'big', '\u201c' + t + '\u201d')); if (w) d.append(el('p', 'who', w)); if (k === all.length - 1) { const x = el('a', '', 'Read every review'); x.href = '/reviews'; d.append(x); } r.append(d); });
  me.append(p, r); $('#app').append(me); root.classList.add('six-me');
}

/* the credits for the map and the listing data stay on the page, under the links */
function rest() { const cr = $('.jo-note'); if (cr && cr.parentNode !== $('#app')) $('#app').append(cr); if ($('.lk')) return; const n = el('nav', 'lk'); n.setAttribute('aria-label', 'More on this website'); [['Drives to skiing, golf and coffee', '#a-day'], ['What homes sell for', '/central-oregon-market-snapshot'], ['Compare cities by payment', '/compare-towns'], ['Guide to living in Bend', '/living-in-bend-oregon'], ['Calculators and tools', '/tools'], ['Real estate blog', '/blog'], ['Client reviews', '/reviews']].forEach(([t, h]) => { const a = el('a', '', t); a.href = h; n.append(a); }); const g = el('button', '', 'Play Guess the Price'); g.type = 'button'; g.addEventListener('click', () => { root.classList.add('six-game'); const b = $('.jp-gband'); if (b) b.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); }); n.append(g); $('#app').append(n); }
const all = () => [film, both, listings, james, rest].forEach((f) => { try { f(); } catch (e) { console.log('six', f.name, e && e.message); } });
all(); addEventListener('jp:tend', all); { let n = 0; const t = setInterval(() => { all(); if (++n > 40) { clearInterval(t); if (!me) root.classList.add('six-raw'); } if (n > 20 && !me && self !== top && $('.lk')) $('.lk').setAttribute('aria-label', 'More on this website, editor note: ' + why); }, 500); }
