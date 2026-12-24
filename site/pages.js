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
  addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href*="/check-an-address"]'); if (!a) return; const c = $('a[href*="/cash-to-close-calculator#p="]'), p = c && +c.getAttribute('href').split('#p=')[1]; if (p > 0) keep('jpPrice', p); }, true);
}

/* ---------- coming from a home: land on the answer ---------- */
const ANSWER = { '/check-an-address-central-oregon': /^What the maps say/, '/cash-to-close-calculator': /^Cash you.d need/ }[path];
if (ANSWER && fromHome) until(() => $$('main p,main h2').find((e) => ANSWER.test(e.textContent.trim()) && e.offsetHeight), (h) => { if (scrollY < 60) { h.style.scrollMarginTop = '96px'; h.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); } }, 25000);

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
}

/* ---------- the tools ---------- */
/* one tap from the top into the tool */
const TOOLS = ['/compare-towns', '/cash-to-close-calculator', '/seller-net-proceeds-calculator', '/central-oregon-move-date-planner', '/check-an-address-central-oregon'];
if (TOOLS.includes(path)) part(() => {
  const h = $('#jpt .hero .wrap,main .jp-hero .jp-wrap'); if (!h || $('.jp-start', h)) return;
  const f = $$('main input:not([type=hidden]),main select').find((e) => e.offsetHeight && !e.closest('.jp-hero,.hero')); if (!f) return;
  const a = document.createElement('a'); a.className = 'jp-btn jp-start'; a.href = '#start'; a.textContent = 'Start';
  a.addEventListener('click', (e) => { e.preventDefault(); const l = (f.labels && f.labels[0]) || f, at = $$('main h2').filter((x) => x.offsetHeight && !x.closest('.jp-hero,.hero') && x.compareDocumentPosition(f) & 4).pop(), t = at && f.getBoundingClientRect().top - at.getBoundingClientRect().top < 260 ? at : l; scrollTo({ top: t.getBoundingClientRect().top + scrollY - 104, behavior: calm ? 'instant' : 'smooth' }); f.focus({ preventScroll: true }); });
  let row = $('.jp-btns', h); if (!row) { row = document.createElement('div'); row.className = 'jp-btns jp-startrow'; h.append(row); }
  const call = $('a[href^="tel:"]', row), other = $('a.jp-btn--ghost', row); if (call && other) { if (/compare-towns/.test(other.getAttribute('href'))) { other.remove(); call.classList.add('jp-btn--ghost'); } else call.remove(); }
  row.prepend(a);
});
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
    const p = kept('jpPrice'), i = $('#caO input[placeholder="Type the price"]') || $('main input[placeholder="Type the price"]'); if (fromHome && p && i && !i.value) { keep('jpPrice'); type(i, (+p).toLocaleString('en-US')); }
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
    const add = (n, x, p) => { const y = document.createElement(n); if (x) y.textContent = x; (p || A).append(y); return y; }; add('h2', h); add('p', t); const b = add('div'); b.className = 'ask-b'; add('a', link, b).href = href; add('a', 'Text James about this', b).href = 'sms:+15412803400?body=' + encodeURIComponent('Hi James, I have a question from your website: ' + q);
  };
  if (/\bsnow(s|y|ing|fall)?\b/.test(l) && !/bird|mobile|remov|plow|load|shoe/.test(l)) return say('How much snow does Bend get in a year?', 'About 22 inches. Bend averages 21.6 inches of snow a year, based on NOAA climate normals for 1991 to 2020, and most of it falls from December through February.', '/blog/how-much-snow-bend-oregon', 'See the other towns too');
  if (/\b(wild ?fires?|fire (risk|danger|season|zone|map))\b/.test(l) && !/insur|cover|premium|fair plan|defensible|station/.test(l)) return say('Do I need to think about wildfire here?', 'Yes, and it depends on the lot. Get an insurance quote on the exact address before your inspection period ends, because wildfire risk can change the price. Oregon requires every homeowners policy to include wildfire coverage.', '/wildfire-and-home-insurance-central-oregon', 'Read about wildfire and insurance');
  if (/how much/.test(l) && !/cost|price|home|house|condo|\bland\b|\blots?\b|acre|sell|sold|median|average|worth|afford|expensive|cheap|pay|down|rent|tax|insur|market|are |is /.test(l)) { i.value = q.replace(/how much/i, '').trim(); setTimeout(() => { i.value = q; }, 0); }
}, true);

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
  const n = $('.md-nbr-info'), d = n && $('.view-more-content', n), h = d && $('h2,h3', d); if (!h || $('.jp-more')) return;
  const e = document.createElement('section'); e.className = 'jp jp-section jp-more'; e.innerHTML = '<div class="jp-wrap"></div>'; let box;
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
  let done = 0;
  part(() => {
    const c = $('.md-calculator'), i = c && $('input[name="interestRate"]', c); if (!i || done) return; done = 1;
    const d = $('.description-container div', c); if (d) d.textContent = 'Put in the price, the down payment and the rate your lender gave you. Open Advanced to add property tax, insurance and HOA dues. This is an estimate, not a rate quote.';
    const h = $$('.md-content.richtext h3').find((x) => x.textContent.trim() === 'Interest Rate'), p = h && h.nextElementSibling, note = (t) => { if (p) p.textContent = t; };
    note('Use the rate your lender gives you. It depends on your credit, your down payment and the type of loan.');
    const x = $$('.md-content.richtext h3').find((x) => x.textContent.trim() === 'Property Tax Rate'); if (x && x.nextElementSibling) x.nextElementSibling.textContent = 'Property tax starts at zero here. Add it under Advanced to see the whole payment.';
    fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/rates.json').then((r) => r.json()).then((j) => {
      const r = j.loans['30']; if (!r || !(r.rate > 2 && r.rate < 15) || +i.value !== 3.85) return;
      type(i, r.rate.toFixed(2)); setTimeout(() => { const b = $('button.submit', c); if (b) b.click(); }, 300);
      note('It starts at ' + r.rate.toFixed(2) + '%, the national average for a 30 year fixed loan from ' + r.source + ' on ' + new Date(r.date + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) + '. Yours depends on your credit, your down payment and the type of loan.');
    }).catch(() => 0);
  });
}
if (path === '/agents') part(() => $$('.md-banner p,.md-banner h1,.md-banner h2,.md-banner span').forEach((e) => { if (!e.children.length && e.textContent.trim() === 'My Team') e.textContent = 'James Page'; }));

const tend = () => every.forEach((f) => { try { f(); } catch (e) { /* the page keeps Lofty's own version of this part */ } });
addEventListener('jp:tend', tend); tend();
