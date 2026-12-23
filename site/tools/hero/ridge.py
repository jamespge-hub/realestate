# the line where Mt. Bachelor meets the sky, so words can stand behind the mountain
import cv2,numpy as np
o=np.load('bach.npy').astype(np.float32);H,W=o.shape[:2]
L=cv2.GaussianBlur(o,(0,0),1.2);lab=cv2.cvtColor((np.clip(L,0,255)/255).astype(np.float32),cv2.COLOR_BGR2LAB)
g=np.zeros((H,W),np.float32)
for c,w in((0,1.),(1,1.6),(2,1.2)):
    y=cv2.Sobel(lab[...,c],cv2.CV_32F,0,1,ksize=3);x=cv2.Sobel(lab[...,c],cv2.CV_32F,1,0,ksize=3);g+=w*np.sqrt(y*y+x*x)
# a pixel is ridge when what is above it is smooth sky and what is below is not
tex=cv2.GaussianBlur(g,(0,0),3);up=np.vstack([np.zeros((14,W),np.float32),tex[:-14]])
e=np.clip(g,0,14)-1.35*np.clip(up,0,14)
y0,y1=520,1500;E=e[y0:y1];n=E.shape[0];D=np.full_like(E,-1e9);P=np.zeros(E.shape,np.int16)
px,py=2520,606-y0
def run(xs):
    d=np.full(n,-1e9,np.float32);d[py-6:py+7]=0;path={};back=[]
    for x in xs:
        best=d.copy();b=np.zeros(n,np.int16)
        for s in range(-4,5):
            t=np.full(n,-1e9,np.float32)
            if s>0:t[s:]=d[:-s]
            elif s<0:t[:s]=d[-s:]
            else:t=d.copy()
            t-=abs(s)*.35;m=t>best;best[m]=t[m];b[m]=s
        d=best+E[:,x];back.append(b)
    y=int(d.argmax());out=[]
    for x,b in zip(reversed(xs),reversed(back)):out.append((x,y));y=y-int(b[y])
    return out
r=dict(run(list(range(px,W-2)))+run(list(range(px,2,-1))))
ys=np.array([r.get(x,r.get(px)) for x in range(W)],np.float32)+y0
np.save('ridge.npy',ys);v=np.clip(o,0,255).astype(np.uint8).copy()
for x in range(W):cv2.circle(v,(x,int(ys[x])),1,(0,0,255),-1)
cv2.imwrite('/tmp/ridge.jpg',cv2.resize(v[480:1500,900:3840],None,fx=.6,fy=.6,interpolation=cv2.INTER_AREA));print(ys[2520],ys.min(),ys[::320])
