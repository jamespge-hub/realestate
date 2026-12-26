{
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], path = location.pathname.replace(/\/$/, '') || '/', root = document.documentElement;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const until = (f, go, ms = 15000) => { const t0 = Date.now(); let t = 0; const look = () => { let r; try { r = f(); } catch (e) { r = 0; } if (r || Date.now() - t0 > ms) { clearInterval(t); if (r) { try { go(r); } catch (e) { console.warn('tidy', e); } } return true; } }; if (!look()) t = setInterval(look, 120); };
const fold = (head, sub, kids, open) => { const d = el('details', 'tf'), s = el('summary'), w = el('span'), b = el('div'); kids[0].before(d); if (typeof head === 'string') w.textContent = head; else w.append(head); d._m = el('small', '', sub || ''); if (sub) w.append(d._m); s.append(w); b.append(...kids); d.append(s, b); d.open = !!open; return d; };
/*NEW2*/
/* ---------- moving away and Bend neighborhoods: on a phone one photo, the paragraph that matters most with the rest behind a button, and no answer open before it is asked for ---------- */
const LONG = { '/moving-away': ['>p:nth-child(n+2)', 'Read about pricing and your next agent'], '/bend-neighborhoods': ['>p:nth-child(-n+4)', 'Read how to use this guide'] }[path];
if (LONG) until(() => $('main .md-banner.layout6 .site-p p'), () => {
  const s = el('style'), N = '#app#app .md-banner.layout6'; let all = false, busy = 0;
  /* the words are only hidden while the button is there; Lofty draws this part again after loading, so the button is put back each time */
  s.textContent = N + ' .rm{display:none}@media(max-width:767px){' + N + ' .image-wrap:has(.second-img img) .first-img{display:none!important}' + N + ' .text-wrap:has(>.rm[aria-expanded=false]) .site-p' + LONG[0] + '{display:none!important}' + N + ' .rm{display:block;margin:0 0 34px;padding:10px 0;border:0;background:none;color:#111;font:600 var(--t3)/1.5 var(--sans);text-align:left;text-decoration:underline;text-decoration-color:#C8102E;text-decoration-thickness:2px;text-underline-offset:7px;cursor:pointer}}'; document.head.append(s);
  const put = () => { busy = 0; const p = $('main .md-banner.layout6 .site-p'), w = p && p.parentElement; if (!w || !w.matches('.text-wrap') || $(':scope>.rm', w)) return; const b = el('button', 'rm', all ? 'Show less' : LONG[1]); b.type = 'button'; b.setAttribute('aria-expanded', all); b.addEventListener('click', () => { all = !all; b.textContent = all ? 'Show less' : LONG[1]; b.setAttribute('aria-expanded', all); }); p.after(b); };
  put(); new MutationObserver(() => { if (!busy) busy = requestAnimationFrame(put); }).observe($('main'), { childList: true, subtree: true });
  if (innerWidth < 768) { let touched = false; addEventListener('pointerdown', () => { touched = true; }, { once: true, capture: true }); [900, 2200].forEach((t) => setTimeout(() => { if (!touched && scrollY < 200) $$('main .md-content.layout1 .list>li.active>.title-wrap').forEach((x) => x.click()); }, t)); }
});
if (path === '/moving-away') until(() => $$('main .jp-body>h2').find((h) => /^What does a sale look like/.test(h.textContent)), (h) => { const k = []; for (let n = h.nextElementSibling; n && n.tagName !== 'H2' && (n.matches('p') || $('table', n)); n = n.nextElementSibling) k.push(n); if (k.some((n) => $('table', n))) fold(h, 'Every stage, how long to plan on, and whether you can be gone', k).classList.add('last'); });
if (new URLSearchParams(location.search).has('s')) { let mine = true; [700, 3200].forEach((t, i) => setTimeout(() => { const a = $('.jp-start'); if (a && mine && (i || scrollY < 60)) a.click(); }, t)); }
}
