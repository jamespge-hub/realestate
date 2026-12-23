# the finished hero pictures and the ridge as a clip-path: python3 make.py dusk|day
import cv2,numpy as np,sys,os,base64
from PIL import Image
import grade as G
from grade import h,sm
H,W=G.H,G.W;o=G.o;r=G.r;land=G.land;Y=G.Y
OUT='/home/claude/site/out/home/'
def look(name):
    l=(o*[.2126,.7152,.0722]).sum(2,keepdims=True)
    s=cv2.GaussianBlur(G.SKY,(0,0),90);ls=(s*[.2126,.7152,.0722]).sum(2,keepdims=True);v=(ls/ls[:1000].mean())**.35
    if name=='dusk':stops=[(-1700,'#272f3c'),(-1000,'#323b49'),(-740,'#374252'),(-530,'#3d4959'),(-375,'#414e5f'),(-218,'#455263'),(-9,'#4b5768'),(200,'#5c6475'),(409,'#817986'),(514,'#96858d'),(670,'#ba958c'),(775,'#cd9e8a'),(853,'#d7a589'),(1000,'#dfa982'),(2160,'#dfa982')];warm=[1.06,.95,.88];dark=.97;lift=1.1;fs=.62
    else:stops=[(-900,'#6fa3b6'),(-300,'#8ab8c8'),(200,'#a6cbd4'),(620,'#cfdcd2'),(900,'#ecd8b8'),(2160,'#ecd8b8')];warm=[1.02,1.,.96];dark=1.06;lift=1.25;fs=.72
    ys=[a for a,_ in stops];cs=np.array([h(c) for _,c in stops])**2.2
    TOP=-1700;yy=np.arange(TOP,H,dtype=np.float64);g=np.stack([np.interp(yy,ys,cs[:,k]) for k in range(3)],1);n=81;kx=np.arange(-n*3,n*3+1);k=np.exp(-(kx/n)**2/2);k/=k.sum();p=np.pad(g,((n*3,n*3),(0,0)),'edge');ALL=(np.stack([np.convolve(p[:,c],k,'valid') for c in range(3)],1)**(1/2.2)).astype(np.float32)
    def sky(y):return ALL[(np.asarray(y)-TOP).astype(int)]
    g=sky(np.arange(H,dtype=np.float64)).reshape(H,1,3);S=g*v
    snow=sm(.42,.72,l);f=G.sat(o,fs)*np.array([.93,1.,.94]);f=f*(.8+.2*sm(.05,.6,l))*lift;n=G.sat(o,.82)*np.array(warm);q=f*(1-snow)+n*snow;q=q**1.08*dark
    c=np.clip(S*(1-land)+q*land,0,1).astype(np.float32);return c,sky,v
def save(im,f,q):
    im=(np.clip(im+np.random.default_rng(3).normal(0,.0035,im.shape[:2])[...,None],0,1)*255+.5).astype(np.uint8);Image.fromarray(im).save(OUT+f,quality=q,speed=1,subsampling='4:2:0');print(f,im.shape[1],im.shape[0],os.path.getsize(OUT+f),flush=True)
def cut(c,sky,v,x0,w,up,wo):
    # sky carried on upward for `up` source rows, forest melting into the page's black at the bottom
    e=np.linspace(0,1,up)[:,None,None]**1.5;t=sky(np.arange(-up,0,dtype=np.float64)).reshape(up,1,3)*(v[:1].mean()*(1-e)+v[:1,x0:x0+w]*e);p=np.vstack([t.astype(np.float32),c[:,x0:x0+w]])
    hh=round(p.shape[0]*wo/w);p=cv2.resize(p,(wo,hh),interpolation=cv2.INTER_AREA);y=np.linspace(0,1,hh)[:,None,None];return p
TOP0=560  # the photo starts 48 rows above the summit; the sky over it is a gradient in open.css
def poly(x0,w,n,eps):
    xs=np.linspace(0,w-1,n);ys=np.interp(xs+x0,np.arange(W),r)+2.6-TOP0;tot=H-TOP0;P=list(zip(xs/w*100,ys/tot*100));keep=[0]
    def rdp(a,b,e):
        (x1,y1),(x2,y2)=P[a],P[b];m=0;k=-1
        for i in range(a+1,b):
            d=abs(P[i][1]-(y1+(y2-y1)*(P[i][0]-x1)/(x2-x1)))
            if d>m:m=d;k=i
        if m>e:rdp(a,k,e);rdp(k,b,e)
        else:keep.append(b)
    rdp(0,n-1,eps);return 'polygon('+','.join(('%.2f'%P[i][0]).rstrip('0').rstrip('.')+'% '+('%.2f'%P[i][1]).rstrip('0').rstrip('.')+'%' for i in keep)+',100% 100%,0 100%)',len(keep)
def crop(c,x0,w,wo):
    p=c[TOP0:,x0:x0+w];return cv2.resize(p,(wo,round(p.shape[0]*wo/w)),interpolation=cv2.INTER_AREA)
def stops(c,sky,v,x0,w,up=1500):
    # the colour of the sky at some heights, counted in source rows from the summit
    e=np.linspace(0,1,up)[:,None,None]**1.5;t=sky(np.arange(-up,0)).reshape(up,1,3)*(v[:1].mean()*(1-e)+v[:1,x0:x0+w].mean()*e);out=[]
    for y in(-1500,-1000,-700,-450,-230,-40,110,240,350,450,540,630,720,810,900,1000):
        if y<0:col=t[y+up,0]
        else:
            m=land[y,x0:x0+w,0]<.01
            if m.sum()<40:break
            col=c[max(0,y-6):y+7,x0:x0+w][:,m].mean((0,1))
        out.append((y-608,'#%02x%02x%02x'%tuple(int(round(q*255)) for q in np.clip(col,0,1))))
    return out
if __name__=='__main__':
    n=sys.argv[1] if len(sys.argv)>1 else 'dusk';c,sky,v=look(n);sfx='' if n=='dusk' else 'd'
    for wo,f,q in((1320,'ht',56),(880,'ht2',50),(750,'ht0',48),(1800,'ht3',52)):save(crop(c,1290,2300,wo),f+sfx+'.avif',q)
    for wo,f,q in((2400,'hw',55),(1600,'hw2',52),(3456,'hw3',50)):save(crop(c,0,3840,wo),f+sfx+'.avif',q)
    a,na=poly(1290,2300,1150,.075);b,nb=poly(0,3840,1920,.075);print('outline points',na,nb,len(a),len(b));open('poly_t.txt','w').write(a);open('poly_w.txt','w').write(b)
    T=stops(c,sky,v,1290,2300);U=stops(c,sky,v,0,3840);print(T);print(U);import json;json.dump({'t':T,'w':U},open('sky.json','w'))
