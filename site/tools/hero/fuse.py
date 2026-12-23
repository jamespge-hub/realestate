# many neighbouring video frames -> one clean still at twice the size (real detail only, nothing invented)
import cv2,numpy as np,sys,time
f,t0,t1,tr,out=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]),sys.argv[5];S=2
c=cv2.VideoCapture(f);fps=c.get(cv2.CAP_PROP_FPS);a,b,r=int(t0*fps),int(t1*fps),int(tr*fps);c.set(cv2.CAP_PROP_POS_FRAMES,a);F=[]
for i in range(a,b+1):
    ok,x=c.read()
    if not ok:break
    F.append(x)
R=F[r-a];h,w=R.shape[:2];g=lambda x:cv2.cvtColor(x,cv2.COLOR_BGR2GRAY)
rg=g(R);ref=cv2.resize(R,(w*S,h*S),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
D=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);D.setFinestScale(0)
X,Y=np.meshgrid(np.arange(w*S,dtype=np.float32),np.arange(h*S,dtype=np.float32))
acc=ref.copy();W=np.ones((h*S,w*S,1),np.float32);t=time.time()
base=cv2.GaussianBlur(ref,(0,0),1.6)
for k,x in enumerate(F):
    if k==r-a:continue
    fl=D.calc(rg,g(x),None);fl=cv2.resize(fl,(w*S,h*S),interpolation=cv2.INTER_LINEAR)*S
    u=cv2.resize(x,(w*S,h*S),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
    m=cv2.remap(u,X+fl[...,0],Y+fl[...,1],cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE)
    d=np.abs(cv2.GaussianBlur(m,(0,0),1.6)-base).max(2,keepdims=True);q=np.exp(-(d/9.)**2)
    acc+=m*q;W+=q
o=acc/W;print(len(F),'frames',o.shape,'mean weight %.1f'%W.mean(),'%.0fs'%(time.time()-t))
np.save(out+'.npy',o.astype(np.float16))
b1=cv2.GaussianBlur(o,(0,0),1.3);b2=cv2.GaussianBlur(o,(0,0),3.2);s=o+.95*(o-b1)+.35*(o-b2)
cv2.imwrite(out+'.png',np.clip(s,0,255).astype(np.uint8));cv2.imwrite(out+'_one.png',cv2.resize(R,(w*S,h*S),interpolation=cv2.INTER_LANCZOS4))
