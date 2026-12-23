# the still pictures behind the live opening, drawn by the page's own code: python3 stills_open.py [w m t]
import sys,json,os,base64,io
sys.path.insert(0,'/home/claude/site/dev');SS=float(os.environ.get('SS','0'))
os.environ['AIR']='{"size":2048,"steps":56,"glyph":%d}'%(3 if SS else 1)
import snapopen
from playwright.sync_api import sync_playwright
from PIL import Image
SZ={'w':(2400,2530),'m':(1300,2020),'t':(900,2200)};HZ={'w':(2861,1215),'m':(1905,890),'t':(1802,810)};out='/home/claude/site/dev/stills';os.makedirs(out,exist_ok=True)
for k in (sys.argv[1:] or ['w','m','t']):
    W,H=SZ[k];TW={'w':3456,'m':2048,'t':1320}[k];R=TW/W*SS if SS else 1;os.environ['OPT']=json.dumps({'samples':4,'pixels':4e7,'keep':True,'ratio':R})
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        g=b.new_page(viewport={'width':W,'height':H});g.set_default_timeout(280000);g.route('**/*',snapopen.route)
        g.add_init_script('self.JO_KIND="'+k+'";self.JO_OPT=%s;self.JO_AIR=%s;self.JOT=(x)=>{self.J=x;x.F.ready=false;x.F.t0=1e9;}'%(os.environ['OPT'],os.environ['AIR']))
        g.on('pageerror',lambda e:print('pageerror',str(e)[:300]));g.goto('http://127.0.0.1:%d/'%snapopen.port);g.wait_for_function('self.J',timeout=200000);g.evaluate('([f,w,z,h])=>{J.F.opt.frame=(cw)=>({f:f*cw/w,h:z/h});J.F.lay=""}',[HZ[k][0],W,HZ[k][1],H])
        for n,d in [x for x in((('on',0),('o1',.25),('o2',.5),('o3',.75),('od',1)) if k=='t' else (('on',0),('od',1))) if not os.environ.get('ONLY') or x[0] in os.environ['ONLY'].split(',')]:
            r=g.evaluate("""(d)=>{const F=J.F;F.ready=true;F.t0=1e9;F.px=F.py=F.sx=F.sy=0;F.roll=0;for(let i=1;i<4;i++){F.t0=1e9;F.sx=F.sy=0;F.roll=0;J.set(0,d,0);J.frame(performance.now()+i*250);}F.ready=false;return [F.canvas.toDataURL('image/png'),F.w,F.h,F.clock]}""",d)
            i=Image.open(io.BytesIO(base64.b64decode(r[0].split(',')[1]))).convert('RGB');i=i.resize((TW,round(H*TW/W)),Image.LANCZOS) if SS else i;i.save(f'{out}/{n}-{k}.png');print(k,n,r[1:])
        b.close()
