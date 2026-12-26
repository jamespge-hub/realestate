/* Shorter pages (December 26, 2026): what matters first, the rest one tap away, one place to get in touch.
   Nothing is deleted: long parts move into <details>, so search engines and anyone who opens them still get every word. The page's own scripts keep working because elements are only moved.
   A part that doesn't find what it expects leaves the page as it was. */
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], path = location.pathname.replace(/\/$/, '') || '/', root = document.documentElement;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const skip = root.dataset.tidy || path === '/' || path === '/compare-towns' || /^\/(listing|listing-detail|sold-listing|property-listings|blog|agents|neighborhood|test-page|site|meeting)(\/|$)/.test(path);
const until = (f, go, ms = 15000) => { const t0 = Date.now(); let t = 0; const look = () => { let r; try { r = f(); } catch (e) { r = 0; } if (r || Date.now() - t0 > ms) { clearInterval(t); if (r) { try { go(r); } catch (e) { console.warn('tidy', e); } } return true; } }; if (!look()) t = setInterval(look, 120); };
const PLAIN = '#app#app#app form :is(.submit-content,.submit-box,:has(>button.submit)),#app#app#app form :is(.submit-content,.submit-box,:has(>button.submit)):hover{background:none!important}#app#app#app form :is(.submit-content,.submit-box,:has(>button.submit))::before,#app#app#app form :is(.submit-content,.submit-box,:has(>button.submit))::after{content:none!important}';
if (path === '/compare-towns') { const s = el('style'); s.textContent = PLAIN; document.head.append(s); }
if (!skip) {
root.dataset.tidy = 1;
const T = '#app#app .tf';
const CSS = `
${T}{border:0;border-top:1px solid #111;margin:0;min-width:0;interpolate-size:allow-keywords}
${T}+:not(.tf){margin-top:clamp(40px,4vw,64px)!important}${T}.last{border-bottom:1px solid #111}
#app#app .jp-body>:not(.tf)+.tf{margin-top:clamp(36px,3.4vw,56px)!important}
${T}>summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:72px;padding:14px 0;cursor:pointer;color:inherit;font:600 var(--t3)/1.35 var(--sans)}
${T}>summary::-webkit-details-marker{display:none}
${T}>summary::after{content:"";flex:none;width:10px;height:10px;margin:-6px 8px 0 0;border:solid #C8102E;border-width:0 2px 2px 0;rotate:45deg;transition:rotate .3s}
${T}[open]>summary::after{rotate:225deg;margin-top:6px}
${T}>summary h2{position:static!important;margin:0!important;padding:0!important;border:0!important;max-width:none!important;font:600 var(--s2)/1.14 var(--serif)!important;letter-spacing:-.012em!important;color:inherit!important}
${T}>summary h2::before{display:none!important}
${T}>summary small{display:block;font:500 var(--t2)/1.4 var(--sans);color:#555;margin-top:4px}
${T}>div{padding:6px 0 30px}${T}>div>:first-child{margin-top:0!important}${T}>div>:last-child{margin-bottom:0!important}
${T}>div>*{max-width:48em}${T}>div>:is(.jp-table-wrap,div,iframe){max-width:none}
@media(min-width:1000px){#app#app .jp-body>.tf{grid-column:1/-1!important;max-width:none!important}#app#app .jp-body>.tf>div{margin-left:calc((100% - var(--gut))*5/13 + var(--gut))}}
@media(prefers-reduced-motion:no-preference){${T}::details-content{height:0;overflow:clip;transition:height .4s cubic-bezier(.2,.8,.2,1),content-visibility .4s allow-discrete}${T}[open]::details-content{height:auto}}
/* links to other pages: a short list, not another page of headlines */
#app#app .jp-related strong{font:600 var(--t4)/1.3 var(--sans)!important;letter-spacing:0!important;margin:0 0 3px!important}
#app#app .jp-related a{padding:16px 0 17px!important}#app#app .jp-related a>span{font-size:var(--t2)!important}
#app#app .jp-section.end3{padding-top:clamp(48px,5vw,84px)!important;padding-bottom:clamp(40px,4vw,64px)!important}#app#app .end3 .jp-related>a:nth-child(n+4){display:none!important}#app#app .end3 .jp-related>a:nth-child(3){border-bottom:1px solid #111!important}#app#app .end3 .jp-eyebrow{display:none!important}
/* where to go next: tiles, the whole tile is the link (December 26, 2026) */
#app#app#app .jp-related:not(.tidied,.rx-off){display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;max-width:none!important}
#app#app#app .jp-related>a:not(.tidied){display:flex!important}#app#app#app .jp-related>a{position:relative;box-sizing:border-box;flex-direction:column;justify-content:flex-end;min-height:clamp(170px,14vw,240px);margin:0!important;padding:58px clamp(18px,1.8vw,30px) clamp(18px,1.8vw,30px)!important;border:0!important;background:#eceae6!important;color:#111!important;translate:none!important;opacity:1!important;transition:background .25s,color .25s}
#app#app#app .jp-related>a::after{content:"";position:absolute;top:clamp(20px,2vw,32px);right:clamp(20px,2vw,32px);width:11px;height:11px;border:solid #C8102E;border-width:2px 2px 0 0;rotate:45deg}
#app#app#app .jp-related strong{font:600 clamp(23px,2vw,34px)/1.1 var(--serif)!important;letter-spacing:-.02em!important;color:inherit!important}#app#app#app .jp-related>a>span{margin-top:7px;font:500 16px/1.45 var(--sans)!important;color:inherit!important}#app#app#app .jp-related em{color:inherit!important}
#app#app#app .end3 .jp-related>a:nth-child(n+4){display:none!important}#app#app#app .end3 .jp-related>a:nth-child(3){border:0!important}#app#app#app .end3 .jp-related>a:first-child{background:#111!important;color:#fff!important}@media(hover:hover){#app#app#app .jp-related>a:hover{background:#C8102E!important;color:#fff!important}#app#app#app .jp-related>a:hover::after{border-color:#fff}}
@media(max-width:999px){#app#app#app .jp-related:not(.tidied,.rx-off){grid-template-columns:1fr;gap:10px}#app#app#app .jp-related>a{min-height:0;padding:22px 56px 22px 20px!important}#app#app#app .jp-related>a::after{top:calc(50% - 7px);right:24px}}
/* who wrote it and when: one quiet line */
#app#app .jp .jp-author-sec{padding-bottom:clamp(40px,4vw,64px)!important}#app#app .jp-author img,#app#app .jp-author-bio{display:none!important}
#app#app .jp-author :is(p,strong){font:500 var(--t2)/1.5 var(--sans)!important;margin:0!important;color:#555!important}
#app#app .tidied{display:none!important}
#app#app .by1{display:block!important}#app#app .by1 :is(p,strong){font:500 var(--t2)/1.5 var(--sans)!important;margin:0!important;color:#555!important}
/* folds with a smaller heading: the paths on buying and selling at once, and the five steps on Sell */
${T}>summary h3{margin:0!important;padding:0!important;font:600 var(--s1)/1.2 var(--serif)!important;letter-spacing:-.01em!important;color:inherit!important}
#app#app .jp-steps>li:has(>.tf){padding-top:0!important;padding-bottom:0!important}#app#app .jp-steps .tf{border:0!important}#app#app .jp-steps .tf>summary{padding:20px 0}#app#app .jp-steps .tf>summary h3{font-size:var(--s2)!important;line-height:1.1!important}
@media(min-width:1000px){#app#app #jpinv>.tf{grid-column:1/-1!important}#app#app #jpinv>.tf>div{margin-left:calc((100% - var(--gut))*5/13 + var(--gut))}}
/* seven city names that all opened the same page: the button under them says it once */
#app#app #jpf .c{display:none!important}
/* the space behind a send button stays plain */
#app#app form :is(.submit-content,.submit-box),#app#app form :is(.submit-content,.submit-box):hover{background:none!important}
@media(max-width:820px){#app#app .jp-end .jp-peak{height:92vw;max-height:440px}#app#app .jp-end{padding-top:64px!important}}`;
{ const s = el('style'); s.id = 'tidy'; s.textContent = CSS; document.head.append(s); }
const fold = (head, sub, kids, open) => { const d = el('details', 'tf'), s = el('summary'), w = el('span'), b = el('div'); kids[0].before(d); if (typeof head === 'string') w.textContent = head; else w.append(head); d._m = el('small', '', sub || ''); if (sub) w.append(d._m); s.append(w); b.append(...kids); d.append(s, b); d.open = !!open; return d; };
const main = () => $('main .md-footer') || $('.md-footer');

/* ---------- 1. every page: the long answers fold under their own questions ---------- */
const bodies = () => $$('main .jp-body').forEach((B) => {
  if (B.dataset.tf || $('.jp-hero', B)) return; const H = [...B.children].filter((e) => e.tagName === 'H2'); if (H.length < 3 || /^\/(contact|about|reviews|frequently-asked-questions)$/.test(path)) return; B.dataset.tf = 1;
  const guide = /^\/(living-in-|bend-neighborhoods|summit-west|old-farm)/.test(path); let last;
  H.forEach((h, i) => { const kids = []; for (let n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) kids.push(n); if (!kids.length || kids.some((k) => k.matches('.jp-related,.jp-faq,.ut-card,.ut-pick,form') || $('input,select,button,.jp-related,.jp-faq,.ut-card', k))) return; if (guide && !i) return; last = fold(h, '', kids); });
  if (last) last.classList.add('last');
});
/* ---------- 2. every page: one place to get in touch, a short list of where to go next ---------- */
const endings = () => {
  $$('main img[alt="James Page"]').forEach((i) => { const t = i.nextElementSibling; if (t && /^\s*Written by/.test(t.textContent) && /Last updated/.test(t.textContent)) { i.classList.add('tidied'); i.parentElement.classList.add('by1'); } });
  const E = $('main .jp-end'); 
  $$('main .jp-related').forEach((r) => { const s = r.closest('.jp-section'); if (s && !$('.jp-body', s) && $$('.jp-related', s).length === 1) s.classList.add('end3'); });
  if (!E) return;
  $$('main .jp-dark').forEach((d) => { if (d !== E && !d.contains(E) && !d.closest('.jp-hero') && !d.matches('.jp-hero') && $('a[href^="tel"]', d) && !$('blockquote,table,details,form,input,video', d)) d.classList.add('tidied'); });
  $$('main p').forEach((p) => { if (E.contains(p) || p.closest('.jp-hero,.md-hero,.jp-answer,details:not(.tf),form,.accordion,li') || !/call or text me at\s*541\.280\.3400/.test(p.textContent.replace(/\s+/g, ' ')) || !/^\s*If /.test(p.textContent)) return; p.classList.add('tidied'); const b = p.nextElementSibling; if (b && b.matches('.jp-btns')) { $$('a[href^="tel"]', b).forEach((a) => a.classList.add('tidied')); if (!$('a:not(.tidied)', b)) b.classList.add('tidied'); } });
};
/* ---------- 3. "my" that sits right before a link ---------- */
const plain = () => $$('main :is(p,li,td) a').forEach((a) => { const t = a.previousSibling; if (t && t.nodeType === 3 && /\b[Mm]y\s*$/.test(t.data) && !a.closest('blockquote,.comment')) t.data = t.data.replace(/\b([Mm])y(\s*)$/, (x, m, s) => (m === 'M' ? 'The' : 'the') + s); });
/* four pages get whole tables from the daily files, which find their place by the heading above them, so those fold in the same moment the tables arrive. Every other page folds right away */
const TABLES = /^\/(central-oregon-home-sales|central-oregon-market-snapshot|redmond-oregon-home-value|flights-out-of-redmond-airport)$/.test(path);
const all = () => [bodies, endings, plain].forEach((f) => { try { f(); } catch (e) { console.warn('tidy', e); } });
const ready = () => { all(); [600, 1600, 3500].forEach((t) => setTimeout(all, t)); go(); };
let started = 0; const once = () => { if (!started) { started = 1; ready(); } }; addEventListener('jp:live', () => { if (main()) once(); }); until(() => (!TABLES || root.dataset.live) && main(), once, 2600); setTimeout(once, 2700);
/* a link to a part of this page opens it */
const go = () => { const h = location.hash.slice(1), t = h && /^[\w-]+$/.test(h) && document.getElementById(h), d = t && t.closest('.tf'); if (d) { d.open = true; setTimeout(() => d.scrollIntoView({ block: 'start' }), 60); } };
addEventListener('hashchange', go);

/* ---------- seller proceeds: three boxes, then the answer ---------- */
const field = (i, box) => { let x = i; while (x && x.parentElement !== box) x = x.parentElement; return x; };
if (path === '/seller-net-proceeds-calculator') until(() => $('.np-in') && $('#np7'), () => {
  const box = $('.np-in'), I = [1, 2, 3, 4, 5, 6, 7].map((n) => $('#np' + n)), F = I.map((i) => i && field(i, box)); if (F.some((f) => !f) || new Set(F).size !== 7) return;
  const d = fold('Compare a second price or add other costs', ' ', [F[1], F[4], F[5], F[6]]); box.append(d); d.classList.add('last');
  const n = (i) => parseFloat(String(i.value).replace(/[^\d.]/g, '')) || 0, h = $('.np-out h2'), was = h && h.textContent, key = $('#npKey'), say = () => {
    const c = n(I[4]) + n(I[5]) + n(I[6]); d._m.textContent = 'Second price $' + n(I[1]).toLocaleString('en-US') + (c ? ', other costs $' + c.toLocaleString('en-US') : ', no other costs yet');
    const none = !n(I[2]) && !n(I[3]) && !c; if (h) h.textContent = none ? 'Before your loan and costs' : was; if (key) { const bar = key.previousElementSibling; [key, bar && bar.matches('p') ? null : bar].forEach((e) => e && e.classList.toggle('tidied', none)); } };
  box.addEventListener('input', () => setTimeout(say, 0)); say(); [800, 2500, 5000].forEach((t) => setTimeout(say, t));
});
/* ---------- cash to close: loan, city, price and down payment, then the answer ---------- */
if (path === '/cash-to-close-calculator') until(() => $('.cc-in') && $('#cc-p'), () => {
  const box = $('.cc-in'), by = (re) => { const l = $$('label', box).find((x) => re.test(x.textContent.trim())), i = l && (l.control || $('input', l.parentElement)); return i && [i, field(i, box)]; };
  const two = by(/^A second down payment/), cost = by(/^Closing costs/), more = $$('details', box).map((x) => field(x, box))[0]; if (!two || !cost || !two[1] || !cost[1] || two[1] === cost[1]) return;
  const d = fold('Change the comparison, closing costs or credits', ' ', [two[1], cost[1], more].filter(Boolean)); box.append(d); d.classList.add('last');
  const say = () => { d._m.textContent = 'Comparing with ' + (two[0].value || 0) + '% down, closing costs at ' + (cost[0].value || 0) + '%'; }; box.addEventListener('input', () => setTimeout(say, 0)); box.addEventListener('click', () => setTimeout(say, 60)); say(); [800, 2500].forEach((t) => setTimeout(say, t));
});
/* ---------- check an address: one line for each place's rules ---------- */
if (path === '/check-an-address-central-oregon') until(() => $$('main h2').find((h) => /^ADU and short term rental rules/.test(h.textContent)), (h) => {
  const s = h.closest('.jp-section') || h.parentElement, t = $('table', s); if (!t) return; const w = t.closest('.jp-table-wrap') || t, box = el('div', 'tf-list'); w.before(box);
  $$('tbody tr', t).forEach((r) => { const n = r.children; if (n.length < 4) return; const inner = el('div'); box.append(inner); [['Building an ADU', n[1]], ['Renting it short term', n[2]], ['Who to ask', n[3]]].forEach(([k, c]) => { const p = el('p'); p.append(el('strong', '', k), el('br'), ...[...c.childNodes].map((x) => x.cloneNode(true))); inner.append(p); }); const d = fold(n[0].textContent.trim(), '', [...inner.children]); inner.replaceWith(d); });
  if (box.children.length) { box.lastElementChild.classList.add('last'); w.classList.add('tidied'); }
});
/* ---------- utilities: one town at a time ---------- */
if (path === '/central-oregon-utilities-by-town') until(() => $$('.ut-pick button').length > 5, () => { const b = $$('.ut-pick button'), a = b.find((x) => /^All/.test(x.textContent.trim())), bend = b.find((x) => x.textContent.trim() === 'Bend'); if (!a || !bend) return; a.classList.add('tidied'); let n = 0; const t = setInterval(() => { if (a.getAttribute('aria-pressed') !== 'true' || ++n > 40) return clearInterval(t); bend.click(); }, 150); });
/* ---------- relaunch: the five questions come first, the two sellers after them ---------- */
if (path === '/relaunch-expired-listing') until(() => started && $$('main h2').find((h) => /^Why didn.t it sell/.test(h.textContent)), (h) => {
  const kid = (e) => { const p = $('main .jp-hero').closest('.jp').parentElement; while (e && e.parentElement !== p) e = e.parentElement; return e; }, quiz = kid(h), said = kid($('main blockquote')); if (quiz && said && quiz !== said && said.compareDocumentPosition(quiz) & 4) quiz.after(said);
});
/* ---------- common questions: pick a topic, then its questions ---------- */
if (path === '/frequently-asked-questions') until(() => $('#faq-buying') && $('.md-content.layout6 .list .jp-qh'), () => {
  const word = (n) => n + (n === 1 ? ' question' : ' questions');
  $$('h2[id^="faq-"]').forEach((h, i, a) => { if (h.closest('.tf')) return; const kids = []; for (let n = h.nextElementSibling; n && n.tagName !== 'H2' && $('details', n); n = n.nextElementSibling) kids.push(n); if (!kids.length) return; const d = fold(h, word(kids.reduce((x, k) => x + $$('details', k).length, 0)), kids); if (i === a.length - 1) d.classList.add('last'); });
  const j = $$('main p').find((p) => /^Jump to:/.test(p.textContent.trim())); if (j) j.classList.add('tidied');
  /* Lofty draws this list again after the page has loaded, which takes the button away, so it is put back each time. Questions are only hidden while the button is there */
  let every = false; const few = () => { const l = $('.md-content.layout6 .list'), n = l ? $$('.item', l).length : 0; if (n < 6) return; let b = $('.tq', l); if (!b) { b = el('button', 'tq'); b.type = 'button'; l.append(b); b.addEventListener('click', () => { every = !every; few(); if (!every) ($('.jp-qh', l) || l).scrollIntoView({ block: 'center' }); }); }
    const t = every ? 'Show fewer' : 'Show all ' + n + ' questions'; if (b.textContent !== t) b.textContent = t; b.setAttribute('aria-expanded', every); l.classList.toggle('few', !every); };
  const s = el('style'); s.textContent = '#app#app .list.few:has(.tq) .item:nth-of-type(n+5){display:none!important}#app#app .tq{display:block;margin:26px 0 0;padding:0 26px;min-height:54px;border:0;border-radius:0;background:#fff;color:#111;font:600 var(--t3)/1.2 var(--sans);cursor:pointer}'; document.head.append(s);
  few(); new MutationObserver(few).observe($('main') || document.body, { childList: true, subtree: true });
});
/* ---------- selling: the full list of what a listing gets is one tap away, since the five steps above it say the same ---------- */
if (path === '/sell') until(() => $('.jp-mk-h') && $('.jp-mk'), () => { const d = fold($('.jp-mk-h'), 'Photos, 3D tour, floor plan, open houses, ads and more', [$('.jp-mk')]); d.classList.add('last'); });
/*NEW*/
/* the five steps as five lines, each with what it comes down to; the full words are one tap away. The questions that ask about the same steps wait behind a button, and the trip to Compare Cities stays in the menu */
if (path === '/sell') until(() => $$('.jp-steps>li>h3').length === 5, () => {
  const SUB = [[/^Price it/, 'Three recent sales and two price options'], [/^Get it ready/, 'Professional photos, a 3D tour and a floor plan'], [/^Launch it/, 'Agent tour, open houses, boosted ads and direct outreach'], [/^Weekly updates/, 'Showings and feedback every week, then a sit down at day 21'], [/^Offers/, 'Terms and price compared side by side']];
  $$('.jp-steps>li').forEach((li) => { const h = $(':scope>h3', li), k = [...li.children].filter((c) => c !== h), s = h && SUB.find(([re]) => re.test(h.textContent.trim())); if (s && k.length) fold(h, s[1], k); });
});
if (path === '/sell') until(() => $$('main .jp-faq details').some((d) => /^How often will I hear/.test($('summary', d).textContent.trim())), () => {
  const D = [...$$('main .jp-faq details').find((d) => /^How often will I hear/.test($('summary', d).textContent.trim())).parentElement.children].filter((d) => d.tagName === 'DETAILS'), rest = D.filter((d) => /^(What marketing does|Do you offer staging|What happens at 21|How often will I hear)/.test($('summary', d).textContent.trim())); D[0].open = false; if (rest.length < 3 || rest.length === D.length) return;
  const last = D[D.length - 1], b = el('button', 'tq', 'Show all ' + D.length + ' questions'); b.type = 'button'; b.setAttribute('aria-expanded', 'false'); last.after(b); rest.forEach((d) => { d.hidden = true; });
  const s = el('style'); s.textContent = '#app#app .jp-faq details[hidden]{display:none!important}#app#app .tq{display:block;margin:26px 0 34px;padding:0 26px;min-height:54px;border:0;border-radius:0;background:#fff;color:#111;font:600 var(--t3)/1.2 var(--sans);cursor:pointer}'; document.head.append(s);
  b.addEventListener('click', () => { const on = rest[0].hidden; rest.forEach((d) => { d.hidden = !on; }); b.textContent = on ? 'Show fewer' : 'Show all ' + D.length + ' questions'; b.setAttribute('aria-expanded', on); if (!on) D[0].scrollIntoView({ block: 'center' }); });
});
/* one thing to do on this page, get a pricing plan. The calculators, situations and articles wait together under one line */
if (path === '/sell') until(() => $$('main .jp-faq~button.tq,main .jp-faq button.tq').length && $$('main p').some((p) => /^Keep reading:/.test(p.textContent.trim())), () => {
  const P = $$('main p'), get = (re) => P.find((p) => re.test(p.textContent.trim())), read = get(/^Keep reading:/), k = [get(/^If you want to see the money first/), get(/^If the home came to you through family/), get(/^If you already have a move date/), get(/^Selling in Redmond\?/)].filter(Boolean); if (!read || k.length < 3) return;
  read.after(...k); const d = fold(el('h2', '', 'Selling guides and calculators'), 'What you\u2019d keep, inherited homes, move dates and pricing articles', [...k, read]); d.classList.add('last');
  const box = d.parentElement; $$('div', box).concat($$('div', box.parentElement)).forEach((x) => { if (!x.children.length && !x.textContent.trim() && !x.className) x.remove(); });
});
if (path === '/sell') until(() => $('main #jpf'), (f) => (f.closest('.md-custom-code') || f).classList.add('tidied'));
/* ---------- investing: the answer first, then the prices and the rules. The advice to confirm the rules stays in the open ---------- */
if (path === '/central-oregon-real-estate-investing') until(() => $$('#jpinv>h2').length === 3 && ($('#jpinv table')), () => $$('#jpinv>h2').slice(1).forEach((h, i) => { const k = []; for (let n = h.nextElementSibling; n && n.tagName !== 'H2' && !/^(For a fuller checklist|This is general information)/.test(n.textContent.trim()); n = n.nextElementSibling) k.push(n); if (k.length) { const d = fold(h, i ? 'Rent caps, vacation rental permits and property taxes' : 'Median sale price and homes sold in seven cities', k); if (i) d.classList.add('last'); } }));
/* ---------- buying and selling at once: the four paths, one tap each, then the table that compares them ---------- */
if (path === '/buying-and-selling-at-the-same-time') until(() => $$('main .jp-body>h3').length === 4, () => { let d; $$('main .jp-body>h3').forEach((h) => { const k = []; for (let n = h.nextElementSibling; n && !/^H[23]$/.test(n.tagName) && !n.matches('table') && !$('table', n); n = n.nextElementSibling) k.push(n); if (k.length) d = fold(h, '', k); }); if (d) d.classList.add('last'); });
/* two photos of nearly the same view, one above the other on a phone: one is enough there */
if (path === '/central-oregon-real-estate-investing') until(() => $('main img[alt^="The land around Redmond"]'), (i) => { const s = el('style'); s.textContent = '@media(max-width:767px){#app#app .one-ph{display:none!important}}'; document.head.append(s); (i.closest('.img-box') || i.parentElement).classList.add('one-ph'); });
/*END*/
/*NEW2*/
/* ---------- moving away and Bend neighborhoods: on a phone one photo, the paragraph that matters most with the rest behind a button, and no answer open before it is asked for ---------- */
const LONG = { '/moving-away': ['>p:nth-child(n+2)', 'Read about pricing and your next agent'], '/bend-neighborhoods': ['>p:nth-child(-n+4)', 'Read how to use this guide'], '/first-time-home-buyers-bend': ['>p:nth-child(n+2)', 'Read how the first steps work'] }[path];
if (LONG) until(() => $('main .md-banner.layout6 .site-p p'), () => {
  const s = el('style'), N = '#app#app .md-banner.layout6'; let all = false, busy = 0;
  /* the words are only hidden while the button is there; Lofty draws this part again after loading, so the button is put back each time */
  s.textContent = N + ' .rm{display:none}@media(max-width:767px){' + N + ' .image-wrap:has(.second-img img) .first-img{display:none!important}' + N + ' .text-wrap:has(>.rm[aria-expanded=false]) .site-p' + LONG[0] + '{display:none!important}' + N + ' .site-p{padding-bottom:16px!important}' + N + ' .rm{display:block;order:2;box-sizing:border-box;width:auto;margin:0 var(--pad) 34px;padding:10px 0;border:0;background:none;color:#111;font:600 var(--t3)/1.5 var(--sans);text-align:left;text-decoration:underline;text-decoration-color:#C8102E;text-decoration-thickness:2px;text-underline-offset:7px;cursor:pointer}}'; document.head.append(s);
  const put = () => { busy = 0; const p = $('main .md-banner.layout6 .site-p'), w = p && p.parentElement; if (!w || !w.matches('.text-wrap') || $(':scope>.rm', w)) return; const b = el('button', 'rm', all ? 'Show less' : LONG[1]); b.type = 'button'; b.setAttribute('aria-expanded', all); b.addEventListener('click', () => { all = !all; b.textContent = all ? 'Show less' : LONG[1]; b.setAttribute('aria-expanded', all); }); p.after(b); };
  put(); new MutationObserver(() => { if (!busy) busy = requestAnimationFrame(put); }).observe($('main'), { childList: true, subtree: true });
  if (innerWidth < 768) { let touched = false; addEventListener('pointerdown', () => { touched = true; }, { once: true, capture: true }); [900, 2200].forEach((t) => setTimeout(() => { if (!touched && scrollY < 200) $$('main .md-content.layout1 .list>li.active>.title-wrap').forEach((x) => x.click()); }, t)); }
});
if (path === '/moving-away') until(() => $$('main .jp-body>h2').find((h) => /^What does a sale look like/.test(h.textContent)), (h) => { const k = []; for (let n = h.nextElementSibling; n && n.tagName !== 'H2' && (n.matches('p') || $('table', n)); n = n.nextElementSibling) k.push(n); if (k.some((n) => $('table', n))) fold(h, 'Every stage, how long to plan on, and whether you can be gone', k).classList.add('last'); });
/*END2*/
/* ---------- moving here: the form is the one place to get in touch ---------- */
if (path === '/moving-to-central-oregon') until(() => $('main .jp-end') && $$('main form').length, () => $('main .jp-end').classList.add('tidied'));
/* ---------- contact: the number is at the top, the form right after. Reviews: the reviews, then one way to call ---------- */
if (path === '/contact') until(() => started && $$('main .jp-body h2').find((h) => /^How can you reach me/.test(h.textContent)) && $('main .jp-end'), () => { const h = $$('main .jp-body h2').find((x) => /^How can you reach me/.test(x.textContent)), t = h.nextElementSibling; h.classList.add('tidied'); if (t && $('table', t)) t.classList.add('tidied'); $('main .jp-end').classList.add('tidied'); });
if (path === '/reviews') until(() => $('main .md-form.get-more-info-v4') && $('main .jp-end'), () => $('main .md-form.get-more-info-v4').classList.add('tidied'));
}
