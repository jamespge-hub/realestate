# the graded Mt. Bachelor pictures: python3 grade.py -> g_<name>.png (whole frame), front.png (mountain only)
import cv2,numpy as np,sys
o=np.load('bach.npy').astype(np.float32);H,W=o.shape[:2]
b1=cv2.GaussianBlur(o,(0,0),1.3);b2=cv2.GaussianBlur(o,(0,0),3.2);o=np.clip(o+.9*(o-b1)+.32*(o-b2),0,255)[...,::-1]/255.
r=np.load('ridge.npy').copy();a,b=2875,3030;r[a:b]=np.linspace(r[a],r[b],b-a);r=cv2.GaussianBlur(r.reshape(1,-1),(0,0),1.2).ravel()
r[:14]=r[14];r[-14:]=r[-15];Y=np.arange(H,dtype=np.float32)[:,None];land=np.clip((Y-r[None]-3.2)/2.6+.5,0,1)[...,None]
sm=lambda e0,e1,x:(lambda t:t*t*(3-2*t))(np.clip((x-e0)/(e1-e0),0,1))
def _sky():
    s=o.copy();lim=(r-9).astype(int)
    for x in range(W):s[lim[x]:,x]=s[max(lim[x]-1,0),x]
    return cv2.GaussianBlur(s,(0,0),4.)
SKY=_sky()
def sat(c,k):l=(c*[.2126,.7152,.0722]).sum(2,keepdims=True);return l+(c-l)*k
def grade(top,hor,sk,warm,dark,name,lift=1.,stops=None):
    l=(o*[.2126,.7152,.0722]).sum(2,keepdims=True)
    # sky: keep its own light, laid over a deeper gradient
    s=SKY;t=(np.clip((Y+260)/1320,0,1)**1.35)[...,None];g=np.array(top)*(1-t)+np.array(hor)*t
    if stops:
        ys=[a for a,_ in stops];cs=np.array([c for _,c in stops])**2.2;yy=Y.ravel();g=np.stack([np.interp(yy,ys,cs[:,k]) for k in range(3)],1)**(1/2.2);g=cv2.GaussianBlur(g.astype(np.float32).reshape(H,1,3),(1,0),sigmaX=.1,sigmaY=70).reshape(H,1,3)
    ls=(s*[.2126,.7152,.0722]).sum(2,keepdims=True);sky=g*(ls/ls[:1000].mean())**.45*(1-sk)+s*sk*.9
    # land: snow stays warm and bright, forest goes deep and quiet
    snow=sm(.42,.72,l);f=sat(o,.62)*np.array([.93,1.,.94]);f=f*(.8+.2*sm(.05,.6,l))*lift;n=sat(o,.82)*np.array(warm)
    q=f*(1-snow)+n*snow;q=q**1.08*dark;q=q*(1-.18*(1-sm(900,1500,Y)[...,None])*(1-snow))
    c=sky*(1-land)+q*land;c=np.clip(c,0,1);np.save(f'g_{name}.npy',c.astype(np.float16));cv2.imwrite(f'g_{name}.png',(c[...,::-1]*255+.5).astype(np.uint8));return c
h=lambda x:[int(x[i:i+2],16)/255 for i in(1,3,5)]
if __name__=='__main__':
    grade(h('#3f5a68'),h('#d8b998'),.18,[1.03,.99,.94],1.0,'deep')
    grade(h('#22323f'),h('#b98d72'),.10,[1.0,.92,.86],.86,'dusk')
    grade(h('#9fc0c8'),h('#ecd3b4'),.65,[1.02,1.,.96],1.04,'day')
    cv2.imwrite('land.png',(np.repeat(land,3,2)*255).astype(np.uint8))
