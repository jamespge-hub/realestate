/* jamespagerealtor.com, the homepage: the best tools in one place, under the first screen (December 26, 2026). It moves into the address check that is already on the page
   (its form, its suggestions and its aerial photo stay as they are) and adds five more questions. One is open at a time. What somebody enters here goes along to the tool (pages.js reads it). */
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], root = document.documentElement;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, B = 'html.six #app#app#app#app .tl .tl-a.tk';
const CSS = `
html.six #app#app#app#app .tl:has(.tk){order:2!important}
${B}{display:flex!important;flex-direction:column!important;justify-content:flex-end!important;align-items:stretch!important;gap:0!important;min-height:max(calc(100vh - 86px),700px)!important;min-height:max(calc(100svh - 86px),700px)!important;padding:clamp(56px,9vh,120px) var(--pad) clamp(64px,6vw,104px)!important;margin:0!important}
${B} .ar::after{background:linear-gradient(90deg,rgba(10,13,12,.9),rgba(10,13,12,.78) 38%,rgba(10,13,12,.2) 60%,rgba(10,13,12,0) 74%),linear-gradient(rgba(10,13,12,.5),rgba(10,13,12,0) 16%,rgba(10,13,12,0) 34%,rgba(10,13,12,.8) 62%,rgba(10,13,12,.92) 84%)}
${B} .ar-i{left:73%;top:30%}${B} .ar-i b{left:auto;right:50px}
${B} .tk-h{font:600 clamp(48px,5.6vw,104px)/.94 var(--serif)!important;letter-spacing:-.036em!important;color:#fff!important;margin:0 0 clamp(26px,2.8vw,48px)!important;padding:0!important;max-width:8.4em!important;text-wrap:balance}
.tk-g{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:clamp(40px,6vw,120px);grid-auto-rows:auto;position:relative}
.tk-i{display:contents}
${B} .tk-b{grid-column:1;display:flex;align-items:center;gap:18px;width:100%;box-sizing:border-box;min-height:clamp(54px,4.5vw,74px);margin:0;padding:6px 0;border:0;border-top:1px solid rgba(255,255,255,.3);border-radius:0;background:none;color:#fff;font:600 clamp(25px,2.35vw,42px)/1.08 var(--serif);letter-spacing:-.018em;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
.tk-b span{opacity:.74;transition:opacity .25s,translate .45s cubic-bezier(.2,.8,.2,1)}.tk-b::before{content:"";flex:none;width:0;height:3px;background:var(--red);margin-right:-18px;transition:width .45s cubic-bezier(.2,.8,.2,1),margin .45s cubic-bezier(.2,.8,.2,1)}
.tk-b[aria-expanded=true] span{opacity:1}.tk-b[aria-expanded=true]::before{width:44px;margin-right:0}
@media(hover:hover){.tk-b:hover span{opacity:1}}
.tk-p{grid-column:2;grid-row:1/span 6;align-self:end;min-width:0}.tk-p[hidden]{display:none!important}
.tk-p>div{display:grid;grid-template-columns:minmax(0,1fr);gap:20px}
${B} .tk-p :is(p,label,output){font:500 var(--t3)/1.5 var(--sans)!important;color:#fff!important;margin:0!important;padding:0!important;max-width:34em!important}
${B} .tk-p label{font-weight:600!important}
${B} .tk-p .sm{font-size:13px!important;line-height:1.5!important;color:#dcdcdc!important}
${B} .tk-p .big{font:600 clamp(40px,3.7vw,68px)/1 var(--serif)!important;letter-spacing:-.03em!important;font-variant-numeric:lining-nums}
${B} .tk-p .big i{font:600 var(--t3)/1 var(--sans);letter-spacing:0;margin-left:10px}
${B} .tk-p .ans{font-weight:600!important}
${B} .tk-p .f{display:flex;background:#fff;height:64px;min-width:0}
${B} .tk-p .f :is(input,b){font:500 18px/64px var(--sans)!important;color:#111!important}${B} .tk-p .f b{padding-left:20px}
${B} .tk-p .f input{flex:1;min-width:0;width:100%;height:64px!important;margin:0!important;padding:0 18px!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;-webkit-appearance:none;appearance:none;color-scheme:light}${B} .tk-p .f b+input{padding-left:4px!important}
${B} .tk-p .go{display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;min-height:60px;margin:0;padding:0 24px;border:0;border-radius:0;background:var(--red);color:#fff;font:600 var(--t3)/1.2 var(--sans);text-align:center;cursor:pointer;transition:background .25s,color .25s}
@media(hover:hover){${B} .tk-p .go:hover{background:#fff;color:#111}}
${B} .tk-p input[type=range]{-webkit-appearance:none;appearance:none;display:block;width:100%;height:44px;margin:0;padding:0;border:0;background:none;cursor:pointer;touch-action:pan-y}
${B} .tk-p input[type=range]::-webkit-slider-runnable-track{height:4px;background:linear-gradient(var(--red),var(--red)) 0/var(--v,30%) 100% no-repeat,rgba(255,255,255,.5)}
${B} .tk-p input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:32px;height:32px;margin-top:-14px;border:0;border-radius:50%!important;background:#fff;box-shadow:0 2px 14px rgba(0,0,0,.45)}
${B} .tk-p input[type=range]::-moz-range-track{height:4px;background:rgba(255,255,255,.5)}${B} .tk-p input[type=range]::-moz-range-progress{height:4px;background:var(--red)}${B} .tk-p input[type=range]::-moz-range-thumb{width:32px;height:32px;border:0;border-radius:50%;background:#fff}
${B} :is(button,input,a):focus-visible{outline:3px solid #fff!important;outline-offset:3px}
${B} #tlF{box-sizing:border-box!important;max-width:none!important;margin:0!important;padding:0!important;width:100%!important;height:64px!important;position:relative;z-index:5}
${B} #tlF input{height:64px!important;padding:0 14px 0 18px!important;font:500 18px/1.3 var(--sans)!important;letter-spacing:0!important;color:#111!important}
${B} #tlF button[type=submit],${B} #tlF>button{align-self:stretch!important;height:64px!important;padding:0 26px!important;background:var(--red)!important}
${B} .tk-all{align-self:flex-start;display:inline-block;margin:0;padding:18px 0 0;border-top:0;color:#fff!important;font:600 var(--t3)/1.6 var(--sans);text-decoration:underline;text-decoration-color:var(--red);text-decoration-thickness:2px;text-underline-offset:7px}
@media(min-width:1000px){${B} .tk-p .sm{max-width:330px!important}${B} #tlF [role=listbox]{top:auto!important;bottom:100%!important}.tk-all-w{border-top:1px solid rgba(255,255,255,.3);width:calc((100% - clamp(40px,6vw,120px))*7/12)}}
@media(min-width:1000px) and (max-width:1179px){${B}{padding-bottom:130px!important}}
@media(max-width:999px){
${B}{min-height:0!important;padding:310px var(--pad) 56px!important;background:#0e1110!important}
${B} .ar{bottom:auto!important;height:620px!important}
${B} .ar-i{left:50%;top:180px}${B} .ar-i b{left:0;right:auto}
${B} .ar::after{background:linear-gradient(rgba(10,13,12,.5),rgba(10,13,12,0) 90px,rgba(10,13,12,0) 170px,rgba(14,17,16,.84) 360px,#0e1110 600px)}
${B} .tk-h{font-size:clamp(42px,12.4vw,84px)!important;margin-bottom:24px!important}
.tk-g{display:block}.tk-i{display:block}${B} .tk-b{min-height:60px;font-size:clamp(22px,6.35vw,40px);gap:12px}.tk-b::before{margin-right:-12px}.tk-b[aria-expanded=true]::before{width:22px}
.tk-p{padding:8px 0 30px}.tk-p>div{gap:18px}.tk-all-w{border-top:1px solid rgba(255,255,255,.3)}
}`;

/* the same arithmetic as the Compare Cities page with nothing changed there: 20% down, the Freddie Mac 30 year average, .7% property tax and $1,500 a year for insurance, rounded down to the thousand */
const buys = (pay, rate) => { const r = rate / 1200, k = r / (1 - (1 + r) ** -360); return Math.floor((pay - 125) / (.8 * k + .007 / 12) / 1000) * 1000; };
const usd = (n) => '$' + Math.round(n).toLocaleString('en-US'), day = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const go = (u) => { location.href = u; };
const line = (l, i, sign) => { const f = el('div', 'f'); if (sign) f.append(el('b', '', sign)); f.append(i); l.htmlFor = i.id; return f; };
const button = (x, f) => { const b = el('button', 'go', x); b.type = 'button'; b.addEventListener('click', f); return b; };
const enter = (i, f) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); f(); } });

function payment(d) {
  const o = el('label', 'big'), i = el('input'), a = el('output', 'ans'), s = el('p', 'sm'); let rate = 0, when = ''; i.type = 'range'; i.id = 'tkPay'; i.min = 1500; i.max = 6000; i.step = 100; i.value = 3000; o.htmlFor = i.id; a.setAttribute('for', i.id);
  const show = () => { o.textContent = usd(+i.value); o.append(' ', el('i', '', 'a month')); i.setAttribute('aria-valuetext', usd(+i.value) + ' a month'); i.style.setProperty('--v', (i.value - i.min) / (i.max - i.min) * 100 + '%'); a.textContent = rate ? 'Buys a home up to about ' + usd(buys(+i.value, rate)) + '.' : 'Slide to the payment you\u2019re comfortable with.'; s.textContent = rate ? 'An estimate, not a loan quote. It counts taxes and insurance, with 20% down on a 30 year loan at ' + rate + '%, the Freddie Mac average on ' + when + '.' : ''; };
  i.addEventListener('input', show); show(); d.append(o, i, a, button('Compare that in seven cities', () => go('/compare-towns#pay=' + i.value)), s);
  fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/rates.json').then((r) => r.json()).then((j) => { const x = j.loans['30'], t = new Date(x.date + 'T12:00:00'); if (!(x.rate > 2 && x.rate < 15) || Date.now() - t > 21 * 864e5) return; rate = x.rate; when = t.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); show(); }).catch(() => 0);
}
function worth(d) { d.append(el('p', '', 'Type in your address and the map flies to your house, with the homes for sale around it. If you\u2019d like a number, I\u2019ll look at yours and send you one.'), button('Find your house on the map', () => { location.hash = '#my-house'; })); }
function keep(d) {
  const l = el('label', '', 'What price are you hoping for?'), i = el('input'); i.id = 'tkPrice'; i.type = 'text'; i.inputMode = 'numeric'; i.autocomplete = 'off'; i.maxLength = 12; i.placeholder = 'Sale price';
  i.addEventListener('input', () => { const n = i.value.replace(/\D/g, '').slice(0, 8); i.value = n ? (+n).toLocaleString('en-US') : ''; }); const f = () => { const n = +i.value.replace(/\D/g, ''); go('/seller-net-proceeds-calculator' + (n >= 10000 ? '#price=' + n : '#start')); }; enter(i, f);
  d.append(l, line(l, i, '$'), button('See what you\u2019d keep', f), el('p', '', 'Add your loan payoff and costs on the next page, and it shows what\u2019s left for you.'));
}
function dates(d) {
  const l = el('label', '', 'When do you need to be moved?'), i = el('input'), n = new Date(); i.id = 'tkDate'; i.type = 'date'; i.min = day(n); i.value = day(new Date(n.getTime() + 150 * 864e5)); const f = () => go('/central-oregon-move-date-planner' + (/^\d{4}-\d\d-\d\d$/.test(i.value) ? '#date=' + i.value : '#start')); enter(i, f);
  d.append(l, line(l, i), button('Get a date for every step', f), el('p', '', 'The planner works back from your move to today and tells you what to do and when.'));
}
function around(d) { d.append(el('p', '', 'Pick a home and the kind of day you like. The map flies you from the front door to each stop, with the drive times.'), button('Fly through a day', () => { location.hash = '#a-day'; })); }

const LIST = [['What you can do with an address'], ['What a payment buys here', payment], ['What your home is worth', worth], ['What you\u2019d keep if you sold', keep], ['When to start your move', dates], ['What a day here looks like', around]];
let done = false;
function build() {
  const a = $('#app .tl .tl-a'), form = a && $('#tlF', a), h3 = a && $('h3', a); if (done || !form || !h3 || !root.classList.contains('six')) return; done = true;
  /* somebody may already be further down (Safari doesn't hold the page still by itself): what they are looking at stays where it is */
  const eye = $$('#app .hm,#app .me,#app .jp-end,#app .md-footer').find((e) => { const r = e.getBoundingClientRect(); return r.height && r.top < innerHeight && r.bottom > 80; }), was = scrollY > 40 && eye ? eye.getBoundingClientRect().top : null;
  { const s = el('style'); s.textContent = CSS; document.head.append(s); }
  const p = $('p:not(.ar-c)', a), old = h3.parentElement === a ? null : h3.parentElement, h = el('h2', 'tk-h', 'What are you trying to figure out?'), g = el('div', 'tk-g'), I = [], sec = a.closest('.tl'); sec.removeAttribute('aria-labelledby'); sec.setAttribute('aria-label', h.textContent); sec.id = sec.id || 'tools';
  const open = (n, by) => { const last = I.findIndex((x) => x.b.getAttribute('aria-expanded') === 'true'); if (n === last) return; const y = by ? I[n].b.getBoundingClientRect().top : 0; I.forEach((x, k) => { x.b.setAttribute('aria-expanded', String(k === n)); x.p.hidden = k !== n; }); if (!by) return;
    /* on a phone the one above folds away, so the line that was tapped stays under the finger */
    if (innerWidth < 1000) scrollBy({ top: I[n].b.getBoundingClientRect().top - y, behavior: 'instant' }); if (innerWidth < 1000) { const bar = $('#jp-mbar'), low = innerHeight - (bar ? bar.offsetHeight : 0) - 16, R = I[n].p.getBoundingClientRect(), T = I[n].b.getBoundingClientRect(); if (R.bottom > low) scrollBy({ top: Math.min(R.bottom - low, T.top - 84), behavior: calm ? 'instant' : 'smooth' }); }
    if (!calm && I[n].d.animate) I[n].d.animate([{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
  LIST.forEach(([t, f], k) => { const i = el('div', 'tk-i'), b = el('button', 'tk-b'), q = el('div', 'tk-p'), d = el('div'); b.type = 'button'; b.id = 'tkB' + k; b.append(el('span', '', t)); b.setAttribute('aria-controls', 'tkP' + k); q.id = 'tkP' + k; q.setAttribute('role', 'region'); q.setAttribute('aria-labelledby', b.id); if (f) f(d); else { if (p) d.append(p); d.append(form); } q.append(d); b.addEventListener('click', () => open(k, true)); i.append(b, q); g.append(i); I.push({ b, p: q, d }); });
  h3.hidden = true; h3.style.setProperty('display', 'none', 'important'); if (old) old.remove(); a.classList.add('tk'); const w = el('div', 'tk-all-w'), all = el('a', 'tk-all', 'See every tool'); all.href = '/tools'; w.append(all); const c = $('.ar-c', a); a.append(h, g, w); if (c) a.append(c); open(0); dispatchEvent(new Event('resize')); if (was !== null) { const off = eye.getBoundingClientRect().top - was; if (Math.abs(off) > 1) scrollBy({ top: off, behavior: 'instant' }); }
}
build(); addEventListener('jp:tend', build); addEventListener('jp:six', build); { let n = 0; const t = setInterval(() => { build(); if (done || ++n > 60) clearInterval(t); }, 250); }
