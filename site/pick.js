/* jamespagerealtor.com, the homepage: six tools as tiles, under the first screen (December 26, 2026). It moves into the address check that is already on the page
   (its form, its suggestions and its aerial photo stay as they are). The payment works right here and counts the homes for sale in each town at that price; the other four open their tool. */
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], root = document.documentElement;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const HERE = import.meta.url.startsWith('blob:') ? 'https://raw.githubusercontent.com/jamespge-hub/realestate/main/site/' : new URL('.', import.meta.url).href;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sheet = (B) => `
html.six #app#app#app#app .tl:has(.tk){order:2!important;background:#fff!important}
${B}{display:block!important;min-height:0!important;padding:clamp(56px,7vw,120px) var(--pad) clamp(56px,6vw,104px)!important;margin:0!important;background:#fff!important;color:#111!important}
${B} .tk-h{font:600 clamp(52px,6.4vw,112px)/.94 var(--serif)!important;letter-spacing:-.036em!important;color:#111!important;margin:0!important;padding:0!important;max-width:none!important}
${B} .tk-s{font:500 clamp(18px,1.5vw,24px)/1.45 var(--sans)!important;color:#111!important;margin:14px 0 clamp(26px,3vw,48px)!important;padding:0!important;max-width:30em!important}
.tk-g{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:14px}
${B} .tk-t{position:relative;isolation:isolate;box-sizing:border-box;grid-column:span 3;min-width:0;min-height:clamp(290px,23vw,400px);margin:0;padding:clamp(18px,1.7vw,30px);display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;background:#111;color:#fff;text-decoration:none!important;-webkit-tap-highlight-color:transparent}
${B} .tk-t h3{display:block!important;font:600 clamp(23px,2vw,36px)/1.06 var(--serif)!important;letter-spacing:-.02em!important;color:inherit!important;margin:0!important;padding:0!important;max-width:none!important;text-shadow:none!important;text-wrap:balance}
${B} .tk-t .g{display:block;font:600 15px/1.35 var(--sans);color:inherit;margin-top:12px}
${B} .tk-t .g{white-space:nowrap}${B} .tk-t .g::after{content:"";display:inline-block;width:8px;height:8px;margin:0 0 1px 9px;border:solid;border-width:2px 2px 0 0;rotate:45deg;transition:translate .3s}
${B} .tk-t>img{position:absolute;inset:0;z-index:-2;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;transition:scale 1.1s cubic-bezier(.2,.8,.2,1)}
${B} .tk-t:has(>img)::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(rgba(10,13,12,0) 20%,rgba(10,13,12,.82) 72%)}
${B} a.tk-t{touch-action:manipulation;transition:scale .15s}${B} a.tk-t:active,${B} a.tk-busy{scale:.975}
${B} a.tk-busy .g::after{width:13px;height:13px;margin:0 0 -2px 9px;border:2px solid;border-right-color:transparent;border-radius:50%!important;animation:tk-spin .7s linear infinite}@keyframes tk-spin{to{transform:rotate(1turn)}}
@media(hover:hover){${B} a.tk-t:hover>img{scale:1.05}${B} a.tk-t:hover .g::after{translate:5px 0}}
${B} .tk-red{background:var(--red)}${B} .tk-pale{background:#eceae6;color:#111}
/* the address, on the photo from the air */
${B} .tk-ad{grid-column:span 7;min-height:clamp(480px,41vw,680px);padding:clamp(20px,2.4vw,44px);overflow:visible;z-index:3;background:#1d2420}
${B} .tk-ad h3,${B} .tk-pay h3{font-size:clamp(32px,3.2vw,58px)!important}
${B} .tk-ad p:not(.ar-c){font:500 var(--t3)/1.45 var(--sans)!important;color:#fff!important;margin:10px 0 20px!important;padding:0!important;max-width:28em!important}
${B} .ar::after{background:linear-gradient(rgba(10,13,12,.3),rgba(10,13,12,0) 18%,rgba(10,13,12,0) 38%,rgba(10,13,12,.84) 74%)}
${B} .ar-i{left:50%;top:32%}
${B} #tlF{box-sizing:border-box!important;max-width:none!important;margin:0!important;padding:0!important;width:100%!important;height:64px!important;position:relative;z-index:5}
${B} #tlF input{height:64px!important;padding:0 14px 0 18px!important;font:500 18px/1.3 var(--sans)!important;letter-spacing:0!important;color:#111!important}
${B} #tlF button[type=submit],${B} #tlF>button{align-self:stretch!important;height:64px!important;padding:0 26px!important;background:var(--red)!important}
/* the payment */
${B} .tk-pay{grid-column:span 5;justify-content:flex-start;padding:clamp(22px,2.4vw,44px)}
${B} .tk-pay .n{display:flex;justify-content:space-between;align-items:flex-end;gap:14px;margin:auto 0 0;padding-top:26px}
${B} .tk-pay :is(label,output){display:block;font:600 clamp(36px,3vw,54px)/1 var(--serif)!important;letter-spacing:-.03em!important;font-variant-numeric:lining-nums tabular-nums;color:#fff!important;margin:0!important;padding:0!important}
${B} .tk-pay .n i{display:block;font:500 14px/1.3 var(--sans);letter-spacing:0;color:#dcdcdc;margin-bottom:8px}${B} .tk-pay output{text-align:right}
${B} .tk-pay input[type=range]{-webkit-appearance:none;appearance:none;display:block;width:100%!important;flex:none!important;height:52px!important;min-height:52px!important;max-height:none!important;margin:8px 0 8px!important;padding:0!important;border:0;background:none;cursor:pointer;touch-action:pan-y}
${B} .tk-pay input[type=range]::-webkit-slider-runnable-track{height:6px;background:linear-gradient(var(--red),var(--red)) 0/var(--v,30%) 100% no-repeat,#555}
${B} .tk-pay input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:36px;height:36px;margin-top:-15px;border:0;border-radius:50%!important;background:#fff;box-shadow:0 2px 14px rgba(0,0,0,.45)}
${B} .tk-pay input[type=range]::-moz-range-track{height:6px;background:#555}${B} .tk-pay input[type=range]::-moz-range-progress{height:6px;background:var(--red)}${B} .tk-pay input[type=range]::-moz-range-thumb{width:36px;height:36px;border:0;border-radius:50%;background:#fff}
${B} .tk-tw{display:grid;grid-template-columns:1fr 1fr;gap:0 clamp(18px,2vw,34px);list-style:none;margin:0!important;padding:0!important}
${B} .tk-tw li{list-style:none;margin:0!important;padding:0!important;border-top:1px solid #3d3d3d}${B} .tk-tw li::before{content:none!important}
${B} .tk-tw a{display:flex;justify-content:space-between;align-items:center;min-height:46px;font:600 17px/1.2 var(--sans)!important;color:#fff!important;text-decoration:none!important;-webkit-tap-highlight-color:transparent}${B} .tk-tw b{font:600 22px/1 var(--serif)!important;font-variant-numeric:lining-nums tabular-nums;color:#fff!important}${B} .tk-tw b.fr{font:500 15px/1 var(--sans)!important}${B} .tk-tw a:active{opacity:.6}@media(hover:hover){${B} .tk-tw a:hover{text-decoration:underline!important;text-underline-offset:4px}}
${B} .tk-pay .hd{font:600 16px/1.4 var(--sans)!important;color:#fff!important;margin:0 0 12px!important;padding:0!important;max-width:none!important}
${B} .tk-pay .sm{font:500 13px/1.5 var(--sans)!important;color:#c9c9c9!important;margin:14px 0 0!important;padding:0!important;max-width:44em!important;min-height:6em}
${B} .tk-pay .go{white-space:nowrap;display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;min-height:60px;margin:20px 0 0;padding:0 18px;border:0;border-radius:0;background:var(--red);color:#fff;font:600 var(--t3)/1.2 var(--sans);text-align:center;cursor:pointer;transition:background .25s,color .25s}
@media(hover:hover){${B} .tk-pay .go:hover{background:#fff;color:#111}}
/* the two small drawings: a sale price that splits, and the months up to a move */
.tk-bar{display:grid;gap:3px;margin:0 0 auto;font:600 14px/1 var(--sans)}.tk-bar i{box-sizing:border-box;padding:7px 9px;font-style:normal;white-space:nowrap;background:rgba(0,0,0,.34);width:78%;transition:width 1.1s cubic-bezier(.2,.8,.2,1)}.tk-bar i:nth-child(2){width:48%}.tk-bar i:last-child{width:100%;padding:11px 9px;background:#fff;color:#111}
.tk-wait .tk-bar i:last-child{width:42%}
.tk-mo{display:flex;margin:0 0 auto;padding-top:22px;position:relative;font:600 13px/1 var(--sans)}.tk-mo::before,.tk-mo::after{content:"";position:absolute;left:0;top:5px;height:3px;width:100%;background:#bdb9b2}.tk-mo::after{background:var(--red);transition:width 1.4s cubic-bezier(.3,.7,.2,1)}.tk-wait .tk-mo::after{width:0}
.tk-mo i{flex:1;font-style:normal}.tk-mo i:last-child{flex:none}.tk-mo::before{z-index:0}
${B} .tk-mo u{position:absolute;z-index:1;right:-2px;top:-3px;width:19px;height:19px;border-radius:50%!important;background:var(--red)}
${B} :is(button,input):focus-visible,${B} a:focus-visible{outline:3px solid #C8102E!important;outline-offset:3px}${B} .tk-pay :is(button,input):focus-visible{outline-color:#fff!important}
${B} .tk-all{display:inline-block;margin:30px 0 0;padding:0;color:#111!important;font:600 var(--t3)/1.6 var(--sans);text-decoration:underline;text-decoration-color:var(--red);text-decoration-thickness:2px;text-underline-offset:7px}
@media(min-width:1000px){${B} #tlF [role=listbox]{top:auto!important;bottom:100%!important}}
@media(max-width:999px){.tk-g{gap:10px}${B} .tk-t{grid-column:span 6;min-height:264px;padding:16px}${B} .tk-ad,${B} .tk-pay{grid-column:1/-1;padding:20px}${B} .tk-t .g{font-size:14px}${B} .tk-ad{min-height:470px}${B} .tk-pay{min-height:0}${B} .tk-pay .n{margin-top:0}}
@media(max-width:767px){${B} .ar-c{left:20px;right:auto}}
@media(max-width:400px){${B} .tk-pay :is(label,output){font-size:33px!important}${B} .tk-t:not(.tk-ad,.tk-pay){padding:14px}.tk-mo i:nth-child(2){display:none}${B} .tk-t .g::after{margin-left:6px}}
@media(max-width:370px){${B} .tk-pay :is(label,output){font-size:29px!important}}
@media(prefers-reduced-motion:reduce){${B} *,${B} *::before,${B} *::after{transition:none!important}}
`;


/* the same arithmetic as the Compare Cities page with nothing changed there: 20% down, the Freddie Mac 30 year average, .7% property tax and $1,500 a year for insurance, rounded down to the thousand */
const buys = (pay, rate) => { const r = rate / 1200, k = r / (1 - (1 + r) ** -360); return Math.floor((pay - 125) / (.8 * k + .007 / 12) / 1000) * 1000; };
const usd = (n) => '$' + Math.round(n).toLocaleString('en-US'), DATA = 'https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/', fresh = (d, n) => Date.now() - new Date(d + 'T12:00:00Z') < n * 864e5;
const get = (f) => fetch(DATA + f).then((r) => r.json()).catch(() => null), title = (x) => el('h3', '', x);
const TOWNS = [['bend', 'Bend'], ['redmond', 'Redmond'], ['sisters', 'Sisters'], ['sunriver', 'Sunriver'], ['lapine', 'La Pine'], ['prineville', 'Prineville'], ['madras', 'Madras']], FIRST = 3400;
/* the search page, opened on one town's homes up to a price, with the filters Compare Cities uses, so the two pages agree */
const homes = (town, top) => '/listing?listingSource=all%20listings&condition=' + encodeURIComponent(JSON.stringify({ location: { city: [town + ', OR'] }, listingstatus: ['Active'], propertytype: ['Single Family Home', 'Condo', 'Townhouse', 'Mobile Home', 'Manufactured Home'], propertysubtype: ['Single Family Residence', 'Condominium', 'Townhouse', 'Manufactured On Land', 'In Park'], price: ',' + top })) + '&page=1';

function payment() {
  const d = el('div', 'tk-t tk-pay'), n = el('div', 'n'), l = el('label'), a = el('output'), i = el('input'), L = el('ul', 'tk-tw'), s = el('p', 'sm'), go = el('button', 'go', 'Compare cities at this payment'), left = el('div'), right = el('div');
  let rate = 0, when = '', on = '', T = null, run = 0; const hd = el('p', 'hd'); i.type = 'range'; i.id = 'tkPay'; i.setAttribute('aria-label', 'Monthly payment'); i.min = 1500; i.max = 6000; i.step = 100; i.value = FIRST; l.htmlFor = i.id; a.setAttribute('for', i.id); go.type = 'button';
  /* how many homes are for sale in each town at or under the price; no town is ever marked as out of reach */
  const rows = TOWNS.map(([k, t]) => { const c = el('li'), x = el('a', '', t), b = el('b'); x.append(b); c.append(x); L.append(c); return { k, t, x, b }; });
  const show = () => { const p = +i.value, h = rate ? buys(p, rate) : 0; l.textContent = usd(p); a.textContent = h ? usd(h) : ''; right.style.visibility = h ? '' : 'hidden'; i.style.setProperty('--v', (p - i.min) / (i.max - i.min) * 100 + '%');
    if (h && T) { hd.textContent = 'Homes for sale now up to ' + usd(h); rows.forEach((r) => { const c = T[r.k].filter((v) => v * 1000 <= h).length; const least = T[r.k][0]; r.b.className = c ? '' : 'fr'; r.b.textContent = c ? c.toLocaleString('en-US') : 'from $' + least + 'k'; r.x.href = homes(r.t, c ? h : least * 1000); r.x.setAttribute('aria-label', c ? c + (c === 1 ? ' home' : ' homes') + ' for sale in ' + r.t + ' up to ' + usd(h) : 'Homes in ' + r.t + ' start at about ' + usd(least * 1000)); }); }
    i.setAttribute('aria-valuetext', usd(p) + ' a month' + (h ? ', a home up to about ' + usd(h) : '')); };
  const note = () => { s.textContent = !rate ? '' : (T ? 'Homes listed as active on ' + on + ', from Oregon Data Share. Tap a town to see them. ' : '') + 'The payment is an estimate, not a loan quote: taxes and insurance included, HOA fees not included, 20% down, 30 years at ' + rate + '%, the Freddie Mac average on ' + when + '.'; };
  left.append(el('i', '', 'Each month'), l); right.append(el('i', '', 'Buys up to about'), a); right.style.textAlign = 'right'; n.append(left, right); d.append(title('See what your payment buys'), n, i, hd, L, go, s);
  i.addEventListener('input', () => { cancelAnimationFrame(run); run = -1; a.removeAttribute('aria-live'); show(); }); go.addEventListener('click', () => { /* as a link, so it gets the same answer to a tap as every other link (jp.js) */ const x = el('a'); x.href = '/compare-towns#pay=' + i.value; x.style.display = 'none'; d.append(x); x.click(); x.remove(); }); show();
  /* the first time it is on screen the slider moves by itself, so it is clear that it can */
  const ready = Promise.all([get('rates.json'), get('lights.json')]).then(([j, m]) => {
    const x = j && j.loans && j.loans['30']; if (x && x.rate > 2 && x.rate < 15 && fresh(x.date, 21)) { rate = x.rate; when = new Date(x.date + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); }
    if (rate && m && m.prices && fresh(m.checked, 4) && TOWNS.every(([k]) => m.prices[k] && m.prices[k].length)) { T = m.prices; on = new Date(m.checked + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); } else { L.remove(); hd.remove(); }
    show(); note();
  });
  d.play = () => ready.then(() => { if (calm || !rate || run) return; let t0 = 0; a.setAttribute('aria-live', 'off'); const f = (t) => { if (run === -1) return; t0 = t0 || t; const p = Math.min(1, (t - t0) / 1900), e = 1 - (1 - p) ** 3; i.value = 1500 + (FIRST - 1500) * e; show(); if (p < 1) run = requestAnimationFrame(f); else a.removeAttribute('aria-live'); }; run = requestAnimationFrame(f); });
  return d;
}
function tile(c, t, g, href, pic) {
  const a = el('a', 'tk-t ' + c); a.href = href; if (pic) { const m = el('img'); m.alt = ''; m.loading = 'lazy'; m.decoding = 'async'; m.src = HERE + 'img/' + pic; a.append(m); }
  a.append(title(t), el('span', 'g', g)); const lab = $('.g', a);
  /* the tile answers the tap at once, and says so if its tool can't be reached */
  a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; clearInterval(a.wait); a.classList.add('tk-busy'); lab.textContent = 'Opening'; const t0 = Date.now(), done = (x) => { clearInterval(a.wait); a.classList.remove('tk-busy'); lab.textContent = x || g; };
    a.wait = setInterval(() => { if (href[0] === '#' && $('dialog[open]')) done(); else if (Date.now() - t0 > 12000) done(href[0] === '#' ? 'Tap to try again' : ''); }, 100);
    if (href[0] === '#') { e.preventDefault(); if (location.hash === href) history.replaceState(history.state, '', location.pathname + location.search); location.hash = href; } });
  addEventListener('pageshow', () => { clearInterval(a.wait); a.classList.remove('tk-busy'); lab.textContent = g; }); return a;
}
function keep() { const a = tile('tk-red', 'See what you\u2019d keep if you sold', 'Work it out', '/seller-net-proceeds-calculator#start'), b = el('span', 'tk-bar'); b.setAttribute('aria-hidden', 'true'); b.append(el('i', '', 'Loan'), el('i', '', 'Costs'), el('i', '', 'Yours')); a.prepend(b); return a; }
function move() { const a = tile('tk-pale', 'Plan your move, step by step', 'Get your dates', '/central-oregon-move-date-planner#start'), b = el('span', 'tk-mo'), n = new Date(); b.setAttribute('aria-hidden', 'true'); for (let k = 0; k < 5; k++) b.append(el('i', '', new Date(n.getFullYear(), n.getMonth() + k, 15).toLocaleDateString('en-US', { month: 'short' }))); b.append(el('u')); a.prepend(b); return a; }

let done = false;
function build() {
  const a = $('#app .tl .tl-a'), form = a && $('#tlF', a), h3 = a && $('h3', a); if (done || !form || !h3 || !root.classList.contains('six')) return; done = true;
  /* somebody may already be further down (Safari doesn't hold the page still by itself): what they are looking at stays where it is */
  const eye = $$('#app .hm,#app .me,#app .jp-end,#app .md-footer').find((e) => { const r = e.getBoundingClientRect(); return r.height && r.top < innerHeight && r.bottom > 80; }), was = scrollY > 40 && eye ? eye.getBoundingClientRect().top : null;
  { const s = el('style'); s.textContent = sheet('html.six #app#app#app#app .tl .tl-a.tk'); document.head.append(s); }
  const p = $('p:not(.ar-c)', a), old = h3.parentElement === a ? null : h3.parentElement, g = el('div', 'tk-g'), ad = el('div', 'tk-t tk-ad'), h = el('h2', 'tk-h', 'Start here.'), sub = el('p', 'tk-s', 'Buying, selling or moving? Pick what you want to know.'), sec = a.closest('.tl'), all = el('a', 'tk-all', 'See every tool'), pay = payment();
  sec.removeAttribute('aria-labelledby'); sec.setAttribute('aria-label', 'Tools for buying, selling and moving'); sec.id = sec.id || 'tools'; all.href = '/tools';
  h3.textContent = 'Check any address'; if (p) p.textContent = 'See the lot, the rules, the utilities and what it would cost each month.'; const air = $$(':scope>.ar,:scope>.ar-c', a);
  ad.append(...air, h3); if (p) ad.append(p); ad.append(form); if (old) old.remove();
  const rest = [tile('', 'See what your home is worth', 'Find your home', '#my-house', 'tk-river.avif'), keep(), move(), tile('', 'Fly through a day here', 'Pick a home', '#a-day', 'tk-mill.avif')];
  g.append(ad, pay, ...rest); a.classList.add('tk'); a.append(h, sub, g, all);
  /* the two tools that open on this page are fetched while the tiles are still coming up the screen, so they are there when somebody taps (they brought themselves in after the tap until December 26, 2026) */
  if (!import.meta.url.startsWith('blob:')) { const go = () => { import(new URL('day.js', import.meta.url).href).catch(() => 0); }; if (self.IntersectionObserver) { const o = new IntersectionObserver((l) => { if (l.some((x) => x.isIntersecting)) { o.disconnect(); go(); } }, { rootMargin: '900px 0px' }); o.observe(g); } else setTimeout(go, 4000); }
  /* each drawing moves once, when it comes on screen */
  if (!calm && self.IntersectionObserver) { const o = new IntersectionObserver((l) => l.forEach((x) => { if (!x.isIntersecting) return; o.unobserve(x.target); x.target.classList.remove('tk-wait'); if (x.target.play) x.target.play(); }), { threshold: .45 }); [pay, rest[1], rest[2]].forEach((x) => { if (x !== pay) x.classList.add('tk-wait'); o.observe(x); }); }
  dispatchEvent(new Event('resize')); if (was !== null) { const off = eye.getBoundingClientRect().top - was; if (Math.abs(off) > 1) scrollBy({ top: off, behavior: 'instant' }); }
}
/* ---------- the tools page: the same tiles, all of them, in three groups (December 26, 2026). The old list stays in the page and shows again if this can't be drawn ---------- */
const S = (d, w = 200, h = 130) => { const e = el('span', 'tp-v'); e.setAttribute('aria-hidden', 'true'); e.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" fill="none">' + d + '</svg>'; return e; };
const more = (a, d, cls, art) => { if (cls) a.classList.add(...cls.split(' ')); $('h3', a).after(el('p', 'd', d)); if (art) a.prepend(art); return a; };
const LOTS = '<g stroke="#fff" stroke-opacity=".38" stroke-width="1.2"><path d="M-10 62C60 50 150 74 330 58M-10 78C60 66 150 90 330 74M118-10C112 30 116 50 122 66M136-10C130 30 134 50 140 66M196 82C190 120 196 150 192 190M214 80C208 120 214 150 210 190"/><path d="M-10 26L116 20M34 26L38 58M76 22L80 62M137 20L330 14M182 18L184 70M232 16L234 66M282 15L284 62M-10 124L194 128M30 76L26 190M72 78L70 190M112 82L110 190M154 84L152 190M211 126L330 122M256 78L254 190M302 76L300 190"/></g><path class="lot" d="M112 82L154 84.500L152.900 127.200L110.800 126.300Z" fill="#C8102E" stroke="#fff" stroke-width="2.200"/>';
const TP = `
main :has(>.tp)>:not(.tp){display:none!important}
html #app#app#app#app#app :has(>.tp)>:not(.tp){display:none!important}
html #app#app#app#app .tk.tp{padding:clamp(24px,3vw,48px) 0 clamp(40px,5vw,80px)!important}
.tp .tp-h{font:600 clamp(38px,4.2vw,72px)/1 var(--serif)!important;letter-spacing:-.03em!important;color:#111!important;margin:clamp(64px,7vw,120px) 0 clamp(20px,2vw,34px)!important;padding:0!important;border:0!important;text-align:left!important;max-width:none!important}.tp .tp-h:first-child{margin-top:0!important}.tp .tp-h::before,.tp .tp-h::after{content:none!important}
html #app#app#app#app .tk.tp .tk-t .d{font:500 16px/1.45 var(--sans)!important;color:inherit!important;margin:10px 0 0!important;padding:0!important;max-width:30em!important}
html #app#app#app#app .tk.tp .tk-t.s4{grid-column:span 4}html #app#app#app#app .tk.tp .tk-t.s5{grid-column:span 5}html #app#app#app#app .tk.tp .tk-t.s6{grid-column:span 6}
html #app#app#app#app .tk.tp :is(.s5,.s6) h3{font-size:clamp(32px,3.2vw,58px)!important}
html #app#app#app#app .tk.tp .tk-t:has(>.tk-bar,>.tk-mo,>.tp-c) h3{margin-top:26px!important}
html #app#app#app#app .tk.tp .tk-t:has(>img)::after{background:linear-gradient(rgba(10,13,12,0) 14%,rgba(10,13,12,.86) 66%)}
.tp .s5 .tp-v{position:absolute;inset:0;z-index:-2}.tp .s5 .tp-v svg{width:100%;height:66%;display:block}.tp .s5{background:linear-gradient(#26332c,#141a17 62%)!important}.tp .s5 .lot{transform-box:fill-box;transform-origin:50% 100%;transition:scale .7s cubic-bezier(.2,1.5,.4,1) .15s,opacity .3s .15s}.tk-wait .lot{scale:.4;opacity:0}
.tp .tp-c{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 0 auto;max-width:260px;font:600 14px/1 var(--sans)}.tp .tp-c i{font-style:normal;padding:11px 10px;box-shadow:inset 0 0 0 1px #5a5a5a;transition:background .4s,color .4s}.tp .tk-t:not(.tk-wait) .tp-c i{background:#fff;color:#111}.tp .tp-c i:nth-child(2){transition-delay:.18s}.tp .tp-c i:nth-child(3){transition-delay:.36s}.tp .tp-c i:nth-child(4){transition-delay:.54s}
.tp .tk-pale .tk-bar i{min-width:max-content;background:#cfcbc4;color:#111}.tp .tk-pale .tk-bar i:last-child{background:var(--red);color:#fff}
html #app#app#app#app .tk.tp .tp-l{list-style:none;margin:0 0 30px!important;padding:0!important;display:grid;gap:5px;font:600 15px/1 var(--sans)}html #app#app#app#app .tk.tp .tp-l li{list-style:none;display:grid;grid-template-columns:86px 1fr;align-items:center;margin:0!important;padding:0!important;color:#111!important;font:inherit!important}.tp .tp-l li::before{content:none!important}.tp .tp-l b{box-sizing:border-box;display:block;width:var(--w);min-width:86px;padding:8px 9px;background:#111;color:#fff;font:600 15px/1 var(--sans);font-variant-numeric:tabular-nums;text-align:right;transition:width 1.1s cubic-bezier(.2,.8,.2,1) var(--t)}.tp .tk-wait .tp-l b{width:86px}.tp .tp-l li:first-child b{background:var(--red)}
.tp .tp-n b{display:block;font:600 clamp(46px,4.6vw,82px)/.95 var(--serif);letter-spacing:-.035em;font-variant-numeric:lining-nums tabular-nums}.tp .tp-n i{display:block;margin-top:9px;font:500 14px/1.4 var(--sans);color:#d5d5d5}.tp .tp-n{margin-bottom:auto;padding-bottom:26px}
html #app#app#app#app .tk.tp .tk-t .q{font:500 13px/1.5 var(--sans)!important;color:#4a4a4a!important;margin:12px 0 0!important;padding:0!important}
@media(min-width:1000px){html #app#app#app#app .tk.tp .tk-pay{grid-column:span 7}}
@media(max-width:999px){html #app#app#app#app .tk.tp .tk-t:is(.s4,.s6){grid-column:span 6}html #app#app#app#app .tk.tp .tk-t:is(.s5,.wd){grid-column:1/-1}html #app#app#app#app .tk.tp .tk-t.s5{min-height:380px;padding:20px}html #app#app#app#app .tk.tp .tk-t.wd:not(.s5){min-height:320px;padding:20px}html #app#app#app#app .tk.tp .tk-t:not(.wd,.s5) .d{font-size:15px!important;line-height:1.4!important}.tp .tp-c{gap:4px;font-size:13px}.tp .tp-c i{padding:9px 7px}}
@media(prefers-reduced-motion:reduce){.tp *{transition:none!important}}`;
function page() {
  const old = $$('main h2').find((h) => /^If you.re selling$/.test(h.textContent.trim()) && !h.closest('.tp')), box = old && old.parentElement; if (!box || $('.tp', box)) return; if (!$('a[href*="/compare-towns"]', box)) return;
  if (!page.css) { page.css = el('style'); page.css.textContent = sheet('html #app#app#app#app .tk.tp') + TP; document.head.append(page.css); }
  const w = el('div', 'tk tp'), grp = (t, ...l) => { const g = el('div', 'tk-g'); g.append(...l); w.append(el('h2', 'tp-h', t), g); }, pay = payment();
  const chips = el('span', 'tp-c'), cash = el('span', 'tk-bar'), bars = el('ul', 'tp-l'), num = el('span', 'tp-n'); [chips, cash].forEach((e) => e.setAttribute('aria-hidden', 'true')); ['Power', 'Water', 'Sewer', 'Trash'].forEach((t) => chips.append(el('i', '', t))); ['Down payment', 'Costs', 'Cash to close'].forEach((t) => cash.append(el('i', '', t)));
  const sell = more(tile('tk-pale', 'See what homes sell for', 'See home sales', '/central-oregon-home-sales'), 'Sale prices, days on market and inventory for seven cities.', 's6 wd', bars), sold = more(tile('', 'See what just sold', 'See sold homes', '/sold-listing'), 'Homes that closed across Central Oregon, with photos and prices.', '', num);
  grp('If you\u2019re buying', pay, more(tile('', 'Check any address', 'Check an address', '/check-an-address-central-oregon#start'), 'See the zoning, the flood map, and whether you can add an ADU or a short term rental.', 's5', S(LOTS, 320, 180)),
    more(tile('tk-pale', 'See how much cash you need', 'Add it up', '/cash-to-close-calculator#start'), 'Compare two down payments, with credits and gifts counted.', 's4', cash), more(tile('', 'Set up your utilities', 'See who to call', '/central-oregon-utilities-by-town'), 'Pick your town and get the phone numbers.', 's4', chips), more(tile('', 'Fly through a day here', 'Pick a home', '/#a-day', 'tk-mill.avif'), 'See the drives to coffee, skiing, golf or biking from any home, on a 3D map.', 's4 wd'));
  grp('If you\u2019re selling', more(tile('', 'See what your home is worth', 'Get your estimate', '/evaluation', 'tk-river.avif'), 'Start with a quick estimate, and then James follows up with recent sales near you.', 's6 wd'), more(keep(), 'Enter two sale prices and your costs, and compare.'), more(move(), 'Pick your moving day and get a date for each step.'));
  grp('If you want the numbers', sell, sold, more(tile('', 'See how the market is doing', 'See the snapshot', '/central-oregon-market-snapshot', 'bachelor.avif'), 'Prices, population and building permits by county.'));
  $$('.s5 svg', w).forEach((s) => s.setAttribute('preserveAspectRatio', 'xMidYMid slice'));
  const tiles = $$('.tk-t', w); if (!calm && self.IntersectionObserver) { const o = new IntersectionObserver((l) => l.forEach((x) => { if (!x.isIntersecting) return; o.unobserve(x.target); x.target.classList.remove('tk-wait'); if (x.target.play) x.target.play(); }), { threshold: .4 }); tiles.forEach((x) => { if (x !== pay) x.classList.add('tk-wait'); o.observe(x); }); }
  box.append(w);
  get('market.json').then((m) => {
    const T = m && fresh(m.checked, 14) && m.towns, all = T && TOWNS.map(([k, t]) => [t, T[k] && T[k].singleFamily3Months.median, T[k] && T[k].year]).filter((x) => x[1] > 5e4 && x[2]); if (!all || all.length < TOWNS.length) { bars.remove(); num.remove(); return; }
    all.sort((a, b) => b[1] - a[1]); const M = (v) => new Date(v + '-15T12:00:00').toLocaleDateString('en-US', { month: 'long' }), q = T.bend.singleFamily3Months, y = T.bend.year;
    all.forEach(([t, v], i) => { const li = el('li'), b = el('b', '', usd(v)); b.style.setProperty('--w', v / all[0][1] * 100 + '%'); b.style.setProperty('--t', i * 60 + 'ms'); li.append(el('span', '', t), b); bars.append(li); });
    $('.d', sell).after(el('p', 'q', 'Shown: the median house price, ' + M(q.from) + ' through ' + M(q.to) + ', from Oregon Data Share.'));
    num.append(el('b', '', all.reduce((a, x) => a + x[2].sales, 0).toLocaleString('en-US')), el('i', '', 'homes sold in seven cities, ' + M(y.from) + ' through ' + M(y.to) + ' ' + y.to.slice(0, 4) + ' (Oregon Data Share)'));
  });
}
if (location.pathname.replace(/\/$/, '') === '/tools') { page(); addEventListener('jp:tend', page); let n = 0; const t = setInterval(() => { page(); if (++n > 40) clearInterval(t); }, 250); }
else { build(); addEventListener('jp:tend', build); addEventListener('jp:six', build); { let n = 0; const t = setInterval(() => { build(); if (done || ++n > 60) clearInterval(t); }, 250); } }
