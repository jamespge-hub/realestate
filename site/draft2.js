/* private: writes an outline of the page as text so its structure can be read */
setTimeout(() => {
  const out = [], walk = (e, d) => { if (d > 7 || out.length > 230) return; for (const c of e.children) { if (/^(SCRIPT|STYLE|SVG|svg|TR|TD|LI|OPTION|BR)$/.test(c.nodeName)) continue; const t = [...c.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').slice(0, 34); out.push('.'.repeat(d) + c.nodeName.toLowerCase() + (c.id ? '#' + c.id : '') + (typeof c.className === 'string' && c.className ? '.' + c.className.trim().split(/\s+/).slice(0, 4).join('.') : '') + (c.offsetHeight ? ' ' + c.offsetHeight : ' hidden') + (t ? ' "' + t + '"' : '')); walk(c, d + 1); } };
  document.querySelectorAll('main .page-content>*, .page-content>*').forEach((s, i, a) => { if ([...a].indexOf(s) !== i || s.matches('.md-header,.md-footer')) return; out.push('== ' + s.className); walk(s, 1); });
  const p = document.createElement('p'); p.id = 'outline'; p.textContent = 'OUTLINE ' + out.join(' | '); document.body.replaceChildren(p);
}, 5000);
