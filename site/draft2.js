/* private: opens a list of pages in frames and writes an outline of each as text */
const P = (new URLSearchParams(location.search).get('o') || '').split(',').filter(Boolean).map((x) => '/' + x), max = +(new URLSearchParams(location.search).get('n') || 120);
if (P.length) (async () => {
  document.body.replaceChildren(); const res = []; await new Promise((ok) => setTimeout(ok, 4000));
  const one = (p) => new Promise((ok) => { const f = document.createElement('iframe'); f.style.cssText = 'width:500px;height:900px;position:absolute;left:-2000px;top:0'; f.setAttribute('aria-hidden', 'true'); f.inert = true; f.src = p + '?v=' + Date.now(); document.body.append(f); setTimeout(() => {
    const out = []; try { const D = f.contentDocument, walk = (e, d) => { if (d > 9) return; for (const c of e.children) { if (out.length > max) return; if (/^(SCRIPT|STYLE|SVG|svg|TR|TD|TH|TBODY|THEAD|OPTION|BR|STRONG|SPAN|B|HEADER)$/.test(c.nodeName) && !c.matches('.jp-hero') || c.matches('.md-header,.md-footer,#jp-mbar,.jp-answer *')) continue; const t = [...c.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').slice(0, 30); out.push('.'.repeat(d) + c.nodeName.toLowerCase() + (c.id ? '#' + c.id : '') + (typeof c.className === 'string' && c.className ? '.' + c.className.trim().split(/\s+/).slice(0, 3).join('.') : '') + ' ' + c.offsetHeight + (t ? ' "' + t + '"' : '')); if (!/^(P|LI|TABLE|UL|OL|DETAILS|A|LABEL)$/.test(c.nodeName)) walk(c, d + 1); } };
      const F = D.querySelector('.md-footer'), root = F ? F.parentElement : D.querySelector('main'); out.push('PAGE ' + p + ' height ' + D.documentElement.scrollHeight); walk(root, 0); } catch (e) { out.push('PAGE ' + p + ' failed ' + e); }
    f.remove(); ok(out); }, 9000); });
  for (let i = 0; i < P.length; i += 3) for (const o of await Promise.all(P.slice(i, i + 3).map(one))) res.push(...o);
  const x = document.createElement('p'); x.textContent = 'OUTLINE ' + res.join(' | ') + ' DONE'; document.body.append(x);
})();
