(async()=>{
const Z=ms=>new Promise(r=>setTimeout(r,ms));document.open();document.write('<!doctype html><title>CHECK</title><body><main><h1>CHECK</h1><p id=st>working</p><pre role=note id=out></pre></main>');document.close();
const J=[['/neighborhood/163106446/redmond',(w,d)=>[...d.querySelectorAll('main *')].filter(e=>!e.children.length&&/^\s*(listings|get more information|on the market now|here you can.*)\s*$/i.test(e.textContent)).map(e=>e.outerHTML.slice(0,300)+' IN '+e.parentElement.className+' shown '+!!e.offsetHeight).join(' ## ')],
['/neighborhood/163424392/madras',(w,d)=>[...d.querySelectorAll('main *')].filter(e=>!e.children.length&&/^\s*(listings|get more information|on the market now|here you can.*)\s*$/i.test(e.textContent)).map(e=>e.outerHTML.slice(0,300)+' IN '+e.parentElement.className+' shown '+!!e.offsetHeight).join(' ## ')],
['/sold-listing',(w,d)=>{const e=[...d.querySelectorAll('.house-detail')].find(e=>/564,900/.test(e.textContent));return e.outerHTML.slice(0,900)}],
['/living-in-tumalo-oregon',(w,d)=>{const m=d.querySelector('main'),t=d.createTreeWalker(m,4);let n,o=[];while(n=t.nextNode())if(/roundabout/.test(n.data))o.push(JSON.stringify(n.data.replace(/[^\x20-\x7e]/g,c=>'<'+c.charCodeAt(0).toString(16)+'>'))+' IN '+n.parentElement.outerHTML.slice(0,60));return o.join(' ## ')}],
['/',(w,d)=>[...d.querySelectorAll('main *')].filter(e=>!e.children.length&&/^\s*read more\s*$/i.test(e.textContent)).map(e=>e.outerHTML.slice(0,140)+' shown '+!!e.offsetHeight).join(' ## ')]];
const L=[];for(const[p,f]of J){const F=document.createElement('iframe');F.style.cssText='width:390px;height:844px;position:absolute;left:-3000px;top:0';F.src=p;document.body.append(F);await new Promise(r=>{F.onload=r;setTimeout(r,20000)});await Z(8000);try{L.push(p+' :: '+f(F.contentWindow,F.contentDocument))}catch(e){L.push(p+' ERR '+e)}F.remove()}
document.getElementById('out').textContent=L.join('\n\n');document.getElementById('st').textContent='CHECK DONE';
})();
