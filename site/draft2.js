{const z=document.createElement('style');z.textContent=`/* where to go next: tiles, the whole tile is the link (December 26, 2026) */
#app#app#app .jp-related{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;max-width:none!important}
#app#app#app .jp-related>a{position:relative;box-sizing:border-box;display:flex!important;flex-direction:column;justify-content:flex-end;min-height:clamp(170px,14vw,240px);margin:0!important;padding:58px clamp(18px,1.8vw,30px) clamp(18px,1.8vw,30px)!important;border:0!important;background:#eceae6!important;color:#111!important;translate:none!important;opacity:1!important;transition:background .25s,color .25s}
#app#app#app .jp-related>a::after{content:"";position:absolute;top:clamp(20px,2vw,32px);right:clamp(20px,2vw,32px);width:11px;height:11px;border:solid #C8102E;border-width:2px 2px 0 0;rotate:45deg}
#app#app#app .jp-related strong{font:600 clamp(23px,2vw,34px)/1.1 var(--serif)!important;letter-spacing:-.02em!important;color:inherit!important}#app#app#app .jp-related>a>span{margin-top:7px;font:500 16px/1.45 var(--sans)!important;color:inherit!important}#app#app#app .jp-related em{color:inherit!important}
#app#app#app .end3 .jp-related>a:nth-child(n+4){display:none!important}#app#app#app .end3 .jp-related>a:nth-child(3){border:0!important}#app#app#app .end3 .jp-related>a:first-child{background:#111!important;color:#fff!important}@media(hover:hover){#app#app#app .jp-related>a:hover{background:#C8102E!important;color:#fff!important}#app#app#app .jp-related>a:hover::after{border-color:#fff}}
@media(max-width:999px){#app#app#app .jp-related{grid-template-columns:1fr;gap:10px}#app#app#app .jp-related>a{min-height:0;padding:22px 56px 22px 20px!important}#app#app#app .jp-related>a::after{top:calc(50% - 7px);right:24px}}
`;setTimeout(()=>document.head.append(z),500);setTimeout(()=>document.head.append(z),4000);}
/* jamespagerealtor.com, numbers and choices up front (December 26, 2026). On the home sales page and the seven town guides: a price chart by month that answers to a finger.
   On the market snapshot: the main numbers as tiles. On the moving page: the towns as pictures with their price. On the utilities page: buttons that call.
   Every number comes from the daily files in data/. If a file is missing or old, the page simply stays as it was. */
if (self.JPRICH) await new Promise(() => {}); self.JPRICH = 1;
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], path = location.pathname.replace(/\/+$/, '');
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const BLOB = import.meta.url.startsWith('blob:'), IMG = (BLOB ? 'https://raw.githubusercontent.com/jamespge-hub/realestate/main/site/' : new URL('.', import.meta.url).href) + 'img/', RAW = 'https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, usd = (n) => '$' + Math.round(n).toLocaleString('en-US'), num = (n) => n.toLocaleString('en-US'), fresh = (d, n) => d && Date.now() - new Date(d + 'T12:00:00Z') < n * 864e5;
const get = async (f) => (self.JPDATA && await self.JPDATA[f]) || fetch(RAW + f).then((r) => r.json()).catch(() => null);
const month = (s, y, m = 'long') => new Date(s + '-15T12:00').toLocaleDateString('en-US', y ? { month: m, year: 'numeric' } : { month: m }), day = (s) => new Date(s + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
const T = [['bend', 'Bend'], ['redmond', 'Redmond'], ['sisters', 'Sisters'], ['sunriver', 'Sunriver'], ['lapine', 'La Pine'], ['prineville', 'Prineville'], ['madras', 'Madras']], slug = (k) => '/living-in-' + (k === 'lapine' ? 'la-pine' : k) + '-oregon';
const Q = '#app#app#app#app';
const CSS = `
${Q} .rx{box-sizing:border-box;grid-column:1/-1!important;width:100%;max-width:none!important;margin:clamp(30px,3.4vw,56px) 0!important;color:#fff;font:500 16px/1.45 var(--sans)}
${Q} .rx *{box-sizing:border-box}
${Q} .rx-p{padding:clamp(22px,3vw,52px);background:#111}
${Q} .rx h2{position:static!important;grid-column:auto!important;margin:0!important;padding:0!important;border:0!important;max-width:none!important;font:600 clamp(30px,3.2vw,56px)/1.05 var(--serif)!important;letter-spacing:-.025em!important;color:inherit!important;text-wrap:balance}${Q} .rx h2::before{content:none!important}
${Q} .rx p{margin:0!important;padding:0!important;max-width:none!important;color:inherit!important;font:500 16px/1.45 var(--sans)!important}
${Q} .rx-c{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 0}
${Q} .rx-c button{min-height:44px;margin:0;padding:0 15px;border:0;border-radius:0;background:none;box-shadow:inset 0 0 0 1px #6b6b6b;color:#fff;font:600 16px/1 var(--sans);cursor:pointer;transition:background .25s,color .25s}${Q} .rx-c button[aria-pressed=true]{background:#fff;color:#111;box-shadow:none}
${Q} .rx-n{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:6px 24px;margin:26px 0 0}
${Q} .rx-n b{display:block;font:600 clamp(48px,6.4vw,104px)/.95 var(--serif);letter-spacing:-.035em;font-variant-numeric:lining-nums tabular-nums}
${Q} .rx-b{display:flex;align-items:flex-end;gap:clamp(4px,.7vw,12px);height:clamp(170px,19vw,300px);margin:22px 0 0}
${Q} .rx-b button{position:relative;flex:1;min-width:0;height:100%;margin:0;padding:0 0 26px;border:0;border-radius:0;background:none;color:#b9b9b9;display:flex;align-items:flex-end;cursor:pointer;touch-action:pan-y;-webkit-tap-highlight-color:transparent}
${Q} .rx-b i{display:block;width:100%;height:var(--h);background:#5c5c5c;transition:height .7s cubic-bezier(.2,.8,.2,1) var(--t,0ms),background .2s}${Q} .rx.wait .rx-b i{height:0}
${Q} .rx-b em{position:absolute;left:-6px;right:-6px;bottom:0;text-align:center;font:600 13px/1 var(--sans)!important;font-style:normal!important}
${Q} .rx-b [aria-pressed=true]{color:#fff}${Q} .rx-b [aria-pressed=true] i{background:#C8102E}@media(hover:hover){${Q} .rx-b button:hover i{background:#8c8c8c}${Q} .rx-b [aria-pressed=true]:hover i{background:#C8102E}}
${Q} .rx-s{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;margin:28px 0 0!important;padding:0;background:#3a3a3a;border:solid #3a3a3a;border-width:1px 0}${Q} .rx-s>div{padding:16px 14px 16px 0;background:#111}${Q} .rx-s>div+div{padding-left:14px}
${Q} .rx-s b{display:block;font:600 clamp(23px,2.4vw,40px)/1 var(--serif);letter-spacing:-.02em;font-variant-numeric:lining-nums}${Q} .rx-s span{display:block;margin-top:7px;font:500 14px/1.35 var(--sans);color:#d0d0d0}
${Q} .rx .fine{margin:18px 0 0!important;font-size:13px!important;line-height:1.5!important;color:#c4c4c4!important}
${Q} .rx a.go{display:flex;align-items:center;justify-content:center;min-height:56px;margin:22px 0 0;padding:8px 18px;background:#C8102E;color:#fff!important;font:600 var(--t3)/1.2 var(--sans)!important;text-align:center;text-decoration:none!important;transition:background .25s,color .25s}@media(hover:hover){${Q} .rx a.go:hover{background:#fff;color:#111!important}}
${Q} .rx :is(button,a):focus-visible{outline:3px solid #fff!important;outline-offset:2px}
/* tiles */
${Q} .rx-g{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:14px}
${Q} .rx-t{position:relative;isolation:isolate;overflow:hidden;grid-column:span 4;min-height:clamp(250px,21vw,360px);padding:clamp(18px,1.9vw,32px);display:flex;flex-direction:column;justify-content:space-between;background:#111;color:#fff;text-decoration:none!important}
${Q} .rx-t.red{background:#C8102E}${Q} .rx-t.pale{background:#eceae6;color:#111}${Q} .rx-t.w6{grid-column:span 6}
${Q} .rx-t>b{display:block;font:600 clamp(44px,4.8vw,84px)/.95 var(--serif);letter-spacing:-.035em;font-variant-numeric:lining-nums}
${Q} .rx-t h3{margin:0!important;padding:0!important;font:600 clamp(24px,2.1vw,36px)/1.08 var(--serif)!important;letter-spacing:-.02em!important;color:inherit!important}
${Q} .rx-t small{display:block;margin-top:8px;font:500 13px/1.45 var(--sans)!important;color:inherit;opacity:.85}
${Q} .rx-l{display:grid;gap:6px;margin:0 0 24px}${Q} .rx-l div{display:grid;grid-template-columns:92px 1fr;align-items:center;font:600 15px/1 var(--sans)}${Q} .rx-l s{display:block;text-decoration:none;width:var(--w);min-width:88px;padding:11px 10px;background:#111;color:#fff;text-align:right;font-variant-numeric:tabular-nums;transition:width 1.1s cubic-bezier(.2,.8,.2,1)}${Q} .rx-l div:first-child s{background:#C8102E}${Q} .wait .rx-l s{width:88px}
/* the towns */
${Q} .rx-w{color:#fff}${Q} .rx-w .rx-t{justify-content:flex-end;min-height:clamp(270px,23vw,390px)}${Q} .rx-w img{position:absolute;inset:0;z-index:-2;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;transition:scale 1.1s cubic-bezier(.2,.8,.2,1)}
${Q} .rx-w .rx-t::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(rgba(10,13,18,0) 18%,rgba(10,13,18,.88) 70%)}@media(hover:hover){${Q} .rx-w .rx-t:hover img{scale:1.05}}
${Q} .rx-w .rx-t p{margin-top:7px!important;font-size:15px!important;line-height:1.4!important}${Q} .rx-w .pr{font-weight:600!important;font-size:16px!important}
${Q} .ar{display:block;margin-top:12px;font:600 15px/1.3 var(--sans)}${Q} .ar::after{content:"";display:inline-block;width:8px;height:8px;margin:0 0 1px 9px;border:solid;border-width:2px 2px 0 0;rotate:45deg}
${Q} .rx-off{display:none!important}
/* who to call */
${Q} .ut-card dd.rung{display:block!important}${Q} dd.rung>:not(.rg){display:none!important}${Q} dd .rg{display:block}${Q} .rg p{margin:0 0 10px!important;font:500 16px/1.45 var(--sans)!important;color:#333!important;max-width:36em}
${Q} .rg span{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px}
${Q} .rg a{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:60px;padding:10px 18px;background:#111;color:#fff!important;font:600 16px/1.25 var(--sans)!important;text-decoration:none!important;box-shadow:none!important;transition:background .2s}${Q} .rg a b{white-space:nowrap;font:600 17px/1 var(--sans);font-variant-numeric:tabular-nums}@media(hover:hover){${Q} .rg a:hover{background:#C8102E}}
@media(max-width:999px){${Q} .rx-g{gap:10px}${Q} .rx-t{grid-column:span 6;min-height:220px;padding:16px}${Q} .rx-t.w6{grid-column:1/-1;padding:20px}${Q} .rx-t.wide2{grid-column:1/-1;min-height:180px;padding:20px}${Q} .rx-w .rx-t{min-height:270px}${Q} .rx-w .rx-t:first-child{grid-column:1/-1;min-height:310px;padding:20px}}
@media(max-width:767px){${Q} .rx-p{margin-left:calc(-1*var(--pad))!important;margin-right:calc(-1*var(--pad))!important;width:auto;padding:30px var(--pad)}}
@media(max-width:400px){${Q} .rx-s span{font-size:13px}${Q} .rx-c button{padding:0 12px;font-size:15px}}
@media(prefers-reduced-motion:reduce){${Q} .rx *{transition:none!important}}`;
const css = () => { if (!$('#rich')) { const s = el('style'); s.id = 'rich'; s.textContent = CSS; document.head.append(s); } };
const rise = (e) => { if (calm || !self.IntersectionObserver) return; e.classList.add('wait'); const o = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) { o.disconnect(); requestAnimationFrame(() => e.classList.remove('wait')); } }), { threshold: .25 }); o.observe(e); };
/* Lofty can draw a page again after it has loaded: what is missing is put back */
const stay = (make) => { const go = () => { try { make(); } catch (e) { console.warn('rich', e); } }; go(); addEventListener('jp:tend', go); addEventListener('jp:live', go); let n = 0; const t = setInterval(() => { go(); if (++n > 40) clearInterval(t); }, 300); };

/* ---------- a price for every month ---------- */
function chart(m, l, one) {
  let k = one || 'bend', at = -1; const box = el('div', 'rx rx-p'), h = el('h2'), chips = el('div', 'rx-c'), n = el('div', 'rx-n'), big = el('b'), what = el('p'), sold = el('p'), bars = el('div', 'rx-b'), st = el('div', 'rx-s'), go = el('a', 'go'), fine = el('p', 'fine'), left = el('div');
  bars.setAttribute('role', 'group'); left.append(what, big); n.append(left, sold); n.setAttribute('aria-live', 'polite');
  const pick = (i) => { const t = m.towns[k], M = Object.keys(t.months).sort().slice(-12), [c, p] = t.months[M[i]]; at = i; [...bars.children].forEach((b, j) => b.setAttribute('aria-pressed', j === i)); what.textContent = 'Median sale price, ' + month(M[i], 1); big.textContent = c ? usd(p) : 'No sales'; sold.textContent = num(c) + (c === 1 ? ' home sold' : ' homes sold'); };
  const show = () => {
    const t = m.towns[k], M = Object.keys(t.months).sort().slice(-12), top = Math.max(...M.map((x) => t.months[x][1] || 0)), r = t.recent, Y = month(r.from) + ' through ' + month(r.to); h.textContent = t.name + ' home prices, month by month'; bars.textContent = ''; bars.setAttribute('aria-label', 'Median sale price in ' + t.name + ' by month');
    M.forEach((x, i) => { const [c, p] = t.months[x], b = el('button'), f = el('i'); b.type = 'button'; b.setAttribute('aria-label', month(x, 1) + ': ' + (c ? usd(p) + ', ' + c + ' sold' : 'no sales')); f.style.setProperty('--h', c ? p / top * 100 + '%' : '2px'); f.style.setProperty('--t', i * 35 + 'ms'); b.append(f, el('em', '', innerWidth < 600 ? month(x, 0, 'narrow') : month(x, 0, 'short'))); b.addEventListener('click', () => pick(i)); b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(i); }); bars.append(b); });
    st.textContent = ''; [[usd(r.median), 'median, ' + Y], [num(r.daysToClose), 'median days from listing to closing'], l && l.towns[k] && fresh(l.checked, 7) && [num(l.towns[k]), 'homes for sale on ' + day(l.checked)]].filter(Boolean).forEach(([a, b]) => { const d = el('div'); d.append(el('b', '', a), el('span', '', b)); st.append(d); });
    if (one) { go.href = '/central-oregon-home-sales'; go.textContent = 'Compare prices in all seven cities'; } else { go.href = slug(k); go.textContent = 'Read the guide to living in ' + t.name; [...chips.children].forEach((c) => c.setAttribute('aria-pressed', c.dataset.k === k)); }
    fine.textContent = 'Pick a month to see its price.' + (M.some((x) => t.months[x][0] < 20) ? ' With few sales, one month can swing a lot, so the three month figure is the steadier read.' : '') + ' Source: Oregon Data Share MLS sales, updated ' + day(m.checked) + '. Deemed reliable but not guaranteed.'; pick(M.length - 1);
  };
  if (!one) T.forEach(([x, name]) => { const c = el('button', '', name); c.type = 'button'; c.dataset.k = x; c.addEventListener('click', () => { k = x; show(); }); chips.append(c); });
  /* a finger drawn across the bars reads them one after the other */
  bars.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') return; const r = bars.getBoundingClientRect(), i = Math.max(0, Math.min(bars.children.length - 1, Math.floor((e.clientX - r.left) / r.width * bars.children.length))); if (i !== at) pick(i); });
  show(); box.append(h); if (!one) box.append(chips); box.append(n, bars, st, go, fine); return box;
}
const after = (make) => { const a = $('main .jp-answer'); if (!a || $('main .rx')) return; css(); const e = make(); a.after(e); rise(e); };
const whole = (m) => m && fresh(m.checked, 14) && T.every(([k]) => m.towns[k] && m.towns[k].recent && m.towns[k].recent.median && Object.keys(m.towns[k].months || {}).length > 5);

const TOWN = T.find(([k]) => slug(k) === path);
if (path === '/central-oregon-home-sales' || TOWN) Promise.all([get('market.json'), get('lights.json')]).then(([m, l]) => { if (whole(m)) stay(() => { after(() => chart(m, l, TOWN && TOWN[0])); /* the guide without a census feed of its own still says when its numbers were checked */ if (path === '/living-in-sunriver-oregon' && $('main .rx')) { const t = $('main .jp-byline time,main .jp-author time'), d = new Date(m.checked + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }); if (t && t.textContent !== d) { t.textContent = d; t.setAttribute('datetime', m.checked); } } }); });

/* ---------- the market in five tiles ---------- */
if (path === '/central-oregon-market-snapshot') Promise.all(['market.json', 'facts.json', 'rates.json'].map(get)).then(([m, f, r]) => {
  const h = m && m.hpi && m.hpi[0], a = f && f.acs, p = f && f.people, u = f && f.permits, x = r && r.loans && r.loans['30'], K = ['deschutes', 'crook', 'jefferson'], NAME = ['Deschutes', 'Crook', 'Jefferson']; if (!h || !a || !p || !u || !x || !fresh(x.date, 21)) return;
  const t = (c, big, title, note) => { const e = el('div', 'rx-t ' + c), d = el('div'); e.append(big, d); d.append(el('h3', '', title), el('small', '', note)); return e; }, sum = (o) => K.reduce((s, k) => s + o(k), 0), [y, q] = h.quarter.split('-');
  stay(() => after(() => { const g = el('div', 'rx rx-g'), L = el('div', 'rx-l'), top = Math.max(...K.map((k) => a.counties[k].value)); K.map((k, i) => [NAME[i], a.counties[k].value]).sort((c, d) => d[1] - c[1]).forEach(([n, v]) => { const d = el('div'), s = el('s', '', usd(v)); s.style.setProperty('--w', v / top * 100 + '%'); d.append(el('span', '', n), s); L.append(d); });
    g.append(t('w6 pale', L, 'What homes are worth, by county', 'Median value of owner occupied homes, U.S. Census Bureau surveys, ' + a.from + ' to ' + a.to + '.'),
      t('w6', el('b', '', h.change ? Math.abs(h.change).toFixed(1) + '%' : 'Level'), h.change ? (h.change > 0 ? 'Higher' : 'Lower') + ' than a year earlier' : 'With a year earlier', 'Bend area home prices in the ' + ['first', 'second', 'third', 'fourth'][(q - 1) / 3] + ' quarter of ' + y + ', Federal Housing Finance Agency.'),
      t('red', el('b', '', x.rate + '%'), 'Average 30 year mortgage rate', 'Freddie Mac, ' + day(x.date) + '. Not a loan offer.'), t('', el('b', '', num(sum((k) => p.counties[k].now))), 'People in the three counties', 'Portland State University estimates, July 1, ' + p.year + '.'), t('wide2 pale', el('b', '', num(sum((k) => u.counties[k]))), 'Homes permitted in ' + u.year, 'Building permits in Deschutes, Crook and Jefferson counties, Census Bureau via FRED.')); return g; }));
});

/* ---------- moving here: the towns, with their price ---------- */
if (path === '/relocate') get('market.json').then((m) => { const ok = whole(m); stay(() => {
  const old = $$('main .jp-related').find((r) => $('a[href*="/living-in-bend-oregon"]', r) && $$('a', r).length > 6); if (!old || $('main .rx-w')) return; css(); const g = el('div', 'rx rx-g rx-w');
  $$('a', old).forEach((o) => { const to = o.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''), t = T.find(([k]) => slug(k) === to), a = el('a', 'rx-t'), i = el('img'), name = $('strong', o), says = $('span', o); a.href = to; i.alt = ''; i.loading = 'lazy'; i.decoding = 'async'; i.src = IMG + (t ? t[0] === 'bend' ? 'tk-river.avif' : 'tw-' + t[0] + '.avif' : /neighborhoods/.test(to) ? 'tk-mill.avif' : 'bachelor.avif');
    a.append(i, el('h3', '', name.textContent.trim())); if (t && ok) a.append(el('p', 'pr', 'Median sale ' + usd(m.towns[t[0]].recent.median))); a.append(el('p', '', says.textContent.trim()), el('span', 'ar', t ? 'Read the guide' : /neighborhoods/.test(to) ? 'See each area' : 'See the numbers')); g.append(a); });
  old.classList.add('rx-off'); old.after(g); if (ok) { const r = m.towns.bend.recent, f = el('p', 'jp-note'); f.append(el('small', '', 'Median sale prices are for ' + month(r.from) + ' through ' + month(r.to, 1) + ', from Oregon Data Share MLS sales, updated ' + day(m.checked) + '. Deemed reliable but not guaranteed. The town views are computer drawings made from the real terrain.')); g.after(f); }
}); });

/* ---------- utilities: a button for every number ---------- */
if (path === '/central-oregon-utilities-by-town') stay(() => $$('main .ut-card dd').forEach((d) => {
  if (d.classList.contains('rung') && $('.rg', d)) return; const A = $$('a[href^="tel:"]', d); if (!A.length) return; css(); let txt = '', last = '', bad = false; const B = el('span'); [...d.childNodes].forEach((n) => { if (A.includes(n)) { const w = /((?:[A-Z][\w&\u2019'.-]*)(?:\s(?:of|and|the|&|[A-Z][\w&\u2019'.-]*))*)\s*$/.exec(last); if (!w) bad = true; else { const a = el('a'); a.href = n.getAttribute('href'); a.append(el('i', '', 'Call ' + w[1]), el('b', '', n.textContent.trim())); a.firstChild.style.fontStyle = 'normal'; B.append(a); } last = ''; } else { txt += n.textContent; last = n.textContent; } }); if (bad) return;
  const r = el('div', 'rg'), line = txt.replace(/\s+([.,])/g, '$1').replace(/\s+/g, ' ').trim(); if (A.length > 1 || 'Call ' + line !== B.firstChild.firstChild.textContent) r.append(el('p', '', line)); r.append(B); const k = el('div'); k.append(...d.childNodes); d.append(k, r); d.classList.add('rung');
}));
