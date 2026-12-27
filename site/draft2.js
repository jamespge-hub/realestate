(async()=>{
const Z=ms=>new Promise(r=>setTimeout(r,ms));
document.open();document.write('<!doctype html><title>CRAWL</title><body><main><h1>CRAWL</h1><p id=st>working</p><div id=out></div></main>');document.close();
const st=document.getElementById('st'),out=document.getElementById('out');
const G=p=>fetch(p).then(r=>r.text()).then(t=>new DOMParser().parseFromString(t,'text/html'));
const base='living-in-bend-oregon living-in-redmond-oregon living-in-sisters-oregon living-in-sunriver-oregon living-in-la-pine-oregon living-in-prineville-oregon living-in-madras-oregon living-in-tumalo-oregon bend-neighborhoods summit-west-bend-oregon old-farm-district-bend-oregon redmond-oregon-home-value sell evaluation selling-options buying-and-selling-at-the-same-time selling-an-inherited-home-oregon relaunch-expired-listing relaunch-plan pricing-plan relocate moving-to-central-oregon moving-away buying-from-out-of-state flights-out-of-redmond-airport move-plan central-oregon-move-date-planner tools compare-towns seller-net-proceeds-calculator cash-to-close-calculator check-an-address-central-oregon central-oregon-utilities-by-town central-oregon-market-snapshot central-oregon-home-sales market-report first-time-home-buyers-bend buying-acreage-central-oregon wells-and-septic-central-oregon wildfire-and-home-insurance-central-oregon central-oregon-real-estate-investing buying-a-vacation-rental-in-bend-oregon mortgage-calculator mortgage-lender snapshot about reviews contact frequently-asked-questions accessibility'.split(' ').map(x=>'/'+x);
const B=[];for(let i=1;i<8;i++){try{(await G('/blog?page='+i)).querySelectorAll('a[href*="/blog/"]').forEach(a=>{const h=new URL(a.getAttribute('href'),location.origin).pathname;if(/^\/blog\/[^/]+$/.test(h)&&!B.includes(h))B.push(h)})}catch(e){}}
let sm=[];try{const t=await(await fetch('/sitemap.xml')).text();sm=[...t.matchAll(/<loc>([^<]+)/g)].map(m=>m[1])}catch(e){}
const P=['/',...base,...B],R=[],L=new Map(),X=new Map();
const SK='script,style,noscript,.md-header,.menu-wrap,.md-footer,#jp-mbar,.jp-end,.disclaimer-wrap,.jp-bartitle,option,svg,.jpn';
const one=async p=>{
 const f=document.createElement('iframe');f.style.cssText='width:390px;height:844px;position:absolute;left:-2000px;top:0';f.src=p;document.body.append(f);await new Promise(r=>{f.onload=r;setTimeout(r,20000)});await Z(6500);
 const r={p,t:'',f:[]};try{const w=f.contentWindow,d=f.contentDocument;d.querySelectorAll('details').forEach(x=>x.open=true);await Z(500);
 r.title=d.title;r.desc=(d.querySelector('meta[name=description]')||{}).content||'';const h1=[...d.querySelectorAll('h1')].filter(x=>x.offsetHeight);if(h1.length!==1)r.f.push('h1 x'+h1.length);
 const over=d.documentElement.scrollWidth-w.innerWidth;if(over>1)r.f.push('sideways '+over);
 if(w.location.pathname!==p)r.f.push('went to '+w.location.pathname);
 d.querySelectorAll('main img').forEach(i=>{if(i.complete&&!i.naturalWidth&&i.offsetHeight&&i.loading!=='lazy')r.f.push('photo '+(i.currentSrc||i.src).slice(-60))});
 d.querySelectorAll('a[href]').forEach(a=>{let u;try{u=new URL(a.getAttribute('href'),location.origin)}catch(e){r.f.push('bad link '+a.getAttribute('href'));return}if(!/^http/.test(u.protocol))return;const M=u.host===location.host?L:X,k=u.host===location.host?u.pathname:u.href;if(!M.has(k))M.set(k,p)});
 const W=d.createTreeWalker(d.querySelector('main')||d.body,NodeFilter.SHOW_TEXT);let n,last=null;const vis=e=>{for(;e&&e!==d.body;e=e.parentElement){const c=w.getComputedStyle(e);if(c.display==='none'||c.visibility==='hidden')return false}return true};
 while((n=W.nextNode())){const s=n.data.replace(/\s+/g,' ');if(!s.trim())continue;const e=n.parentElement;if(e.closest(SK))continue;if(!vis(e)){if(!e.closest('.rx-off,.tidied'))r.hid=(r.hid||0)+1;continue}const b=e.closest('p,li,h1,h2,h3,h4,td,th,summary,button,label,div,dt,dd,blockquote,figcaption');if(b!==last){r.t+=/^H\d$/.test(b.tagName)?'\n# ':b.tagName==='TD'||b.tagName==='TH'?' | ':'\n';last=b}r.t+=s}
 }catch(e){r.f.push('ERR '+e)}f.remove();return r};
let k=0;const work=async()=>{while(k<P.length){const p=P[k++];R.push(await one(p));st.textContent='working '+R.length+' of '+P.length}};await Promise.all([work(),work(),work()]);
st.textContent='links';const dead=[],ks=[...L.keys()].filter(x=>!/listing-detail|^\/OR\//.test(x));let j=0;const lk=async()=>{while(j<ks.length){const u=ks[j++];try{const r=await fetch(u);const t=await r.text();if(!r.ok||/page not found|<title>404/i.test(t.slice(0,60000)))dead.push(u+' '+r.status+' on '+L.get(u))}catch(e){dead.push(u+' ERR on '+L.get(u))}}};await Promise.all([lk(),lk(),lk(),lk()]);
R.sort((a,b)=>P.indexOf(a.p)-P.indexOf(b.p));
/* text said on three pages or more is printed once */
const C=new Map();R.forEach(r=>new Set(r.t.split('\n')).forEach(l=>{if(l.trim().length>25)C.set(l,(C.get(l)||0)+1)}));
const add=(id,t)=>{const x=document.createElement('pre');x.id=id;x.setAttribute('role','note');x.textContent=t;out.append(x)};
add('sum','PAGES '+R.length+' SITEMAP '+sm.length+'\nNOT CRAWLED FROM SITEMAP: '+sm.map(u=>{try{return new URL(u).pathname}catch(e){return u}}).filter(u=>!P.includes(u)&&!/listing-detail|^\/OR\//.test(u)).slice(0,120).join(' ')+'\nDEAD: '+dead.join(' ; ')+'\nFLAGS:\n'+R.filter(r=>r.f.length).map(r=>r.p+': '+r.f.join(', ')).join('\n')+'\nTITLES:\n'+R.map(r=>r.p+' = '+r.title+' ('+r.title.length+') / desc '+r.desc.length).join('\n'));
add('rep','REPEATED LINES:\n'+[...C].filter(x=>x[1]>2).map(x=>x[1]+'x '+x[0]).join('\n'));
add('ext','EXTERNAL:\n'+[...X].map(x=>x[0].slice(0,140)+' < '+x[1]).join('\n'));
const S={dash:/[\u2014\u2013]|\s-\s/,my:/\b[Mm]y\b/,junk:/undefined|NaN|\bnull\b|lorem|\bTBD\b|\{\{|\[James|click here|learn more|view more|\bsubmit\b/i,old:/\b(2023|2024|2025)\b/,abs:/\b(guarantee|best|#1|number one|always|never|everyone|fastest|cheapest|only)\b/i,hype:/stunning|nestled|dream home|game.changer|navigate|journey|booming|seamless|unlock|elevate|tailored|vibrant|bustling/i};
add('hits',Object.entries(S).map(([k,x])=>'== '+k+'\n'+R.flatMap(r=>r.t.split('\n').filter(l=>x.test(l)&&(C.get(l)||0)<3).map(l=>{const i=l.search(x);return r.p+': '+l.slice(Math.max(0,i-60),i+80)})).slice(0,k==='abs'?90:140).join('\n')).join('\n'));
const seen=new Set();R.forEach((r,i)=>add('p'+i,'@@ '+r.p+'\n'+r.t.split('\n').filter(l=>{if(!l.trim())return false;if((C.get(l)||0)>2){if(seen.has(l))return false;seen.add(l)}return true}).join('\n')));
st.textContent='CRAWL DONE '+R.length+' chars '+out.textContent.length;
})().catch(e=>{document.getElementById('st').textContent='CRAWL DONE with error '+e.stack});
