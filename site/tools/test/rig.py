# the real live page, in the iPhone's engine, with my unpublished files swapped in.
# from rig import run;  run(path, W, H, steps, prefix, local=True)
import json,re,os,sys,mimetypes
from playwright.sync_api import sync_playwright
OUT='/home/claude/site/out/';REPO='/home/claude/realestate/site/'
UA='Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1'
sys.path.insert(0,'/home/claude/site')
import hashlib,urllib.request
def cached(u):
    '''answers already saved on this machine; only picture hosts are asked for anything new'''
    f='/tmp/mock/'+hashlib.md5(u.encode()).hexdigest()
    if not os.path.exists(f):
        if 'jamespagerealtor.com' in u:raise LookupError('not saved')
        open(f,'wb').write(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'jamespagerealtor-market-feed/1.0'}),timeout=60).read())
    return open(f,'rb').read()
def swap(html,path):
    """put the unpublished blocks in place of the published ones"""
    import importlib,frontpage;importlib.reload(frontpage)
    B='https://cdn.jsdelivr.net/gh/jamespge-hub/realestate@local/site/'
    if path=='/':
        a=html.index('<!-- James Page homepage opening');e=html.index('</details>',a)+10;html=html[:a]+frontpage.page(B)+html[e:]
    if path.startswith('/listing') and '<!-- James Page Buy page' in html:
        a=html.index('<!-- James Page Buy page');e=html.index('</section>',a)+10
        html=html[:a]+open(OUT+'buy.html').read().replace('@@CSS@@',open(OUT+'buy.css').read()).replace('@@B@@',B)+html[e:]
    return re.sub(r'realestate@[0-9a-f]{10}/site/',r'realestate@local/site/',html)
def run(path,W,H,steps,pre='r',local=True,dpr=3,ua=UA,init='',engine='webkit',cookie=True,opt=None,video=None,rm=False):
    os.makedirs('/home/claude/site/live/shots',exist_ok=True);logs=[]
    with sync_playwright() as p:
        if engine=='webkit':b=p.webkit.launch()
        else:b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=dpr,is_mobile=W<1000,has_touch=W<1000,user_agent=ua if W<1000 else None,reduced_motion='reduce' if rm else 'no-preference',**({'record_video_dir':video,'record_video_size':{'width':W,'height':H}} if video else {}))
        g=c.new_page();g.set_default_timeout(90000)
        def route(r):
            u=r.request.url
            if os.environ.get('RIGNOPIC') and u.endswith('.avif'):return r.abort()
            try:
                if local and 'jamespge-hub/realestate' in u and '/site/' in u:
                    f=u.split('/site/',1)[1].split('?')[0].replace('%2E','.');q=(REPO if f=='jp.css' else OUT)+f
                    if not os.path.exists(q):print('missing',f);return r.abort()
                    t={'.avif':'image/avif','.webp':'image/webp','.js':'text/javascript','.css':'text/css','.json':'application/json','.mp4':'video/mp4'}.get(os.path.splitext(q)[1],mimetypes.guess_type(q)[0] or 'application/octet-stream')
                    return r.fulfill(status=200,content_type=t,headers={'access-control-allow-origin':'*'},body=open(q,'rb').read())
                if 'jamespagerealtor.com' in u:
                    if r.request.resource_type=='document' and r.request.frame==g.main_frame:
                        h=open('/home/claude/site/live/snap/home_iphone.html').read();return r.fulfill(status=200,content_type='text/html; charset=utf-8',body=swap(h,path) if local else h)
                    if '/api-site/' in u:return r.fulfill(status=200,content_type='application/json',body=cached('https://jamespagerealtor.com'+u[u.index('/api-site/'):]))
                    return r.abort()
                if 'nationalmap' in u or 'img.chime.me' in u or 'cdn.chime' in u:return r.fulfill(status=200,content_type='image/jpeg',headers={'access-control-allow-origin':'*'},body=cached(u))
            except Exception as e:
                logs.append('route '+u[:80]+' '+repr(e)[:80]);return r.abort()
            try:return r.continue_()
            except Exception:pass
        g.route('**/*',route)
        if opt is not None:g.add_init_script('self.JO_OPT=%s;self.JO_AIR=%s;self.JOT=(x)=>{self.J=x};'%opt)
        if init:g.add_init_script(init)
        g.on('requestfailed',lambda r:logs.append('failed '+r.resource_type+' '+r.url[:140]) if r.resource_type in('script','stylesheet') and os.environ.get('RIGV') else None)
        g.on('pageerror',lambda e:(logs.append('pageerror '+str(e)[:300]),print('pageerror',str(e)[:300])));g.on('console',lambda m:logs.append(m.type+' '+m.text[:200]) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text else None)
        r=g.goto('https://jamespagerealtor.com'+path,wait_until='domcontentloaded')
        if r.status!=200:print('status',r.status);return
        if not cookie:g.add_style_tag(content='.cookie-authority,.ca{display:none!important}')
        g.evaluate('()=>{try{runGlobalScript()}catch(e){}try{runPageScript()}catch(e){}}')
        for s in steps:
            if isinstance(s,(int,float)):g.wait_for_timeout(s)
            elif s.startswith('shot:'):g.screenshot(path=f'/home/claude/site/live/shots/{pre}_{s[5:]}.jpg',type='jpeg',quality=88)
            elif s.startswith('tap:'):x,y=map(float,s[4:].split(','));g.touchscreen.tap(x,y)
            elif s.startswith('wait:'):g.wait_for_function(s[5:],timeout=90000)
            else:
                v=g.evaluate(s)
                if v not in(None,0):print(v if isinstance(v,str) else json.dumps(v))
        c.close();b.close()
    for l in logs[:8]:print('LOG',l)
