/* jamespagerealtor.com: the parts of the shared look that need a script. Loaded by Lofty > Settings > Tools > Custom Style & Script > Script. */
if (self.JPON) await new Promise(() => {}); self.JPON = 1;
const BASE = self.JPB || new URL('.', import.meta.url).href, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
/* the files a page is sure to need are asked for together, right away, instead of one after the other as each one mentions the next */
if (BASE.startsWith('http') && !import.meta.url.startsWith('blob:')) {
  const at = location.pathname.replace(/\/+$/, '') || '/', info = !/^\/($|listing|listing-detail|sold-listing|property-listings|neighborhood|agents|meeting|site(\/|$)|blog)/.test(at), dir = new URL('.', import.meta.url).href;
  ['pages.js', 'live.js', 'addr.js', 'ask.js', ...(info ? ['tidy.js'] : [])].forEach((f) => { const l = document.createElement('link'); l.rel = 'modulepreload'; l.href = dir + f; document.head.append(l); });
  if (info) self.JPDATA = Object.fromEntries(['market', 'lights', 'facts', 'rates'].map((f) => [f + '.json', fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/' + f + '.json', { cache: 'no-cache' }).then((r) => { if (!r.ok) throw r.status; return r.json(); }).catch(() => null)]));
}
/* a second source: if the delivery service turns a visitor away, the same file comes straight from GitHub */
const spare = (u) => u.replace('cdn.jsdelivr.net/gh/jamespge-hub/realestate@', 'raw.githubusercontent.com/jamespge-hub/realestate/').replace('jp%2Ecss', 'jp.css');
const bring = (f) => import(BASE + f).catch(async () => { const r = await fetch(spare(BASE + f)); if (!r.ok) throw r.status; return import(URL.createObjectURL(new Blob([(await r.text()).replace("'./jp.js'", JSON.stringify(import.meta.url))], { type: 'text/javascript' }))); });
/* nothing below runs until the page has its styles; without them the page simply keeps Lofty's own plain look */
const dressed = () => getComputedStyle(document.documentElement).getPropertyValue('--coal').trim();
async function dress() {
  if (dressed()) return 1;
  for (const u of [BASE + 'jp%2Ecss', spare(BASE + 'jp%2Ecss')]) { try { const r = await fetch(u); if (!r.ok) continue; const s = document.createElement('style'), at = $$('style').find((x) => x.textContent.includes('jp%2Ecss')); s.textContent = await r.text(); if (at) at.before(s); else document.head.prepend(s); if (dressed()) return 1; } catch (e) { /* on to the next one */ } }
  return 0;
}
if (!(await dress())) await new Promise(() => {});
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement, path = location.pathname.replace(/\/+$/, '') || '/';
const DATA = /*RIDGES*/{"madras":{"w":[428,438,450,452,463,464,468,456,453,460,456,452,447,443,427,411,416,433,439,448,443,438,432,432,431,428,430,432,428,428,434,434,428,419,408,388,355,352,376,398,418,437,424,422,430,429,435,440,443,444,443,444,449,436,417,417,434,452,455,455,458],"t":[431,429,428,428,425,420,418,411,413,420,423,425,429,428,426,426,424,421,421,421,421,420,419,420,421,423,421,419,419,421,423,423,422,421,417,415,412,408,401,392,384,386,394,401,407,413,417,425,419,417,416,419,421,420,421,423,425,425,426,427,427]},"prineville":{"w":[473,476,473,463,468,470,475,468,466,472,468,462,456,462,460,448,448,423,422,438,448,450,452,443,433,433,418,419,424,404,404,436,433,408,411,408,428,445,451,455,462,460,459,448,454,457,458,470,461,444,444,465,478,479,476,477,462,458,476,479,475],"t":[436,435,432,434,436,436,431,429,430,426,417,416,420,426,429,429,429,429,430,427,426,422,422,418,415,415,423,418,411,408,410,420,425,425,419,410,411,409,409,418,425,427,429,431,432,435,435,435,434,434,428,428,433,435,433,435,438,441,436,433,429]},"redmond":{"w":[477,474,468,464,457,457,466,463,448,447,438,413,412,428,448,452,450,452,442,439,428,431,412,407,421,431,410,388,387,418,434,427,402,392,391,391,416,437,443,452,455,462,466,466,462,456,445,454,467,457,462,472,478,463,450,439,454,470,484,485,483],"t":[417,411,411,417,425,428,430,430,429,431,430,427,425,425,420,419,422,417,411,409,411,420,421,417,411,403,400,400,413,420,422,422,418,412,403,403,405,401,403,411,420,425,425,429,430,431,433,435,437,437,437,435,437,435,431,427,430,435,439,434,433]},"sisters":{"w":[408,395,387,382,392,377,354,351,363,377,368,365,362,361,359,349,338,329,325,350,365,369,376,388,374,361,327,300,288,288,320,351,373,362,345,320,288,287,277,282,302,334,366,366,372,386,393,396,399,403,413,418,412,410,421,409,395,378,362,366,387],"t":[389,390,388,387,387,387,383,382,377,373,373,371,379,386,389,390,393,394,400,402,397,394,391,383,371,362,359,354,353,359,372,381,387,394,393,388,383,378,370,359,353,355,352,348,351,357,364,375,385,393,390,390,394,399,401,403,404,405,405,407,407]},"bend":{"w":[496,499,489,487,497,484,488,493,492,481,484,482,481,482,488,477,469,476,466,448,422,422,440,458,456,469,474,474,477,477,481,472,466,460,448,438,423,421,418,396,395,428,452,455,446,412,405,422,404,404,433,456,467,474,479,483,492,496,498,497,500],"t":[447,444,444,444,446,447,445,441,438,439,441,439,435,429,419,416,416,423,431,434,432,432,439,439,441,441,443,442,442,442,444,443,439,437,438,434,429,428,425,417,417,416,419,413,405,404,407,420,427,431,432,433,429,419,409,408,416,417,410,408,411]},"sunriver":{"w":[470,473,480,487,492,492,479,479,477,479,482,477,470,460,454,451,460,465,472,476,476,475,468,464,453,442,433,440,427,402,375,370,383,409,424,444,452,448,434,417,417,398,367,358,365,389,383,374,375,394,376,376,419,421,425,436,442,442,456,458,453],"t":[437,434,433,431,429,434,437,437,439,441,441,444,441,441,437,437,437,435,431,427,424,422,422,425,421,416,407,398,392,392,397,405,411,416,421,427,431,429,428,426,422,417,413,413,410,403,393,387,387,392,407,399,399,398,394,395,403,404,396,395,401]},"lapine":{"w":[493,479,480,488,488,485,488,485,484,482,484,476,472,477,486,486,481,472,472,470,466,469,456,456,449,455,442,427,395,388,397,406,402,411,409,419,426,432,435,438,442,447,439,455,463,464,466,467,468,469,482,489,490,492,504,507,506,503,505,513,522],"t":[443,440,440,442,443,447,448,446,444,443,439,440,441,439,437,437,439,435,432,432,429,429,433,430,426,420,415,405,400,400,405,411,407,407,419,411,411,412,418,418,421,421,422,423,424,425,427,428,429,425,432,435,436,436,436,437,437,438,439,439,439]},"dusk":{"w":[496,499,489,487,497,484,488,493,492,481,484,482,481,482,488,477,469,476,466,448,422,422,440,458,456,469,474,474,477,477,481,472,466,460,448,438,423,421,418,396,395,428,452,455,446,412,405,422,404,404,433,456,467,474,479,483,492,496,498,497,500],"t":[447,444,444,444,446,447,445,441,438,439,441,439,435,429,419,416,416,423,431,434,432,432,439,439,441,441,443,442,442,442,444,443,439,437,438,434,429,428,425,417,417,416,419,413,405,404,407,420,427,431,432,433,429,419,409,408,416,417,410,408,411]},"arrive":{"w":[587,584,578,577,575,576,576,572,572,572,565,560,572,577,578,575,573,572,568,565,562,561,557,556,552,554,555,558,558,562,566,567,563,560,561,562,563,563,563,563,563,562,563,563,563,562,561,559,558,558,559,559,560,559,561,562,563,562,563,562,560],"t":[481,483,487,488,489,489,490,487,487,487,487,485,485,483,483,482,481,480,479,479,477,477,478,478,479,479,480,480,481,483,484,485,484,483,481,481,481,481,482,483,483,483,483,483,482,482,482,482,482,482,482,482,482,482,482,481,481,479,479,479,481]},"lights":{"w":[568,575,587,588,588,588,592,593,595,600,602,604,607,609,610,610,611,610,610,610,610,610,610,610,611,606,602,603,610,612,612,611,610,610,610,610,608,606,603,603,606,605,602,602,602,603,602,602,598,597,594,594,592,592,598,597,593,595,598,598,600],"t":[501,502,503,504,504,504,504,504,505,504,504,504,504,504,504,504,504,504,504,504,504,505,503,501,500,501,503,504,505,505,505,504,505,505,504,505,505,504,504,503,503,502,501,501,501,501,505,501,501,501,500,501,501,501,501,500,500,500,499,498,498]},"crest":{"w":[579,579,563,552,558,561,558,548,542,530,524,498,473,446,436,454,432,410,379,354,349,348,372,420,456,473,497,503,508,512,502,474,439,407,379,382,416,421,431,412,388,380,388,425,471,498,500,516,532,534,533,531,532,548,537,538,537,535,530,530,545],"t":[459,450,443,435,427,423,429,431,423,418,411,402,391,385,384,381,382,391,405,417,428,437,441,448,455,454,455,459,459,458,455,449,439,429,419,409,397,396,401,412,416,416,422,419,415,405,400,397,397,406,417,431,445,451,453,454,459,466,469,471,469]},"canyon":{"w":[450,448,445,445,448,450,454,465,472,473,478,477,481,482,486,488,491,492,492,488,485,485,481,477,472,468,464,464,465,462,460,458,452,452,448,436,428,412,418,433,430,422,422,409,403,416,425,428,412,388,381,399,424,411,382,379,383,408,426,433,442],"t":[442,443,444,444,444,447,447,448,449,449,449,449,449,447,448,446,446,444,443,442,440,439,438,436,436,437,436,437,435,435,434,433,433,430,430,431,429,426,423,421,417,412,412,420,423,421,420,418,417,416,412,409,407,413,417,419,422,419,415,405,401]}}/*END*/;

/* which view and which word each page opens with. The land stands in front of the foot of the word, so no g, j, p, q or y: "Payment" read as "Pavment" */
const PAGE = {
  '/living-in-bend-oregon': 'bend|Bend', '/living-in-redmond-oregon': 'redmond|Redmond', '/living-in-sisters-oregon': 'sisters|Sisters', '/living-in-sunriver-oregon': 'sunriver|Sunriver', '/living-in-la-pine-oregon': 'lapine|La Pine', '/living-in-prineville-oregon': 'prineville|Prineville', '/living-in-madras-oregon': 'madras|Madras', '/living-in-tumalo-oregon': 'redmond|Tumalo',
  '/bend-neighborhoods': 'bend|Bend', '/summit-west-bend-oregon': 'bend|Summit West', '/old-farm-district-bend-oregon': 'bend|Old Farm', '/redmond-oregon-home-value': 'redmond|Worth',
  '/sell': 'dusk|Sell', '/evaluation': 'dusk|Worth', '/selling-options': 'dusk|Choices', '/buying-and-selling-at-the-same-time': 'dusk|Both', '/selling-an-inherited-home-oregon': 'dusk|Inherited', '/relaunch-expired-listing': 'dusk|Relaunch', '/relaunch-plan': 'dusk|Relaunch', '/pricing-plan': 'dusk|Price',
  '/relocate': 'arrive|Relocate', '/moving-to-central-oregon': 'arrive|Move here', '/moving-away': 'arrive|Next home', '/buying-from-out-of-state': 'arrive|From afar', '/flights-out-of-redmond-airport': 'arrive|RDM', '/move-plan': 'arrive|Move here', '/central-oregon-move-date-planner': 'arrive|Move date',
  '/tools': 'lights|Tools', '/compare-towns': 'canyon|Cities', '/seller-net-proceeds-calculator': 'dusk|Proceeds', '/cash-to-close-calculator': 'canyon|Cash', '/check-an-address-central-oregon': 'lights|Address', '/central-oregon-utilities-by-town': 'lights|Power on', '/central-oregon-market-snapshot': 'lights|Market', '/central-oregon-home-sales': 'lights|Sold', '/market-report': 'lights|Market',
  '/first-time-home-buyers-bend': 'canyon|First home', '/buying-acreage-central-oregon': 'canyon|Acres', '/wells-and-septic-central-oregon': 'canyon|Water', '/wildfire-and-home-insurance-central-oregon': 'sisters|Wildfire', '/central-oregon-real-estate-investing': 'canyon|Invest', '/buying-a-vacation-rental-in-bend-oregon': 'sunriver|Rentals',
  '/site/privacy-terms': 'crest|Terms', '/site/dsar': 'crest|Your data', '/accessibility': 'crest|Access', '/sitemap': 'lights|All links', '/mortgage-calculator': 'canyon|Estimate', '/mortgage-lender': 'canyon|Loans', '/snapshot': 'lights|Market', '/agents': 'crest|Hello', '/property-listings/sitemap': 'lights|Homes',
  '/about': 'crest|Hello', '/reviews': 'sunriver|Reviews', '/contact': 'crest|Call me', '/frequently-asked-questions': 'crest|Questions', '/blog': 'crest|Articles'
};
const TOWNS = [['La Pine', 'lapine'], ['Sunriver', 'sunriver'], ['Prineville', 'prineville'], ['Madras', 'madras'], ['Sisters', 'sisters'], ['Redmond', 'redmond'], ['Bend', 'bend']];
function choose() {
  if (PAGE[path]) return PAGE[path].split('|');
  if (/^\/agents\//.test(path)) return ['crest', 'Hello'];
  const h = ($('h1') || {}).textContent || document.title, t = TOWNS.find((t) => h.includes(t[0]) || path.endsWith('/' + t[0].toLowerCase().replace(' ', '-')));
  if (/^\/neighborhood\//.test(path) && t) return [t[1], t[0]];
  if (/^\/blog\//.test(path)) return [t ? t[1] : 'crest', t ? t[0] : 'Articles'];
  return [t ? t[1] : 'crest', ''];
}

/* Lofty's agent list has one agent on it, and About says it all better */
if (path === '/agents' && self === top) location.replace('/about');
/* Lofty's own snapshot page asks for a search it doesn't show on a phone. Without a search in the address, the page with the numbers opens instead */
if (path === '/snapshot' && !location.search && self === top) location.replace('/central-oregon-market-snapshot');
/* the blog opens on its articles: a shorter top, set before the view is drawn so nothing jumps */
if (path === '/blog') { const s = document.createElement('style'); s.textContent = '#app#app .md-banner.standard .banner{min-height:min(48svh,430px)!important}#app#app .md-banner.standard .title-container{padding-top:clamp(190px,28svh,250px)!important;padding-bottom:26px!important}#app#app .md-blog-list{padding-top:clamp(26px,3.4vw,56px)!important}'; document.head.append(s); }

/* the view: sky, then the word, then the ground in front of it. It sits behind the page and is as tall as the page top. */
const pen = document.createElement('canvas').getContext('2d');
const turned = {};
let view, sky, now = {}, ro, via = (u) => u;
function look(name, w, h, as) { const k = as || (w / h < .8 ? 't' : 'w'), d = DATA[name]; return d && { k, r: d[k], iw: k === 't' ? 900 : 2400, ih: k === 't' ? 1500 : 1200, u: BASE + 'sc/' + name + '-' + k + '-' }; }
/* the first instant of each page top: the same picture, 28 dots wide, so a page never opens on an empty sky */
const PRE = {"arrive-t":"UklGRm4AAABXRUJQVlA4IGIAAACwAwCdASoQABoAPu1qrU8ppiQiMAgBMB2JQBOmUDX/wXgmUrUngAD+95XdcNnGPNzW+pbJUpfZpn10ZVXMGb7xD8Y2T3GyUjz1biGwZN1zcYTXUyXKgpLa0NDQVoIECYrYAA==","arrive-w":"UklGRmAAAABXRUJQVlA4IFQAAACwAwCdASocAA4APu1Ct1apoqakGAEwHYliALsAaFcaZlIrw1TxyAD+8YQL2uj9+EW46tbULUjkSLdCopjgJIIE6fevsqZm9IGSKUzhoSJRr9lIIAA=","bend-t":"UklGRmwAAABXRUJQVlA4IGAAAACwAwCdASoQABoAPu1iqU2ppaOiMAgBMB2JQBOmUAFI05W0EYDYAAD+/QBHxnGOxIjLiUZSoqoyr6LcjibF/zpJgweaEBH4DtK0tZLd3rTklvX1yInk0s4UZYn0/S8AAAA=","bend-w":"UklGRmYAAABXRUJQVlA4IFoAAADwAwCdASocAA4APu1kq04ppaQiMAgBMB2JYwCdACHfwMGkFCeGrb1gAP7ugCs24WvWDg6Y/R8dggQBLqvU65fQuyyimA/+mbjmj16jtQJDypr5DFqW0B1AAAA=","canyon-t":"UklGRnIAAABXRUJQVlA4IGYAAADQAwCdASoQABoAPu1iqk2ppaQiMAgBMB2JQBOgBDrQOTZfin5+yAAA/rjKTQd+9ELhobcSNS/yrSpBTEK9YOvP5GD2ClEFl8qRcBZCmr0O3Il4k6dEZ1AOnofJ06ZgEMH07EZeAAA=","canyon-w":"UklGRnoAAABXRUJQVlA4IG4AAACwAwCdASocAA4APu1kqk2ppaQiMAgBMB2JYwCdABP7pQNKFwyLAAD+ojb8kol191pLNWzZLHen7wf/ZLajgaq6G+t7ZmhaZR+6RbYq4NSP+7Q4aZ/JDYsGTiwCCZ3FXXAbdihbcLl/4DNIWAAAAA==","crest-t":"UklGRmAAAABXRUJQVlA4IFQAAABwAwCdASoQABoAPu1iqU2ppaQiMAgBMB2JQBOgBDrkFv5FEggA/ri33AwmZmQG2964gx6K52rXlcbIbZKPabFP80mQb9Fe6UflH+ejg/+ZfOsAAAA=","crest-w":"UklGRmIAAABXRUJQVlA4IFYAAABwAwCdASocAA4APu1kqk4ppaQiMAgBMB2JQBOgA2a47IkTKAAA/UJWXqSifNb37RVUNhYTvxV6a/X8I82aqHVa3L81wmm8QH9k0VBASRqZ1VF+Y8AAAA==","dusk-t":"UklGRl4AAABXRUJQVlA4IFIAAACQAwCdASoQABoAPu1krU6ppaSiMAgBMB2JZACdACHWo3MPEJ/gAP6crn5IYYqxrIlxhsQJm4/3sH5hvKq4A5AI5zK3b/xl5p2BM/z818VqUwAA","dusk-w":"UklGRnwAAABXRUJQVlA4IHAAAAAwBACdASocAA4APu1iqU2ppaOiMAgBMB2JQBOiP/wHkIreBNXrvkO+etAA/UM1Ztv+VStCZUWQRdQGqGUTT4JTxjH2Sr1P1emZiSRw6SYUuDYL2R89hhylEyybXOYT3PMNDgJ+FOAsMzPcJpjtWZIA","lapine-t":"UklGRlAAAABXRUJQVlA4IEQAAABQAwCdASoQABoAPu1mqk2ppaQiMAgBMB2JZQCdACz9hhYQAAD+7wbfVlpu2IE00Ns++RDly0aa6dLFS+itCkotdgAAAA==","lapine-w":"UklGRlgAAABXRUJQVlA4IEwAAABwAwCdASocAA4APu1kqk4ppaQiMAgBMB2JZQCsAC0HvSUs5gAA/u7jdYigLXqWet58MHYwoexSYiheVYXOQkoLMzKY+kNkZKXUAAAA","lights-t":"UklGRlwAAABXRUJQVlA4IFAAAACQAwCdASoQABoAPu1kqk2ppaQiMAgBMB2JQBOmUI7gBuzFFWBAAP7sMZ5+QFTAuaIJzKxk9Pd44lWVgDzqG4vloVp8pQoBmVAg54h6PsSwAA==","lights-w":"UklGRl4AAABXRUJQVlA4IFIAAACQAwCdASocAA4APu1iqk2ppaQiMAgBMB2JQBOgBDh6k9gY0ex0AP7jGIwFrOIJcqjwpA5fBlqJjJwUr3iYGzi40v5E2H67COGdxQzpIWI9l2AA","madras-t":"UklGRloAAABXRUJQVlA4IE4AAADwAwCdASoQABoAPu1kqU2ppaQiMAgBMB2JYwCdACHfvXaZdYY5ugAAAP7wvymUg/LuU6ECtc/Oy1bWmUo4M6PxwjeqavpDygAwjJA1AAA=","madras-w":"UklGRloAAABXRUJQVlA4IE4AAABwAwCdASocAA4APu1mq04ppaQiMAgBMB2JYwCdAC0HryA1xsAA/u3lfetWiyxAqJpiuzF99beRN2G+8asrDFdQjuD2npYyOk4nAKkS4AA=","prineville-t":"UklGRl4AAABXRUJQVlA4IFIAAACQAwCdASoQABoAPu1kq04ppaQiMAgBMB2JQBdgDSvjWPXlROEAAP79AEfF+/ongSXxx8Z1687/z3IIjWdtlaK9ZxQ7SNUZkXuPXHcG8XtA20gA","prineville-w":"UklGRmQAAABXRUJQVlA4IFgAAADwAwCdASocAA4APu1mq04ppaQiMAgBMB2JYwC7ACHXY1+uXaci1ZPgAP7ugIW+kW4D6Rf3hXkZ+yd6So7x/2tKl/D9ItKDcuVECD1PyqHFKz/QMiXNpAAA","redmond-t":"UklGRmgAAABXRUJQVlA4IFwAAADwAwCdASoQABoAPu1krU2ppaSiMAgBMB2JQBOmUAFI05AEMEAR2TIAAP79AEfF+mrTkVM64aMtfiDJ014IshIWqaPoLdF6kS1UiSSBxEp8TdYV99WHCieiYIAAAA==","redmond-w":"UklGRmIAAABXRUJQVlA4IFYAAADwAwCdASocAA4APu1iqk2ppaQiMAgBMB2JYwCdACHfv+PqBmVSB9AAAP7ugCoAtQA3+7Q6yLpMaVFFHMY5DHMxmR43ByvuSXxWFQSFX4Jwh67ACxgAAA==","sisters-t":"UklGRlwAAABXRUJQVlA4IFAAAADwAwCdASoQABoAPu1kqU2ppaOiMAgBMB2JZQCw7CHfrE+ileMANbSgAP7wv0uM8OnoNZQn34l++9DQ0h7+RD8GVGo0wDdfnZ3HCWpJCcAAAA==","sisters-w":"UklGRlwAAABXRUJQVlA4IFAAAACwAwCdASocAA4APu1iqk2ppaQiMAgBMB2JZQCdACHXT5K33DWLgAD+7n78WUxeE7xx9w8G8MijNAybsN9NFSBXNvRWhngE28hLqdgJ27jgAA==","sunriver-t":"UklGRlwAAABXRUJQVlA4IFAAAAAQAwCdASoQABoAPu1mq04ppaQiMAgBMB2JZT0nGxAHEQAA/u81/rRYTrOftfRDlOp6Be/f8iHpU+Sd/t15L37Dh0hWSRNmNxIa8bA9/VgAAA==","sunriver-w":"UklGRlYAAABXRUJQVlA4IEoAAAAwAwCdASocAA4APu1kqk4ppaQiMAgBMB2JYwAAetFtgo4AAP7vXtN7pwOCBO2DLlLX0HzsEBvTgw4nvQAb+0p+DGZU9vyC31IAAA=="};
const load = (u) => { const i = new Image(), v = spare(u); i.src = u; return i.decode().then(() => u, () => { if (v === u) return ''; i.src = v; return i.decode().then(() => v, () => ''); }); };
const box = (h) => (h.matches('.md-banner.layout6,.md-content.layout6') ? $('.site-title', h) : h.matches('.md-agent-contact') ? $('.top-container', h) : h) || h;
function fit() { if (!view || !now.host || !now.host.isConnected) return; const h = box(now.host).getBoundingClientRect().bottom + scrollY; if (h > 80 && Math.abs(h - (now.h || 0)) > .3) { now.h = h; view.style.height = h.toFixed(2) + 'px'; } place(); }
function watch(host) { if (ro) ro.disconnect(); now.host = host; ro = new ResizeObserver(() => { fit(); bar(); }); ro.observe(box(host)); fit(); }
async function scene(host, name, word) {
  if (!host || !DATA[name] || view) return;
  view = document.createElement('div'); view.className = 'jp-view'; view.setAttribute('aria-hidden', 'true');
  view.innerHTML = '<div class="jp-pre"></div><div class="jp-sky"><i></i><i></i><b class="jp-word"></b><div class="jp-land"><i></i><i></i></div></div>'; sky = view.lastChild;
  const W = $('.jp-word', sky); [...word].forEach((c, i) => { const s = document.createElement('span'); s.textContent = c; s.style.setProperty('--i', i); W.append(s); });
  now = { name, word }; document.body.prepend(view); watch(host); root.classList.add('jp-on');
  /* everything is asked for at once, and the word rises with the first picture instead of after the second */
  const L0 = look(name, sky.clientWidth, sky.clientHeight); if (!L0) return;
  if (PRE[name + '-' + L0.k]) { view.firstChild.style.backgroundImage = 'url(data:image/webp;base64,' + PRE[name + '-' + L0.k] + ')'; view.classList.add('pre'); }
  const type = Promise.race([document.fonts.load('600 80px JPC').catch(() => 0), new Promise((r) => setTimeout(r, 1500))]);
  const save = navigator.connection && navigator.connection.saveData, second = save ? 0 : load(L0.u + 'b.avif');
  const ok = await Promise.all([load(L0.u + 'a.avif'), load(L0.u + 'm.webp')]); await type; const L = place(); if (!L || !ok[0]) return;
  if (ok.some((u) => u.includes('raw.github'))) { via = spare; now.u = 0; place(); }
  requestAnimationFrame(() => requestAnimationFrame(() => sky.classList.add('on')));
  if (save) { sky.style.setProperty('--b', 'none'); return; }
  await second; requestAnimationFrame(() => requestAnimationFrame(() => sky.classList.add('up')));
}
/* where the page's own words start, so the ground is always behind them */
function words() { let t = 1e9; if (now.host) $$('h1,h2,p,a,input,.sub-title,.jp-eyebrow,.main-title,.media-title', box(now.host)).forEach((e) => { const b = e.getBoundingClientRect(); if (b.height > 4 && b.width > 4) t = Math.min(t, b.top + scrollY); }); return t; }
/* size the word for this window and stand it just behind the ridge */
function place() {
  if (!sky || !sky.isConnected) return;
  const w = sky.clientWidth, h = sky.clientHeight; let L = look(now.name, w, h); if (!L || !w || !h) return;
  /* a phone turned on its side needs the other picture: the one on screen stays until that one has arrived */
  if (now.u && now.u !== L.u && sky.classList.contains('on') && !turned[L.u]) { const u = L.u; if (turned[u] === undefined) { turned[u] = 0; Promise.all(['a.avif', 'm.webp', 'b.avif'].map((f) => load(u + f))).then((r) => { if (r[0]) { turned[u] = 1; place(); } else delete turned[u]; }); } L = look(now.name, w, h, now.k); }
  now.k = L.k;
  if (now.u !== L.u) { now.u = L.u; for (const k of ['a', 'b']) sky.style.setProperty('--' + k, 'url(' + via(L.u + k + '.avif') + ')'); sky.style.setProperty('--m', 'url(' + via(L.u + 'm.webp') + ')'); }
  const s = Math.max(w / L.iw, h / L.ih), low = Math.max(...L.r) / 1000 * L.ih * s, lift = Math.max(0, Math.min(h * .34, low + 30 - words()));
  sky.style.setProperty('--lift', -lift.toFixed(1) + 'px'); sky.style.setProperty('--g', Math.round((low - lift) / h * 100 - 4) + '%');
  const W = $('.jp-word', sky); if (!now.word) return L;
  pen.font = '600 100px JPC, "Crimson Text", Georgia, serif'; const m = pen.measureText(now.word), wide = m.width / 100 - .03 * now.word.length, asc = m.fontBoundingBoxAscent / 100, des = m.fontBoundingBoxDescent / 100;
  const ox = (w - L.iw * s) / 2, tall = L.k === 't', keep = tall ? .87 : .80, hid = tall ? .36 : .46, top = (w < 1180 ? 54 : 88) + (tall ? 22 : 26), n = L.r.length - 1;
  let em = keep * w / wide, base = 0;
  for (let t = 0; t < 4; t++) { const half = wide * em / 2; let hi = 1e9, sum = 0, c = 0; for (let i = 0; i <= n; i++) { const x = ox + i / n * L.iw * s; if (Math.abs(x - w / 2) > half) continue; const y = L.r[i] / 1000 * L.ih * s - lift; hi = Math.min(hi, y); sum += y; c++; } const dip = hid * (.42 + .58 * Math.min(1, (sum / c - hi) / (em * .12))); base = path === '/mortgage-lender' ? hi + em * .05 : Math.max(hi + dip * em * .66, sum / c - em * .10); /* the foot of the L in Loans has nothing under it to be read by, so that word stands on the ridge */ em = Math.min(keep * w / wide, (base - top) / .70); }
  W.style.fontSize = em.toFixed(1) + 'px'; W.style.left = (w / 2 - wide * em / 2).toFixed(1) + 'px'; W.style.top = (base - ((1 - asc - des) / 2 + asc) * em).toFixed(1) + 'px';
  return L;
}

/* the last thing on every page: the number, in the open sky above Mt. Bachelor */
function ending() {
  const foot = $('.md-footer'); if (!foot || $('.jp-end') || document.body.matches('.listing')) return;
  const shown = (e) => e && e.getBoundingClientRect().height > 30;
  let e = $$('main .jp-dark').filter((x) => !x.closest('.jp-hero') && !x.matches('.jp-hero') && x.querySelector('a[href^="tel"]') && !x.querySelector('blockquote,table,details')).pop(), after = false;
  if (e) { let m = e.closest('.md-custom-code') || e; for (let n = m.nextElementSibling; n && n !== foot; n = n.nextElementSibling) if (shown(n)) after = true; for (let n = e.parentElement; n && n !== m; n = n.parentElement) for (let s = n.nextElementSibling; s; s = s.nextElementSibling) if (shown(s)) after = true; for (let s = e.nextElementSibling; s; s = s.nextElementSibling) if (shown(s)) after = true; }
  if (e && $('.jo,.jh')) after = false; /* the homepage's order is set in the styles, so what follows in the code isn't what follows on screen */
  const all = $$('main>*').filter((x) => x !== foot && shown(x)), last = all[all.length - 1];
  let own = '';
  if ((!e || after) && last && last.matches('.md-cta.layout15')) {
    const h = $('h2', last), t = $$('.site-subtitle p', last).filter((x) => x.textContent.trim()), b = $('.banner-button-v2 a', last);
    if (h) { own = '<h2 class="jp-h2">' + h.innerHTML + '</h2>' + t.map((x) => '<p class="jp-lead">' + x.innerHTML + '</p>').join('') + '<div class="jp-btns"><a href="tel:+15412803400">541.280.3400</a><a href="sms:+15412803400">Text me</a>' + (b && b.getAttribute('href') ? '<a href="' + b.getAttribute('href') + '">' + b.textContent.trim() + '</a>' : '') + '<a href="/compare-towns">Compare Cities</a></div>'; }
  }
  if (!e || after) {
    e = document.createElement('section'); e.className = 'jp jp-section jp-dark' + (own ? ' own' : '');
    e.innerHTML = own ? '<div class="jp-wrap">' + own + '</div>' : '<div class="jp-wrap"><h2 class="jp-h2">If you\u2019re thinking about a move, call or text me.</h2><div class="jp-btns"><a href="tel:+15412803400">541.280.3400</a><a href="sms:+15412803400">Text me</a><a href="/compare-towns">Compare Cities</a></div></div>';
    if (path === '/compare-towns') $('a[href="/compare-towns"]', e).remove();
    foot.before(e);
  }
  const tel = $$('a[href^="tel"]', e).pop(), row = tel.closest('.jp-btns,.jp-cta__btns') || tel.parentElement, wrap = $('.jp-wrap', e) || e, next = document.createElement('div');
  $$('.jp-cta__bg,.jp-cta__cap', e).forEach((x) => x.remove());
  tel.className = 'jp-num'; tel.textContent = '541.280.3400'; tel.setAttribute('aria-label', 'Call 541.280.3400');
  next.className = 'jp-next'; $$('a', row).filter((a) => a !== tel).forEach((a) => { a.className = ''; next.append(a); });
  if (!$('a[href^="sms"]', next)) { const t = document.createElement('a'); t.href = 'sms:+15412803400'; t.textContent = 'Text me'; next.prepend(t); }
  const peak = document.createElement('span'); peak.className = 'jp-peak'; peak.setAttribute('aria-hidden', 'true');
  row.remove(); wrap.after(tel, peak, next); e.classList.add('jp-end');
  new IntersectionObserver((q, o) => { if (q.some((x) => x.isIntersecting)) { o.disconnect(); load(BASE + 'img/bachelor.avif').then((u) => { if (u) peak.style.setProperty('--peak', 'url(' + u + ')'); }); } }, { rootMargin: '1200px' }).observe(e);
}

/* the header takes the ink that reads best on whatever is under it */
const KIND = [['.jp-peak', 'over'], ['.jp-view', 'over'], ['main>.md-hero', 'over'], ['[data-ground]', ''], ['.jp-dark:not(.jp-end),.jp-section:has(>.jp-faq),.md-testimonial,.md-footer,#jpt .jpt-faq,#jpf,.save-share-container,.listing .md-content.layout4,.sold-listing .jp-paper', 'dark']];
let spots = [], tick = 0;
/* a see-through header only while nothing readable has reached it: from the first words of a section on, it is solid */
const topmost = (s, r) => { let t = 1e9, m; if (r) $$(s, r).forEach((x) => { const b = x.getBoundingClientRect(); if (b.height > 4 && b.width > 4 && b.top < t) { t = b.top; m = x; } }); return m; };
const TEXT = 'h1,h2,h3,p,a,label,input,.sub-title,.jp-eyebrow';
const lead = (e) => e.matches('.jp-view') ? now.host && topmost(TEXT, box(now.host)) : e.matches('.jp-peak') ? topmost('a', $('.jp-next', e.parentElement)) : e.matches('.jh,.md-hero,.st') ? topmost(TEXT, e) : null;
const rise = (e) => { const g = $('.jp-word,.jh-word', e), b = g && g.getBoundingClientRect(); return b && b.height ? b.top + b.height * (g.matches('.jp-word') ? .1 : -.11) : 1e9; };
function scan() { spots = []; const seen = new Set(); for (const [s, k] of KIND) $$(s).forEach((e) => { if (seen.has(e)) return; seen.add(e); spots.push([e, k, lead(e)]); }); bar(); }
function bar() {
  tick = 0; const wide = innerWidth >= 1180, top = $('.md-header .header-container'), foot = top ? top.getBoundingClientRect().bottom : 0, y = document.body.matches('.listing,.listing-detail,.sold-listing') && foot > 8 ? foot + 2 : wide ? 86 : 68; let k = 'light', best = 1e9, on;
  for (const s of spots) { const [e, v] = s, b = e.getBoundingClientRect(), t = b.top + (e.classList.contains('jp-peak') ? b.height * .24 : 0), h = b.bottom - t; if (t <= y && t + h > y && h < best) { best = h; k = v || e.dataset.ground; on = s; } }
  if (on && /over|sky|clear/.test(k)) { const [e, , w] = on, room = e.matches('.jf') ? $('.jf-room', e) : e.matches('.jo') ? $('.jo-room', e) : e.matches('.jb') && innerWidth > 767 && e; if ((w && w.isConnected && w.getBoundingClientRect().top < y + 6) || rise(e) < (wide ? 62 : 48) || (room && room.getBoundingClientRect().top < -4)) k = 'dark'; }
  if (!spots.length && document.body.matches('.listing,.detail,.sold-listing')) k = 'dark';
  if (root.dataset.bar !== k) { root.dataset.bar = k; const m = $('meta[name=theme-color]'), c = /light|sky/.test(k) ? '#ffffff' : k === 'clear' ? '#323b49' : '#0e0e0e'; if (m && m.content !== c) m.content = c; }
  /* the header has left (a home's page on a phone): its pinned bar takes over his name */
  if (foot < 8 !== root.hasAttribute('data-gone')) root.toggleAttribute('data-gone', foot < 8);
}
/* a Lofty window with buttons of its own at the bottom (filters, share, sign in, the search) gets the call bar's place for as long as it is open */
let look2 = 0;
function give() {
  const n = $('#jp-mbar'); if (!n || innerWidth > 1179) { root.removeAttribute('data-win'); clearInterval(look2); look2 = 0; return; }
  let e = document.elementsFromPoint(innerWidth / 2, innerHeight - 20).find((x) => !n.contains(x)), on = false;
  for (; e && e !== document.body; e = e.parentElement) { if (e.matches('.comp-media-pop,.menu-wrap')) { on = false; break; } if (!on && e.offsetHeight > innerHeight * .45 && getComputedStyle(e).position === 'fixed') on = true; }
  if (on !== root.hasAttribute('data-win')) root.toggleAttribute('data-win', on);
  if (on && !look2) look2 = setInterval(give, 350); if (!on && look2) { clearInterval(look2); look2 = 0; }
}
addEventListener('click', (ev) => {
  for (const t of [40, 400, 1200]) setTimeout(give, t);
  /* new filters on a phone: the homes start at the first one */
  if (innerWidth < 768 && ev.target.closest && ev.target.closest('.more-list-footer .more-search')) setTimeout(() => { const s = $('.md-search'); if (!s || s.matches('.map')) return; const at = s.getBoundingClientRect().top + scrollY - 54; if (scrollY > at + 8) scrollTo({ top: at, behavior: 'instant' }); }, 450);
}, true);
/* a tap on a link to another page is answered at once with a red line across the top, for as long as the page is on its way. A second tap on the same link would start the wait all over, so it is left out (James, December 26, 2026) */
let off = '', offAt = 0; const settled = () => { off = ''; const l = $('#jp-go'); if (l) l.remove(); };
addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('a[href]'); if (e.defaultPrevented || !a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target && a.target !== '_self' || a.hasAttribute('download') || a.origin !== location.origin || a.pathname + a.search === location.pathname + location.search) return;
  if (off === a.href && Date.now() - offAt < 6000) { e.preventDefault(); return; } off = a.href; offAt = Date.now(); const old = $('#jp-go'); if (old) old.remove();
  const l = document.createElement('div'); l.id = 'jp-go'; l.setAttribute('role', 'status'); l.setAttribute('aria-label', 'Opening the page'); l.style.cssText = 'position:fixed;z-index:2147483000;left:0;top:0;width:100%;height:4px;background:#C8102E;transform-origin:0 50%;transform:scaleX(.08);pointer-events:none'; document.body.append(l);
  if (l.animate) l.animate([{ transform: 'scaleX(.08)' }, { transform: 'scaleX(.6)', offset: .15 }, { transform: 'scaleX(.95)' }], { duration: 9000, easing: 'ease-out', fill: 'forwards' }); const mine = off; setTimeout(() => { if (off === mine) settled(); }, 15000);
});
addEventListener('pageshow', settled); addEventListener('pagehide', () => setTimeout(settled, 400));
/* a field under 16 pixels makes an iPhone zoom the whole page in, so it grows to 16 the moment it is touched */
addEventListener('touchstart', (e) => { const f = e.target.closest && e.target.closest('input,select,textarea'); if (f && !/checkbox|radio|range|submit|button/.test(f.type) && parseFloat(getComputedStyle(f).fontSize) < 16) f.style.setProperty('font-size', '16px', 'important'); }, { capture: true, passive: true });
/* real apostrophes in the page's own words (never in a home's MLS text), and blog previews without the words of their first heading */
function curl() {
  const w = document.createTreeWalker($('main') || document.body, NodeFilter.SHOW_TEXT), no = 'script,style,textarea,code,pre,form,.md-detail-info,.house-grid-item,.search-result-house-grid'; let n;
  while ((n = w.nextNode())) {
    const t = n.nodeValue; let v = t;
    if (/[A-Za-z]'[A-Za-z]/.test(t)) v = v.replace(/([A-Za-z])'(?=[A-Za-z])/g, '$1\u2019');
    /* the sellers' words, and quotation marks that open and close (an inch mark after a number stays) */
    if (/s' [a-z]/.test(v)) v = v.replace(/([a-z]s)' (?=[a-z])/g, '$1\u2019 ');
    if (v.includes('"')) v = v.replace(/(^|[\s(\[\u2014])"(?=[A-Za-z\[\d])/g, '$1\u201c').replace(/([^\s\d(\[])"/g, '$1\u201d');
    /* a post has a day; nobody needs the minute */
    if (/^\/blog/.test(path) && /\d{4} \d{1,2}:\d\d [AP]M/.test(v)) v = v.replace(/( \d{4}) \d{1,2}:\d\d [AP]M/, '$1');
    if (/^\s*The short answer\s+[A-Z]/.test(v) && n.parentElement.closest('.md-blog,.md-blog-list')) v = v.replace(/^\s*The short answer\s+/, '');
    if (v !== t && !n.parentElement.closest(no)) n.nodeValue = v;
  }
}
addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(bar); }, { passive: true });
let wait; addEventListener('resize', () => { fit(); bar(); clearTimeout(wait); wait = setTimeout(() => { fit(); scan(); }, 200); });

/* anything added next to Lofty's own parts waits until every one of them has started */
const up = (a) => { try { const k = a._vnode.component.subTree.children; return k.length && k.every((c) => !c.component || c.component.isMounted); } catch (e) { return 0; } };
const ready = () => new Promise((go) => { const t0 = Date.now(), a = $('#app'); (function see() { const t = Date.now() - t0; if (up(a) || t > 9000 || (t > 5000 && a && a.__vue_app__)) go(); else setTimeout(see, 80); })(); });
const TOPS = '.md-nbr-info,.md-banner.standard,.md-banner.layout6,.md-sell-banner,.md-evaluation-banner,.md-content.layout8,.md-content.layout6,.md-agent-contact';
const first = () => $('main .jp-hero,#jpt .hero') || $('main>:is(' + TOPS + ')') || $('.md-blog-article.blog-header');
/* the JP mark in the browser tab */
function mark() {
  $$('link[rel*=icon]').forEach((e) => e.remove());
  const l = document.createElement('link'); l.rel = 'icon'; l.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='16' fill='%23111'/><text x='16' y='20' font-family='Georgia' font-size='16' fill='%23fff' text-anchor='middle'>JP</text><path d='M10 23h12v2H10z' fill='%23C8102E'/></svg>"; document.head.append(l);
}
/* let people pinch to zoom on a phone, whenever Lofty turns it off again. Safari on an iPhone or iPad lets them pinch whatever this says, and with a maximum it doesn't jump in by itself when a field is tapped */
const apple = /iP(hone|ad|od)|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1 && !/CriOS|FxiOS|EdgiOS|GSA/.test(navigator.userAgent), VIEW = 'width=device-width, initial-scale=1' + (apple ? ', maximum-scale=1' : '');
const zoom = () => $$('meta[name=viewport]').forEach((v) => { if (v.content !== VIEW && (apple || /user-scalable|maximum-scale/.test(v.content))) v.content = VIEW; });
/* Lofty redraws the header once while it starts and drops the menu that the site-wide script had built; have it built again before the next frame */
function menu() {
  const head = $('.md-header'); if (!head) return;
  let n = 0; const bare = (e) => e && !$('.jpn', e), back = () => { if ((!$('.jpn', head) || bare($('.left-menu', head)) || bare($('.right-menu', head))) && n++ < 30) dispatchEvent(new Event('resize')); };
  matchMedia('(min-width:1180px)').addEventListener('change', () => { n = 0; [60, 500, 1500].forEach((t) => setTimeout(back, t)); }); /* a tablet turned on its side: Lofty adds the left half of the menu only then */
  new MutationObserver(back).observe(head, { childList: true, subtree: true }); back();
}
/* the forms. Lofty keeps the send button grey until the terms box (the last one) is ticked and never says so: say it. And everything a visitor answered goes into the message itself, because Follow Up Boss shows Lofty's extra questions under code names */
function forms() {
  const put = (e, v) => { Object.getOwnPropertyDescriptor(e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, 'value').set.call(e, v.slice(0, e.maxLength > 0 ? e.maxLength : 2000)); e.dispatchEvent(new Event('input', { bubbles: true })); };
  const look = () => $$('form').forEach((f) => { const b = $('button.submit', f), m = $('input[type=email],input[name=email]', f), box = $$('[role=checkbox]', f).pop(); if (!b || !m || !box) return; let t = $('.jp-tick', f); auto(f); const need = box.getAttribute('aria-checked') !== 'true'; if (!t) { if (!need) return; t = document.createElement('small'); t.className = 'jp-tick'; t.setAttribute('role', 'status'); b.after(t); t.textContent = $$('[role=checkbox]', f).length > 1 ? 'To send this, check the second box below. The first one is up to you.' : 'To send this, check the box below.'; } t.hidden = !need; });
  /* let the phone offer the visitor's own name, email and number */
  const auto = (f) => { for (const [q, v] of [['input[type=email]', 'email'], ['input[type=tel]', 'tel'], ['input[name=fullname]', 'name']]) $$(q, f).forEach((i) => { if (i.autocomplete !== v) i.autocomplete = v; }); };
  /* the words beside a consent box tick that box, and only that one. Nothing is ever ticked for the visitor */
  addEventListener('click', (e) => { const p = e.target.closest && e.target.closest('form .consent-item .disclaimer-content'); if (!p || e.target.closest('a') || String(getSelection())) return; const b = $$('[role=checkbox]', p.closest('.consent-item')); if (b.length === 1) b[0].click(); });
  addEventListener('jp:tend', look);
  let w; ['input', 'change', 'click', 'focusout'].forEach((n) => addEventListener(n, () => { clearTimeout(w); w = setTimeout(look, 120); }));
  addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('form button.submit'), f = b && b.form, q = f && f.question; if (!q || b.disabled) return;
    const said = q.value.trim(), more = $$('input[name^=singleLineText],textarea[name^=singleLineText]', f).filter((i) => i.value.trim()).map((i) => (i.placeholder || i.getAttribute('aria-label') || '').replace(/\*$/, '') + ' ' + i.value.trim());
    if (more.length && !said.includes(more[0])) put(q, [said, ...more].filter(Boolean).join(' | '));
    else if (said && $('#jpt') && /breakdown/i.test(b.textContent) && !/comparison:/i.test(said)) { put(q, ''); b.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })); put(q, q.value ? said + ' | ' + q.value : said); }
  }, true);
}
/* the scripts come from beside this file, whatever commit the homepage block names. home.js imports jp.js, so from another commit it would wait forever on the guard at the top (that happened on December 24, 2026). The block, which holds the map key, then only has to change when its own HTML or CSS does */
self.JPHERE = import.meta.url.startsWith('blob:') ? BASE : new URL('.', import.meta.url).href;
const near = (f) => { const u = (import.meta.url.startsWith('blob:') ? BASE : new URL('.', import.meta.url).href) + f; return import(u).catch(async () => { const r = await fetch(spare(u)); if (!r.ok) throw r.status; return import(URL.createObjectURL(new Blob([(await r.text()).replace("'./jp.js'", JSON.stringify(import.meta.url))], { type: 'text/javascript' }))); }).catch((e) => { console.warn(f, e); return false; }); };
const pages = () => near('pages.js');
if (/^\/tools\/?$/.test(location.pathname)) near('pick.js');
if (/^\/(central-oregon-home-sales|central-oregon-market-snapshot|central-oregon-utilities-by-town|relocate|living-in-(bend|redmond|sisters|sunriver|la-pine|prineville|madras)-oregon)\/?$/.test(location.pathname)) near('rich.js');
/* fly to my house: only when somebody asks for it, at /#my-house */
let house = 0; const homeward = () => { if (!house && location.pathname === '/' && /^#(my-house|house-link)\b/.test(location.hash)) { house = 1; near('myhome.js').then((m) => { if (m === false) house = 0; }); } }; homeward(); addEventListener('hashchange', homeward);
/* a day from one home, at /#a-day, or from a button that says where (event jp:day) */
let daily = 0; const dayward = (e) => { if (daily || location.pathname !== '/') return; if (e && e.detail) self.JPDAY = e.detail; else if (!/^#a-day\b/.test(location.hash)) return; daily = 1; near('day.js').then((m) => { if (m === false) daily = 0; }); }; dayward(); addEventListener('hashchange', () => dayward()); addEventListener('jp:day', dayward);
/* Lofty's own plain pages get the same top as every other page. Added once Lofty has started, like the ending */
const PLAIN = { '/mortgage-calculator': ['Mortgage calculator', 'A quick estimate of the monthly payment. Your lender will give you the real one.'], '/mortgage-lender': ['Questions about a loan?', 'I\u2019m not a lender, but I work with local ones and can introduce you. Tell me what you\u2019re trying to buy and I\u2019ll call you back.'], '/snapshot': ['Market snapshot', 'Type a town, county or neighborhood to see what\u2019s for sale and what sold in the last 30 days.'], '/site/privacy-terms': ['Terms and privacy', 'The terms for using this website, how your information is handled, and what the cookies do.'], '/site/dsar': ['Your personal data', 'What this website stores about you, and how to see it, correct it or delete it.'], '/accessibility': ['Accessibility', 'If anything on this website is hard for you to use, call or text 541.280.3400 and I\u2019ll help you directly.'] };
function plain() {
  const v = /^\/agents\/James-Page\b/i.test(path) ? ['James Page', 'Real Estate Advisor. Oregon license 201262438.'] : document.body.matches('.unfind') ? ['That page isn\u2019t here', 'It may have moved, or the address has a typo. These will get you where you were going.'] : PLAIN[path], head = $('main>.md-header,#app>.md-header'); if (!v || !head || first()) return;
  const e = document.createElement('div'); e.className = 'jp jp-plain'; e.innerHTML = '<section class="jp-hero"><div class="jp-wrap"><p class="jp-eyebrow">James Page \u00b7 Engel &amp; V\u00f6lkers Bend</p><h1 class="jp-h1"></h1><p class="jp-lead"></p></div></section>';
  $('h1', e).textContent = v[0]; $('.jp-lead', e).textContent = v[1]; if (!document.title) document.title = v[0] + ' | James Page';
  $$('main h1').forEach((h) => h.setAttribute('aria-level', 2)); head.after(e); scene(first(), ...choose());
}
/* the next page's top is fetched while the visitor is still pressing the link (a finger down, or the pointer resting on it), so it is there when the page opens. Works in Safari too, which has no speculation rules. A page is warmed once, and never on a metered connection that asks to save data */
const warmed = {}, STILL = ['/living-in-bend-oregon', 'img/bend-river.webp'];
function warm(e) {
  const a = e.target.closest && e.target.closest('a[href]'); if (!a || a.origin !== location.origin || (navigator.connection && navigator.connection.saveData)) return;
  const to = a.pathname.replace(/\/+$/, '') || '/', t = TOWNS.find((t) => to.toLowerCase().replace(/-or$/, '').endsWith('/' + t[0].toLowerCase().replace(' ', '-')));
  const n = PAGE[to] ? PAGE[to].split('|')[0] : /^\/neighborhood\//.test(to) && t ? t[1] : /^\/blog\//.test(to) ? 'crest' : ''; if (!n || to === path || warmed[to]) return; warmed[to] = 1;
  if (to === STILL[0]) { new Image().src = BASE + STILL[1]; return; }
  const L = look(n, innerWidth, innerHeight); if (L) for (const f of ['a.avif', 'm.webp', 'b.avif']) new Image().src = L.u + f;
}
let rest; addEventListener('pointerover', (e) => { clearTimeout(rest); if (e.pointerType === 'mouse') rest = setTimeout(warm, 60, e); }, { passive: true });
for (const n of ['touchstart', 'pointerdown', 'focusin']) addEventListener(n, warm, { passive: true, capture: true });
/* the Bend guide opens on a film: a still of the same view stands there until the film really plays, then the film fades in over it */

function still() {
  if (path !== STILL[0]) return; const h = $('main>.md-hero .banner-video'), v = h && $('video', h); if (!h) return;
  if (!h.dataset.still) { h.dataset.still = 1; h.style.setProperty('background', 'url(' + BASE + STILL[1] + ') 50% 50%/cover no-repeat', 'important'); }
  if (!v || v.dataset.still) return; v.dataset.still = 1; if (!v.paused && v.currentTime > 0) return;
  v.style.transition = 'opacity .8s'; v.style.opacity = 0; const show = () => { v.style.opacity = 1; }; v.addEventListener('playing', show, { once: true }); v.addEventListener('timeupdate', show, { once: true });
}
/* a map that this browser can't draw (no WebGL) would be a tall white hole, so it isn't shown */
const maps = () => { try { const c = document.createElement('canvas'); if (!c.getContext('webgl2')) root.classList.add('jp-nogl'); } catch (e) { /* leave it */ } };
async function start() {
  if (/^\/(neighborhood\/|contact$)/.test(path)) maps();
  menu(); mark(); zoom(); forms(); pages(); new MutationObserver(zoom).observe(document.head, { childList: true, subtree: true, attributes: true, attributeFilter: ['content'] });
  /* a block can reach the page after this file has started (seen in Lofty's editor on December 25, 2026), so keep looking for a while. Each file is loaded once */
  let home = $('.jh,.jo'); const inner = path !== '/' && !home, had = {}, once = (s, f) => { if (!had[f] && $(s)) { had[f] = 1; near(f); } };
  /* the homepage in six moments (six.js), live since December 25, 2026. It opens with the day passing over Mt. Bachelor (sky.js), then the drone film plays once and Mt. Bachelor comes back at the current minute. /#film shows the film alone. /#before shows the longer page it replaced. Lofty's own editor keeps the original blocks, so they can be edited */
  const before = /^#before\b/.test(location.hash) || self !== top, film = !before && /^#film\b/.test(location.hash); self.JPFILM = film; const seek = () => { home = home || $('.jh,.jo'); once('.jh,.jo', 'home.js'); once('.jo', 'open.js'); if (!before || self.JPSIX) once('.jo', 'six.js'); if (!film) once('.jo', 'sky.js'); once('.jo', 'lower.js'); once('.jb', 'buy.js'); }; seek();
  if (!had['open.js']) { const o = new MutationObserver(() => { seek(); if (had['open.js']) o.disconnect(); }); o.observe(document.documentElement, { childList: true, subtree: true }); setTimeout(() => o.disconnect(), 30000); }
  if (inner && !$('main>.md-hero')) scene(first(), ...choose()); still();
  scan();
  await ready(); if (inner) plain();
  { const t = /^\/agents\/James-Page\b/i.test(path) ? 'James Page | Real Estate Advisor, Engel & V\u00f6lkers Bend' : { '/mortgage-calculator': 'Mortgage Calculator | James Page', '/mortgage-lender': 'Questions About a Loan | James Page', '/snapshot': 'Market Snapshot | James Page', '/agents': 'James Page | Real Estate Advisor, Engel & V\u00f6lkers Bend', '/sitemap': 'Sitemap | James Page', '/property-listings/sitemap': 'All Homes for Sale | James Page', '/3610-badger-ave': '3610 SW Badger Ave, Redmond | James Page' }[path]; if (t) document.title = t; }
  root.classList.add('jp-ok'); dispatchEvent(new Event('resize'));
  /* a draft of the styles (site/draft.css on the branch "draft"), only when the page is open inside Lofty's editor. Visitors never load it */
  if (self !== top && /\/\/evrealestatecrm\.com/.test((location.ancestorOrigins && location.ancestorOrigins[0]) || document.referrer)) fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/draft/site/draft.css?t=' + Date.now()).then((r) => r.ok ? r.text() : '').then((t) => { if (!t) return; const d = document.createElement('style'); d.id = 'jp-draft'; d.textContent = t; document.head.append(d); if (/--six:1/.test(t)) { self.JPSIX = 1; once('.jo', 'six.js'); } }).catch(() => 0);
  /* a draft of the code (site/draft.js on the branch "draft"), only at an address that ends in #draft, so James can try a change on his own phone first. Visitors never load it */
  if (/^#draft\b/.test(location.hash)) fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/draft/site/draft.js?t=' + Date.now()).then((r) => r.ok ? r.text() : '').then((t) => t && import(URL.createObjectURL(new Blob([t], { type: 'text/javascript' })))).catch(() => 0);
  /* My Listings on the homepage: Lofty points the row's link back at the same homes and has no setting for its address, so it is sent to the whole search. The words change with it, so the two always agree */
  /* active homes and no land, like the homepage's count (which also has the few multi-family homes in it) */
  const ALL = '/listing?listingSource=all%20listings&condition=' + encodeURIComponent(JSON.stringify({ location: { county: ['Deschutes, OR', 'Crook, OR', 'Jefferson, OR'] }, listingstatus: ['Active'], propertytype: ['Single Family Home', 'Condo', 'Townhouse', 'Mobile Home', 'Manufactured Home'] })) + '&page=1';
  const wide = () => { for (const a of home ? $$('main a[href*="/listing?searchId="]') : []) { const t = document.createTreeWalker(a, 4); while (t.nextNode()) if (t.currentNode.data.trim()) { t.currentNode.data = 'See all homes for sale'; break; } a.href = ALL; a.dataset.all = 1; } };
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[data-all]'); if (a) { a.href = ALL; e.stopImmediatePropagation(); } }, true);
  /* Lofty's footer link ends in a stray "-->" */
  const tidy = () => $$('a[href*="/site/dsar"]').forEach((x) => { const t = document.createTreeWalker(x, 4); while (t.nextNode()) if (/--\s*>/.test(t.currentNode.data)) t.currentNode.data = t.currentNode.data.replace(/\s*--\s*>\s*/, ''); });
  const tend = () => { still(); wide(); tidy(); if (inner || home) ending(); if (now.host && !now.host.isConnected) { const h = first(); if (h) watch(h); } curl(); scan(); give(); dispatchEvent(new Event('jp:tend')); };
  tend(); fit();
  new MutationObserver(() => { clearTimeout(wait); wait = setTimeout(tend, 250); }).observe($('main') || document.body, { childList: true, subtree: true });
  if (HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) { const s = document.createElement('script'); s.type = 'speculationrules'; s.textContent = JSON.stringify({ prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/listing*' } }, { not: { href_matches: '/*\\?*' } }] }, eagerness: 'moderate' }] }); document.head.append(s); }
}
start();
/* my own page checks open a page inside a frame at a set height; visitors never do */
if (self !== top && /^#at=\d+$/.test(location.hash)) { setTimeout(() => $$('main details').forEach((d) => { d.open = true; }), 6000); let n = 0; const t = setInterval(() => { scrollTo(0, Math.min(+location.hash.slice(4), 400 * ++n)); if (n > 60) clearInterval(t); }, 200); }
export { scene, place, fit, scan, bar, load, ready, ending, spare, bring, calm, BASE, DATA, $, $$ };
