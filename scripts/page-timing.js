/* Shows current listing to closing times from the daily MLS feed. The printed numbers are the backup. */
(function(){var D=new WeakMap();function mon(s,y){return new Date(s+'-15T12:00:00').toLocaleDateString('en-US',y?{month:'long',year:'numeric'}:{month:'long'})}
function go(m){var T=m.towns,k,b=T.bend.recent,h={},slow='bend';for(k in T){var x=T[k].recent;if(!x||!(x.daysToClose>20)||x.to!==b.to)return;h[k]=x.daysToClose;if(h[k]>h[slow])slow=k}
var Q=mon(b.from,b.from.slice(0,4)!==b.to.slice(0,4))+' through '+mon(b.to,1),U=new Date(m.checked+'T12:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}),S='From '+Q+', homes that sold took a median of ',C=' days from listing to closing in Bend';
var R=[
[/In November 2026, homes that sold had been on the market a median of 45 days in Bend, 56 in Redmond and 77 in Sisters, according to Oregon Data Share through Flexmls\. Add 30 to 45 days for closing\./,S+h.bend+C+', '+h.redmond+' in Redmond and '+h.sisters+' in Sisters, according to Oregon Data Share.'],
[/In November 2026, homes that sold in Bend had been on the market a median of 45 days, compared with 56 in Redmond, 76 in Prineville and 114 in La Pine/,S+h.bend+C+', '+h.redmond+' in Redmond, '+h.prineville+' in Prineville and '+h.lapine+' in La Pine'],
[/In November 2026, homes that sold had been on the market a median of 45 days in Bend, 56 in Redmond, 77 in Sisters and 114 in La Pine/,S+h.bend+C+', '+h.redmond+' in Redmond, '+h.sisters+' in Sisters and '+h.lapine+' in La Pine'],
[/homes that sold in Bend in November 2026 had been on the market a median of 45 days, according to Oregon Data Share through Flexmls, and closing usually adds 30 to 45 more\./,'homes that sold in Bend from '+Q+' took a median of '+h.bend+' days from listing to closing, according to Oregon Data Share.'],
[/^\s*On the market\s*$/,'From listing to closing'],
[/Half of the homes that sold in November took 45 days or less in Bend and 56 in Redmond/,'Half of the homes that sold took '+h.bend+' days or less in Bend and '+h.redmond+' in Redmond'],
[/30 to 45 days after you accept an offer/,'30 to 45 days after you accept an offer, already counted in the line above'],
[/^Days on market: /,'Days from listing to closing: '],
[/use the November 2026 median days on market for the town you pick, from Oregon Data Share through Flexmls, pulled December 7, 2026, plus 45 days for closing/,'use the median time from listing to closing for the town you pick, from Oregon Data Share MLS sales, '+Q+', updated '+U+', with the last 45 days set aside for closing'],
[/In Bend that adds up to a little over three months, and in La Pine or Sunriver it can be closer to six\./,'In Bend that adds up to about '+(h.bend+14)+' days, and in '+T[slow].name+' about '+(h[slow]+14)+'.'],
[/In November 2026, homes that sold had been on the market a median of 45 days in Bend and 132 in Sunriver\./,S+h.bend+C+' and '+h[slow]+' in '+T[slow].name+'.'],
[/Oregon Data Share through Flexmls, (residential sales, )?(November 2026, )?pulled December 7, 2026/,'Oregon Data Share MLS sales, '+Q+', updated '+U]];
document.querySelectorAll('main p,main td').forEach(function(e){var w=document.createTreeWalker(e,4),n;while(n=w.nextNode()){if(D.get(n)===n.data)continue;var v=R.reduce(function(s,r){return s.replace(r[0],r[1])},n.data);if(v!==n.data){n.data=v;D.set(n,v)}}});
var o=document.getElementById('mpt');if(o&&!o.dataset.jp){o.dataset.jp=1;[].forEach.call(o.options,function(z){for(var k in T)if(T[k].name===z.text)z.value=Math.max(h[k]-45,14)});o.dispatchEvent(new Event('change'))}}
fetch('https://raw.githubusercontent.com/jamespge-hub/realestate/main/data/market.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(m){var q;function run(){q=0;go(m)}run();new MutationObserver(function(){if(!q)q=setTimeout(run,150)}).observe(document.body,{childList:true,subtree:true})}).catch(function(){})})();
