/* jamespagerealtor.com, the homepage: six tools as tiles, under the first screen (December 26, 2026). It moves into the address check that is already on the page
   (its form, its suggestions and its aerial photo stay as they are). The payment works right here and lights up the towns it reaches; the other four open their tool. */
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], root = document.documentElement;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const HERE = import.meta.url.startsWith('blob:') ? 'https://raw.githubusercontent.com/jamespge-hub/realestate/main/site/' : new URL('.', import.meta.url).href;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, B = 'html.six #app#app#app#app .tl .tl-a.tk';
const CSS = `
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
${B} .tk-tw{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0!important;padding:0!important}
${B} .tk-tw li{list-style:none;margin:0!important;padding:0 13px!important;font:600 16px/36px var(--sans)!important;color:#a6a6a6!important;box-shadow:inset 0 0 0 1px #4a4a4a;transition:background .3s,color .3s,box-shadow .3s}${B} .tk-tw li::before{content:none!important}
${B} .tk-tw li.on{background:#fff;color:#111!important;box-shadow:none}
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
const TOWNS = [['lapine', 'La Pine'], ['madras', 'Madras'], ['prineville', 'Prineville'], ['redmond', 'Redmond'], ['bend', 'Bend'], ['sisters', 'Sisters'], ['sunriver', 'Sunriver']], FIRST = 3400;

function payment() {
  const d = el('div', 'tk-t tk-pay'), n = el('div', 'n'), l = el('label'), a = el('output'), i = el('input'), L = el('ul', 'tk-tw'), s = el('p', 'sm'), go = el('button', 'go', 'Compare cities at this payment'), left = el('div'), right = el('div');
  let rate = 0, when = '', T = null, span = '', run = 0; i.type = 'range'; i.id = 'tkPay'; i.setAttribute('aria-label', 'Monthly payment'); i.min = 1500; i.max = 6000; i.step = 100; i.value = FIRST; l.htmlFor = i.id; a.setAttribute('for', i.id); go.type = 'button';
  const chips = TOWNS.map(([k, t]) => { const c = el('li', '', t); c.dataset.k = k; L.append(c); return c; }); L.setAttribute('aria-hidden', 'true');
  const show = () => { const p = +i.value, h = rate ? buys(p, rate) : 0; l.textContent = usd(p); a.textContent = h ? usd(h) : ''; right.style.visibility = h ? '' : 'hidden'; i.style.setProperty('--v', (p - i.min) / (i.max - i.min) * 100 + '%');
    const on = h && T ? chips.filter((c) => { const y = T[c.dataset.k].singleFamily3Months.median <= h; c.classList.toggle('on', y); return y; }).map((c) => c.textContent) : [];
    i.setAttribute('aria-valuetext', usd(p) + ' a month' + (h ? ', a home up to about ' + usd(h) : '') + (on.length ? ', the median house in ' + on.join(', ') : '')); };
  const note = () => { s.textContent = !rate ? '' : (T ? 'A town lights up when your payment reaches its median house price (sold ' + span + ', Oregon Data Share). ' : '') + 'An estimate, not a loan quote: taxes and insurance included, 20% down, 30 years at ' + rate + '%, the Freddie Mac average on ' + when + '.'; };
  left.append(el('i', '', 'Each month'), l); right.append(el('i', '', 'Buys up to about'), a); right.style.textAlign = 'right'; n.append(left, right); d.append(title('See what your payment buys'), n, i, L, go, s);
  i.addEventListener('input', () => { cancelAnimationFrame(run); run = -1; a.removeAttribute('aria-live'); show(); }); go.addEventListener('click', () => { location.href = '/compare-towns#pay=' + i.value; }); show();
  /* the first time it is on screen the slider moves by itself, so it is clear that it can */
  const ready = Promise.all([get('rates.json'), get('market.json')]).then(([j, m]) => {
    const x = j && j.loans && j.loans['30']; if (x && x.rate > 2 && x.rate < 15 && fresh(x.date, 21)) { rate = x.rate; when = new Date(x.date + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); }
    if (rate && m && fresh(m.checked, 14) && TOWNS.every(([k]) => { const q = m.towns[k] && m.towns[k].singleFamily3Months; return q && q.median > 5e4; })) { T = m.towns; const q = T.bend.singleFamily3Months, M = (v) => new Date(v + '-15T12:00:00').toLocaleDateString('en-US', { month: 'long' }); span = M(q.from) + ' through ' + M(q.to); } else L.remove();
    show(); note();
  });
  d.play = () => ready.then(() => { if (calm || !rate || run) return; let t0 = 0; a.setAttribute('aria-live', 'off'); const f = (t) => { if (run === -1) return; t0 = t0 || t; const p = Math.min(1, (t - t0) / 1900), e = 1 - (1 - p) ** 3; i.value = 1500 + (FIRST - 1500) * e; show(); if (p < 1) run = requestAnimationFrame(f); else a.removeAttribute('aria-live'); }; run = requestAnimationFrame(f); });
  return d;
}
function tile(c, t, g, href, pic) {
  const a = el('a', 'tk-t ' + c); a.href = href; if (pic) { const m = el('img'); m.alt = ''; m.loading = 'lazy'; m.decoding = 'async'; m.src = HERE + 'img/' + pic; a.append(m); }
  a.append(title(t), el('span', 'g', g)); if (href[0] === '#') a.addEventListener('click', (e) => { e.preventDefault(); if (location.hash === href) history.replaceState(history.state, '', location.pathname + location.search); location.hash = href; }); return a;
}
function keep() { const a = tile('tk-red', 'See what you\u2019d keep if you sold', 'Work it out', '/seller-net-proceeds-calculator#start'), b = el('span', 'tk-bar'); b.setAttribute('aria-hidden', 'true'); b.append(el('i', '', 'Loan'), el('i', '', 'Costs'), el('i', '', 'Yours')); a.prepend(b); return a; }
function move() { const a = tile('tk-pale', 'Plan your move, step by step', 'Get your dates', '/central-oregon-move-date-planner#start'), b = el('span', 'tk-mo'), n = new Date(); b.setAttribute('aria-hidden', 'true'); for (let k = 0; k < 5; k++) b.append(el('i', '', new Date(n.getFullYear(), n.getMonth() + k, 15).toLocaleDateString('en-US', { month: 'short' }))); b.append(el('u')); a.prepend(b); return a; }

let done = false;
function build() {
  const a = $('#app .tl .tl-a'), form = a && $('#tlF', a), h3 = a && $('h3', a); if (done || !form || !h3 || !root.classList.contains('six')) return; done = true;
  /* somebody may already be further down (Safari doesn't hold the page still by itself): what they are looking at stays where it is */
  const eye = $$('#app .hm,#app .me,#app .jp-end,#app .md-footer').find((e) => { const r = e.getBoundingClientRect(); return r.height && r.top < innerHeight && r.bottom > 80; }), was = scrollY > 40 && eye ? eye.getBoundingClientRect().top : null;
  { const s = el('style'); s.textContent = CSS; document.head.append(s); }
  const p = $('p:not(.ar-c)', a), old = h3.parentElement === a ? null : h3.parentElement, g = el('div', 'tk-g'), ad = el('div', 'tk-t tk-ad'), h = el('h2', 'tk-h', 'Start here.'), sub = el('p', 'tk-s', 'Buying, selling or moving? Pick what you want to know.'), sec = a.closest('.tl'), all = el('a', 'tk-all', 'See every tool'), pay = payment();
  sec.removeAttribute('aria-labelledby'); sec.setAttribute('aria-label', 'Tools for buying, selling and moving'); sec.id = sec.id || 'tools'; all.href = '/tools';
  h3.textContent = 'Check any address'; if (p) p.textContent = 'See the lot, the rules, the utilities and what it would cost each month.'; const air = $$(':scope>.ar,:scope>.ar-c', a);
  ad.append(...air, h3); if (p) ad.append(p); ad.append(form); if (old) old.remove();
  const rest = [tile('', 'See what your home is worth', 'Find your home', '#my-house', 'tk-river.avif'), keep(), move(), tile('', 'Fly through a day here', 'Pick a home', '#a-day', 'tk-mill.avif')];
  g.append(ad, pay, ...rest); a.classList.add('tk'); a.append(h, sub, g, all);
  /* each drawing moves once, when it comes on screen */
  if (!calm && self.IntersectionObserver) { const o = new IntersectionObserver((l) => l.forEach((x) => { if (!x.isIntersecting) return; o.unobserve(x.target); x.target.classList.remove('tk-wait'); if (x.target.play) x.target.play(); }), { threshold: .45 }); [pay, rest[1], rest[2]].forEach((x) => { if (x !== pay) x.classList.add('tk-wait'); o.observe(x); }); }
  dispatchEvent(new Event('resize')); if (was !== null) { const off = eye.getBoundingClientRect().top - was; if (Math.abs(off) > 1) scrollBy({ top: off, behavior: 'instant' }); }
}
build(); addEventListener('jp:tend', build); addEventListener('jp:six', build); { let n = 0; const t = setInterval(() => { build(); if (done || ++n > 60) clearInterval(t); }, 250); }
