# the lights view as sharp as the phone shows it: python3 look.py W H dpr out "js to run first (S = the framing in use)" ...more pairs
import sys;sys.path.insert(0,'/home/claude/site/live');from rig import run
W,H,D=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]);A=sys.argv[4:]
OPT=('{"samples":2,"pixels":70000}','{}')
steps=['wait:self.J&&J.F&&J.get().state==2',600,'scrollTo(0,innerHeight*.6);J.stay(3.95);J.set(3.95,0,1);0',2500]
for o,js in zip(A[::2],A[1::2]):
    steps+=['(()=>{const k=innerWidth/innerHeight<=.95?"t":"w",S=J.SHOT[k];self.S0=self.S0||JSON.stringify(S);Object.assign(S,JSON.parse(self.S0));'+js+';J.plan();J.F.lay="";J.set(3.95,0,1);J.set(3.90,0,1);return 0})()','wait:self.J.F.w>innerWidth*devicePixelRatio*.9',1500,'shot:'+o,'JSON.stringify([J.F.w,J.F.h,J.get().tags,J.get().u])']
run('/',W,H,steps,'k',dpr=D,cookie=False,opt=OPT)
