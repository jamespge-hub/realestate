/* test page only: stands in for jp.js, which is already running on the page and may only run once */
const BASE = new URL('..', import.meta.url).href, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const spare = (u) => u.replace('cdn.jsdelivr.net/gh/jamespge-hub/realestate@', 'raw.githubusercontent.com/jamespge-hub/realestate/'), bring = (f) => import(BASE + f), bar = () => dispatchEvent(new Event('scroll')), scan = bar;
export { $, $$, calm, BASE, scan, bar, bring, spare };
