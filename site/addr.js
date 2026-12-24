/* Addresses the way they're written on the street sign. Lofty's MLS feed leaves out NW, NE, SW and SE and shouts the street type ("3610 Badger AVE").
   The direction comes from the State of Oregon's address points. It is only added when the house number, the street name and the ZIP code all match
   and every match agrees; where both sides of town have the same address, the home's own spot on the map decides. No match: the words stay, only the capitals change. */
const PT = 'https://services8.arcgis.com/8PAo5HGmvRMlF2eU/arcgis/rest/services/Oregon_Address_Points/FeatureServer/0/query?returnGeometry=true&outSR=4326&f=json&resultRecordCount=2000&outFields=ADDRESS_FULL,Add_Number,Post_Code&where=';
const LONG = { st: 'street', ave: 'avenue', av: 'avenue', rd: 'road', dr: 'drive', ln: 'lane', ct: 'court', cir: 'circle', pl: 'place', blvd: 'boulevard', hwy: 'highway', trl: 'trail', ter: 'terrace', pkwy: 'parkway', lp: 'loop', mt: 'mount' };
const DIR = { northwest: 'NW', northeast: 'NE', southwest: 'SW', southeast: 'SE', north: 'N', south: 'S', east: 'E', west: 'W', nw: 'NW', ne: 'NE', sw: 'SW', se: 'SE', n: 'N', s: 'S', e: 'E', w: 'W' };
const TYPE = 'AVE|AV|DR|LOOP|LP|ST|RD|CT|LN|PL|WAY|BLVD|CIR|HWY|TRL|TRAIL|PKWY|TER|PT|RDG|VW|SQ|RUN|XING|PATH|ALY|CV|HTS|GLN|PASS|ROW|CRST|BND|LNDG|MDW|MDWS|HOLW|SPUR|PLZ|TRCE';
/* "3610 Badger AVE, Redmond, OR 97756" or just the street line of it */
export const LINE = new RegExp('^(\\s*)(\\d+)( [^,\\n]*?)[ \\u00a0](' + TYPE + ')\\b((?: ?#[^,\\n]*)?)((?:, [^,\\n]+, OR(?: (\\d{5}))?)?)(\\s*)$');
const words = (s) => s.toLowerCase().replace(/['\u2019.]/g, '').split(/[^a-z0-9]+/).filter(Boolean).map((w) => LONG[w] || w);
const nice = (w) => w[0] + w.slice(1).toLowerCase();
const store = (() => { try { return JSON.parse(localStorage.getItem('jpAddr') || '{}'); } catch (e) { return {}; } })();
let saving = 0; const save = () => { clearTimeout(saving); saving = setTimeout(() => { try { const k = Object.keys(store); if (k.length > 1500) k.slice(0, 700).forEach((x) => delete store[x]); localStorage.setItem('jpAddr', JSON.stringify(store)); } catch (e) { /* private window */ } }, 800); };
const points = {}, asked = {};
async function load(nums) {
  const need = nums.filter((n) => !asked[n]);
  for (let i = 0; i < need.length; i += 24) {
    const some = need.slice(i, i + 24), c = new AbortController(), t = setTimeout(() => c.abort(), 9000);
    const go = fetch(PT + encodeURIComponent('Add_Number IN (' + some.join(',') + ") AND County IN ('Deschutes County','Crook County','Jefferson County')"), { signal: c.signal }).then((r) => r.json()).then((j) => { if (!j.features || j.exceededTransferLimit) throw 0; some.forEach((n) => { points[n] = []; }); j.features.forEach((f) => { const a = f.attributes; (points[a.Add_Number] = points[a.Add_Number] || []).push({ t: a.ADDRESS_FULL || '', z: a.Post_Code ? String(a.Post_Code) : '', g: f.geometry }); }); }).catch(() => { some.forEach((n) => { delete asked[n]; }); }).finally(() => clearTimeout(t));
    some.forEach((n) => { asked[n] = go; });
  }
  await Promise.all(nums.map((n) => asked[n]));
}
/* the direction for one street line: 'SW', '' for a street that has none, null when nobody can say */
function side(num, street, zip, at) {
  const all = points[num]; if (!all) return undefined; const want = words(street).join(' ');
  const hit = all.map((p) => { const a = words(p.t).slice(1); let d = ''; if (DIR[a[0]] && a.length > 2) d = DIR[a.shift()]; const s = a.join(' '); return { d, p, ok: s === want || s.startsWith(want + ' ') }; }).filter((h) => h.ok && (h.p.z ? h.p.z === zip : true));
  const sure = hit.filter((h) => h.p.z), use = sure.length ? sure : hit, ds = [...new Set(use.map((h) => h.d))];
  if (ds.length === 1) return ds[0]; if (!ds.length) return null; if (!at) return null;
  const far = (g) => g ? Math.hypot((g.x - at.x) * 80000, (g.y - at.y) * 111000) : 1e9, best = use.slice().sort((a, b) => far(a.p.g) - far(b.p.g))[0]; return far(best.p.g) < 150 ? best.d : null;
}
/* the capitals right away; the direction once it is known */
const put = (m, d) => { const s = m[3].trim(), has = DIR[s.split(' ')[0].toLowerCase()] && s.includes(' '); return m[1] + m[2] + ' ' + (d && !has ? d + ' ' : '') + s + '\u00a0' + nice(m[4]) + m[5].replace(/#(?:UNIT|APT|STE|LOT) ?#?/i, '#') + m[6] + m[8]; };
/* items: [{ text, zip, at }] in, the same list with .now (at once) and a promise of the final words */
export function tidy(items) {
  const jobs = items.map((i) => { const m = LINE.exec(i.text); if (!m) return { ...i, m: null }; const zip = m[7] || i.zip || '', key = m[2] + ' ' + words(m[3] + ' ' + m[4]).join(' ') + ' ' + zip; return { ...i, m, zip, key, now: put(m, store[key] || '') }; });
  const ask = jobs.filter((j) => j.m && j.zip && !(j.key in store));
  const done = ask.length ? load([...new Set(ask.map((j) => +j.m[2]))]).then(() => { ask.forEach((j) => { const d = side(+j.m[2], j.m[3] + ' ' + j.m[4], j.zip, j.at); if (typeof d === 'string') { store[j.key] = d; save(); } j.end = put(j.m, d || ''); }); return jobs; }) : Promise.resolve(jobs);
  return { jobs, done };
}
