# the daylight ground: color from one clear Sentinel-2 day, fine detail from USGS aerials
import numpy as np,cv2,os,sys
from PIL import Image
from region import mos,BOX
from rasterio.enums import Resampling
D='/home/claude/realestate/site/home/geo/day/';os.makedirs(D+'s',exist_ok=True)
def tone(a):
    r=np.maximum(a/10000-np.float32([.004,.006,.010]),0.0005)*2.35      # a little air taken out
    l=(r*np.float32([.3,.55,.15])).sum(2,keepdims=True);r=np.maximum(l+(r-l)*1.22,0)
    r=r/np.power(1+np.power(r,3),1/3)                                    # snow keeps its shape
    return np.sqrt(np.clip(r,0,1))
def save(x,f,q):
    im=Image.fromarray((np.clip(x,0,1)*255+.5).astype(np.uint8));im.save(f,quality=q,speed=5,subsampling='4:2:0');print(f.split('geo/')[1],im.size,os.path.getsize(f)//1024,'KB',flush=True)
def half(x,w,h):return cv2.resize(x,(w,h),interpolation=cv2.INTER_AREA)
a=np.load('region.npy');g=a.max(2)==0
if g.any():a=cv2.inpaint((np.clip(a/6000,0,1)*255).astype(np.uint8),g.astype(np.uint8),9,cv2.INPAINT_TELEA).astype(np.float32)/255*6000*g[...,None]+a*~g[...,None]
t=tone(a.astype(np.float32));save(t,D+'region-4k.avif',62);save(half(t,2048,2508),D+'region.avif',60);save(half(t,1024,1254),D+'s/region.avif',58)
def fused(n,e,nn,w,k,px):
    raw=np.vstack([np.hstack([cv2.imread(f'n/{n}_{i}_{j}.png') for i in range(k)]) for j in range(k)])
    raw=cv2.resize(raw,(px,px),interpolation=cv2.INTER_AREA).astype(np.float32)/255;L=(raw[...,2]*.3+raw[...,1]*.55+raw[...,0]*.15)**2+.012
    q=w/px;s=mos((e,nn,e+w,nn+w),int(w/10),int(w/10),Resampling.nearest);S=cv2.resize(s,(px,px),interpolation=cv2.INTER_CUBIC);S=np.maximum(S,60)
    B=cv2.GaussianBlur(L,(0,0),8.5/q);r=np.clip(L/B,.35,2.3)**.92
    return tone((S*r[...,None]).astype(np.float32))
v=fused('valley',624000,4865000,24000,8,4096);save(v,D+'valley.avif',60);save(half(v,2048,2048),D+'s/valley.avif',56);cv2.imwrite('v.jpg',(v[1500:2300,1400:2600,::-1]*255).astype(np.uint8))
for n,e,nn,w in [['madras',644561,4937940,12],['prineville',668741,4901863,12],['redmond',641035,4897872,13],['sisters',611847,4901518,11],['bend',629038,4872417,15],['sunriver',620185,4851786,13],['lapine',613135,4831054,13]]:
    x=fused(n,e,nn,w*1000,4,2048);save(x,D+n+'.avif',56);save(half(x,1024,1024),D+'s/'+n+'.avif',54)
