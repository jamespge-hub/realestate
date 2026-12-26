/* "Fly to my house", at /#my-house: a homeowner types an address, the homepage's 3D map flies down to it, backs out until the homes for sale around it are in the picture, and one button asks James what it would list for.
   - Addresses come from the State of Oregon's address points (the source addr.js uses), asked by house number while someone types. Nothing typed is stored or put in the page's address. What a visitor sends goes through Lofty's own door for custom forms, the way ask.js and guess.js do it.
   - The flight uses the map that is already open (self.JOH in open.js), so it is not another map load at Google. Without a map (no graphics chip, reduced data, Google's limit reached) there is a photo from the air instead, from the USGS.
   - It never shows a value. A house that is for sale right now gets its own listing, not the question: it already has a broker. */
if (self.JPMYH) await new Promise(() => {}); self.JPMYH = 1;
const root = document.documentElement, $ = (s, r) => (r || document).querySelector(s), wait = (ms) => new Promise((ok) => setTimeout(ok, ms)), NUM = '541.280.3400', TEL = '+15412803400';
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, money = (n) => '$' + Math.round(n).toLocaleString('en-US');
const until = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { const v = f(); if (v) return v; await wait(120); } return null; };

/* ---------- addresses ---------- */
const PT = 'https://services8.arcgis.com/8PAo5HGmvRMlF2eU/arcgis/rest/services/Oregon_Address_Points/FeatureServer/0/query?returnGeometry=true&outSR=4326&f=json&resultRecordCount=2000&outFields=ADDRESS_FULL,Post_Comm,Post_Code,SUBADDRESS_FULL&where=';
const DIR = { northwest: 'NW', northeast: 'NE', southwest: 'SW', southeast: 'SE', north: 'N', south: 'S', east: 'E', west: 'W' };
const SAME = { street: 'st', avenue: 'ave av', road: 'rd', drive: 'dr', lane: 'ln', court: 'ct', circle: 'cir', place: 'pl', boulevard: 'blvd', highway: 'hwy', trail: 'trl', terrace: 'ter', parkway: 'pkwy', loop: 'lp', mount: 'mt', saint: 'st', way: 'wy', northwest: 'nw', northeast: 'ne', southwest: 'sw', southeast: 'se', north: 'n', south: 's', east: 'e', west: 'w', space: 'spc sp', unit: 'apt', apartment: 'apt', first: '1st', second: '2nd', third: '3rd', fourth: '4th', fifth: '5th', sixth: '6th', seventh: '7th', eighth: '8th', ninth: '9th', tenth: '10th' };
const split = (s) => s.toLowerCase().replace(/['\u2019.]/g, '').split(/[^a-z0-9]+/).filter(Boolean);
const book = new Map();
function list(num) {
  if (!book.has(num)) { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000);
    book.set(num, fetch(PT + encodeURIComponent('Add_Number=' + num + " AND County IN ('Deschutes County','Crook County','Jefferson County')"), { signal: c.signal }).then((r) => r.json()).then((j) => { if (!j.features) throw 0; return shelve(j.features); }).catch((e) => { book.delete(num); throw e; }).finally(() => clearTimeout(t))); }
  return book.get(num);
}
/* one entry for a building, with its units behind it */
function shelve(fs) {
  const by = new Map(); for (const f of fs) {
    const a = f.attributes, g = f.geometry; if (!g || !a.ADDRESS_FULL) continue; const sub = (a.SUBADDRESS_FULL || '').trim(), full = a.ADDRESS_FULL.trim(), base = sub && full.endsWith(sub) ? full.slice(0, -sub.length).trim() : full, w = base.split(' ');
    /* "20782 Southeast Iron Horse Lane" reads better as "20782 SE Iron Horse Lane" */
    for (const i of [1, w.length - 1]) if (w.length > 3 && DIR[(w[i] || '').toLowerCase()]) w[i] = DIR[w[i].toLowerCase()];
    const town = a.Post_Comm || '', key = base + '|' + town, o = by.get(key) || { line: w.join(' '), town, words: new Set(['or', 'oregon', ...split(town), String(a.Post_Code || '')]), pts: [] };
    for (const x of split(base)) { o.words.add(x); (SAME[x] || '').split(' ').filter(Boolean).forEach((y) => o.words.add(y)); } o.pts.push({ sub, x: g.x, y: g.y }); by.set(key, o);
  } return [...by.values()];
}
/* every word typed has to begin a word of the address, in any order. A unit is only looked at when somebody types one */
function match(all, typed) {
  const w = split(typed).slice(1), hit = (o, t) => { for (const x of o.words) if (x.startsWith(t)) return true; return false; }, out = [];
  for (const o of all) {
    const left = w.filter((t) => !hit(o, t)); if (!left.length) { const n = o.pts.length, cx = o.pts.reduce((a, p) => a + p.x, 0) / n, cy = o.pts.reduce((a, p) => a + p.y, 0) / n, p = o.pts.find((q) => !q.sub) || o.pts.slice().sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy))[0]; out.push({ line: o.line, town: o.town, x: p.x, y: p.y, s: w.filter((t) => o.words.has(t)).length }); continue; }
    for (const p of o.pts) if (p.sub) { const sw = split(p.sub).flatMap((x) => [x, ...(SAME[x] || '').split(' ')]); if (left.every((t) => sw.includes(t))) out.push({ line: o.line + ', ' + p.sub, town: o.town, x: p.x, y: p.y, s: 9 }); }
  }
  return out.sort((a, b) => b.s - a.s || a.line.localeCompare(b.line));
}

/* ---------- the look ---------- */
const css = el('style'); css.textContent = `
dialog.jp-ask.mh-d h2{padding-right:44px;text-wrap:balance}dialog.jp-ask.mh-d::backdrop{background:rgba(14,14,14,.35)}
dialog.jp-ask.mh-d .l{list-style:none;margin:10px 0 0;padding:0}dialog.jp-ask.mh-d .l button{display:block;width:100%;min-height:52px;margin:0;padding:8px 12px;border:0;border-bottom:1px solid #ddd;border-radius:0;background:none;color:#0e0e0e;font:600 17px/1.3 var(--sans);text-align:left;cursor:pointer}dialog.jp-ask.mh-d .l span{display:block;color:#5c5c5c;font:500 14px/1.4 var(--sans)}dialog.jp-ask.mh-d .l button:is(:hover,:focus-visible){background:#f1f1f1}dialog.jp-ask.mh-d .l:not(:empty)+button{margin-top:18px}
dialog.jp-ask.mh-d .n{margin:12px 0 0;color:#5c5c5c;font-size:14px}dialog.jp-ask.mh-d .e:empty{display:none}
dialog.jp-ask.mh-d .air{display:block;width:100%;aspect-ratio:3/2;margin:14px 0;object-fit:cover;background:#ddd}dialog.jp-ask.mh-d figure{position:relative;margin:0}dialog.jp-ask.mh-d figure i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-31px 0 0 -23px;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 2px var(--red)}
dialog.jp-ask.mh-a{inset:max(110px,18vh) 0 auto 0;margin:0 auto;width:min(560px,calc(100vw - 32px));max-height:70dvh}
@media(max-width:767px){dialog.jp-ask.mh-a{inset:0 0 auto 0;width:100%;max-height:100dvh;padding:20px}}
dialog.jp-ask.mh-n,dialog.jp-ask.mh-m{inset:0;margin:auto;height:fit-content;width:min(520px,calc(100vw - 32px))}dialog.jp-ask.mh-n .who{display:flex;align-items:center;gap:14px;margin:0 44px 18px 0}dialog.jp-ask.mh-n .who img{width:64px;height:64px;border-radius:50%;object-fit:cover;background:#ddd}dialog.jp-ask.mh-n .who p{margin:0;font:600 17px/1.3 var(--sans);color:#0e0e0e}dialog.jp-ask.mh-n .who span{display:block;color:#5c5c5c;font:500 15px/1.4 var(--sans)}dialog.jp-ask.mh-n .s{margin:12px 0 0;font-size:17px;color:#0e0e0e}
dialog.jp-ask .fly{display:block;width:100%;min-height:56px;margin:22px 0 0;padding:8px 20px;border:0;border-radius:0;background:var(--red);color:#fff;font:600 17px/1.3 var(--sans);cursor:pointer}dialog.jp-ask .fly:hover{background:#0e0e0e}
dialog.jp-ask.mh-m .one{margin-top:22px;padding-top:16px;border-top:2px solid #0e0e0e}dialog.jp-ask.mh-m h3{margin:0;color:#0e0e0e;font:600 18px/1.3 var(--sans)}dialog.jp-ask.mh-m .q{margin:8px 0 14px;color:#444;font-size:15px}dialog.jp-ask.mh-m .cp{min-height:48px;margin:0 18px 0 0;padding:0 20px;border:0;border-radius:0;background:#0e0e0e;color:#fff;font:600 16px/1 var(--sans);cursor:pointer}dialog.jp-ask.mh-m .one input{width:100%;margin-top:12px}
#app .jo.mh :is(.jo-lights,.jo-sky,.jo-hour,.jo-hint){visibility:hidden!important;pointer-events:none!important}#app .jo.mh .jo-lights *{visibility:hidden!important}
#app .mh-p{position:absolute;z-index:1;left:0;right:0;box-sizing:border-box;display:grid;gap:4px 40px;padding:20px var(--pad) 34px;background:linear-gradient(#0f0f0f,#0e0e0e);color:#fff;transition:opacity .3s}
#app .mh-p.off{opacity:0;visibility:hidden}#app .mh-p h2{margin:0!important;padding-right:48px;color:#fff!important;font:400 clamp(30px,8vw,46px)/1.04 var(--serif)!important;letter-spacing:-.01em!important;text-wrap:balance}
#app .mh-p h2:focus-visible{outline:0!important}#app .mh-p p{margin:6px 0 0!important;color:#d9d9dc!important;font:400 17px/1.45 var(--sans)!important}#app .mh-p .by{font-size:14px!important}
#app .mh-p .go{display:flex;align-items:center;justify-content:center;width:100%;min-height:58px;margin:14px 0 0;padding:0 24px;box-sizing:border-box;border:0;border-radius:0;background:var(--red);color:#fff!important;font:600 18px/1.2 var(--sans);text-decoration:none!important;cursor:pointer}
#app .mh-p .re{min-height:44px;margin:2px 0 0;padding:0;border:0;background:none;color:#fff;font:500 15px/1 var(--sans);text-decoration:underline;text-underline-offset:5px;cursor:pointer}
#app .mh-p .x{position:absolute;top:10px;right:calc(var(--pad) - 14px);width:48px;height:48px;margin:0;padding:0;border:0;background:none;color:#fff;font:400 30px/1 var(--sans);cursor:pointer}
#app .mh-p :focus-visible:not(h2){outline:2px solid #fff!important;outline-offset:2px}@media(hover:hover){#app .mh-p .go:hover{background:#fff;color:#0e0e0e!important}}
#app .mh-pin{position:absolute;z-index:1;left:0;top:0;pointer-events:none;visibility:hidden;will-change:transform}#app .mh-pin b{position:absolute;left:0;bottom:56px;translate:-50% 0;padding:0 13px;background:var(--red);color:#fff;font:600 16px/36px var(--sans);white-space:nowrap}#app .mh-pin::before{content:"";position:absolute;left:-1px;bottom:10px;width:2px;height:46px;background:#fff}#app .mh-pin::after{content:"";position:absolute;left:-13px;top:-13px;width:20px;height:20px;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 2px var(--red),inset 0 0 0 2px var(--red)}
@media(min-width:900px){#app .mh-p{grid-template-columns:minmax(0,1fr) 390px;align-items:center;padding:24px var(--pad) 34px}#app .mh-p>div:last-of-type{padding-right:52px}#app .mh-p .go{margin:0}}
`; document.head.append(css);

/* ---------- asking for the address ---------- */
let A, B, panel, pin, now = null, run = 0, was = -1;
const shell = (c, t) => { const d = el('dialog', 'jp-ask mh-d ' + c), x = el('button', 'x', '\u00d7'), h = el('h2', '', t); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.addEventListener('click', () => d.close()); h.id = c + 'H'; h.tabIndex = -1; d.setAttribute('aria-labelledby', h.id); d.append(x, h); document.body.append(d); return d; };
function askFor() {
  if (!A) {
    A = shell('mh-a', 'What\u2019s your home worth?'); const f = el('form'), i = el('input'), l = el('label', '', 'Your address'), b = el('button', '', 'See your house'), ul = el('ul', 'l'), e = el('p', 'e'); i.id = 'mhI'; l.htmlFor = 'mhI'; i.type = 'text'; i.autocomplete = 'street-address'; i.placeholder = 'House number and street'; i.maxLength = 120; i.required = true; b.type = 'submit'; e.setAttribute('role', 'status');
    f.append(l, i, ul, b); A.append(el('p', 's', 'Type your address. You\u2019ll see your house from the air with the homes for sale around it, and then you can ask me what it would list for.'), f, e, el('p', 'n', 'Deschutes, Crook and Jefferson counties.')); let me = 0, t = 0;
    const say = (x) => { e.textContent = x; }, look = async (go) => {
      const v = i.value, m = /^\s*(\d{1,6})\s+(\S.*)$/.exec(v), id = ++me; if (!m) { ul.textContent = ''; if (go) say('Start with the house number, then the street.'); return; }
      let l; try { l = match(await list(+m[1]), v); } catch (x) { if (id === me && go) say('The address list isn\u2019t answering. Please try again in a moment.'); return; } if (id !== me) return; say('');
      if (go && (l.length === 1 || l.length && l[0].s > (l[1] || { s: -1 }).s && l[0].s === split(v).length - 1)) { fly(l[0]); return; }
      ul.textContent = ''; l.slice(0, 5).forEach((o) => { const li = el('li'), k = el('button', '', o.line); k.type = 'button'; k.append(el('span', '', o.town ? o.town + ', Oregon' : 'Oregon')); k.addEventListener('click', () => fly(o)); li.append(k); ul.append(li); });
      if (go) say(l.length ? 'Which one is it?' : 'I can\u2019t find that one on the state\u2019s address list. Check the number, or type only the first part of the street name.');
    };
    i.addEventListener('input', () => { clearTimeout(t); say(''); t = setTimeout(look, 180); }); f.addEventListener('submit', (x) => { x.preventDefault(); clearTimeout(t); look(true); });
    A.addEventListener('close', () => { if (!now) bye(); });
  }
  if (!A.open) A.showModal(); const i = $('#mhI', A); i.focus(); i.select();
}

/* ---------- the flight ---------- */
const middle = () => { const [, H] = JOH.size(), r = JOH.roof(), p = panel.offsetHeight + stepH(); return Math.min(.62, Math.max(.26, (r + (H - r - p) * .58) / H)); };
const stepH = () => { const s = $('.jo-step'), r = $('.jo-room').getBoundingClientRect(), b = s && s.getBoundingClientRect(); return b && b.height ? Math.max(0, r.bottom - b.top) : 0; };
function board() {
  if (!panel) { panel = el('div', 'mh-p'); pin = el('div', 'mh-pin'); pin.append(el('b', '', 'Your house')); $('.jo-room').append(panel, pin); }
  $('.jo').classList.add('mh'); JOH.panel = panel; JOH.house = now.h; let on = null;
  JOH.tick = () => { const p = now && JOH.where(now.h), ok = !!(p && p.on && JOH.ready()), show = ok ? 'visible' : 'hidden'; if (ok) pin.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)'; if (pin.style.visibility !== show) pin.style.visibility = show; panel.style.bottom = stepH() + 'px'; const off = !JOH.ready() || !$('.jo-card').hidden; if (off !== on) { on = off; panel.classList.toggle('off', off); } };
}
function write(h, p, more) {
  panel.textContent = ''; const l = el('div'), r = el('div'), t = el('h2', '', h), x = el('button', 'x', '\u00d7'); t.tabIndex = -1; x.type = 'button'; x.setAttribute('aria-label', 'Close and go back to the whole map'); x.addEventListener('click', bye); l.append(t); [].concat(p).filter(Boolean).forEach((q, i) => l.append(el('p', i ? 'by' : '', q))); (more || []).forEach((n) => r.append(n)); panel.append(l); if (more) panel.append(r); panel.append(x); panel.style.bottom = stepH() + 'px'; return t;
}
const button = (c, x, f) => { const b = el('button', c, x); b.type = 'button'; b.addEventListener('click', f); return b; };
async function fly(o) {
  const me = ++run; was = -1; now = { ...o, name: o.line + (o.town ? ', ' + o.town : '') }; if (A && A.open) A.close();
  const map = await until(() => { if (!self.JOH) return !$('.jo') && 'no'; if (JOH.flat()) return 'no'; JOH.map(); return JOH.ready() && 'yes'; }, 20000); if (me !== run) return;
  if (map !== 'yes') { still(); return; }
  now.h = JOH.place(o.y, o.x); if (!JOH.inside(now.h)) { still(); return; }
  board(); write(o.line, 'On the way there.'); JOH.daylight(); const all = JOH.homes().catch(() => null), gone = () => me !== run, leg = (f) => new Promise((ok) => { let t = 0; f(now.h, middle(), () => { clearInterval(t); ok(); }); t = setInterval(() => { if (gone() || !JOH.going()) { clearInterval(t); ok(); } }, 200); });
  await leg(JOH.down); if (gone()) return; const t0 = Date.now(); while (!gone() && JOH.going() && (Date.now() - t0 < 700 || JOH.busy() && Date.now() - t0 < 4000)) await wait(120); if (gone()) return;
  const homes = await Promise.race([all, wait(6000)]); if (gone()) return; const t = arrived(homes); if (JOH.going()) await leg(JOH.round); if (gone()) return; JOH.near(now.h); t.focus({ preventScroll: true });
  if (!homes) all.then((l) => { if (l && !gone()) { arrived(l); JOH.near(now.h); } });
}
/* what the panel says once the house is on the screen. Only counts and asking prices, never a value for the house itself */
function arrived(homes) {
  const h = now.h, num = parseInt(now.line, 10), far = (x) => Math.hypot(x.e - h.e, x.n - h.n) / 1.609344, l = (homes || []).filter((x) => !x.land), own = l.find((x) => far(x) < .05 && parseInt(x.addr, 10) === num);
  const re = button('re', 'Fly to another address', askFor);
  if (own) return write(now.line, ['This home is for sale right now, at ' + own.price + '.', own.by], [button('go', 'See this home', () => JOH.look(own)), re]);
  let say = homes ? '' : 'Each red dot is a home for sale.'; for (const m of homes ? [1, 2, 5, 10] : []) { const n = l.filter((x) => far(x) <= m && x.cost >= 1e5), p = n.map((x) => x.cost).sort((a, b) => a - b); if (n.length < 3 && m < 10) continue; const at = m === 1 ? 'a mile' : m + ' miles'; say = n.length > 1 ? n.length + ' homes are for sale within ' + at + ' of you, from ' + money(p[0]) + ' to ' + money(p[p.length - 1]) + '.' : n.length ? 'One home is for sale within ' + at + ' of you, at ' + money(p[0]) + '.' : 'Nothing is for sale within ten miles of you right now.'; break; }
  return write(now.line, say, [button('go', 'What would your home list for?', want), re]);
}
/* no map on this device: the house from the air, in one picture */
function still() {
  const o = now; if (B) B.remove(); B = null; want(true); const f = el('figure'), i = el('img', 'air'), k = .0011, w = k * 1.5 / Math.cos(o.y * Math.PI / 180); i.alt = o.name + ' from the air'; i.onerror = () => f.remove(); i.src = 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?' + new URLSearchParams({ bbox: [o.x - w, o.y - k, o.x + w, o.y + k].join(), bboxSR: 4326, imageSR: 3857, size: '1080,720', format: 'jpg', f: 'image' }); f.append(i, el('i')); $('h2', B).after(f);
}

/* ---------- what would mine list for? ---------- */
let watch = 0;
function want(alone) {
  if (B && B.dataset.for !== now.name) { B.remove(); B = null; }
  if (!B) {
    B = shell('mh-b', 'What would ' + now.line + ' list for?'); B.dataset.for = now.name; const s = el('p', 's', 'I\u2019ll look at your home and at what\u2019s selling around it. You\u2019ll get a number, plus a short video of how I got there, within one business day.'), e = el('p', 'e'), o = el('p', 'o'); e.setAttribute('role', 'status'); B.append(s);
    o.innerHTML = 'You can also <a href="sms:' + TEL + '">text me</a> or call <a href="tel:' + TEL + '">' + NUM + '</a>.'; $('a', o).href += '?body=' + encodeURIComponent('Hi James, what would ' + now.name + ' list for?');
    if (self.siteLeadForm && siteLeadForm.init) {
      const f = el('form'); f.setAttribute('data-lead-form', ''); f.innerHTML = '<label for="mhS">Anything I should know about it?</label><input id="mhS" type="text" maxlength="300" placeholder="New roof, a view, a shop"><input type="hidden" name="question"><label for="mhN">Name</label><input id="mhN" name="fullname" type="text" autocomplete="name" required><label for="mhE">Email</label><input id="mhE" name="email" type="email" autocomplete="email" required><label for="mhP">Phone <i>(optional)</i></label><input id="mhP" name="phone" type="tel" autocomplete="tel" data-lead-phone>'
        + '<div class="t" data-lead-consents><input id="mhT" type="checkbox" data-lead-consent="d2"><label for="mhT">By checking this box, I agree to the <a href="/site/privacy-terms#terms-of-service" target="_blank">Terms of Service</a> and <a href="/site/privacy-terms#privacy-policy" target="_blank">Privacy Policy</a> of this website.</label></div><button type="submit">Send it to James</button>';
      B.append(f, e, el('p', 'n', 'It\u2019s an opinion of price, not an appraisal.'), o); $('#mhT', f).required = !root.hasAttribute('data-lead-logged-in'); const say = (x) => { e.textContent = x; }, busy = (on) => { const b = $('button[type=submit]', f); b.textContent = on ? 'Sending\u2026' : 'Send it to James'; b.toggleAttribute('data-busy', on); clearInterval(watch); }, name = now.name, D = B;
      f.addEventListener('submit', () => { say(''); const v = $('#mhS', f).value.trim(); f.question.value = 'What would my home list for? | ' + name + (v ? ' | They added: ' + v : '') + ' | Sent from What\u2019s your home worth'; }, true);
      siteLeadForm.init(f, { on: {
        submit: () => { busy(true); const t0 = Date.now(); watch = setInterval(() => { const more = $('.questionnaire-pop .icon-close'); if (more) { more.click(); return; } const w = [...document.querySelectorAll('.pop-sign-log')].find((x) => x.getBoundingClientRect().height > 100); if (w) { busy(false); D.close(); } else if (Date.now() - t0 > 20000) { busy(false); say('That\u2019s taking too long. You can call or text me at ' + NUM + '.'); } }, 250); },
        fieldError: (x) => { busy(false); say(x.message || 'Please check the ' + x.name + ' field.'); if (x.element && x.element.type !== 'hidden') x.element.focus(); },
        error: (x) => { busy(false); say(x && x.code === 'consent-required' ? 'Please check the box above so I can get your message.' : 'That didn\u2019t go through. Please call or text me at ' + NUM + '.'); },
        success: () => { busy(false); const n = $('#mhN', f).value.trim().split(' ')[0]; f.hidden = true; s.textContent = 'I\u2019ll look at your home and send you a number within one business day.'; $('h2', D).textContent = 'Thanks' + (n ? ', ' + n : '') + '. I\u2019m on it.'; $('h2', D).focus(); }
      } });
    } else { s.textContent = 'Text me and I\u2019ll take a look at your home. You\u2019ll get a number within one business day.'; B.append(o); }
    B.addEventListener('close', () => { clearInterval(watch); if (alone === true) bye(); else { const g = panel && $('.go', panel); if (g) g.focus({ preventScroll: true }); } });
  }
  if (!B.open) { B.showModal(); $('h2', B).focus({ preventScroll: true }); }
}

/* ---------- a link to one particular house ---------- */
/* /#my-house=20782-se-iron-horse-lane-bend opens with a short note from James and flies there on a tap. "~relist" at the end picks the note for a home that came off the market. The two notes live here and only here, so nobody can put other words in James's mouth with a link. /#house-link makes the links */
const NOTE = { '': ['This one\u2019s about your house.', 'It\u2019s James Page with Engel & V\u00f6lkers Bend. I put your home on the map so you can see it from the air, with every home for sale around it.', 'If you\u2019d like to know what yours would list for, I\u2019ll take a look and send you a number.'], relist: ['Your house, and what\u2019s for sale around it.', 'It\u2019s James Page with Engel & V\u00f6lkers Bend. Your home is off the market right now, and this shows you what buyers are looking at nearby instead.', 'If you\u2019re thinking about listing again, I\u2019ll show you how I\u2019d price it against them.'] };
const FACE = 'https://cdn.lofty.com/image/fs/web/20261112/2/855d19cb-1e84-4f31-ad22-8c521e10ad8e/w120_original_39f4019d-e6b0-4e00-b938-6fa57e9c56f7-jpeg.webp';
const slug = (o) => split(o.line + ' ' + o.town).join('-');
async function find(words) { const m = /^(\d{1,6}) (\S.*)$/.exec(words); if (!m) return null; const l = match(await list(+m[1]), words), n = split(words).length - 1; return l.length === 1 || l.length && l[0].s > l[1].s && l[0].s >= n ? l[0] : null; }
let N;
async function sent(raw) {
  const [a, kind] = raw.toLowerCase().split('~'), words = a.replace(/[^a-z0-9]+/g, ' ').trim().slice(0, 120), pick = NOTE[kind] || NOTE['']; let o = null, note = pick; try { o = await find(words); } catch (e) { o = null; }
  if (!/^#my-house=/.test(location.hash)) return; if (!o) { askFor(); $('#mhI', A).value = words; return; }
  /* on the market already: a broker has it, so the note leaves out the offer */
  const j = await until(() => self.JOH && JOH.listed, 6000); let on1 = false; if (j) try { on1 = await Promise.race([JOH.listed(o.y, o.x, parseInt(o.line, 10)), wait(4000)]); } catch (e) { on1 = false; } if (!/^#my-house=/.test(location.hash)) return; if (on1 === true) note = ['Your house from the air.', NOTE[''][1], ''];
  if (N) N.remove(); N = shell('mh-n', note[0]); const top = el('div', 'who'), i = el('img'), b = el('button', 'fly', 'Fly to ' + o.line); i.alt = 'James Page'; i.width = i.height = 64; i.onerror = () => i.remove(); i.src = FACE; top.append(i, el('p', '', 'James Page')); top.lastChild.append(el('span', '', 'Engel & V\u00f6lkers Bend')); N.prepend(top); N.append(el('p', 's', note[1]), ...(note[2] ? [el('p', 's', note[2])] : []), b); b.type = 'button';
  let on = false; b.addEventListener('click', () => { on = true; N.close(); fly(o); }); N.addEventListener('close', () => { if (!on) bye(); }); N.showModal(); b.focus({ preventScroll: true });
}
let M;
function maker() {
  if (!M) {
    M = shell('mh-m', 'Make a link to a house'); const f = el('form'), i = el('input'), l = el('label', '', 'Their address'), ul = el('ul', 'l'), e = el('p', 'e'), out = el('div', 'out'); i.id = 'mhL'; l.htmlFor = 'mhL'; i.type = 'text'; i.autocomplete = 'off'; i.maxLength = 120; i.placeholder = 'House number and street'; e.setAttribute('role', 'status'); f.append(l, i, ul, e); M.append(el('p', 's', 'Whoever opens the link sees a short note from James, then the map flies to their house.'), f, out); f.addEventListener('submit', (x) => x.preventDefault());
    let me = 0, t = 0; const pick = (o) => {
      ul.textContent = ''; i.value = o.line + (o.town ? ', ' + o.town : ''); out.textContent = ''; const url = (k) => location.origin + '/#my-house=' + slug(o) + (k ? '~' + k : '');
      [['', 'A homeowner'], ['relist', 'Their listing expired or was canceled']].forEach(([k, x]) => { const d = el('div', 'one'), c = el('button', 'cp', 'Copy the link'), s = el('a', 'tx', 'See it first'); c.type = 'button'; s.href = url(k); s.target = '_blank'; s.rel = 'noopener'; c.addEventListener('click', async () => { try { await navigator.clipboard.writeText(url(k)); c.textContent = 'Copied'; } catch (q) { const w = el('input'); w.value = url(k); w.readOnly = true; w.setAttribute('aria-label', 'The link'); if (!$('input', d)) d.append(w); $('input', d).select(); c.textContent = 'Copy it from below'; } setTimeout(() => { c.textContent = 'Copy the link'; }, 2600); }); d.append(el('h3', '', x), el('p', 'q', NOTE[k].join(' ')), c, s); out.append(d); });
    };
    i.addEventListener('input', () => { clearTimeout(t); out.textContent = ''; e.textContent = ''; const v = i.value, id = ++me; t = setTimeout(async () => { const m = /^\s*(\d{1,6})\s+(\S.*)$/.exec(v); ul.textContent = ''; if (!m) return; let r; try { r = match(await list(+m[1]), v); } catch (x) { if (id === me) e.textContent = 'The address list isn\u2019t answering. Please try again in a moment.'; return; } if (id !== me) return; if (!r.length) { e.textContent = 'That one isn\u2019t on the state\u2019s address list.'; return; } r.slice(0, 5).forEach((o) => { const li = el('li'), k = el('button', '', o.line); k.type = 'button'; k.append(el('span', '', o.town ? o.town + ', Oregon' : 'Oregon')); k.addEventListener('click', () => pick(o)); li.append(k); ul.append(li); }); }, 180); });
    M.addEventListener('close', () => { if (location.hash === '#house-link') history.replaceState(history.state, '', location.pathname + location.search); });
  }
  if (!M.open) M.showModal(); $('#mhL', M).focus();
}

/* ---------- coming and going ---------- */
function bye() { run++; now = null; const s = $('.jo'); if (s) s.classList.remove('mh'); if (panel) { panel.remove(); pin.remove(); panel = pin = null; } if (self.JOH && JOH.panel) JOH.off(); if (/^#my-house\b/.test(location.hash)) history.replaceState(history.state, '', location.pathname + location.search); /* closed without flying: back to where they were on the page */ if (was >= 0) scrollTo({ top: was, behavior: 'instant' }); was = -1; }
const start = () => { if (location.hash === '#house-link') { maker(); return; } if (/^#my-house\b/.test(location.hash)) { const one = /^#my-house=(.+)$/.exec(location.hash); /* a flight that was left open further up doesn't stand in the way of a new one */ dispatchEvent(new Event('jp:stop')); if (now) bye(); was = scrollY; if (one) { let v = one[1]; try { v = decodeURIComponent(v); } catch (e) { /* as it is */ } sent(v); } else askFor(); if (self.JOH && !JOH.flat()) JOH.map(); else until(() => self.JOH, 15000).then((j) => { if (j && !JOH.flat()) JOH.map(); }); } };
addEventListener('hashchange', start); start();
/* day.js uses the same address list and dialog */
export { list, match, find, slug, shell, bye };
