const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], path = location.pathname.replace(/\/$/, '') || '/', root = document.documentElement;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const until = (f, go, ms = 15000) => { const t0 = Date.now(); let t = 0; const look = () => { let r; try { r = f(); } catch (e) { r = 0; } if (r || Date.now() - t0 > ms) { clearInterval(t); if (r) { try { go(r); } catch (e) { console.warn('tidy', e); } } return true; } }; if (!look()) t = setInterval(look, 120); };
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
{const o=document.getElementById('tidy');if(o)o.textContent=CSS;}
const fold = (head, sub, kids, open) => { const d = el('details', 'tf'), s = el('summary'), w = el('span'), b = el('div'); kids[0].before(d); if (typeof head === 'string') w.textContent = head; else w.append(head); d._m = el('small', '', sub || ''); if (sub) w.append(d._m); s.append(w); b.append(...kids); d.append(s, b); d.open = !!open; return d; };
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
if (path === '/sell') until(() => $('main #jpf'), (f) => (f.closest('.md-custom-code') || f).classList.add('tidied'));
/* ---------- investing: the answer first, then the prices and the rules. The advice to confirm the rules stays in the open ---------- */
if (path === '/central-oregon-real-estate-investing') until(() => $$('#jpinv>h2').length === 3 && ($('#jpinv table')), () => $$('#jpinv>h2').slice(1).forEach((h, i) => { const k = []; for (let n = h.nextElementSibling; n && n.tagName !== 'H2' && !/^(For a fuller checklist|This is general information)/.test(n.textContent.trim()); n = n.nextElementSibling) k.push(n); if (k.length) { const d = fold(h, i ? 'Rent caps, vacation rental permits and property taxes' : 'Median sale price and homes sold in seven cities', k); if (i) d.classList.add('last'); } }));
/* ---------- buying and selling at once: the four paths, one tap each, then the table that compares them ---------- */
if (path === '/buying-and-selling-at-the-same-time') until(() => $$('main .jp-body>h3').length === 4, () => { let d; $$('main .jp-body>h3').forEach((h) => { const k = []; for (let n = h.nextElementSibling; n && !/^H[23]$/.test(n.tagName) && !n.matches('table') && !$('table', n); n = n.nextElementSibling) k.push(n); if (k.length) d = fold(h, '', k); }); if (d) d.classList.add('last'); });

/* two photos of nearly the same view, one above the other on a phone: one is enough there */
if (path === '/central-oregon-real-estate-investing') until(() => $('main img[alt^="The land around Redmond"]'), (i) => { const s = el('style'); s.textContent = '@media(max-width:767px){#app#app .one-ph{display:none!important}}'; document.head.append(s); (i.closest('.img-box') || i.parentElement).classList.add('one-ph'); });
[300,1500,3000].forEach((t)=>setTimeout(()=>{  $$('main img[alt="James Page"]').forEach((i) => { const t = i.nextElementSibling; if (t && /^\s*Written by/.test(t.textContent) && /Last updated/.test(t.textContent)) { i.classList.add('tidied'); i.parentElement.classList.add('by1'); } });},t));
if(path==='/about'){let n=0;const t=setInterval(()=>{document.querySelectorAll('main a').forEach((a)=>{if(/^See your (record|sales) on Homes/.test(a.textContent.trim()))a.textContent=a.textContent.replace('your','James\u2019s');});if(++n>40)clearInterval(t);},150);}
