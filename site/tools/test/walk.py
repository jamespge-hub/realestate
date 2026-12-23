# the homepage opening used the way a visitor would, on the saved phone page: python3 walk.py W H prefix [webkit|chromium] [dpr]
import sys;sys.path.insert(0,'/home/claude/site/live');from rig import run
W,H,pre=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];eng=sys.argv[4] if len(sys.argv)>4 else 'webkit';D=float(sys.argv[5]) if len(sys.argv)>5 else (2 if W<700 else 1)
OPT=('{"samples":0,"pixels":70000}','{}')
S='''JSON.stringify((()=>{const g=J.get(),F=J.F,r=document.querySelector(".jo").getBoundingClientRect(),h=document.querySelector(".md-header .header-container").getBoundingClientRect(),c=document.querySelector(".jo-card"),v=(s)=>{const e=document.querySelector(s);return e&&getComputedStyle(e).visibility=="visible"&&+getComputedStyle(e).opacity>.5};return {st:g.state,u:+g.u.toFixed(2),n:+g.n.toFixed(2),veil:+g.veil.toFixed(2),cls:document.querySelector(".jo").className,px:F&&F.w+"x"+F.h,y:Math.round(scrollY),top:Math.round(r.top),head:Math.round(h.top),bar:document.documentElement.dataset.bar,dusk:v(".jo-dusk"),lights:v(".jo-lights"),text:v(".jo-text"),card:!c.hidden&&(c.querySelector(".n")||c).textContent.slice(0,30),home:v(".jo-home"),tags:g.tags,raf:g.raf}})())'''
tap=lambda sel:'(()=>{const e=document.querySelector(%r);if(!e)return "no %s";e.click();return 0})()'%(sel,sel.replace('"',''))
STEPS=['wait:self.J&&J.F',1500,S,'shot:0',
 tap('.jo-fly'),500,'shot:1a',450,'shot:1b',450,S,'shot:1c',450,'shot:1d',500,S,'shot:1e',6500,S,2500,S,'shot:2',
 '(()=>{const t=[...document.querySelectorAll(".jo-tag")].find(b=>b.style.display!="none");if(!t)return "no tag";t.click();return 0})()',5000,S,'shot:3',
 tap('.jo-card .next'),5000,S,tap('.jo-card .x'),3500,S,
 '(()=>{document.querySelectorAll(".jo-nav button")[2].click();return 0})()',5500,S,'shot:4',
 'scrollTo(0,Math.round(innerHeight*1.8));0',14000,S,'shot:5',
 'scrollTo(0,0);0',9000,S,'shot:6',
 'document.querySelector(".jo-head").scrollIntoView();0',1500,S,'shot:7']
if __name__=='__main__':run('/',W,H,STEPS,pre,dpr=D,cookie=False,opt=OPT,engine=eng)
