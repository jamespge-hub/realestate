# the first screen on the real page at many sizes, no map: python3 hero.py [prefix]
import sys;sys.path.insert(0,'/home/claude/site/live');from rig import run
pre=sys.argv[1] if len(sys.argv)>1 else 'h';SZ=[(440,796,3),(440,772,3),(440,956,2),(390,664,2),(375,553,2),(360,640,2),(320,460,2)] if len(sys.argv)<3 else [tuple(map(float,x.split('x'))) for x in sys.argv[2].split(',')]
for w,h,d in SZ:
    run('/',w,h,[1600,'shot:%d_%d'%(w,h)],pre,dpr=d,cookie=False,init='HTMLCanvasElement.prototype.getContext=((g)=>function(t){return /webgl/.test(t)?null:g.apply(this,arguments)})(HTMLCanvasElement.prototype.getContext)')
