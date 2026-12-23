# look at the new opening on a stand-in page: python3 snapopen.py W H '[steps]' prefix [touch]
import sys,json,threading,http.server,os,hashlib,urllib.request
from playwright.sync_api import sync_playwright
ROOT=os.environ.get('ROOT','/home/claude');os.chdir(ROOT)
class Q(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.avif':'image/avif','.webp':'image/webp','.js':'text/javascript'}
    def log_message(self,*a):pass
    def translate_path(self,path):
        q=path.split('?')[0]
        if q=='/': path='/site/dev/open.html'
        return super().translate_path(path)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);port=srv.server_address[1];threading.Thread(target=srv.serve_forever,daemon=True).start()
C='/tmp/mock';os.makedirs(C,exist_ok=True)
def web(u):
    f=C+'/'+hashlib.md5(u.encode()).hexdigest()
    if not os.path.exists(f):
        if 'jamespagerealtor.com' in u:raise LookupError('not saved')
        d=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'jamespagerealtor-market-feed/1.0'}),timeout=60).read();open(f,'wb').write(d)
    return open(f,'rb').read()
def route(r):
    u=r.request.url
    try:
        if 'lights.json' in u:return r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=open('/home/claude/realestate/data/lights.json').read())
        if 'market.json' in u:return r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=open('/home/claude/realestate/data/market.json').read())
        if '/api-site/' in u:return r.fulfill(status=200,content_type='application/json',body=web('https://jamespagerealtor.com'+u[u.index('/api-site/'):]))
        if 'nationalmap' in u:return r.fulfill(status=200,content_type='image/jpeg',headers={'access-control-allow-origin':'*'},body=web(u))
        if 'img.chime.me' in u or 'cdn.chime' in u:return r.fulfill(status=200,content_type='image/jpeg',body=web(u))
        if u.startswith('http://127.0.0.1'):return r.continue_()
        return r.abort()
    except Exception as e:
        print('route',u[:120],str(e)[:120]);return r.abort()
OPT=os.environ.get('OPT','{"samples":0,"pixels":60000,"keep":true}');AIR=os.environ.get('AIR','{"size":512,"steps":26}')
def run(W,H,steps,pre,touch=False,dpr=1,init='',**kw):
    with sync_playwright() as p:
        WK=os.environ.get('ENGINE')=='webkit'
        b=p.webkit.launch() if WK else p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        if WK and touch: kw={**p.devices['iPhone 15'],**kw};kw.pop('viewport',None);kw.pop('has_touch',None);kw.pop('device_scale_factor',None);kw.pop('default_browser_type',None)
        c=b.new_context(viewport={'width':W,'height':H},has_touch=touch,device_scale_factor=dpr,**kw);g=c.new_page();g.route('**/*',route)
        g.add_init_script('self.JO_OPT=%s;self.JO_AIR=%s;self.JOT=(x)=>{self.J=x};%s'%(OPT,AIR,init))
        g.on('console',lambda m:print('console',m.text[:400]) if m.type in('error','warning','log') and 'ERR_' not in m.text and 'GPU stall' not in m.text and '404' not in m.text else None);g.on('pageerror',lambda e:print('pageerror',str(e)[:700]))
        g.goto('http://127.0.0.1:%d/'%port)
        for s in steps:
            if isinstance(s,(int,float)): g.wait_for_timeout(s)
            elif s=='live': g.wait_for_function('self.J',timeout=60000)
            elif s.startswith('shot:'): g.screenshot(path='site/dev/%s_%s.jpg'%(pre,s[5:]),type='jpeg',quality=86)
            else: print(s[:70].replace('\n',' '),'=>',g.evaluate(s))
        b.close()
if __name__=='__main__': run(int(sys.argv[1]),int(sys.argv[2]),json.loads(sys.argv[3]),sys.argv[4],len(sys.argv)>5)
