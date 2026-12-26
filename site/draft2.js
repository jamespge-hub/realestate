/* second pass: one thing to set, the answer right under it, then the cities */
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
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
${B} .cards{margin-top:8px!important}${B} .card .facts{border-top:0!important;margin-top:6px!important}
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
  const send = $('#jpt-send'), form = $('.md-form.layout13'); if (send && form) send.addEventListener('click', () => { form.classList.add('show'); setTimeout(() => form.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); }, true); else if (form) form.classList.add('show');
  dispatchEvent(new Event('resize')); return true;
}
let n = 0; const t = setInterval(() => { if (build() || ++n > 80) clearInterval(t); }, 100);
