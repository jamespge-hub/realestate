/* jamespagerealtor.com: what single pages need on top of the shared look (Site Inspector fixes, December 23, 2026). Loaded by site/jp.js, which sends "jp:tend" whenever it has gone over a page again. Every part stands alone: if something on a page isn't found, that part does nothing. */
if (self.JPPAGES) await new Promise(() => {}); self.JPPAGES = 1;
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches; /* its own, so it also runs where the homepage block names another commit */
const path = location.pathname.replace(/\/+$/, '') || '/', root = document.documentElement, phone = () => innerWidth < 768;
const keep = (k, v) => { try { v === undefined ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private window */ } };
const kept = (k) => { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } };
const fire = (e, n) => e.dispatchEvent(new Event(n, { bubbles: true })), type = (e, v) => { e.value = v; fire(e, 'input'); };
const until = (f, go, ms = 15000) => { const t0 = Date.now(), t = setInterval(() => { const r = f(); if (r || Date.now() - t0 > ms) { clearInterval(t); if (r) go(r); } }, 200); };
const every = []; const part = (f) => { every.push(f); };
const listing = path.startsWith('/listing-detail/'), fromHome = /\/listing-detail\//.test(document.referrer);

/* ---------- the menu, for people who use a keyboard or a screen reader ---------- */
part(() => { const b = $('.md-header .menu-icon'), m = $('.md-header .menu-wrap'); if (!b || !m) return; const on = String(m.classList.contains('show')); if (!b.hasAttribute('role')) { b.setAttribute('role', 'button'); b.setAttribute('aria-label', 'Menu'); b.tabIndex = 0; b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }); new MutationObserver(() => b.setAttribute('aria-expanded', String(m.classList.contains('show')))).observe(m, { attributes: true, attributeFilter: ['class'] }); } if (b.getAttribute('aria-expanded') !== on) b.setAttribute('aria-expanded', on); });
const shutMenu = () => { root.removeAttribute('data-shut'); };
addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || viewer()) return;
  const m = $('.md-header .menu-wrap.show'), b = $('.md-header .menu-icon');
  if (m && b) { b.click(); b.focus(); return; }
  const open = $('.jpn>div:is(:hover,:focus-within)>.p'); if (!open) return;
  if (open.contains(document.activeElement)) { const a = $(':scope>a', open.parentElement); if (a) a.focus(); }
  root.setAttribute('data-shut', '');
});
addEventListener('pointerover', (e) => { if (root.hasAttribute('data-shut') && !(e.target.closest && e.target.closest('.jpn>div:hover') === shut)) shutMenu(); });
let shut = null; new MutationObserver(() => { shut = root.hasAttribute('data-shut') ? $('.jpn>div:is(:hover,:focus-within)') : null; }).observe(root, { attributes: true, attributeFilter: ['data-shut'] });
addEventListener('focusin', (e) => { if (root.hasAttribute('data-shut') && !(e.target.parentElement === shut)) shutMenu(); });

/* ---------- a home's page ---------- */
/* the photo viewer: arrows, Escape, and on a phone Back closes the photos first */
function viewer() { return $$('.comp-gallery-pop,.comp-media-pop').find((v) => v.getBoundingClientRect().height > 200); }
if (listing) {
  addEventListener('keydown', (e) => {
    if (!/^(Arrow(Left|Right)|Escape)$/.test(e.key) || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    const v = viewer(); if (!v) return;
    const b = $(e.key === 'Escape' ? '.icon-close-light' : e.key === 'ArrowRight' ? '.swiper-button-next' : '.swiper-button-prev', v); if (b) { e.preventDefault(); b.click(); }
  });
  let mark = false;
  const seen = () => {
    if (!phone()) return; const v = viewer();
    if (v && !mark) { mark = true; history.pushState({ ...history.state, jpPhotos: 1 }, ''); }
    else if (!v && mark) { mark = false; if (history.state && history.state.jpPhotos) history.back(); }
  };
  new MutationObserver(() => requestAnimationFrame(seen)).observe(document.body, { childList: true, subtree: true });
  addEventListener('popstate', (e) => { if (!mark) return; mark = false; const v = viewer(), x = v && $('.icon-close-light', v); if (x) { e.stopImmediatePropagation(); x.click(); } }, true);
  /* every Text button names the home */
  part(() => { const full = $('a[href^="sms:"][href*="body="]'); if (full) $$('#jp-mbar a[href^="sms:"],.jp-next a[href^="sms:"]').forEach((a) => { if (a.getAttribute('href') !== full.getAttribute('href')) a.setAttribute('href', full.getAttribute('href')); }); });
  /* land is measured in acres */
  part(() => {
    const land = $$('.info-content').some((p) => /^Property Type$/.test(($('.info-title', p) || {}).textContent) && /Vacant Land/.test(($('.info-data', p) || {}).textContent)); if (!land) return;
    $$('.sqft-count').forEach((c) => { const n = $('.number', c), w = $('.house', c), v = n && parseFloat(n.textContent.replace(/,/g, '')); if (!w || !/sq/i.test(w.textContent) || !(v > 0)) return; const a = v / 43560; n.textContent = (a < 10 ? Math.round(a * 100) / 100 : Math.round(a)).toLocaleString('en-US'); w.textContent = 'Acres'; });
  });
  /* the price goes along to the address check */
  addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href*="/check-an-address"]'); if (!a) return; const c = $('a[href*="/cash-to-close-calculator#p="]'), p = c && +c.getAttribute('href').split('#p=')[1]; if (p > 0) keep('jpPrice', p); const f = $$('.info-content').find((x) => /^HOA fee/i.test((($('.info-title', x) || {}).textContent || '').trim())), v = f && (($('.info-data', f) || {}).textContent || '').trim().replace(/\.00$/, ''); keep('jpFee', p > 0 && /^\$[\d,.]*[1-9]/.test(v || '') ? { p, v } : undefined); }, true);
}

/* ---------- coming from a home: land on the answer ---------- */
const ANSWER = { '/check-an-address-central-oregon': /^What the maps say/, '/cash-to-close-calculator': /^Cash you.d need/ }[path];
/* the address tool also starts by itself with an address in its link (the homepage map, a shared report): nobody typed, so the page goes to the answer */
const fromMap = path.startsWith('/check-an-address') && !!kept('jpMap'); if (fromMap) keep('jpMap');
let typed = false; addEventListener('input', (e) => { if (e.isTrusted) typed = true; }, true);
if (ANSWER && (fromHome || path.startsWith('/check-an-address'))) until(() => $$('main p,main h2').find((e) => ANSWER.test(e.textContent.trim()) && e.offsetHeight), (h) => { if (scrollY < 60 && (fromHome || !typed)) { h.style.scrollMarginTop = h.closest('.bk') ? '150px' : '96px'; h.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); } }, 25000);

/* ---------- search results: Back returns to the same home on a phone ---------- */
if (path === '/listing') {
  const cond = () => new URLSearchParams(location.search).get('condition') || '';
  const back = (s) => {
    let n = 0, hit = 0, stop = false; const halt = () => { stop = true; }; addEventListener('touchstart', halt, { once: true, passive: true }); addEventListener('wheel', halt, { once: true, passive: true });
    const t = setInterval(() => { if (cond() === s.k && root.scrollHeight > s.y + innerHeight) { if (Math.abs(scrollY - s.y) > 3) scrollTo({ top: s.y, behavior: 'instant' }); else hit++; } if (stop || hit > 8 || ++n > 100) clearInterval(t); }, 100);
  };
  /* on a phone the listing opens in a frame over this page, so Back can close it with no reload: wait for the address to leave and come back */
  let wait = 0;
  addEventListener('click', (e) => {
    if (!phone() || !e.target.closest || !e.target.closest('.house a[href*="listing-detail"]')) return;
    const s = { k: cond(), y: Math.round(scrollY) }; keep('jpBack', s); clearInterval(wait); let away = false, n = 0;
    wait = setInterval(() => { const here = location.pathname === '/listing'; if (!here) away = true; else if (away) { clearInterval(wait); keep('jpBack'); if (s.y > 200) back(s); } else if (++n > 50) clearInterval(wait); }, 100);
  }, true);
  const nav = performance.getEntriesByType('navigation')[0], s = kept('jpBack'); keep('jpBack');
  if (s && phone() && nav && nav.type === 'back_forward' && s.y > 200) back(s);
  /* the count under this sentence has land and homes with an offer in it */
  part(() => { const w = document.createTreeWalker($('main') || document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.nodeValue.includes('You can search every active listing in Central Oregon right here.')) n.nodeValue = n.nodeValue.replace('You can search every active listing in Central Oregon right here.', 'Homes and land across Central Oregon, including places that already have an offer.'); });
  /* and how many of them are the homes the homepage counts, from the same daily file, so the two numbers explain each other. Left out when the file is old */
  let homes = 0; fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/lights.json').then((r) => r.json()).then((d) => { if (d.homes > 500 && Date.now() - new Date(d.checked + 'T12:00:00') < 3 * 864e5) { homes = d.homes; tend(); } }).catch(() => 0);
  part(() => { const old = 'including places that already have an offer.'; if (!homes) return; const w = document.createTreeWalker($('main') || document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.nodeValue.includes(old) && !n.nodeValue.includes('active homes for sale')) n.nodeValue = n.nodeValue.replace(old, old + ' ' + homes.toLocaleString('en-US') + ' of them are active homes for sale.'); });
}

/* ---------- Compare Cities (December 26, 2026) ---------- */
/* one long white page becomes clear bands: each step sits in its own, the answer is the only dark one before the questions, the seven cities are listed once instead of three times in a row,
   and what most people never touch (rate and credit, the price table, the small print) folds away one tap deep. Nothing is removed and the page's own script keeps working: its elements are only moved */
if (path === '/compare-towns') part(() => {
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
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
});
/* second pass: one thing to set, the answer right under it, the down payment and loan one tap deep, no counts said twice, one place to get in touch. It waits for the first pass and for the page's own first answer */
if (path === '/compare-towns') part(() => {
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const B = '#app#app #jpt .bk', CSS = `
${B} .step .num{display:none!important}
${B} .step .tag{display:none!important}
${B} #jpt-live1,${B} #jpt-buysNote{display:none!important}
${B}.one{padding-bottom:clamp(44px,5vw,84px)}
${B}.one .budget-top{display:none!important}
${B}.one .fold{margin-top:36px}
${B}.one .fold .panel{padding:10px 0 26px!important}
${B}.d .fold>summary small{color:#c9c9c9}
${B}.d .fold{margin-top:0;border-bottom:0}
${B}.d .fold+.more{margin-top:0!important}
${B}.d .mybreak{margin-top:0!important;border-top:0!important;padding-top:0!important}
${B}.d .mybreak .pay-k{display:none!important}
#app#app .jp-end{display:none!important}
${B} .picks,${B} .card .range,${B} .card .badge,${B} .card .pill{display:none!important}
${B} .cards{margin-top:clamp(8px,3.6vw,52px)!important}${B} .card .facts{border-top:0!important;margin-top:6px!important}
#app#app .md-form.layout13:not(.show){display:none!important}
@media(min-width:1000px){${B}.one .fold{grid-column:2}}`;
function build() {
  const b = $$('#jpt .bk'), s0 = $('#jpt-s0'), s1 = $('#jpt-s1'), s2 = $('#jpt-s2'), note = $('#jpt-buysNote'), br = $('#jpt-break');
  if (b.length < 6 || !s0 || !s1 || !s2 || !note || !note.textContent || !br || $('.bk.one')) return !!$('.bk.one');
  const st = el('style'); st.textContent = CSS; document.head.append(st);
  const one = b[0], down = $('.panel', b[1]);
  one.classList.add('one'); $('h2', one).textContent = 'Set your monthly budget';
  const fold = (t, kids) => { const d = el('details', 'fold'), s = el('summary'), w = el('span', '', t), m = el('small'), x = el('div'); w.append(m); s.append(w); x.append(...kids); d.append(s, x); d._m = m; return d; };
  const f = fold('Change the down payment or loan type', [down, s1]); s0.append(f); b[1].remove(); b[2].remove();
  const say = () => { const t = note.textContent.replace(/^Based on\s*/, '').replace(/, taxes and insurance\.?$/, '').replace(/\.$/, ''); f._m.textContent = t.charAt(0).toUpperCase() + t.slice(1); }; new MutationObserver(say).observe(note, { childList: true, subtree: true, characterData: true }); say();
  const more = $('#jpt-more'), at = document.createComment(''); br.before(at); const g = fold('See or change what\u2019s in the payment', [br, more]); g._m.textContent = 'Loan, property taxes, insurance and HOA'; at.after(g);
  const send = $('#jpt-send'), form = $('.md-form.layout13'); if (send && form) send.addEventListener('click', () => { form.classList.add('show'); [80, 700].forEach((ms) => setTimeout(() => { const q = $('.question input,.question textarea', form), T = q && (q.tagName === 'TEXTAREA' ? HTMLTextAreaElement : HTMLInputElement); if (q && /^My comparison/.test(q.value)) { Object.getOwnPropertyDescriptor(T.prototype, 'value').set.call(q, q.value.replace(/^My c/, 'C')); q.dispatchEvent(new Event('input', { bubbles: true })); } const top = form.getBoundingClientRect().top + scrollY - 60; scrollTo({ top, behavior: calm ? 'instant' : 'smooth' }); }, ms)); }, true); else if (form) form.classList.add('show');
  dispatchEvent(new Event('resize')); return true;
}
let n = 0; const t = setInterval(() => { if (build() || ++n > 80) clearInterval(t); }, 100);
});
/* ---------- the tools ---------- */
/* one tap from the top into the tool */
const TOOLS = ['/compare-towns', '/cash-to-close-calculator', '/seller-net-proceeds-calculator', '/central-oregon-move-date-planner', '/check-an-address-central-oregon'];
if (TOOLS.includes(path)) part(() => {
  const h = $('#jpt .hero .wrap,main .jp-hero .jp-wrap'); if (!h || $('.jp-start', h)) return;
  const f = $$('main input:not([type=hidden]),main select').find((e) => e.offsetHeight && !e.closest('.jp-hero,.hero')); if (!f) return;
  const a = document.createElement('a'); a.className = 'jp-btn jp-start'; a.href = '#start'; a.textContent = { '/compare-towns': 'Compare the cities', '/cash-to-close-calculator': 'Work out your cash to close', '/seller-net-proceeds-calculator': 'Work out what you\u2019d keep', '/central-oregon-move-date-planner': 'Pick your move date', '/check-an-address-central-oregon': 'Check an address' }[path];
  a.addEventListener('click', (e) => { e.preventDefault(); const l = f.closest('fieldset') || (f.labels && f.labels[0]) || f, at = $$('main h2').filter((x) => x.offsetHeight && !x.closest('.jp-hero,.hero') && x.compareDocumentPosition(f) & 4).pop(), t = at && f.getBoundingClientRect().top - at.getBoundingClientRect().top < 260 ? at : l; scrollTo({ top: t.getBoundingClientRect().top + scrollY - (t.closest('.bk') ? 150 : 104), behavior: calm ? 'instant' : 'smooth' }); if (e.isTrusted) f.focus({ preventScroll: true }); });
  let row = $('.jp-btns', h); if (!row) { row = document.createElement('div'); row.className = 'jp-btns jp-startrow'; h.append(row); }
  const call = $('a[href^="tel:"]', row), other = $('a.jp-btn--ghost', row); if (call && other) { if (/compare-towns/.test(other.getAttribute('href'))) { other.remove(); call.classList.add('jp-btn--ghost'); } else call.remove(); }
  row.prepend(a);
  /* a tile on the homepage comes straight to the tool; once more after the page has settled, unless somebody has started to scroll */
  if (location.hash === '#start') { let mine = true; ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((t) => addEventListener(t, () => { mine = false; }, { once: true, passive: true })); [700, 3200].forEach((t, i) => setTimeout(() => { if (mine && (i || scrollY < 60)) a.click(); }, t)); }
});
/* what somebody entered on the homepage (pick.js) is filled in here, and the page goes to the answer */
{ const m = /^#(pay|price|date)=([\d-]{4,10})$/.exec(location.hash), at = { pay: ['/compare-towns', '#jpt-budgetIn'], price: ['/seller-net-proceeds-calculator', '#np1'], date: ['/central-oregon-move-date-planner', 'main input[type=date]'] }[m && m[1]];
  if (at && at[0] === path) until(() => { const i = $(at[1]); return i && i.value && (m[1] !== 'pay' || $('#jpt .bk.one') && /\$\d/.test(($('#jpt') || {}).textContent.match(/Buys a home up to about\s*(\S+)/)?.[1] || '')) ? i : 0; }, (i) => {
    const put = (e, v) => { type(e, v); fire(e, 'change'); }; put(i, m[1] === 'date' ? m[2] : (+m[2]).toLocaleString('en-US')); if (m[1] === 'price' && $('#np2')) put($('#np2'), (Math.round(m[2] * .96 / 5000) * 5000).toLocaleString('en-US'));
    if (m[1] === 'price') { const n = $$('main p,main span,main small').find((x) => !x.children.length && /^It starts at Bend/.test(x.textContent.trim())); if (n) n.textContent = 'This is the price you typed in. Change it anytime.'; }
    history.replaceState(history.state, '', path + location.search); if (scrollY > 60) return; const h = $$('main h2').find((x) => x.offsetHeight && (m[1] === 'pay' ? /^What your budget buys/ : m[1] === 'price' ? /^Your numbers/ : /^$/).test(x.textContent.trim())) || i.closest('section') || i; h.style.scrollMarginTop = h.closest('.bk') ? '150px' : '96px'; h.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }); }
/* a number that can't be right goes back to one that can */
const num = (e) => parseFloat(String(e.value).replace(/[^0-9.]/g, '')) || 0;
addEventListener('focusout', (e) => {
  const i = e.target; if (!i || !i.id) return;
  if (i.id === 'np4' && num(i) > 20) type(i, '20');
  if (i.id === 'cc-p' && num(i) > 5e7) type(i, '50,000,000');
  if (i.id === 'jpt-budgetIn' && num(i) < 1) { const s = $('#jpt-budget'); if (s) type(i, (+s.value).toLocaleString('en-US')); }
  if (i.id === 'jpt-rate' && num(i) <= 0) { const r = $('#jpt-reset'); if (r) r.click(); }
});
/* net proceeds: when the seller would owe, the list says so too */
if (path === '/seller-net-proceeds-calculator') until(() => $('#npKey li'), () => {
  const fix = () => { const top = $('#npA').textContent.trim(), li = $('#npKey li'), b = li && $('b', li), s = li && $('span', li); if (b && s && top.startsWith('-') && b.textContent === 'You keep') { b.textContent = 'You\u2019d bring to closing'; s.textContent = top.slice(1); } };
  new MutationObserver(fix).observe($('#npKey'), { childList: true, subtree: true }); fix();
});
/* the address report: public maps are slow at times, so ask up to three times before giving up */
if (path === '/check-an-address-central-oregon') {
  const real = self.fetch.bind(self);
  self.fetch = (u, o) => {
    if (typeof u !== 'string' || !u.includes('/query?geometry=')) return real(u, o);
    const once = async () => { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); try { const r = await real(u, { ...o, signal: c.signal }), x = await r.text(); if (!r.ok || JSON.parse(x).error) throw 0; return new Response(x, { status: 200, headers: { 'Content-Type': 'application/json' } }); } finally { clearTimeout(t); } };
    return (async () => { for (const w of [1200, 3000]) { try { return await once(); } catch (e) { await new Promise((ok) => setTimeout(ok, w)); } } return once(); })();
  };
  part(() => {
    $$('#caO .ca-v').forEach((v) => { if (!/didn.t answer/.test(v.textContent) || v.parentElement.querySelector('.jp-again')) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'jp-again'; b.textContent = 'Try again'; b.addEventListener('click', () => { const i = $('#caI'), h = $('#caO h2'), f = i && i.form; if (!f) return; if (h) i.value = h.textContent.trim(); f.requestSubmit(); }); v.parentElement.append(b); });
    const p = kept('jpPrice'), i = $('#caO input[placeholder="Type the price"]') || $('main input[placeholder="Type the price"]'); if ((fromHome || fromMap) && p && i && !i.value) { keep('jpPrice'); type(i, (+p).toLocaleString('en-US'));
      /* the HOA fee from that listing. The feed doesn't say how often it's due, so it is told and not typed in */
      const f = kept('jpFee'); keep('jpFee'); if (f && f.p === p) { const n = document.createElement('p'); n.className = 'jp-fee'; n.style.cssText = 'margin:8px 0 0;font-size:15px;line-height:1.45'; n.textContent = 'This listing has an HOA fee of ' + f.v + '. Ask how often it\u2019s due.'; i.after(n); } }
  });
}
/* Compare Cities in the bottom bar goes nowhere on its own page */
if (path === '/compare-towns') part(() => { const m = $('#jp-mbar .m'); if (m && m.getAttribute('href') !== '/listing') { m.setAttribute('href', '/listing'); m.textContent = 'Search Homes'; } });

/* ---------- blog posts: the name leads to About ---------- */
if (path.startsWith('/blog/')) part(() => { const n = $('.blog-header .author-name'); if (n && !$('a', n) && n.textContent.trim() === 'James Page') { const a = document.createElement('a'); a.href = '/about'; a.textContent = 'James Page'; n.replaceChildren(a); } });

/* ---------- an address that doesn't exist ---------- */
part(() => {
  const w = document.body.matches('.unfind') && $('.invalid-wrap'), b = w && $('.back-home', w); if (!b || $('.jp-lost', w)) return;
  if (!document.title) document.title = 'Page not found | James Page';
  const n = document.createElement('p'); n.className = 'jp-lost'; n.innerHTML = '<a href="/listing">Search Homes</a><a href="/tools">Tools</a><a href="/contact">Contact</a>'; b.after(n);
});

/* on a phone the answer lands under the bottom bar, so the page moves to it */
if (path === '/') addEventListener('submit', (e) => {
  const A = e.target && e.target.id === 'askF' && $('#askA'); if (!A) return; let t = 0;
  const go = () => { const r = A.getBoundingClientRect(); if (A.textContent.trim() && r.bottom > innerHeight - 80 && r.top > 170) scrollTo({ top: scrollY + r.top - 160, behavior: calm ? 'instant' : 'smooth' }); };
  const w = new MutationObserver(() => { clearTimeout(t); t = setTimeout(go, 120); }); w.observe(A, { childList: true, subtree: true, characterData: true }); setTimeout(() => w.disconnect(), 6000);
}, true);

/* ---------- the homepage's question box: snow and wildfire have their own answers, and "how much" is a price question only when it's about a price ---------- */
if (path === '/') addEventListener('submit', (e) => {
  if (!e.target || e.target.id !== 'askF') return; const i = $('#askI'), A = $('#askA'); if (!i || !A) return;
  const q = i.value.trim(), l = q.toLowerCase(), say = (h, t, href, link) => {
    e.preventDefault(); e.stopImmediatePropagation(); i.blur(); A.textContent = '';
    const add = (n, x, p) => { const y = document.createElement(n); if (x) y.textContent = x; (p || A).append(y); return y; }; add('h2', h); add('p', t); const b = add('div'); b.className = 'ask-b'; add('a', link, b).href = href; add('a', 'Text me about this', b).href = 'sms:+15412803400?body=' + encodeURIComponent('Hi James, I have a question from your website: ' + q);
  };
  if (/\bsnow(s|y|ing|fall)?\b/.test(l) && !/bird|mobile|remov|plow|load|shoe/.test(l)) return say('How much snow does Bend get in a year?', 'About 22 inches. Bend averages 21.6 inches of snow a year, based on NOAA climate normals for 1991 to 2020, and most of it falls from December through February.', '/blog/how-much-snow-bend-oregon', 'See the other towns too');
  if (/\b(wild ?fires?|fire (risk|danger|season|zone|map))\b/.test(l) && !/insur|cover|premium|fair plan|defensible|station/.test(l)) return say('Do I need to think about wildfire here?', 'Yes, and it depends on the lot. Get an insurance quote on the exact address before your inspection period ends, because wildfire risk can change the price. Oregon requires every homeowners policy to include wildfire coverage.', '/wildfire-and-home-insurance-central-oregon', 'Read about wildfire and insurance');
  if (/how much/.test(l) && !/cost|price|home|house|condo|\bland\b|\blots?\b|acre|sell|sold|median|average|worth|afford|expensive|cheap|pay|down|rent|tax|insur|market|are |is /.test(l)) { i.value = q.replace(/how much/i, '').trim(); setTimeout(() => { i.value = q; }, 0); }
}, true);

/* ---------- the question box types out examples behind a blinking cursor, so it's clear that it can be typed in. Every example is one the box answers, and short enough for a phone. It only runs while the box is on the screen, and stops for good once someone taps in it ---------- */
{
  const SAY = ['Bend under $700K', 'How much snow in Bend?', 'Redmond under $500K', 'Why didn\u2019t your home sell?'];
  let k = 0, n = SAY[0].length, back = false, rest = 0, beat = 0, done = false;
  const type = () => {
    if (done) return; const i = $('#askI'); if (!i) return setTimeout(type, 500);
    if (document.activeElement === i || i.value) { i.placeholder = SAY[0]; done = true; return; }
    const r = i.getBoundingClientRect(); if (document.hidden || r.bottom < 0 || r.top > innerHeight) return setTimeout(type, 400);
    const t = SAY[k]; let wait = 65;
    if (rest) { rest--; beat++; wait = 450; if (!rest && n) back = true; }
    else if (back) { n--; wait = 28; if (!n) { back = false; k = (k + 1) % SAY.length; rest = 1; } }
    else if (n < t.length) n++;
    else { rest = 6; beat = 0; }
    i.placeholder = (n ? SAY[k].slice(0, n) : '') + (rest && beat % 2 ? '' : '|'); setTimeout(type, wait);
  };
  if (!calm) { document.addEventListener('focusin', (e) => { if (e.target.id === 'askI' && !done) { done = true; e.target.placeholder = SAY[0]; } }); type(); }
}

/* ---------- only James's own pictures: his photos and the town landscapes take the place of the stock photos still named in Lofty ---------- */
const SITE = import.meta.url.startsWith('blob:') ? 'https://cdn.jsdelivr.net/gh/jamespge-hub/realestate@main/site/' : new URL('.', import.meta.url).href;
const TOWN = { Bend: 'bend', Redmond: 'redmond', Prineville: 'prineville', Sisters: 'sisters', 'La Pine': 'lapine', Sunriver: 'sunriver', Madras: 'madras' };
const PEAK = ['img/bachelor-day.webp', 'Mt. Bachelor and the forest west of Bend, Oregon'], RIVER = ['img/bend-river.webp', 'The Deschutes River running through Bend, Oregon'], MILL = ['img/old-mill.webp', 'The Old Mill District in Bend, Oregon at dusk'], view = (k, t) => ['sc/' + k + '-w-b.avif', t];
const OWN = { '1687451225150': PEAK, '1572824508507': RIVER, '1723404551801': MILL, '1729905451134': RIVER, '1575397283492': RIVER, '1598719265102': PEAK, '1519865760366': view('redmond', 'The land around Redmond, Oregon with the Cascades behind it'), '1718927445954': view('sisters', 'The Three Sisters behind Sisters, Oregon'), '1639976998924': view('sunriver', 'The Deschutes River near Sunriver, Oregon'), '1596326270561': view('sunriver', 'The Deschutes River near Sunriver, Oregon'), '1657215223750': view('dusk', 'Bend, Oregon after dark') };
part(() => $$('img[src*="images.unsplash.com"],img[src*="staticflickr.com"]').forEach((i) => {
  const t = i.closest('.md-featured-area') && TOWN[i.alt], v = t ? ['sc/' + t + '-t-b.avif', i.alt] : OWN[(i.src.match(/photo-(\d+)/) || [])[1]]; if (!v) return;
  i.removeAttribute('srcset'); i.src = SITE + v[0]; i.alt = v[1];
}));
/* a town page with a long introduction keeps its first paragraph in the picture; the rest is read below it, like the town guides */
if (/^\/neighborhood\//.test(path)) part(() => {
  const n = $('.md-nbr-info'), d = n && $('.view-more-content', n), h = d && $('h2,h3', d); if (!h || $('.jp-about')) return;
  const e = document.createElement('section'); e.className = 'jp jp-section jp-about'; e.innerHTML = '<div class="jp-wrap"></div>'; let box;
  for (let x = h; x; x = x.nextElementSibling) { const c = x.cloneNode(true); if (/^H[23]$/.test(x.tagName)) { box = document.createElement('div'); e.firstChild.append(box); const t = document.createElement('h2'); t.textContent = c.textContent; box.append(t); } else box.append(c); }
  d.classList.add('jp-cut'); n.after(e); dispatchEvent(new Event('resize'));
});
/* sold homes open with the same black title bar as homes for sale */
if (path === '/sold-listing') part(() => { const w = $('main .jp-paper .jp-wrap'); if (!w || $('.jp-bartitle', w)) return; const b = document.createElement('div'); b.className = 'jp-bartitle'; b.setAttribute('aria-hidden', 'true'); b.textContent = 'Recently Sold Homes in Central Oregon'; w.prepend(b); });
/* Lofty's own sentences in James's words */
const SAY = [[/\s*\(Free and complete access in 20 seconds\)/, ''], [/^Oops! This area currently has no listings\.$/, 'Nothing matches this search right now.'], [/^Get more info from a local expert!$/, 'Want help with the numbers?'], [/^\s*Engel & V\u00f6lkers\s*$/, 'Engel & V\u00f6lkers Bend']];
const speak = (r) => $$('.pop-sign-log h3,.pop-sign-log p,.search-result p,.search-result h2,.search-result h3,.search-result div,.booking-agent *,.agent-info *,.md-calculator *', r).forEach((e) => e.childNodes.forEach((n) => { if (n.nodeType !== 3 || !n.nodeValue.trim()) return; for (const [a, b] of SAY) if (a.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(a, b); }));
if (document.body.matches('.listing-detail')) part(() => { const w = document.createTreeWalker($('main') || document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (/^\s*Engel & V\u00f6lkers\s*$/.test(n.nodeValue)) n.nodeValue = 'Engel & V\u00f6lkers Bend'; });
part(() => speak(document)); addEventListener('click', () => { for (const t of [60, 400, 1200]) setTimeout(() => speak(document), t); }, true);

/* ---------- Lofty's own mortgage calculator: today's average rate instead of 3.85%, and words that match what it does ---------- */
if (path === '/mortgage-calculator') {
  /* Lofty draws this form twice: once from the server and again when it wakes up, and the second time it puts 3.85% and its own words back. So nothing is typed until the form is awake (it then writes 500,000 with a comma), and the payment stays hidden until it is worked out with today's rate. After six seconds, or once somebody uses the form, it is left alone */
  const own = /[?&]interestRate=/.test(location.search), T0 = Date.now(); let R = null, asked = 0, mine = own, sent = 0;
  const words = () => {
    const c = $('.md-calculator'), put = (e, t) => { if (e && e.textContent !== t) e.textContent = t; }, under = (name) => { const h = $$('.md-content.richtext h3').find((x) => x.textContent.trim() === name); return h && h.nextElementSibling; }; if (!c) return c;
    put($('.description-container div', c), 'Put in the price, the down payment and the rate your lender gave you. Open Advanced to add property tax, insurance and HOA dues. This is an estimate, not a rate quote.');
    put(under('Interest Rate'), R && !own ? 'It starts at ' + R.rate.toFixed(2) + '%, the national average for a 30 year fixed loan from ' + R.source + ' on ' + new Date(R.date + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) + '. Yours depends on your credit, your down payment and the type of loan.' : 'Use the rate your lender gives you. It depends on your credit, your down payment and the type of loan.');
    put(under('Property Tax Rate'), 'Property tax starts at zero here. Add it under Advanced to see the whole payment.');
    { const d = under('Down Payment'), y = under('Loan Type'), n = y && y.nextElementSibling, fix = (e, a, b) => { if (!e) return; const t = e.textContent, x = t.replace(new RegExp(a.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&').replace(/ /g, '\\s+')), b); if (x !== t) e.textContent = x; }; fix(d, 'some mortgage loans require as little as 3.5 percent down', 'many loans start at 3 or 3.5 percent, and VA and USDA loans can start at zero for buyers who qualify');
      for (const e of $$('.md-content.richtext p,.md-content.richtext div')) if (!e.children.length) { fix(e, 'if you have a 5/1 ARM, you will have the same interest rate for the first 5 years, and then your interest rate will change from year to year', 'a 5/6 ARM keeps the same rate for the first 5 years and can then change every 6 months'); fix(e, 'before changing interest rates from year to year', 'before the rate starts to change'); } }
    const d = under('Down Payment'); if (d && / - or the more expensive a house/.test(d.textContent)) d.textContent = d.textContent.replace(' - or the more expensive a house', ', or the more expensive a house');
    return c;
  };
  { const s = document.createElement('style'); s.textContent = '.jp-calc .md-calculator .cal-container~*:not(form){visibility:hidden}'; document.head.append(s); if (!own) root.classList.add('jp-calc'); }
  const show = () => root.classList.remove('jp-calc');
  for (const n of ['pointerdown', 'keydown']) addEventListener(n, (e) => { if (e.isTrusted && e.target.closest && e.target.closest('.md-calculator .cal-form')) { mine = 1; show(); } }, true);
  const look = () => {
    const c = words(), i = c && $('input[name="interestRate"]', c), t = c && $('input[name="total"]', c); if (mine || !i || !t) return show();
    if (!asked) { asked = 1; fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/rates.json').then((r) => r.json()).then((j) => { const r = j.loans['30']; if (r && r.rate > 2 && r.rate < 15) R = r; }).catch(() => 0); }
    const awake = /,/.test(t.value), right = R && Math.abs(+i.value - R.rate) < .001;
    if (R && awake && !right && +i.value === 3.85) { type(i, R.rate.toFixed(2)); sent = 0; }
    else if (right && awake && !sent) { sent = Date.now(); const b = $('button.submit', c); if (b) b.click(); }
    if (sent && right && Date.now() - sent > 250) show();
  };
  const run = setInterval(() => { look(); if (Date.now() - T0 > 6000) show(); if (Date.now() - T0 > 20000) clearInterval(run); }, 200); part(words); look();
}
/* on a computer, Lofty's calculator form scrolls inside a small box */
if (path === '/mortgage-calculator') part(() => {
  if (innerWidth < 1025) return;
  const set = (e, o) => { for (const k in o) e.style.setProperty(k, o[k], 'important'); };
  const c = $('.md-calculator');
  if (c) for (const e of $$('div,form,section', c)) {
    if (!/auto|scroll/.test(getComputedStyle(e).overflowY) || e.scrollHeight < e.clientHeight + 5 || !$('input', e)) continue;
    set(e, { height: 'auto', bottom: 'auto', 'max-height': 'none', overflow: 'visible' });
    const b = $('.mg-container', c) || c, over = e.getBoundingClientRect().bottom - b.getBoundingClientRect().bottom; if (over > -40) set(b, { 'padding-bottom': Math.ceil(parseFloat(getComputedStyle(b).paddingBottom) + over + 56) + 'px' });
  }
});
/* Lofty's accessibility page: one title, plain words, and links instead of typed dashes */
if (path === '/accessibility') part(() => { const a = $('.md-accessibility article'); if (!a) return; const h = $('h1', a); if (h) { h.setAttribute('aria-level', 2); const n = [...h.childNodes].find((x) => x.nodeType === 3 && /Commitment for ADA/.test(x.data)); if (n) n.data = 'What this site aims for'; }
  $$('p.content', a).forEach((p) => { const f = p.firstChild; if (/^If you are in need of assistance/.test(p.textContent)) p.textContent = 'If a page, a map or a listing doesn\u2019t work for you, say which one and what happened, and you\u2019ll get the information another way.'; else if (f && f.nodeType === 3 && /^\s*- /.test(f.data)) f.data = f.data.replace(/^\s*- Phone Number:/, 'Call or text').replace(/^\s*- Email Address:/, 'Email'); }); });
/* the homepage: the MLS by its own name, and the same number of years as the About page */
if (path === '/') part(() => { const w = document.createTreeWalker($('main') || document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const v = n.data.replace(/Oregon Data Share/g, 'Oregon Datashare').replace('through twenty years in sales, including my years at a Fortune 50 company', 'through more than 20 years in sales, most of it with a Fortune 50 company,'); if (v !== n.data) n.data = v; } });
/* the homepage no longer types a rating with a month on it */
if (path === '/') part(() => { for (const p of $$('main p')) { if (!/Rated 5\.0 on/.test(p.textContent)) continue; const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const v = n.nodeValue.replace(/Rated 5\.0 on/, 'Five star reviews on').replace(/\s*as of [A-Z][a-z]+ \d{4}\./, '.'); if (v !== n.nodeValue) n.nodeValue = v; } } });
/* the numbers on the information pages come from the daily files (live.js). The tables that were once typed in wait for them, three seconds at most */
if (/^\/(central-oregon-home-sales|redmond-oregon-home-value|flights-out-of-redmond-airport)$/.test(path)) { root.classList.add('jp-wait'); const see = () => root.classList.remove('jp-wait'); until(() => root.dataset.live, see, 3000); setTimeout(see, 3100); }
import(new URL('live.js', import.meta.url)).catch(() => 0);
/* the first questions had no name beside them, while every other group does */
if (path === '/frequently-asked-questions') part(() => { const l = $('.md-content.layout6 .list'); if (!l || $('.jp-qh', l)) return; const h = document.createElement('h2'); h.className = 'jp-qh'; h.textContent = 'Paying for a home'; l.prepend(h); });
if (path === '/agents') part(() => $$('.md-banner p,.md-banner h1,.md-banner h2,.md-banner span').forEach((e) => { if (!e.children.length && e.textContent.trim() === 'My Team') e.textContent = 'James Page'; }));

/* ---------- addresses: the direction (SW, NW, NE, SE) Lofty leaves out, and normal capitals ---------- */
import(new URL('addr.js', import.meta.url)).then(({ LINE, tidy }) => {
  const seen = new WeakMap(), PLACE = 'main,#jpt,.jo,.jg,.comp-gallery-pop,.detail-pop,.mapboxgl-popup,.gm-style';
  const zipNear = (e) => { for (let n = e.parentElement, i = 0; n && i < 4; n = n.parentElement, i++) { const m = /, OR (\d{5})/.exec(n.textContent.slice(0, 400)); if (m) return m[1]; } return ''; };
  /* where this home stands, for the few addresses that exist on both sides of town */
  let spot; if (listing) { const id = path.split('/')[2], q = decodeURIComponent(path.split('/')[3] || '').replace(/-/g, ' '), n = parseInt(q, 10); spot = n && fetch('/api-site/search/realTimeListings?' + new URLSearchParams({ siteId: 190557, listingSource: 'all listings', uiConfig: '{}', timezone: 'GMT-0800', page: 1, pageSize: 30, condition: JSON.stringify({ keyword: [q.replace(/ OR$/, '')] }) })).then((r) => r.json()).then((j) => { const h = ((j.listings && j.listings.length ? j.listings : j.house) || []).find((x) => String(x.id) === id); return h && +h.latitude ? { x: +h.longitude, y: +h.latitude } : null; }).catch(() => null); }
  const run = async () => {
    const found = [];
    $$(PLACE).forEach((box) => { const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const raw = n.nodeValue; if (raw.length < 7 || raw.length > 120 || seen.get(n) === raw) continue; const t = raw.replace(/ {2,}/g, ' '); if (!LINE.test(t)) continue; found.push({ n, raw, text: t, zip: /, OR/.test(t) ? '' : zipNear(n.parentElement) }); } });
    $$('main a[aria-label],main [title],main img[alt]').forEach((e) => ['aria-label', 'title', 'alt'].forEach((k) => { const t = e.getAttribute(k); if (t && LINE.test(t)) found.push({ e, k, text: t }); }));
    if (LINE.test(titleLine())) found.push({ title: 1, text: titleLine() });
    if (!found.length) return;
    const show = (j, v) => { if (!v) return; if (j.n) { if (j.n.nodeValue !== j.raw && j.n.nodeValue !== j.now) return; if (j.n.nodeValue !== v) j.n.nodeValue = v; seen.set(j.n, v); } else if (j.e) { const c = j.e.getAttribute(j.k); if (c === j.text || c === j.now) j.e.setAttribute(j.k, v.replace(/\u00a0/g, ' ')); } else if (j.title) { const c = titleLine(); if (c) document.title = document.title.replace(c, v.replace(/\u00a0/g, ' ')); } };
    if (spot) { const at = await spot; if (at) found.forEach((f) => { if (f.n && f.n.parentElement.closest('.md-detail-info') || f.title) f.at = at; }); }
    const { jobs, done } = tidy(found); jobs.forEach((j) => show(j, j.now)); (await done).forEach((j) => { if (j.end) { show(j, j.end); if (j.n && j.n.parentElement.closest('.md-detail-info')) carry(j.text, j.end); } else if (j.now && j.n && j.n.parentElement.closest('.md-detail-info')) carry(j.text, j.now); });
  };
  const titleLine = () => { const m = /(\d+ [^,]+, [^,]+, OR(?: \d{5})?)/.exec(document.title); return m ? m[1] : ''; };
  /* the text message and the address check say the same address */
  const carry = (from, to) => { const a = from.trim().split(',')[0], b = to.trim().split(',')[0].replace(/\u00a0/g, ' '); if (a !== b) $$('a[href^="sms:"],a[href*="check-an-address"]').forEach((l) => { const h = l.getAttribute('href'), x = h.split(encodeURIComponent(a)).join(encodeURIComponent(b)); if (x !== h) l.setAttribute('href', x); }); };
  part(run); run();
}).catch(() => 0);

/* ---------- a home's page: facts, payment, tour dates ---------- */
if (listing || path.startsWith('/sold-listing/detail/')) {
  const fact = (re) => { const p = $$('.info-content').find((x) => re.test((($('.info-title', x) || {}).textContent || '').trim())); return p ? ($('.info-data', p) || {}).textContent.trim() : ''; }, amount = (t) => parseFloat(String(t).replace(/[^0-9.]/g, '')) || 0;
  let rate = 0; if (listing) fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/rates.json').then((r) => r.json()).then((j) => { const r = j.loans['30'].rate; if (r > 2 && r < 15) { rate = r; tend(); } }).catch(() => 0);
  const month = (loan, r) => { const m = r / 1200, k = Math.pow(1 + m, 360); return loan * m * k / (k - 1); };
  part(() => {
    const row = (re) => $$('.detail-info-group .info-content').filter((x) => re.test((($('.info-title', x) || {}).textContent || '').trim())), val = (x) => (($('.info-data', x) || {}).textContent || '').trim(), hide = (x) => { x.classList.add('jp-no'); };
    const type = fact(/^Property Type$/), hoa = fact(/^HOA Fees?$/), acres = fact(/^Acres$/), fin = fact(/^Acceptable Financing$/);
    row(/^(Sub Type|Property Sub-Type)$/).forEach((x) => { if (val(x) === type || val(x).startsWith(type)) hide(x); }); const sub = row(/^(Sub Type|Property Sub-Type)$/).filter((x) => !x.classList.contains('jp-no')); sub.slice(1).forEach((x) => { if (val(x) === val(sub[0])) hide(x); });
    row(/^(Purchase Type|State)$/).forEach(hide);
    row(/^Condo Fees$/).forEach((x) => { if (val(x) === hoa) hide(x); }); row(/^Lot Dimensions$/).forEach((x) => { if (val(x) === acres) hide(x); }); row(/^Listing Terms$/).forEach((x) => { if (val(x).replace(/\W/g, '') === fin.replace(/\W/g, '')) hide(x); });
    if (row(/^Fireplaces Type$/).length) row(/^Fireplace$/).forEach(hide);
    $$('.detail-info-group .key-info').forEach((g) => { const c = $$('.info-content', g).filter((x) => $('.info-title', x)); if (c.length && c.every((x) => x.classList.contains('jp-no'))) hide(g); const h = $('.detail-title', g); if (h && h.textContent.trim() === 'Others') h.textContent = 'More'; });
    $$('.detail-info-group .info-title').forEach((t) => { const w = { 'HOA Fees': 'HOA fee', 'Price per Sqft': 'Price per square foot', 'Annual Tax Amount': 'Yearly property tax', 'Fireplaces Type': 'Fireplace', 'MLS Listing ID': 'MLS number' }[t.textContent.trim()]; if (w) t.textContent = w; });
    $$('.detail-info-group .info-data').forEach((d) => { const n = d.childNodes; if (n.length !== 1 || n[0].nodeType !== 3 || d.closest('.info-des')) return; const t = n[0].nodeValue, v = t.replace(/,(?=[A-Za-z])/g, ', ').replace(/^(\d+)\.0$/, '$1').replace(/ Sqft$/i, ' square feet'); if (v !== t) n[0].nodeValue = v; });
    $$('.detail-info-group .info-data a').forEach((a) => { if (/^https?:/.test(a.textContent.trim())) { a.textContent = 'Open the virtual tour'; a.target = '_blank'; a.rel = 'noopener'; } });
    const on = $('.key-info.on-site'), t = on && $('.detail-title', on), d = on && $('.day-site', on), s = on && $('.tiny-site', on);
    if (t && d && /^UPDATED:?$/i.test(t.textContent.trim())) { const m = /(\d+)\/(\d+)\/(\d+)/.exec(d.textContent); if (m) { t.style.display = 'none'; d.textContent = 'Updated ' + new Date(+m[3], m[1] - 1, +m[2]).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }); } if (s) { const n = /(\d+) days?/.exec(s.textContent); if (n) s.textContent = 'On the market ' + n[1] + (n[1] === '1' ? ' day' : ' days'); } }
  });
  /* the payment uses the same rate as the rest of the site. The MLS feed never says how often an HOA fee is due, so it stands beside the payment and is not added */
  if (listing) part(() => {
    const price = amount(($('.md-detail-info .price-number') || {}).textContent), tax = amount(fact(/^(Annual Tax Amount|Yearly property tax)$/)), fee = fact(/^HOA fee/i), box = $('.detail-info-header .caculator-container>div') || $$('.detail-info-header .house-status-container>div').find((x) => $('.payment-text', x)); if (!box) return;
    const l = $('label', box); if (l && rate && price > 0 && tax > 0) { const v = '$' + Math.round(month(price * .8, rate) + tax / 12 + 125).toLocaleString('en-US'); l.jpv = v; if (l.textContent !== v) l.textContent = v; box.dataset.paid = 1; /* the number shows once, when it is right (jp.css hides it until then, for three seconds at most) */
      if (!l.jpo) { l.jpo = 1; new MutationObserver(() => { if (l.textContent !== l.jpv) l.textContent = l.jpv; }).observe(l, { childList: true, characterData: true, subtree: true }); } /* Lofty writes its own number again later; put right before anybody sees it */
      box.title = '20% down, ' + rate.toFixed(2) + '% for 30 years (Freddie Mac average), property tax and $1,500 a year for insurance. An estimate, not a quote.'; }
    const n = amount(fee) > 0 ? 'plus HOA fee of ' + fee.replace(/\.00$/, '') : ''; if (box.dataset.fee !== n) { box.dataset.fee = n; box.classList.add('jp-pay'); }
  });
  /* and so does the calculator behind it */
  addEventListener('click', (e) => { if (!rate || !e.target.closest || !e.target.closest('.caculator-container,.house-status-container')) return; until(() => $$('.pop-calc input[name="interestRate"]').find((i) => i.offsetHeight), (i) => {
    const c = i.closest('.pop-calc'); if (Math.abs(num(i) - rate) > .001) { type(i, rate.toFixed(2)); setTimeout(() => { const b = $$('button,.btn,input[type=submit]', c).find((x) => /calculate/i.test(x.textContent || x.value)); if (b) b.click(); }, 250); }
    const fee = fact(/^HOA fee/i), h = $$('input[name="hoaFee"]', c).find((x) => x.offsetHeight); if (amount(fee) > 0 && h && !$('.jp-hoa', c)) { const p = document.createElement('p'); p.className = 'jp-hoa'; p.textContent = 'This home has an HOA fee of ' + fee + '. The MLS feed doesn\u2019t say how often it\u2019s due, so ask me before you add it.'; h.closest('.form-item').append(p); }
  }, 4000); }, true);
  /* no tour today once the day is over in Bend */
  part(() => {
    const d = $$('.booking-date-wrap .date'); if (d.length < 2 || d[0].dataset.jp) return; d[0].dataset.jp = 1;
    const b = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })); if (b.getHours() < 17 || +($('.date-day', d[0]) || {}).textContent !== b.getDate()) return; d[1].click(); d[0].style.display = 'none';
  });
  /* Lofty's Read More covers a line of the text on phones. The whole description and the key details always show; on a phone the rest waits behind one button */
  let open = 0; part(() => { const m = $('.detail-info .read-more>span'); if (!open && m && /^Read More$/i.test(m.textContent.trim())) { open = 1; m.click(); } const g = $('.detail-info-group'); if (!g || !phone() || $('.jp-facts', g) || $$(':scope>.key-info:not(.on-site):not(.jp-no)', g).length < 2) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'jp-facts'; b.textContent = 'See all the facts'; b.addEventListener('click', () => { g.classList.remove('jp-few'); b.remove(); g.dataset.all = 1; }); if (g.dataset.all) return; g.classList.add('jp-few'); g.append(b); });
}

/* ---------- a sold home's page: his words, no promises, and no automatic price guess under his name ---------- */
if (path.startsWith('/sold-listing/detail/')) {
  const W = [[/^Our team is ready to help you sell your home for the highest possible price ASAP$/, 'Own a home near here? I\u2019ll go through the most recent sales with you and tell you what they mean for yours.'], [/^Request a (FREE|Pricing) Analysis$/i, 'Ask about your home'], [/^What is Your Home Worth\?$/i, 'What is your home worth?'], [/^Recent Sold Listings$/i, 'More recent sales'], [/^Want to know what your home might be worth\?.*$/i, 'Put in your address and I\u2019ll look at the recent sales near you.'], [/^Similar Homes For Sale$/i, 'Similar homes for sale'], [/^Property History$/i, 'Property history'], [/^Get more information$/i, 'Ask me about this sale']];
  part(() => { const w = document.createTreeWalker($('main') || document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const t = n.nodeValue.trim(); if (!t) continue; for (const [a, b] of W) if (a.test(t) && t !== b) { n.nodeValue = b; break; } const m = /^SOLD DATE ?: ?(\d+)\/(\d+)\/(\d+)$/i.exec(t); if (m) n.nodeValue = 'Sold ' + new Date(+m[3], m[1] - 1, +m[2]).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }); } });
}

/* ---------- search: a misspelled town still finds the town ---------- */
const NEAR = ['Bend', 'Redmond', 'Sisters', 'Sunriver', 'La Pine', 'Prineville', 'Madras', 'Terrebonne', 'Culver', 'Metolius', 'Crooked River Ranch', 'Powell Butte', 'Camp Sherman'];
const town = (q) => {
  q = q.toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+(or|oregon)$/, '').trim(); if (q.length < 4 || q.length > 24) return null;
  const gap = (a, b) => { const d = [...Array(a.length + 1)].map((_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); } return d[a.length][b.length]; };
  if (NEAR.some((t) => t.toLowerCase() === q)) return null;
  const best = NEAR.map((t) => { const k = t.toLowerCase(); return { t, d: Math.min(gap(q, k), gap(q.replace(/ /g, ''), k.replace(/ /g, ''))), n: k.length }; }).sort((a, b) => a.d - b.d)[0];
  if (best.t === 'Bend') return [...q].sort().join('') === 'bden' && q[0] === 'b' || /^bend+$|^bennd$|^beend$/.test(q) ? best.t : null;
  return best.d <= (best.n > 6 ? 2 : 1) && best.d < q.length / 2.5 ? best.t : null;
};
if (path === '/listing' || path === '/sold-listing') {
  const go = (t) => { location.href = path + '?' + new URLSearchParams({ condition: JSON.stringify({ location: { city: [t + ', OR'] } }) }); };
  const line = (t) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'jp-mean'; b.append('Did you mean '); const s = document.createElement('strong'); s.textContent = t; b.append(s, '?'); b.dataset.t = t; ['mousedown', 'touchstart'].forEach((n) => b.addEventListener(n, (e) => e.stopPropagation())); b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); go(t); }); return b; };
  const field = (e) => e && e.matches && e.matches('.keyword-search-input-field input,main input[type=search]') ? e : null;
  addEventListener('input', (e) => { const i = field(e.target); if (!i) return; const w = i.closest('[class*="keyword-search-input"]:not(.keyword-search-input-field)') || i.parentElement, p = $('.keyword-search-panel', w) || w, t = town(i.value), old = $('.jp-mean', w); if (old && old.dataset.t === t) return; if (old) old.remove(); if (t) p.prepend(line(t)); }, true);
  addEventListener('keydown', (e) => { const i = e.key === 'Enter' && field(e.target), t = i && town(i.value); if (t) { e.preventDefault(); e.stopImmediatePropagation(); go(t); } }, true);
  part(() => { const box = $('.search-empty-status'); if (!box || $('.jp-mean', box)) return; let k = []; try { k = JSON.parse(new URLSearchParams(location.search).get('condition') || '{}').keyword || []; } catch (e) { /* not a search we know */ } const t = k.map(town).find(Boolean); if (t) { const d = $('.des', box); (d || box.lastElementChild).after(line(t)); } });
}
/* Lofty sorts sold homes by the day they were listed, so the choice says so */
if (path === '/sold-listing') part(() => $$('.search-sort span').forEach((s) => { if (!s.children.length && s.textContent.trim() === 'Most Recent') s.textContent = 'Newest listing'; }));
part(() => $$('.md-house-listing :is(p,h2,div)').forEach((e) => { if (!e.children.length && /^Hot listings$/i.test(e.textContent.trim())) e.textContent = 'More homes for sale'; }));

/* ---------- the listing office has to be readable in full. Lofty sizes the featured homes before the text settles, so measure it and open whatever cuts it ---------- */
{
  const open = () => { for (const e of $$('.md-house .house-provided')) { const r = document.createRange(); r.selectNodeContents(e); const b = r.getBoundingClientRect(); if (!b.height) continue;
    for (let a = e; a && a !== document.body; a = a.parentElement) { const o = getComputedStyle(a); if (o.overflowY === 'visible' && !/paint|strict|content/.test(o.contain)) continue; const cut = () => r.getBoundingClientRect().bottom + 4 - a.getBoundingClientRect().bottom; if (cut() <= 0) continue;
      a.style.setProperty('height', 'auto', 'important'); a.style.setProperty('max-height', 'none', 'important'); const c = cut(); if (c > 0) a.style.setProperty('min-height', Math.ceil(a.getBoundingClientRect().height + c + 20) + 'px', 'important'); } } };
  part(open); [1e3, 2500, 5e3, 9e3].forEach((t) => setTimeout(open, t)); addEventListener('load', open); addEventListener('resize', () => { $$('.md-house [style*="min-height"]').forEach((a) => a.style.removeProperty('min-height')); open(); }); if (document.fonts) document.fonts.ready.then(open);
}

/* ---------- cash to close: on a phone the loan table borrowed another table's labels ---------- */
if (path === '/cash-to-close-calculator') { const W = [[/Best for/, '"Lowest down payment"'], [/Prep needed/, '"Good to know"']]; let done = 0;
  const walk = (R) => { for (const r of R) { if (r.cssRules && r.cssRules.length) walk(r.cssRules); if (r.style && r.style.content) for (const [a, b] of W) if (a.test(r.style.content)) { r.style.setProperty('content', b, r.style.getPropertyPriority('content')); done++; } } };
  part(() => { if (done) return; for (const f of document.styleSheets) { try { walk(f.cssRules); } catch (e) { /* another site's sheet */ } } });
}

/* Lofty's booking calendar has no open hours, so every date is a dead end. Until it has, the page asks for times that work, and that reaches James */
if (path.startsWith('/meeting/')) {
  let tries = 0; const t = setInterval(() => {
    const n = $$('main p,main div').find((e) => !e.children.length && /^Choose a Date/.test(e.textContent.trim())) || $$('main p').find((e) => /^Choose a Date/.test(e.textContent.trim()));
    if (!n) { if (++tries > 80) clearInterval(t); return; } clearInterval(t);
    let box = n; while (box.parentElement && !box.parentElement.matches('main,#app')) box = box.parentElement; if ($('.jp-meet')) return;
    const e = document.createElement('div'); e.className = 'jp jp-meet'; e.innerHTML = '<section class="jp-section"><div class="jp-wrap"><h1 class="jp-h2">Let\u2019s find a time to talk.</h1><p>Send me two or three times that work for you and I\u2019ll confirm one of them. If it\u2019s easier, call or text me.</p><div class="jp-meetb"><button type="button" data-ask="">Send me your times</button><a href="tel:+15412803400">Call 541.280.3400</a><a href="sms:+15412803400?body=' + encodeURIComponent('Hi James, I\u2019d like to set up a time to talk. These times work for me: ') + '">Text me your times</a></div></div></section>';
    box.before(e); box.style.display = 'none'; document.title = 'Set up a time to talk | James Page, Engel & V\u00f6lkers Bend';
  }, 250);
}
/* the small print under the planner's two buttons gets its own space */
if (path === '/central-oregon-move-date-planner') part(() => $$('main p').forEach((p) => { if (p.textContent.startsWith('These are planning dates')) p.style.setProperty('margin-top', '24px', 'important'); }));
/* an email address in a narrow table column breaks after the @, never in the middle of a word */
if (path.startsWith('/check-an-address')) part(() => $$('main td a[href^="mailto:"]').forEach((a) => { if (a.dataset.at || !a.textContent.includes('@')) return; a.dataset.at = 1; const [x, y] = a.textContent.trim().split('@'); a.textContent = x + '@'; a.append(document.createElement('wbr'), y); }));

/* ---------- the site speaks to the visitor: no "my" on a label, a heading, a button or a guide. Left alone: what clients wrote, blog articles, other agents' descriptions, and anything somebody typed ---------- */
const FIXED = [[/\bSee my (record|sales) on Homes\.com/i, 'See James\u2019s $1 on Homes.com'], [/with my take on each city/, 'with notes on each city'], [/^my listings$/i, 'Featured listings'], [/^Can you list my house after I[\u2019']ve already moved\?$/, 'Can a house be listed after the owner has moved?'], [/set my price, and why/, 'set the price, and why'], [/Most of my reviews/, 'Most of the reviews'], [/Much of my work is/, 'Much of the work I do is'], [/in my clients[\u2019'] deals/, 'in a client\u2019s deal'], [/\b[Mm]y job is to\b/, 'I\u2019m here to']];
const THINGS = 'guides?|pages?|site|website|listings?|reviews?|tools?|maps?|blogs?|calculators?|plans?|reports?|posts?|videos?|numbers?|process|checklists?|opinion|recommendations?|notes?|answers?|sales|take|reasoning|approach';
const plainly = (t, whole, label) => {
  if (!/\bmy\b/i.test(t) || /my Google profile/.test(whole)) return t; for (const [a, b] of FIXED) t = t.replace(a, b); if (!/\bmy\b/i.test(t)) return t;
  if (label || /\?\s*$/.test(whole)) { if (/\?\s*$/.test(whole) && !/\byou\b/i.test(whole)) t = t.replace(/\bI([\u2019'])(ve|ll|d)\b/g, 'you$1$2').replace(/\bI[\u2019']m\b/g, 'you\u2019re').replace(/\b(am|was) I\b/gi, 'are you').replace(/\bI\b/g, 'you'); return t.replace(/\bMy\b/g, 'Your').replace(/\bmy\b/g, 'your'); }
  return t.replace(new RegExp('\\b(M|m)y (?!own\\b)(?=(?:[\\w&-]+ ){0,3}(?:' + THINGS + ')\\b)', 'g'), (x, m) => m === 'M' ? 'The ' : 'the ').replace(/\b(guide|start|see|read|use|try) (with |to )?my\s*$/i, (x) => x.replace(/my(\s*)$/i, 'the$1'));
};
const KEEP = '.md-testimonial,.review-slider-item,blockquote,.comment,.md-blog-article--content,.md-detail-info,.detail-info,[class*=description-wrap],textarea,script,style,[contenteditable]';
const publicly = () => {
  const only = listing || /^\/(listing|sold-listing|property-listings)/.test(path) ? '.md-header,.menu-wrap,.jpn,.md-footer' : ''; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), L = []; let n; while ((n = w.nextNode())) if (/\bmy\b/i.test(n.data)) L.push(n);
  for (const x of L) { const p = x.parentElement; if (!p || p.closest(KEEP) || only && !p.closest(only)) continue; const box = p.closest('a,button,summary,label,h1,h2,h3,h4,p,li,td,dt') || p, whole = box.textContent.replace(/\s+/g, ' ').trim(), label = !!p.closest('a,button,label') && Math.min(whole.split(' ').length, p.textContent.trim().split(/\s+/).length) < 9 || /^H\d$/.test(box.tagName) && whole.split(' ').length < 9; const t = plainly(x.data, label && p.closest('a') && whole.length > 60 ? p.textContent.trim() : whole, label); if (t !== x.data) x.data = t; }
  if (path === '/tools' || TOOLS.includes(path)) $$('a strong,h2,h3').forEach((e) => { const x = e.firstChild; if (x && x.nodeType === 3 && /\?\s*$/.test(e.textContent) && /\b(do|would|should|can|will) I\b/.test(x.data)) x.data = x.data.replace(/\b(do|would|should|can|will) I\b/g, '$1 you'); });
  if (only) return; $$('[aria-label],[placeholder]').forEach((e) => { for (const k of ['aria-label', 'placeholder']) { const v = e.getAttribute(k); if (v && /\bmy\b/i.test(v) && !e.closest(KEEP)) { const t = plainly(v, v, true); if (t !== v) e.setAttribute(k, t); } } });
  if (!/^\/blog\//.test(path) && /\bmy\b/i.test(document.title)) document.title = plainly(document.title, document.title, true);
};
part(publicly); [1500, 4000, 8000].forEach((t) => setTimeout(publicly, t)); addEventListener('click', () => { for (const t of [80, 500, 1500]) setTimeout(publicly, t); }, true);

/* ---------- spots that ran together ---------- */
/* steps typed as one paragraph become a spaced list; empty lines between paragraphs go */
part(() => $$('.md-content.layout1 .intro p').forEach((p) => {
  if (p.dataset.ol) return; const t = p.innerText.split(/\n+/).map((x) => x.trim()).filter(Boolean); if (t.length < 3 || p.querySelector('a') || !t.every((x, i) => x.startsWith(i + 1 + '. '))) return;
  p.dataset.ol = 1; const o = document.createElement('ol'); o.className = 'jp-ol'; t.forEach((x) => { const l = document.createElement('li'); l.textContent = x.replace(/^\d+\.\s+/, ''); o.append(l); }); p.after(o); p.style.setProperty('display', 'none', 'important');
}));
part(() => $$('.md-content.layout1 .desc p').forEach((p) => { if (!p.textContent.trim() && !p.querySelector('img,iframe,video')) p.classList.add('jp-gap'); }));
/* two photos stacked on a phone get a space between them */
part(() => { if (innerWidth > 767) return; $$('main img[src*="/site/img/"],main img[src*="/site/sc/"]').forEach((i) => { const w = i.parentElement, n = w && w.nextElementSibling, j = n && n.querySelector(':scope>img'); if (!j || !i.offsetHeight || !j.offsetHeight) return; const g = j.getBoundingClientRect().top - i.getBoundingClientRect().bottom; if (g > -2 && g < 9) n.style.setProperty('margin-top', '18px', 'important'); }); });
/* the planner's three choices: each as wide as its words need */
if (path === '/central-oregon-move-date-planner') part(() => { if (innerWidth > 767) return; const b = $$('main button,main label').filter((x) => /^(Moving here|Selling here|Both)$/.test(x.textContent.trim())); if (b.length !== 3 || b.some((x) => x.parentElement !== b[0].parentElement)) return;
  const d = b[0].parentElement.style; d.setProperty('display', 'grid', 'important'); d.setProperty('grid-template-columns', '1.25fr 1.3fr .8fr', 'important'); });
/* ---------- listing cards (December 26, 2026) ---------- */
/* jp.css is pinned to one version in Lofty's Style box, so anything newer has to come from here */
{ const s = document.createElement('style'); s.textContent = `#app#app .house-status.jp-over,#app#app .jp-same{display:none!important}
#app#app .jp-said{text-transform:none!important}
#app#app .house-status .status-text,#app#app .house-trend{font-size:13px!important}
#app#app .house-trend.trend-down,#app#app .house-trend.trend-down *{color:#b3101f!important}#app#app .house-trend.trend-up,#app#app .house-trend.trend-up *{color:#1f6b3a!important}
#app#app .md-accessibility .content{color:#333!important;font-size:17px!important;line-height:1.6!important}
@media(max-width:767px){#app#app .md-calculator :is(input:not([type=checkbox]):not([type=submit]),select){font-size:16px!important}
#app#app :is(.tb-x,.sell-agent .more a,.mg-more.jp-said),#app#app .article-share .iconfont{position:relative!important}
#app#app :is(.tb-x,.sell-agent .more a,.mg-more.jp-said)::after{content:"";position:absolute;inset:-11px 0}
#app#app .article-share .iconfont::after{content:"";position:absolute;inset:-7px}}`; document.head.append(s); }
/* Lofty leaves "Open 12/26 12:30PM-2:30PM" on a home after the open house is over. Times are Central Oregon's, whatever clock the visitor is on */
const ended = (t) => {
  const m = t.match(/Open\s+(?:(\d{1,2})\/(\d{1,2})|(Sun|Mon|Tue|Wed|Thu|Fri|Sat)[a-z]*|(Today)),?\s+.*?(\d{1,2})(?::(\d\d))?\s*([AP])M\s*$/i); if (!m) return false;
  const P = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  const late = +P.hour * 60 + +P.minute >= (+m[5] % 12 + (/p/i.test(m[7]) ? 12 : 0)) * 60 + +(m[6] || 0);
  if (m[1]) { let d = (+m[1] * 31 + +m[2]) - (+P.month * 31 + +P.day); if (d < -186) d += 372; return d < 0 || !d && late; }
  return (m[4] || m[3].toLowerCase() === P.weekday.toLowerCase()) && late;
};
const cards = () => {
  $$('.house-status .status-text').forEach((e) => { const t = e.textContent.trim(), b = e.closest('.house-status'); if (/^Open\s/i.test(t)) b.classList.toggle('jp-over', ended(t)); else b.classList.remove('jp-over'); });
  /* a home that sold for its asking price doesn't show the same price twice, once crossed out */
  $$('.house-initial-price').forEach((q) => { const p = $('.house-sold-price', q.parentElement), n = (e) => e.textContent.replace(/\s/g, ''); q.classList.toggle('jp-same', !!p && n(p) === n(q)); });
};
part(cards); setInterval(() => { if (!document.hidden) cards(); }, 4000);
/* links and titles that say what they open */
part(() => {
  const at = path.match(/^\/neighborhood\/\d+\/([a-z-]+)/), T = at && at[1].split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' '), put = (e, t) => { if (!e) return; const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n, first; while ((n = w.nextNode())) { const v = n.nodeValue.trim(); if (!v || !/[a-z]/i.test(v)) continue; if (!first) { first = 1; if (v !== t) n.nodeValue = t; } else n.nodeValue = ''; } if (e.tagName === 'A' && e.getAttribute('aria-label') !== t) e.setAttribute('aria-label', t); if (e.classList.contains('mg-more')) e.classList.add('jp-said'); };
  if (T) {
    $$('main .mg-more[href*="/listing"]').forEach((a) => put(a, 'See all homes for sale in ' + T));
    $$('main h2,main .mg-title,main .mg-title p').forEach((h) => { if (h.children.length) return; const t = h.textContent.trim(), n = /^(featured )?listings$/i.test(t) ? 'On the market now' : /^get more information$/i.test(t) ? 'Ask about homes in ' + T : ''; if (n) { h.textContent = n; h.classList.add('jp-said'); } });
    $$('.md-nbr-info p').forEach((p) => { if (!p.children.length && /^\s*Here you can browse homes for sale in /.test(p.textContent)) p.textContent = 'Questions about a listing, or what homes are selling for here? Call or text me at 541.280.3400.'; });
  }
  if (path === '/') { const a = $('.md-house .mg-more[data-all]'); if (a) a.setAttribute('aria-label', 'See all homes for sale'); put($('.md-blog .mg-more'), 'See all articles'); const h = $('.md-featured-area .featured-area-title h2'); if (h) h.setAttribute('aria-label', 'Homes for sale in all seven towns'); }
});
/* pages the counties have moved: the old addresses only reach a general page now */
const MOVED = [[/deschutes(county)?\.(gov|org)\/cd\/page\/onsiteseptic/i, 'https://www.deschutescounty.gov/546/OnsiteSeptic'], [/deschutes(county)?\.(gov|org)\/cd\/page\/tumalo-community-plan-update/i, 'https://www.deschutescounty.gov/DocumentCenter/View/8881/Appendix-B---Tumalo-Community-Plan'], [/deschutes(county)?\.(gov|org)\/road\/page\/weekly-road-construction-update/i, 'https://ktvz.com/?p=1429118'], [/deschutes(county)?\.(gov|org)\/finance\/page\/transient-lodging-tax/i, 'https://www.deschutescounty.gov/719/Transient-Lodging-Tax']];
part(() => $$('main a[href*="/page/"]').forEach((a) => { for (const [re, to] of MOVED) if (re.test(a.href)) { a.href = to; if (/ktvz/.test(to)) {
    const n = a.previousSibling, own = n && n.nodeType === 3 && / ODOT built new roundabouts[^]*Riley Road that\s*$/.test(n.nodeValue); if (own) { n.nodeValue = n.nodeValue.replace(/ ODOT built new roundabouts[^]*$/, ' '); const x = a.nextSibling; if (x && x.nodeType === 3) x.nodeValue = x.nodeValue.replace(/^\s*in\s+November\s+2023/, ''); }
    a.textContent = own ? 'Four new roundabouts have been built on U.S. 20 between Bend and Tumalo' : 'KTVZ, new roundabouts on U.S. 20 between Bend and Tumalo'; } } }));

part(() => $$('.md-house .mg-title :is(p,h2,span),.md-house .mg-title').forEach((e) => { if (!e.children.length && e.textContent.trim() === 'FEATURED LISTINGS') e.textContent = 'Featured listings'; }));
/* ---------- the next step fits the page (December 26, 2026): people selling get the pricing plan, not the tool that compares cities for buyers ---------- */
const SELLING = /^\/(sell|evaluation|selling-options|buying-and-selling-at-the-same-time|selling-an-inherited-home-oregon|relaunch-expired-listing|moving-away|redmond-oregon-home-value|seller-net-proceeds-calculator)$/.test(path) || /^\/blog\/(?=.*(sell|sold|price-your))/.test(path);
if (SELLING || path === '/reviews') part(() => {
  const at = path === '/evaluation', put = (a, href, t) => { if (!a) return; if (a.getAttribute('href') !== href) a.setAttribute('href', href); if (a.textContent !== t) a.textContent = t; };
  put($('#jp-mbar .m'), at ? '/reviews' : '/evaluation', at ? 'Read Reviews' : 'Home Value');
  put($('.jp-end .jp-next a[href="/compare-towns"]'), at ? '/reviews' : '/evaluation', at ? 'Read client reviews' : 'Get a pricing plan');
  put($('.md-footer .other-cont a[href*="/compare-towns"]'), at ? '/seller-net-proceeds-calculator' : '/evaluation', at ? 'What would you keep if you sold? Work it out' : 'What is your home worth? Get a pricing plan');
});
/* everywhere else, the last thing on a page is what clients say. Compare Cities is already in the bar on the same screen */
if (!SELLING && !/^\/(reviews|about|compare-towns)?$/.test(path)) part(() => { const a = $('.jp-end .jp-next a[href="/compare-towns"]'); if (a) { a.setAttribute('href', '/reviews'); a.textContent = 'Read client reviews'; } });
/* a button says what it sends */
{ const name = () => $$('button.submit').forEach((b) => { if (!b.children.length && /^submit$/i.test(b.textContent.trim())) { b.textContent = 'Send to James'; b.setAttribute('aria-label', 'Send to James'); b.style.setProperty('text-transform', 'none', 'important'); } }); part(name); [1500, 4000, 8000].forEach((t) => setTimeout(name, t)); }
/* the loan form named every box twice */
if (path === '/mortgage-lender') { const s = document.createElement('style'); s.textContent = '#app#app .md-form.column .input-container .label-top{display:none!important}#app#app .md-form.column .input-container :is(input,textarea)::placeholder{color:transparent!important}'; document.head.append(s); }
if (path === '/reviews') part(() => { const b = $('main .jp-hero .jp-btns'), c = b && $('a[href="/compare-towns"]', b), t = b && $('a[href="/contact"]', b); if (c && t) { c.remove(); t.classList.remove('jp-btn--ghost'); } });
/* ---------- from the audit of December 26, 2026 ---------- */
/* the header's phone link holds the number twice, once for each layout, so it gets one name. The footer's gets a taller place to tap */
part(() => $$('.md-header a[href^="tel:"]').forEach((a) => { if (!a.closest('.jpn') && a.getAttribute('aria-label') !== 'Call 541.280.3400') a.setAttribute('aria-label', 'Call 541.280.3400'); }));
/* an email link's spoken name says the address it really writes to (Lofty's still holds an old one) */
part(() => $$('a[href^="mailto:"][aria-label*="@"]').forEach((a) => { const to = decodeURIComponent(a.getAttribute('href').slice(7).split('?')[0]), v = a.getAttribute('aria-label'), n = v.replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/, to); if (to.includes('@') && n !== v) a.setAttribute('aria-label', n); }));
/* the search box on a phone has room for one tag, so a search of all three counties read "2 More, County: Jefferson". The links on the homes carry the search itself: only when that is the three counties and nothing else does it say so. Tapping it still opens Lofty's list */
if (path === '/listing') {
  const s = document.createElement('style'); s.textContent = '@media(max-width:767px){.jp-3co{font-size:0!important}.jp-3co>*{display:none!important}.jp-3co::after{content:"All 3 counties";font-size:14px;line-height:20px}.jp-3co~.jp-3no{display:none!important}}'; document.head.append(s);
  let seen = 0; const look = () => {
    const old = $('.jp-3co'), off = () => { if (old) old.classList.remove('jp-3co'); $$('.jp-3no').forEach((e) => e.classList.remove('jp-3no')); }; if (!phone()) return off();
    const tag = $$('main span,main div').find((e) => !e.children.length && /^County: (Deschutes|Crook|Jefferson), OR$/.test(e.textContent.trim()) && e.getClientRects().length) || $('.jp-3no span,.jp-3no div'), box = tag && tag.closest('.jp-3no') || (tag && tag.parentElement), more = box && box.previousElementSibling;
    let c = null; try { c = JSON.parse(new URL($('main a[href*="/listing-detail/"][href*="condition="]').href).searchParams.get('condition')); } catch (e) { /* no homes on the page yet */ }
    const all = c && Object.keys(c).join() === 'location' && Object.keys(c.location).join() === 'county' && c.location.county.length === 3;
    if (!all || !more || !/^2\s*More$/.test(more.textContent.trim())) return off();
    if (old !== more || !box.classList.contains('jp-3no')) { off(); more.classList.add('jp-3co'); box.classList.add('jp-3no'); }
    if (seen !== more.parentElement) { seen = more.parentElement; new MutationObserver(look).observe(seen, { childList: true, characterData: true, subtree: true }); } /* a county taken off or a filter added shows at once */
  }; part(look);
}
{ const s = document.createElement('style'); s.textContent = '#app#app .md-footer a[href^="tel:"]{display:inline-block;min-height:24px;line-height:24px!important}'
  /* the homepage's sections are put in order by the styles. Browsers that know reading-flow then read and tab through them in that same order */
  /* words come up the screen at full strength: starting them see-through left headings hard to read, and Google marked them down for it */
  + '@keyframes jp-rise{from{translate:0 34px}}#app#app .agent-detail .more a{display:inline-block;min-height:24px;line-height:24px}'
  + '#app:has(.jo),#app:has(.jh),main:has(>.jo),main:has(>.jh){reading-flow:flex-visual}'; document.head.append(s); }
/* one main heading on a page, and no level left out, for people who listen to it. Nothing changes on screen */
part(() => { $$('.md-sell-banner h3.media-subtitle,.md-sell-banner .media-subtitle h3').forEach((h) => { if (!h.hasAttribute('aria-level')) h.setAttribute('aria-level', 2); }); const H = $$('main h1,main h2,main h3,main h4,main h5,main h6').filter((h) => (h.checkVisibility ? h.checkVisibility({ visibilityProperty: true, opacityProperty: true }) : h.getClientRects().length) && !h.closest('dialog,[aria-hidden=true],.md-footer,.md-header')); let last = 0, one = false;
  H.forEach((h) => { const real = !h.dataset.jpl && +h.getAttribute('aria-level') || +h.tagName[1]; let n = real === 1 && one ? 2 : real; if (last) n = Math.min(n, last + 1); if (real === 1) one = true; last = n; if (n !== real) { h.dataset.jpl = 1; if (h.getAttribute('aria-level') !== String(n)) h.setAttribute('aria-level', n); } else if (h.dataset.jpl) { delete h.dataset.jpl; h.removeAttribute('aria-level'); } }); });
/* a link to one policy opens with its text on screen, not at the top of the page */
if (path === '/site/privacy-terms' && location.hash.length > 1) until(() => { const a = $$('main a').find((x) => x.getAttribute('href') === location.hash); return a && a.offsetHeight && a; }, (a) => { a.click(); setTimeout(() => { const y = a.getBoundingClientRect().top + scrollY - 96; if (scrollY < y - 200) scrollTo({ top: y, behavior: 'instant' }); }, 400); }, 15000);
/* the form doesn't ask how somebody wants to hear back */
if (path === '/contact') part(() => $$('main p').forEach((p) => p.childNodes.forEach((n) => { if (n.nodeType === 3 && n.data.includes('follow up the way you prefer')) n.data = n.data.replace(/I(.)ll follow up the way you prefer/, 'I$1ll call, text or email you back'); })));
/* what the link does, and the booking page it does it on */
if (path === '/bend-neighborhoods') part(() => $$('main a').forEach((a) => { if (/^book a consultation$/i.test(a.textContent.trim())) { a.textContent = 'Set up a time to talk'; a.href = '/meeting/844772496581727/james_page'; } }));
/* James works all over the region, and the page's title and questions still name Bend */
if (path === '/sell') part(() => { const h = $('.md-sell-banner h1'); if (h && h.textContent.trim() === 'Sell Your Bend Home') h.textContent = 'Sell Your Central Oregon Home'; });
/* the Madras sale: the dates from the MLS (they are in the post about it), so the seller's own round numbers beside them make sense */
part(() => $$('.jp-case__fact').forEach((p) => { if (!/^134 days on the market with another agent/.test(p.textContent.trim()) || p.dataset.d) return; p.dataset.d = 1; p.textContent = '134 days on the market with another agent. We relisted it June 3, 2026 at a lower price, $359,999. It was under contract June 8 and closed June 30 at $367,266.'; const q = p.parentElement && $('blockquote', p.parentElement); const link = p.parentElement && $('a[href*="madras-home-sold"]', p.parentElement); if (link) link.textContent = 'Read how this home sold'; if (q) { const n = document.createElement('p'); n.className = 'jp-case__src'; n.textContent = 'The dates and price are from the MLS. The review is in the seller\u2019s own words.'; n.style.cssText = 'font-size:15px!important;line-height:1.5;opacity:.75'; (($('.jp-case__who', p.parentElement)) || q).after(n); } }));

/* ---------- a home's page: only homes like this one, and only places near it. The second list picks homes from all over, so it shows only when Lofty has no similar ones ---------- */
if (listing) part(() => {
  const L = $$('.md-house-listing'), head = (e) => (($('.main-title', e) || e).textContent || '').trim(), like = L.find((e) => /^similar homes/i.test(head(e)) && $('.house-grid-item', e)), more = L.find((e) => /^(more homes for sale|hot listings)/i.test(head(e)));
  if (more) more.style.setProperty('display', like ? 'none' : '', like ? 'important' : '');
  const t = like && $('.sub-title', like), m = t && /^Check for similar (.+?) at price around (\$[\d,]+) in (.+?), ?OR$/.exec(t.textContent.trim()); if (m) t.textContent = m[1] + ' around ' + m[2] + ' in ' + m[3];
  $$('.md-search-seo .group').forEach((g) => { const h = $('.title', g), n = h ? h.textContent.trim() : ''; if (n === 'Nearby Neighborhoods') g.style.setProperty('display', 'none', 'important'); if (n === 'Nearby Cities') $$('a', g).forEach((a) => { if (/[a-z]-[A-Z]/.test(a.textContent)) a.textContent = a.textContent.replace(/([a-z])-(?=[A-Z])/g, '$1 '); }); });
});

/* ---------- the blog: previews that end where a sentence ends, links that say what they do, and every article on one page ---------- */
if (path === '/blog') {
  const brief = (t) => { t = t.trim().replace(/\s+/g, ' ').replace(/(^|[.?!] )The (?:bottom line|short answer) (?=[A-Z0-9])/g, '$1'); const S = t.match(/[^.?!]*(?:[.?!](?!\s|$|["\u201d])[^.?!]*)*[.?!]["\u201d]?(?=\s|$)/g) || []; let o = ''; for (const s of S) { if (o && (/\?["\u201d]?$/.test(s) || (o + s).length > 190)) break; o += s; } o = o.trim(); return o || (t.length > 150 ? t.slice(0, 150).replace(/\s+\S*$/, '') : t).replace(/[,;:]$/, '') + '\u2026'; };
  { const s = document.createElement('style'); s.textContent = '#app#app .md-blog-list .info .time{display:none!important}'; document.head.append(s); } /* the articles brought in from the other pages come without a date, so the list shows none; each article shows its own */
  const clean = (li) => { const c = $('.content', li), m = $('.more-text', li); if (c && c.dataset.b !== c.textContent) { const v = brief(c.textContent); c.textContent = v; c.dataset.b = v; } if (m && m.textContent !== 'Read this article') m.textContent = 'Read this article'; };
  part(() => $$('.md-blog-list .blog-list>.item').forEach(clean));
  let begun = false;
  part(() => {
    const ul = $('.md-blog-list .blog-list'), pag = $('.md-blog-list .comp-pagination'); if (begun || !ul || !pag || new URLSearchParams(location.search).has('page') || new URLSearchParams(location.search).has('categoryId') || new URLSearchParams(location.search).has('keyword')) return;
    const last = Math.max(1, ...$$('a[href*="page="]', pag).map((a) => +(/[?&]page=(\d+)/.exec(a.getAttribute('href')) || [])[1] || 1)); if (last < 2) return; begun = true;
    const seen = new Set($$('.item a.more', ul).map((a) => a.getAttribute('href'))), rest = document.createElement('ul'), b = document.createElement('button'), s = document.createElement('style'); let page = 1, busy = false;
    s.textContent = '#app#app .md-blog-list:has(.bl-rest:not(.off)) .comp-pagination{display:none!important}#app#app .md-blog-list .blog-list:has(+.bl-rest>li){border-bottom:0!important}#app .bl-more{display:block;margin:34px 0 0;padding:0 26px;min-height:54px;border:0;border-radius:0;background:#111;color:#fff;font:600 var(--t3)/1.2 var(--sans);cursor:pointer}#app .bl-more[disabled]{opacity:.6}'; document.head.append(s);
    rest.className = 'standard blog-list bl-rest'; b.className = 'bl-more'; b.type = 'button'; b.textContent = 'Show more articles';
    const get = async () => { const n = page + 1, r = await fetch('/blog?page=' + n); if (!r.ok) throw r.status; const I = $$('.md-blog-list .blog-list>.item', new DOMParser().parseFromString(await r.text(), 'text/html')); if (!I.length) throw 0; page = n; return I.map((x) => { const t = $('.blog-title', x), a = $('a.more', x), h = a && a.getAttribute('href'); if (!t || !h || !/^\/blog\//.test(h) || seen.has(h)) return 0; seen.add(h); x.querySelectorAll('script,style,img,.blog-img').forEach((e) => e.remove()); return document.importNode(x, true); }).filter(Boolean); };
    const add = async (k, focus) => { if (busy) return; busy = true; b.disabled = true; b.textContent = 'Loading articles'; let first = 0; try { for (let i = 0; i < k && page < last; i++) { const I = await get(); if (!rest.isConnected) { ul.after(rest); rest.after(b); } /* the page numbers are hidden by a rule, not on the element: Lofty draws them again after it wakes up */ I.forEach((x) => { clean(x); rest.append(x); first = first || x; }); } } catch (e) { rest.classList.add('off'); b.remove(); return; } busy = false; b.disabled = false; b.textContent = 'Show more articles'; if (page >= last) b.remove(); if (focus && first) { const a = $('a.more', first); if (a) a.focus({ preventScroll: true }); } };
    b.addEventListener('click', () => add(2, true)); add(1);
  });
}

const tend = () => every.forEach((f) => { try { f(); } catch (e) { /* the page keeps Lofty's own version of this part */ } });
/* two places on the homepage where a question comes up, each with its own words. The buttons open the form in ask.js */
/* two long sections on the homepage show their start and open on a tap: the four tools under the address check, and the rest of James's own words. What is hidden is hidden in jp.css, so nothing jumps */
part(() => { const more = (box, after, words, less, first) => { if (!box || !after || $('.jp-more', box)) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'jp-more'; b.setAttribute('aria-expanded', 'false'); b.textContent = words; b.addEventListener('click', () => { const on = box.classList.toggle('all'); b.setAttribute('aria-expanded', on); b.textContent = on ? less : words; if (on) { const f = first(); if (f) { if (!f.matches('a')) f.tabIndex = -1; f.focus({ preventScroll: true }); } } else if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start' }); }); after.after(b); };
  if (!$('#app .jo')) return; const w = $('#app .tl-w'), d = $('#app .md-cta-tc-sc .desc'), p = d && $$('p', d); more(w, w && $('.tl-g', w), 'See all tools', 'Show fewer tools', () => $('.tl-g a', w)); if (p && p.length > 6) more(d, p[p.length - 1], 'Read the rest', 'Show less', () => p.slice(5).find((x) => x.textContent.trim())); });
part(() => [['.tb-w', 'Want to know what yours would sell for?', 'Ask me what it\u2019s worth'], ['.tl-w', 'Have your numbers and want to talk them through?', 'Ask me a question']].forEach(([w, t, b]) => { const e = $('#app ' + w); if (!e || $('.jp-line', e)) return; const p = document.createElement('p'), k = document.createElement('button'); p.className = 'jp-line'; p.append(t + ' '); k.type = 'button'; k.dataset.ask = ''; k.textContent = b; p.append(k); const s = w === '.tb-w' ? $('.tb-n', e) : null; if (s) s.before(p); else e.append(p); }));
/* "What are you dealing with?" on the homepage: three lines, and this button for the other seven. The look, and that of the calmer question box above it, is at the end of jp.css, so neither shows its old self while the page loads */
part(() => { const w = $('#app .st-w'), u = w && $('ul', w); if (!u || $('.st-more', w) || u.children.length < 5) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'st-more'; b.setAttribute('aria-expanded', 'false'); b.textContent = 'More situations'; b.addEventListener('click', () => { const on = w.classList.toggle('all'); b.setAttribute('aria-expanded', on); b.textContent = on ? 'Show fewer' : 'More situations'; if (on) $('a', u.children[3]).focus({ preventScroll: true }); }); u.after(b); });

/* "Back to map", for whoever came here from a home's card on the homepage map: a strip under the header of a home's page, and a line above the address report. When the map is the page right before this one, the browser goes back to it, which keeps it as it was; otherwise it is opened again at the same spot (open.js, jpSpot) */
if (self === top && (listing || path.startsWith('/check-an-address'))) part(() => {
  let s = null; try { s = JSON.parse(sessionStorage.getItem('jpSpot') || 'null'); } catch (e) { /* private window */ } if (!s || !s.home || $('.jp-tomap')) return;
  const at = listing ? $('main>.md-header') : $('#caO h2'); if (!at) return; const to = /^\/(test-page\/?)?$/.test(s.at) ? s.at : '/';
  const d = document.createElement('div'), a = document.createElement('a'); d.className = 'jp-tomap' + (listing ? '' : ' in'); a.href = to + '#map'; a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11.500 5.5L5 12l6.5 6.5"/></svg>Back to map';
  a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; try { sessionStorage.setItem('jpSpot', JSON.stringify({ ...s, go: 1 })); } catch (x) { /* private window */ } const r = document.referrer; if (history.length === s.len + 1 && r && new URL(r).origin === location.origin && new URL(r).pathname === s.at) { e.preventDefault(); history.back(); } });
  d.append(a); if (listing) at.after(d); else (at.previousElementSibling || at).before(d);
});

addEventListener('jp:tend', tend); tend();
/* the Ask James button and its form */
import(SITE + 'ask.js').catch(async () => { const r = await fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/' + ((SITE.match(/realestate[@/]([\w-]+)/) || [])[1] || 'main') + '/site/ask.js'); if (r.ok) import(URL.createObjectURL(new Blob([await r.text()], { type: 'text/javascript' }))); });
/* the price game: loaded when somebody asks for it, at #guess or from a [data-guess] button */
let game = 0; const play = () => { if (game) return; game = 1; import(SITE + 'guess.js').catch(async () => { const r = await fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/' + ((SITE.match(/realestate[@/]([\w-]+)/) || [])[1] || 'main') + '/site/guess.js'); if (r.ok) import(URL.createObjectURL(new Blob([await r.text()], { type: 'text/javascript' }))); }); };
const asked = () => { if (location.hash === '#guess') play(); }; asked(); addEventListener('hashchange', asked);
addEventListener('click', (e) => { const a = !game && e.target.closest && e.target.closest('[data-guess]'); if (!a || e.metaKey || e.ctrlKey) return; e.preventDefault(); location.hash = '#guess'; }, true);
/* shorter pages: long parts fold, one place to get in touch */
import(SITE + 'tidy.js').catch(async () => { const r = await fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/' + ((SITE.match(/realestate[@/]([\w-]+)/) || [])[1] || 'main') + '/site/tidy.js'); if (r.ok) import(URL.createObjectURL(new Blob([await r.text()], { type: 'text/javascript' }))); });

/* ---------- website audit, December 26, 2026 ---------- */
const words = (el, f) => { if (!el) return; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (n.parentElement.closest('script,style,textarea')) continue; const v = f(n.data); if (v !== n.data) n.data = v; } };
/* the footer said the listings were last updated on a day in 2024, three times. A date more than 30 days old comes out; the rest of the MLS disclaimer stays word for word, and a current date would stay too */
const aged = (d) => { const t = Date.parse(d); return t && Date.now() - t > 30 * 864e5; };
part(() => words($('.md-footer'), (v) => !/last (updated|changed)/.test(v) ? v : v.replace(/Information on this site was last updated (\d\d\/\d\d\/\d{4} \d\d:\d\d)\.\s*/g, (s, d) => aged(d) ? '' : s).replace(/The listing information on this page last changed on (\d\d\/\d\d\/\d{4} \d\d:\d\d)\.\s*/g, (s, d) => aged(d) ? '' : s).replace(/ \(last updated (\d\d\/\d\d\/\d{4} \d\d:\d\d)\)/g, (s, d) => aged(d) ? '' : s)));
/* the forms make marketing texts a choice, so the policy page says the same */
if (path === '/site/privacy-terms') part(() => { const m = $('main'); if (!m || $('.jp-consent')) return; const at = $$('main a').find((a) => /^#(terms-of-service|privacy-policy)$/.test(a.getAttribute('href') || '')); let b = at; while (b && b.parentElement && b.parentElement !== m && !b.parentElement.matches('#app')) b = b.parentElement; if (!b) return;
  const e = document.createElement('section'); e.className = 'jp jp-section jp-consent'; e.innerHTML = '<div class="jp-wrap"><h2>Texts are your choice</h2><p>I only send marketing texts if you check the marketing box on a form. You can leave it blank and still send your message.</p></div>'; b.before(e); });
/* a review from a friend says so (16 CFR 255.5). The review itself is untouched */
const FRIENDS = ['Kent Rice'];
if (path === '/reviews') part(() => $$('main blockquote strong').forEach((s) => { if (!FRIENDS.includes(s.textContent.trim()) || s.dataset.fr) return; let t = s.nextSibling; while (t && !t.textContent.trim()) t = t.nextSibling; const x = t && (t.nodeType === 3 ? t : document.createTreeWalker(t, NodeFilter.SHOW_TEXT).nextNode()); if (!x) return; s.dataset.fr = 1; x.data = x.data.replace(/\S/, (c) => 'Friend and client \u00b7 ' + c); }));
/* James, December 27, 2026: reviews are what people think, so they stay whole. One quote was typed into the pages without its last sentence, and one with a corrected word */
part(() => $$('main blockquote').forEach((q) => { if (q.dataset.whole) return; const t = q.textContent;
  if (/^\s*\u201c?After failing to sell our property/.test(t) && !/wifi router/.test(t)) words(q, (v) => v.replace(/(the best deal that the market would get us\.)/, '$1 He even picked up our old wifi router and dropped it off at the cable company so I wouldn\u2019t be chaged for not returning it.'));
  if (/James stepped in \[and\] got/.test(t)) words(q, (v) => v.replace('stepped in [and] got', 'stepped in an got')); q.dataset.whole = 1; }));

/* ---------- one voice across the site (James, December 27, 2026) ---------- */
/* more than 20 years of sales experience, said the same way everywhere, blog posts and the descriptions machines read included */
const YEARS = [[/Before real estate I spent nearly 20 years in sales, most of it/g, 'I have more than 20 years of sales experience, most of it'], [/I spent nearly 20 years in sales before real estate, most of it/g, 'I have more than 20 years of sales experience, most of it'], [/\bspent (?:nearly|almost) (?:two decades|20 years) in sales before real estate/g, 'has more than 20 years of sales experience'], [/I came into real estate after nearly 20 years in sales/g, 'I have more than 20 years of sales experience'], [/\bTwenty years in sales\b/g, 'More than 20 years in sales'], [/\b(?:nearly|almost|about) (?:20|twenty) years(?= (?:in|of) (?:corporate )?sales\b)/gi, 'more than 20 years'], [/\b(?:nearly|almost) two decades(?= (?:in|of) (?:corporate )?sales\b)/gi, 'more than 20 years'], [/consistently a top 15% performer/g, 'consistently a top performer']];
const same = (v) => YEARS.reduce((t, [x, y]) => t.replace(x, y), v);
const COPY = [['Enter your address below and I will send you a custom home selling plan', 'Enter your address and I\u2019ll send you a pricing plan for your home.'], [/^Sell Your Central Oregon Home$/, 'Sell your Central Oregon home'], ['not radio silence after the sign goes up', 'including after the sign goes up'], ['a social media blast with boosted ads and posts in local groups', 'social media posts, with boosted ads and local groups'], [/^Social media blast, with boosted ads and local groups$/, 'Social media posts, boosted ads and local groups'], [/\b([Ss])ocial media blast\b/g, '$1ocial media posts'], [/^A blast to (Engel & V\u00f6lkers offices)/, 'An announcement to $1'],
  [/^(\s*)Get (?:my|your|a) (?:relaunch|pricing) plan(\s*)$/i, '$1Get a pricing plan$2'], ['with a personal analysis of recent sales near you', 'with a pricing plan built on recent sales near you'], ['Tour homes on live video, see the area in person, and buy the whole way from a distance.', 'Tour homes on live video, visit if you can, and close from wherever you live.'],
  [/^Buying Your First Home in Bend$/, 'Buying your first home in Bend'], [/^From First Call to Keys in Hand$/, 'From first call to keys in hand'], [/^Ready to Start\?$/, 'Ready to start?'], [/^Frequently Asked Questions$/, 'Frequently asked questions'], [/^(\s*)Text James(\s*)$/, '$1Text me$2'], [/^(\s*)Talk with James(\s*)$/, '$1Talk with me$2'], [/\bseven (Central Oregon )?towns\b/g, 'seven $1cities'], ['in all seven places', 'in all seven cities']];
part(() => {
  const w = document.createTreeWalker($('main') || document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const p = n.parentElement; if (!p || p.closest('blockquote,.comment,.md-testimonial,script,style,textarea,[contenteditable]')) continue; let v = same(n.data);
    if (!p.closest('.md-blog-article--content,.md-detail-info,[class*=description-wrap]') && !(p.closest('details') && /transcript/i.test(($('summary', p.closest('details')) || {}).textContent || ''))) for (const [x, y] of COPY) v = typeof x === 'string' ? v.split(x).join(y) : v.replace(x, y); if (v !== n.data) n.data = v; }
  $$('script[type="application/ld+json"]').forEach((e) => { const v = same(e.textContent); if (v !== e.textContent) e.textContent = v; }); $$('meta[name=description],meta[property="og:description"]').forEach((e) => { const v = same(e.content); if (v !== e.content) e.content = v; });
  /* the footer link said one address to the eye and another to a screen reader */
  $$('[aria-label*="@engelv" i]').forEach((e) => e.setAttribute('aria-label', e.getAttribute('aria-label').replace(/james\.page@engelv\w*\.com/i, 'james.page@evrealestate.com')));
  if (path === '/evaluation') { const p = $('main .jp-answer p:not(.jp-eyebrow)'); if (p && !/not an appraisal/.test(p.textContent)) p.append(' It\u2019s an opinion of price, not an appraisal.'); }
});
/* statistics from the MLS carry the notice its rules ask for (section 7-3), with the period filled in from the daily file */
const NOTICE = async () => {
  if (/^\/(blog\/.|listing|sold-listing|property-listings|meeting|site\/)/.test(path)) return; const m = await fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/market.json').then((r) => r.json()).catch(() => 0), b = m && m.towns && m.towns.bend; if (!b) return;
  const span = path === '/compare-towns' ? b.recent : { from: [b.year.from, ...Object.keys(b.months || {}).sort().slice(-12)].sort()[0], to: b.year.to }, long = (iso, last) => { const [y, mo] = iso.split('-').map(Number); return new Date(y, last ? mo : mo - 1, last ? 0 : 1).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }); };
  /* the space in the company's legal name does not break, which also keeps the two older rules that write "Oregon Datashare" away from it */
  const text = 'Based in whole or in part on information supplied and copyrighted by Oregon Data\u00a0Share, LLC for the period ' + long(span.from) + ' through ' + long(span.to, 1) + '.';
  /* below the whole run of folded questions, never between two of them. The questions may fold after the notice is in place, so this looks again each time */
  const under = (d) => { while (d.nextElementSibling && d.nextElementSibling.matches('details,.jp-mls')) d = d.nextElementSibling; return d; };
  part(() => { const have = $('.jp-mls'); if (have) { const d = have.closest('details') || (have.previousElementSibling && have.previousElementSibling.matches('details') && have.previousElementSibling); if (d) { const e = under(d); if (e !== have) e.after(have); } return; } if (path === '/') { const o = $('.md-footer .jo-note'); if (!o || !/median|MLS sales|homes sold/i.test($('main').textContent)) return; const p = document.createElement('p'); p.className = 'jp-mls'; p.style.cssText = 'margin:14px 0 0;color:#999;font:500 12px/1.6 var(--sans)'; p.textContent = text; o.after(p); return; } const hits = $$('main p,main small,main li').filter((e) => /Oregon Data ?[Ss]hare/.test(e.textContent) && /MLS sales|homes sold|median/i.test(e.textContent) && !e.closest('.md-footer,.house,article.house-item')); const last = hits[hits.length - 1]; if (!last) return;
    const p = document.createElement('p'); p.className = 'jp-note jp-mls'; const s = document.createElement('small'); s.textContent = text; p.append(s); const d = last.closest('details'), box = d ? under(d) : last.closest('p,ul,ol') || last; box.after(p); });
  tend();
};
NOTICE(); tend();
