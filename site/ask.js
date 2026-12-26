/* "Ask James": the red button at the bottom right of every page and the short form behind it. It takes the place of Lofty's round photo, which opened a form without room for a question.
   The form goes through Lofty's own door for custom forms (window.siteLeadForm), so a message arrives the way the contact page's do. Lofty needs an email and the terms box (d2). The phone number is optional, and nothing is ever ticked for the visitor.
   Any link with data-ask="..." opens the form with that home named; on a phone such a link stays a text message. Loaded by pages.js. */
if (self.JPASK) await new Promise(() => {}); self.JPASK = 1;
const $ = (s, r) => (r || document).querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], root = document.documentElement, touch = matchMedia('(hover:none) and (pointer:coarse)');
const NUM = '541.280.3400', TEL = '+15412803400';
let box, form, about = '', from = null, watch = 0;

function build() {
  box = document.createElement('dialog'); box.className = 'jp-ask'; box.setAttribute('aria-labelledby', 'jpaH');
  box.innerHTML = '<button type="button" class="x" aria-label="Close">\u00d7</button><h2 id="jpaH">What can I help with?</h2><p class="s">Ask me anything about buying, selling or living here.</p>'
    + '<form data-lead-form><label for="jpaQ">Your question</label><textarea id="jpaQ" rows="3" maxlength="900" required></textarea><input type="hidden" name="question">'
    + '<label for="jpaN">Name</label><input id="jpaN" name="fullname" type="text" autocomplete="name" required>'
    + '<label for="jpaE">Email</label><input id="jpaE" name="email" type="email" autocomplete="email" required>'
    + '<label for="jpaP">Phone <i>(optional)</i></label><input id="jpaP" name="phone" type="tel" autocomplete="tel" data-lead-phone>'
    + '<div class="t" data-lead-consents><input id="jpaT" type="checkbox" data-lead-consent="d2"><label for="jpaT">By checking this box, I agree to the <a href="/site/privacy-terms#terms-of-service" target="_blank">Terms of Service</a> and <a href="/site/privacy-terms#privacy-policy" target="_blank">Privacy Policy</a> of this website.</label></div>'
    + '<button type="submit">Send it to James</button></form><p class="e" role="status"></p><p class="o">You can also <a href="sms:' + TEL + '">text me</a> or call <a href="tel:' + TEL + '">' + NUM + '</a>.</p>';
  document.body.append(box); form = $('form', box);
  const say = (t) => { $('.e', box).textContent = t; }, busy = (on) => { const b = $('button[type=submit]', form); b.textContent = on ? 'Sending\u2026' : 'Send it to James'; b.toggleAttribute('data-busy', on); clearInterval(watch); };
  $('.x', box).addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('close', () => { clearInterval(watch); if (from && from.isConnected) from.focus({ preventScroll: true }); from = null; });
  /* the page or the home goes along in the message, because Follow Up Boss shows Lofty's extra fields under code names. Runs before Lofty reads the form */
  form.addEventListener('submit', () => { say(''); form.question.value = $('#jpaQ').value.trim() + ' | ' + (about ? 'About ' + about + ' | ' : '') + 'Sent from ' + location.origin + location.pathname; }, true);
  if (!self.siteLeadForm || !siteLeadForm.init) { form.remove(); $('.s', box).textContent = 'Call or text me, or send an email.'; const a = document.createElement('p'); a.className = 'o'; a.innerHTML = '<a href="mailto:james.page@evrealestate.com">james.page@evrealestate.com</a>'; box.append(a); return; }
  siteLeadForm.init(form, { on: {
    submit: () => { busy(true); const t0 = Date.now(); watch = setInterval(() => { /* by now the message is sent. Lofty's three extra questions ("One Last Step") stay with the contact page: this form promised to be short, and closing them is what ends it */ const more = $('.questionnaire-pop .icon-close'); if (more) { more.click(); return; } /* Lofty wants to ask something itself (a returning visitor): make room for its window */ const w = [...document.querySelectorAll('.pop-sign-log')].find((x) => x.getBoundingClientRect().height > 100); if (w) { busy(false); from = null; box.close(); } else if (Date.now() - t0 > 20000) { busy(false); say('That\u2019s taking too long. You can call or text me at ' + NUM + '.'); } }, 250); },
    fieldError: (f) => { busy(false); say(f.message || 'Please check the ' + f.name + ' field.'); const i = f.element && f.element.type !== 'hidden' ? f.element : $('#jpaQ'); i.focus(); },
    error: (x) => { busy(false); say(x && x.code === 'consent-required' ? 'Please check the box above so I can get your message.' : 'That didn\u2019t go through. Please call or text me at ' + NUM + '.'); },
    success: () => { busy(false); const n = $('#jpaN').value.trim().split(' ')[0]; form.hidden = true; $('.s', box).hidden = true; say(''); $('#jpaH').textContent = 'Thanks' + (n ? ', ' + n : '') + '. I got your message.'; $('#jpaH').tabIndex = -1; $('#jpaH').focus(); $('#jpaQ').value = ''; }
  } });
}
export function open(home, el) {
  if (!box) build(); if (box.open) return; from = el || document.activeElement; about = home || '';
  if (form.isConnected && form.hidden) { form.hidden = false; $('.s', box).hidden = false; $('#jpaH').textContent = 'What can I help with?'; }
  const q = $('#jpaQ'); if (q && (!q.value || q.dataset.own)) { q.value = home ? 'I have a question about ' + home + '. ' : ''; q.dataset.own = '1'; q.oninput = () => { delete q.dataset.own; }; }
  /* the browser itself asks for the terms box, so Follow Up Boss isn't told about a message that wasn't sent. Visitors who are signed in agreed before */
  const T = $('#jpaT'); if (T) T.required = !root.hasAttribute('data-lead-logged-in');
  box.showModal(); if (q && !touch.matches) { /* on a phone the keyboard would cover the form */ q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
}
addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('[data-ask]'); if (!a || e.metaKey || e.ctrlKey || (touch.matches && /^sms:/.test(a.getAttribute('href') || '') && !a.matches('#jp-mbar a'))) return; e.preventDefault(); open(a.dataset.ask, a); }, true);

/* the button stands where Lofty's photo stood. It doesn't wait for that photo: on phones Lofty leaves it out of some pages */
const FACE = 'https://cdn.lofty.com/image/fs/web/20261112/2/855d19cb-1e84-4f31-ad22-8c521e10ad8e/w120_original_39f4019d-e6b0-4e00-b938-6fa57e9c56f7-jpeg.webp';
const home = () => location.pathname.startsWith('/listing-detail/') && $('h1') ? document.title.replace(/^Homes for sale - /i, '').split(/ [\u2013|] /)[0].trim() : '';
(function put(n) {
  if (!$('.md-header') && !$('#chat-app .launcher')) { if (n < 60) setTimeout(put, 400, n + 1); return; }
  if ($('.jp-askb')) return; const b = document.createElement('button'), p = document.createElement('img'), t = document.createElement('span'); b.type = 'button'; b.className = 'jp-askb'; b.dataset.ask = home(); b.setAttribute('aria-haspopup', 'dialog');
  p.alt = ''; p.width = p.height = 40; p.onerror = () => p.remove(); p.src = FACE; t.textContent = 'Ask James'; b.append(p, t); document.body.append(b); root.classList.add('jp-asks'); clear(b);
})(0);
/* the floating button steps aside while a link, a button or a field is under it */
function clear(b) {
  if (!self.IntersectionObserver) return; let io, wait = 0; const under = new Set(), at = new Set();
  const look = () => { if (io) $$('#app :is(a[href],button,input,select,textarea,summary)').forEach((e) => { if (!at.has(e) && !e.closest('.md-header,.jo,dialog') && e.offsetHeight < 90) { at.add(e); io.observe(e); } }); };
  const set = () => {
    if (io) io.disconnect(); io = null; at.clear(); under.clear(); b.classList.remove('off'); const r = b.getBoundingClientRect(); if (!r.width) return;
    io = new IntersectionObserver((l) => { l.forEach((x) => (x.isIntersecting ? under.add(x.target) : under.delete(x.target))); under.forEach((e) => e.isConnected || under.delete(e)); b.classList.toggle('off', under.size > 0); }, { rootMargin: -Math.max(0, Math.floor(r.top - 6)) + 'px 0px 0px ' + -Math.max(0, Math.floor(r.left - 6)) + 'px' }); look();
  };
  set(); [1500, 4000, 9000].forEach((t) => setTimeout(look, t)); addEventListener('load', look); addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(set, 250); });
}
/* phones and tablets: the bar at the bottom has it in the place of Text, and there is no floating button. The link still sends a text if this file doesn't load */
(function bar(n) {
  const a = $('#jp-mbar .t'); if (!a) { if (n < 60) setTimeout(bar, 400, n + 1); return; }
  a.classList.add('jp-askm'); a.dataset.ask = home(); a.textContent = 'Ask James'; a.parentElement.setAttribute('aria-label', 'Contact James');
})(0);
