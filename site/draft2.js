const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], path = location.pathname.replace(/\/+$/, '') || '/', listing = path.startsWith('/listing-detail/');const every = [], part = (f) => every.push(f);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const until = (f, go, ms = 15000) => { const t0 = Date.now(); let t = 0; const look = () => { let r; try { r = f(); } catch (e) { r = 0; } if (r || Date.now() - t0 > ms) { clearInterval(t); if (r) { try { go(r); } catch (e) { console.warn('tidy', e); } } return true; } }; if (!look()) t = setInterval(look, 120); };
const fold = (head, sub, kids, open) => { const d = el('details', 'tf'), s = el('summary'), w = el('span'), b = el('div'); kids[0].before(d); if (typeof head === 'string') w.textContent = head; else w.append(head); d._m = el('small', '', sub || ''); if (sub) w.append(d._m); s.append(w); b.append(...kids); d.append(s, b); d.open = !!open; return d; };
/* the blog opens on its articles: a shorter top, set before the view is drawn so nothing jumps */
if (path === '/blog') { const s = document.createElement('style'); s.textContent = '#app#app .md-banner.standard .banner{min-height:min(48svh,430px)!important}#app#app .md-banner.standard .title-container{padding-top:clamp(190px,28svh,250px)!important;padding-bottom:26px!important}#app#app .md-blog-list{padding-top:clamp(26px,3.4vw,56px)!important}'; document.head.append(s); }

/* ---------- the next step fits the page (December 26, 2026): people selling get the pricing plan, not the tool that compares cities for buyers ---------- */
const SELLING = /^\/(sell|evaluation|selling-options|buying-and-selling-at-the-same-time|selling-an-inherited-home-oregon|relaunch-expired-listing|moving-away|redmond-oregon-home-value|seller-net-proceeds-calculator)$/.test(path) || /^\/blog\/(?=.*(sell|sold|price-your))/.test(path);
if (SELLING || path === '/reviews') part(() => {
  const at = path === '/evaluation', put = (a, href, t) => { if (!a) return; if (a.getAttribute('href') !== href) a.setAttribute('href', href); if (a.textContent !== t) a.textContent = t; };
  put($('#jp-mbar .m'), at ? '/reviews' : '/evaluation', at ? 'Read Reviews' : 'Home Value');
  put($('.jp-end .jp-next a[href="/compare-towns"]'), at ? '/reviews' : '/evaluation', at ? 'Read client reviews' : 'Get a pricing plan');
  put($('.md-footer .other-cont a[href*="/compare-towns"]'), at ? '/seller-net-proceeds-calculator' : '/evaluation', at ? 'What would you keep if you sold? Work it out' : 'What is your home worth? Get a pricing plan');
});
if (path === '/reviews') part(() => { const b = $('main .jp-hero .jp-btns'), c = b && $('a[href="/compare-towns"]', b), t = b && $('a[href="/contact"]', b); if (c && t) { c.remove(); t.classList.remove('jp-btn--ghost'); } });
/* James works all over the region, and the page's title and questions still name Bend */
if (path === '/sell') part(() => { const h = $('.md-sell-banner h1'); if (h && h.textContent.trim() === 'Sell Your Bend Home') h.textContent = 'Sell Your Central Oregon Home'; });
/* the Madras sale: the dates from the MLS (they are in the post about it), so the seller's own round numbers beside them make sense */
part(() => $$('.jp-case__fact').forEach((p) => { if (!/^134 days on the market with another agent/.test(p.textContent.trim()) || p.dataset.d) return; p.dataset.d = 1; p.textContent = '134 days on the market with another agent. We relisted it June 3, 2026, it was under contract June 8, and it closed June 30 for $7,267 over the list price.'; const q = p.parentElement && $('blockquote', p.parentElement); if (q) { const n = document.createElement('p'); n.className = 'jp-case__src'; n.textContent = 'The dates and price are from the MLS. The review is in the seller\u2019s own words.'; n.style.cssText = 'font-size:15px!important;line-height:1.5;opacity:.75'; (($('.jp-case__who', p.parentElement)) || q).after(n); } }));

/* ---------- a home's page: only homes like this one, and only places near it. The second list picks homes from all over, so it shows only when Lofty has no similar ones ---------- */
if (listing) part(() => {
  const L = $$('.md-house-listing'), head = (e) => (($('.main-title', e) || e).textContent || '').trim(), like = L.find((e) => /^similar homes/i.test(head(e)) && $('.house-grid-item', e)), more = L.find((e) => /^(more homes for sale|hot listings)/i.test(head(e)));
  if (more) more.style.setProperty('display', like ? 'none' : '', like ? 'important' : '');
  const t = like && $('.sub-title', like), m = t && /^Check for similar (.+?) at price around (\$[\d,]+) in (.+?), ?OR$/.exec(t.textContent.trim()); if (m) t.textContent = m[1] + ' around ' + m[2] + ' in ' + m[3];
  $$('.md-search-seo .group').forEach((g) => { const h = $('.title', g), n = h ? h.textContent.trim() : ''; if (n === 'Nearby Neighborhoods') g.style.setProperty('display', 'none', 'important'); if (n === 'Nearby Cities') $$('a', g).forEach((a) => { if (/[a-z]-[A-Z]/.test(a.textContent)) a.textContent = a.textContent.replace(/([a-z])-(?=[A-Z])/g, '$1 '); }); });
});

/* ---------- the blog: previews that end where a sentence ends, links that say what they do, and every article on one page ---------- */
if (path === '/blog') {
  const brief = (t) => { t = t.trim().replace(/\s+/g, ' '); const S = t.match(/[^.?!]*(?:[.?!](?!\s|$|["\u201d])[^.?!]*)*[.?!]["\u201d]?(?=\s|$)/g) || []; let o = ''; for (const s of S) { if (o && (/\?["\u201d]?$/.test(s) || (o + s).length > 190)) break; o += s; } o = o.trim(); return o || (t.length > 150 ? t.slice(0, 150).replace(/\s+\S*$/, '') : t).replace(/[,;:]$/, '') + '\u2026'; };
  const clean = (li) => { const c = $('.content', li), m = $('.more-text', li); if (c && c.dataset.b !== c.textContent) { const v = brief(c.textContent); c.textContent = v; c.dataset.b = v; } if (m && m.textContent !== 'Read this article') m.textContent = 'Read this article'; const d = $('.time', li); if (d) { const v = d.textContent.replace(/^Posted on /, '').replace(/( \d{4}) \d{1,2}:\d\d [AP]M/, '$1'); if (v !== d.textContent) d.textContent = v; } };
  part(() => $$('.md-blog-list .blog-list>.item').forEach(clean));
  let begun = false;
  part(() => {
    const ul = $('.md-blog-list .blog-list'), pag = $('.md-blog-list .comp-pagination'); if (begun || !ul || !pag || new URLSearchParams(location.search).has('page') || new URLSearchParams(location.search).has('categoryId') || new URLSearchParams(location.search).has('keyword')) return;
    const last = Math.max(1, ...$$('a[href*="page="]', pag).map((a) => +(/[?&]page=(\d+)/.exec(a.getAttribute('href')) || [])[1] || 1)); if (last < 2) return; begun = true;
    const seen = new Set($$('.item a.more', ul).map((a) => a.getAttribute('href'))), rest = document.createElement('ul'), b = document.createElement('button'), s = document.createElement('style'); let page = 1, busy = false;
    s.textContent = '#app#app .md-blog-list .blog-list:has(+.bl-rest>li){border-bottom:0!important}#app .bl-more{display:block;margin:34px 0 0;padding:0 26px;min-height:54px;border:0;border-radius:0;background:#111;color:#fff;font:600 var(--t3)/1.2 var(--sans);cursor:pointer}#app .bl-more[disabled]{opacity:.6}'; document.head.append(s);
    rest.className = 'standard blog-list bl-rest'; b.className = 'bl-more'; b.type = 'button'; b.textContent = 'Show more articles';
    const get = async () => { const n = page + 1, r = await fetch('/blog?page=' + n); if (!r.ok) throw r.status; const I = $$('.md-blog-list .blog-list>.item', new DOMParser().parseFromString(await r.text(), 'text/html')); if (!I.length) throw 0; page = n; return I.map((x) => { const t = $('.blog-title', x), a = $('a.more', x), h = a && a.getAttribute('href'); if (!t || !h || !/^\/blog\//.test(h) || seen.has(h)) return 0; seen.add(h); x.querySelectorAll('script,style,img,.blog-img').forEach((e) => e.remove()); return document.importNode(x, true); }).filter(Boolean); };
    const add = async (k, focus) => { if (busy) return; busy = true; b.disabled = true; b.textContent = 'Loading articles'; let first = 0; try { for (let i = 0; i < k && page < last; i++) { const I = await get(); if (!rest.isConnected) { ul.after(rest); rest.after(b); pag.style.setProperty('display', 'none', 'important'); } I.forEach((x) => { clean(x); rest.append(x); first = first || x; }); } } catch (e) { pag.style.removeProperty('display'); b.remove(); return; } busy = false; b.disabled = false; b.textContent = 'Show more articles'; if (page >= last) b.remove(); if (focus && first) { const a = $('a.more', first); if (a) a.focus({ preventScroll: true }); } };
    b.addEventListener('click', () => add(2, true)); add(1);
  });
}

/* one thing to do on this page, get a pricing plan. The calculators, situations and articles wait together under one line */
if (path === '/sell') until(() => $$('main .jp-faq~button.tq,main .jp-faq button.tq').length && $$('main p').some((p) => /^Keep reading:/.test(p.textContent.trim())), () => {
  const P = $$('main p'), get = (re) => P.find((p) => re.test(p.textContent.trim())), read = get(/^Keep reading:/), k = [get(/^If you want to see the money first/), get(/^If the home came to you through family/), get(/^If you already have a move date/), get(/^Selling in Redmond\?/)].filter(Boolean); if (!read || k.length < 3) return;
  read.after(...k); const d = fold(el('h2', '', 'Selling guides and calculators'), 'What you\u2019d keep, inherited homes, move dates and pricing articles', [...k, read]); d.classList.add('last');
  const box = d.parentElement; $$('div', box).concat($$('div', box.parentElement)).forEach((x) => { if (!x.children.length && !x.textContent.trim() && !x.className) x.remove(); });
});

const tend = () => every.forEach((f) => { try { f(); } catch (e) { console.warn('part', e); } }); addEventListener('jp:tend', tend); tend(); [600,1500,3000,5000].forEach((t) => setTimeout(tend, t));
