(async()=>{
const Z=ms=>new Promise(r=>setTimeout(r,ms));document.open();document.write('<!doctype html><title>CHECK</title><body><main><h1>CHECK</h1><p id=st>working</p><pre role=note id=out></pre></main>');document.close();
const L=[];const T=(d,s='main')=>(d.querySelector(s)||d.body).innerText.replace(/\s+/g,' ');
const N='163106445/bend 163106446/redmond 163106447/prineville 163106448/sisters 163106449/la-pine 163106451/sunriver 163424392/madras'.split(' ');
const vis=(w,e)=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement)if(w.getComputedStyle(x).display==='none')return 0;return 1};
const opens=(w,d)=>[...d.querySelectorAll('.house-status')].filter(e=>/^\s*Open/.test(e.textContent)).map(e=>e.textContent.trim()+(vis(w,e)?' SHOWN':' hidden')).join('; ');
const word=d=>[...d.querySelectorAll('.jp-word .w,.jp-word')].map(e=>e.textContent)[0];
const J=[...N.map(n=>['/neighborhood/'+n,(w,d)=>[...d.querySelectorAll('main .mg-more')].map(e=>e.innerText.trim()).join('/')+' | '+[...d.querySelectorAll('main h2,main .mg-title')].filter(e=>e.offsetHeight&&!/thinking about/.test(e.textContent)).map(e=>e.innerText.trim().slice(0,60)).join('/')+' | '+opens(w,d)]),
['/listing',opens],['/sold-listing',(w,d)=>[...d.querySelectorAll('.sold-container')].filter(e=>/(564,900|439,000)/.test(e.textContent)).map(e=>e.innerText.replace(/\s+/g,' ')).join(' ; ')],
['/',(w,d)=>[...d.querySelectorAll('main .mg-more,main .jp-more')].map(e=>e.innerText.trim()+'['+(e.getAttribute('aria-label')||'')+']').join(' / ')],
['/living-in-tumalo-oregon',(w,d)=>(d.querySelector('main').textContent.match(/U\.S\. 20 runs.{0,260}/)||[])[0]+' | '+[...d.querySelectorAll('main .jp-note a')].map(a=>a.href).join(' ')],
['/moving-to-central-oregon',(w,d)=>(d.querySelector('main').textContent.match(/.{60}Oregon Data ?[sS]hare.{0,40}/g)||[]).join(' || ')],
['/buying-a-vacation-rental-in-bend-oregon',(w,d)=>[...d.querySelectorAll('main a[href*=eschutes]')].map(a=>a.href).join(' ')],
['/mortgage-calculator',(w,d)=>[...d.querySelectorAll('.md-calculator input:not([type=checkbox]):not([type=submit])')].map(e=>w.getComputedStyle(e).fontSize).join(' ')],
['/accessibility',(w,d)=>{const c=w.getComputedStyle(d.querySelector('.md-accessibility .content'));return c.fontSize+c.color}],
...['/site/dsar','/site/privacy-terms','/relocate','/compare-towns','/blog','/pricing-plan'].map(p=>[p,(w,d)=>{const e=d.querySelector('.jp-word');const r=e&&e.getBoundingClientRect();return (e?e.textContent:'no word')+' '+(r?Math.round(r.left)+' to '+Math.round(r.right):'')+' of '+w.innerWidth}])];
let k=0;const go=async()=>{while(k<J.length){const i=k++,[p,f]=J[i];const F=document.createElement('iframe');F.style.cssText='width:390px;height:844px;position:absolute;left:-3000px;top:0';F.src=p;document.body.append(F);await new Promise(r=>{F.onload=r;setTimeout(r,20000)});await Z(8500);let o;try{const w=F.contentWindow;o=f(w,F.contentDocument)+(F.contentDocument.documentElement.scrollWidth>w.innerWidth+1?' SIDEWAYS':'')}catch(e){o='ERR '+e}L[i]=p+' :: '+o;F.remove()}};
await Promise.all([go(),go(),go()]);document.getElementById('out').textContent=L.join('\n');document.getElementById('st').textContent='CHECK DONE';
})();
