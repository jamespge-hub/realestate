/* jamespagerealtor.com/compare-towns: one long white page becomes clear bands (December 26, 2026). Each step sits in its own band, the answer is the only dark one before the questions,
   and what most people never touch (rate and credit, the price table, the small print) folds away one tap deep. Nothing is removed and the page's own script keeps working: its elements are only moved */
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const B = '#app#app #jpt .bk', CSS = `
#app#app #jpt>.wrap.bks{display:block!important;padding:0!important}
${B}{--ln:#d6d1ca;box-sizing:border-box;width:100%;padding:clamp(68px,7.4vw,128px) var(--pad);background:#fff;scroll-margin-top:60px}
${B}.g{background:#f2efea}${B}.d{background:var(--coal);color:#fff;--ln:#4a4a4a;--c-pi:#fff;--c-tax:#c5ab84;--c-ins:#8b7a63}
${B}>*{margin-top:0!important}
${B} .step{display:block!important;margin:0 0 clamp(26px,2.6vw,40px)!important;padding:0!important}${B} .step::before{display:none!important}
${B} .step .num{display:block!important;font:600 var(--t3)/1.3 var(--sans)!important;letter-spacing:0!important;color:var(--red)!important;margin:0 0 12px!important;width:auto!important;text-align:left!important}
${B} .step .num::before{content:"Step "}${B} .step .num::after{content:" of 4"}${B} .step .num.num-ok{display:none!important}
${B} .step .tag{display:block;font:600 var(--t3)/1.3 var(--sans);color:var(--red);margin:0 0 12px}${B}.d .step .tag{color:#fff}
${B} .step h2.serif{font:600 clamp(36px,4.1vw,68px)/1.02 var(--serif)!important;letter-spacing:-.026em!important;text-wrap:balance;margin:0!important}
${B} .panel{margin:0!important;padding:0!important}
${B}.d :is(h2,.buys-k,.buys-v,.buys-split,.buys-split b,.mini,.pay-k,.lbl,.f>label,.more summary .t,.more summary .sum,.bd *){color:#fff!important}
${B}.d .hero-count{background:#fff!important;color:#111!important;margin:8px 0 18px!important}${B}.d .hero-count *{color:#111!important}${B}.d .hero-count .hc-go{background:var(--red)!important;color:#fff!important}
${B}.d .mybreak{margin-top:34px!important}${B}.d .more{border-color:var(--ln)!important}${B}.d .more summary{border-color:var(--ln)!important}${B}.d .chev{border-color:#fff!important}
${B} .fold{border:0;border-top:1px solid var(--ln);border-bottom:1px solid var(--ln);margin:0}
${B} .fold>summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:68px;padding:10px 0;cursor:pointer;font:600 var(--t3)/1.35 var(--sans);color:inherit}${B} .fold>summary::-webkit-details-marker{display:none}
${B} .fold>summary small{display:block;font:500 var(--t2)/1.4 var(--sans);color:#555;margin-top:3px}
${B} .fold>summary::after{content:"";flex:none;width:10px;height:10px;margin:-5px 6px 0 0;border:solid var(--red);border-width:0 2px 2px 0;rotate:45deg;transition:rotate .3s}${B} .fold[open]>summary::after{rotate:225deg;margin-top:5px}
${B} .fold>div{padding:14px 0 30px}
${B} .panel>.fold{margin-top:30px}${B} .fold .lender{border-top:0!important;padding:26px 0 0!important}${B} .fold .more{border:0!important}
${B} .cards{margin-top:clamp(34px,3.4vw,56px)!important}
${B}+${B} .fold.pr{margin-top:0}
${B} .fold.pr{margin-top:clamp(40px,4vw,64px)!important}${B} .fold.pr>div>*{margin-top:0!important;padding-top:0!important;border-top:0!important}${B} .fold.pr h3{display:none!important}
#app#app #jpt .jpt-faq{padding:clamp(68px,7.4vw,128px) 0!important}#app#app #jpt .cta{padding:clamp(68px,7.4vw,128px) 0!important}
#app#app .md-form.layout13:is(.md-form){background:#f2efea!important;padding:clamp(68px,7.4vw,110px) var(--pad)!important}#app#app .md-form.layout13 .container-wrap{border-top:0!important;padding-top:0!important;background:none!important}
#app#app #jpt .wrap.foot{padding-top:clamp(48px,5vw,80px)!important}
#app#app #jpt .foot .fold{border:0;border-top:1px solid #d6d1ca;border-bottom:1px solid #d6d1ca;margin:22px 0}#app#app #jpt .foot .fold>summary{list-style:none;display:flex;align-items:center;justify-content:space-between;min-height:60px;cursor:pointer;font:600 var(--t2)/1.4 var(--sans);color:#111}#app#app #jpt .foot .fold>summary::-webkit-details-marker{display:none}#app#app #jpt .foot .fold>summary::after{content:"";flex:none;width:9px;height:9px;margin:-4px 6px 0 16px;border:solid var(--red);border-width:0 2px 2px 0;rotate:45deg}#app#app #jpt .foot .fold[open]>summary::after{rotate:225deg}#app#app #jpt .foot .fold>div{padding:0 0 20px}
${B}.d .mybreak :is(p,div,span,li,small):not(.pay-k,.bar,.bar *){color:#fff!important}
${B} .fold.pr :is(tr>td:nth-child(n+4),tr>th:nth-child(n+2)){text-align:right!important;justify-self:end}
${B} .lchips .chip{flex:0 0 auto!important}
${B} .tap{font:500 var(--t3)/1.45 var(--sans);color:#333;margin:28px 0 6px!important}
${B} .glance{padding:0!important;margin:0!important;border:0!important;background:none!important}${B} .glance a{padding-left:0!important;padding-right:4px!important;min-height:84px}
${B} .glance a>:first-child>:first-child{font:600 26px/1.1 var(--serif)!important;letter-spacing:-.015em}
${B} .glance a>:nth-child(2)>:first-child{font:600 var(--t3)/1.3 var(--sans)!important}${B} .glance a>:nth-child(2)>:first-child::after{content:" homes"}
@media(max-width:999px){${B} .cards{padding-left:0!important;scroll-padding-left:0!important;margin-left:0!important;margin-right:calc(-1*var(--pad))!important}}
@media(min-width:1000px){
${B}{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,8fr);column-gap:var(--gut);align-items:start}${B}>*{grid-column:1/-1;min-width:0}
${B}>.step{grid-column:1;margin-bottom:0!important}${B}>.step+:is(.panel,.table-box){grid-column:2}${B}>:is(.fold,.tap,.glance,.sum){grid-column:2}${B} .step{position:sticky;top:112px}
}
@media(min-width:1280px){${B} .cards{grid-template-columns:repeat(4,minmax(0,1fr))!important}}`;
const fold = (t, sub, kids) => { const d = el('details', 'fold'), s = el('summary'), w = el('span', '', t), b = el('div'), m = el('small', '', sub || ''); if (sub !== undefined) w.append(m); s.append(w); kids[0].before(d); b.append(...kids); d.append(s, b); d._m = m; return d; };
function build() {
  const w = $('#jpt>.wrap:not(.foot)'), K = w && [...w.children]; if (!w || !$('#jpt-grid', w) || $('.bk', w)) return !!w && !!$('.bk', w);
  { const s = el('style'); s.textContent = CSS; document.head.append(s); }
  const G = []; K.forEach((e) => { if (e.classList.contains('step') || !G.length) G.push([]); G[G.length - 1].push(e); });
  G.forEach((g) => { const b = el('section', 'bk'), h = $('h2', g[0]), num = $('.num', g[0]), n = num && /^\s*\d/.test(num.textContent) ? num : null; if (num && !n) num.style.setProperty('display', 'none', 'important'); if (h) { h.id = h.id || 'bk-' + G.indexOf(g); b.setAttribute('aria-labelledby', h.id); } g[0].before(b); b.append(...g); const t = h ? h.textContent : ''; b.classList.add(/budget buys/.test(t) ? 'd' : /put down|at a glance/.test(t) ? 'g' : 'w'); if (b.classList.contains('d')) { b.dataset.ground = 'dark'; h.before(el('span', 'tag', 'Your result')); } else if (!n && h) h.before(el('span', 'tag', 'Side by side')); });
  w.classList.add('bks');
  /* the cities showed up three times in a row. Now step 4 is the short list with its sort box, and the next band is the closer look: pick favorites, swipe the cards, open the price table */
  const s4 = $('#jpt-s3', w), a4 = s4 && s4.closest('.bk'), bar = a4 && $('.toolbar', a4), last = $$('.bk', w).pop(), list = last !== a4 && $('ul,ol', last), grid = $('#jpt-grid', w);
  if (bar && list && bar.children.length > 1) { const chips = bar.children[1], dots = $('#jpt-dots', w), box = el('div', 'panel picks'), hd = $('.step', last), h2 = $('h2', hd); h2.textContent = 'A closer look at each city'; $('.tag', hd).textContent = 'City by city'; let li = list; while (li.parentElement !== last) li = li.parentElement; list.classList.add('glance'); const wide = [...last.children].find((x) => !x.classList.contains('fold') && (x.matches('table') || $('table', x))); list.classList.add('glance'); if (wide) wide.classList.add('sum'); a4.append(li, ...(wide ? [wide] : [])); li.before(el('p', 'tap', 'Pick a city to see its homes for sale in your budget.')); box.append(chips); { const l = $('#jpt-chipLbl', chips); if (l) l.textContent = 'Tap the cities you like to see only those'; } hd.after(box); box.after(grid); if (dots) grid.after(dots); }
  const L = $('.loan-panel', w), P = L && ['.loan-grid', '#jpt-rateNote', '.actions', '.lender', '.more'].map((s) => $(':scope>' + s, L)).filter(Boolean);
  if (P && P.length > 3) { const d = fold('Change the interest rate or credit score', '', P), r = $('#jpt-rate'), c = $('#jpt-credit'), say = () => { d._m.textContent = (r.value ? 'Now at ' + r.value + '%, with a credit score of ' : 'Credit score ') + c.options[c.selectedIndex].text; }; say(); L.addEventListener('input', say); L.addEventListener('change', say); L.addEventListener('click', () => setTimeout(say, 60)); [600, 2000, 5000].forEach((t) => setTimeout(say, t)); }
  const h3 = $$('h3', w).find((h) => /^Median prices/.test(h.textContent)); if (h3) { let x = h3; while (x.parentElement && !x.parentElement.classList.contains('bk')) x = x.parentElement; const d = fold('Median prices and monthly payments by city', h3.textContent.replace(/^.*,\s*/, ''), [x]); d.classList.add('pr'); }
  const mt = $('#jpt-more .t', w); if (mt) mt.textContent = 'Change taxes, insurance or HOA';
  const F = $('#jpt>.foot'), Q = F ? $$(':scope>p', F) : []; if (Q.length > 4) fold('How these estimates work, sources and full disclaimers', undefined, Q.slice(1, -1));
  dispatchEvent(new Event('resize')); return true;
}
let n = 0; const t = setInterval(() => { if (build() || ++n > 80) clearInterval(t); }, 100); build();
