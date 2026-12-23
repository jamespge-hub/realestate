# someone who swipes the moment the page opens, on a slow connection: python3 impatient.py W H prefix
import sys;sys.path.insert(0,'/home/claude/site/live');import rig,time
W,H,p=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
S='JSON.stringify((()=>{const r=document.querySelector(".jo").getBoundingClientRect(),v=(s)=>{const e=document.querySelector(s),c=getComputedStyle(e);return c.visibility=="hidden"?0:+(+c.opacity).toFixed(2)};return {y:Math.round(scrollY),top:Math.round(r.top),dusk:v(".jo-dusk"),dark:v(".jo-dark"),word:v(".jo-word"),lights:v(".jo-lights"),J:!!self.J,st:self.J&&J.get().state,u:self.J&&+J.get().u.toFixed(2)}})())'
# hold the map files back for 6 seconds
INIT='const F0=self.fetch;self.fetch=function(u,o){return /geo\\//.test(String(u))?new Promise(ok=>setTimeout(ok,6000)).then(()=>F0(u,o)):F0(u,o)};'
rig.run('/',W,H,[250,'scrollTo(0,innerHeight*.5);0',300,S,'shot:0',500,S,'shot:1',900,S,'shot:2',2500,S,'shot:3','wait:self.J&&J.get().state==2',1500,S,1500,S,3000,S,'shot:4'],p,dpr=1.5,cookie=False,opt=('{"samples":0,"pixels":70000}','{}'),init=INIT)
