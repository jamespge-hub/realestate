import numpy as np,rasterio,cv2,sys
from rasterio.vrt import WarpedVRT
from rasterio.transform import from_bounds
from rasterio.enums import Resampling
BOX=(573000,4814000,698000,4967000)
def mos(box,w,h,rs):
    out=np.zeros((h,w,3),np.float32);tf=from_bounds(*box,w,h)
    for t in ('10TFP','10TFQ','10TEP','10TEQ','10TGP'):
        L=[]
        for b in ('red','green','blue'):
            with rasterio.open(f's2/{t}_{b}.tif') as s,WarpedVRT(s,crs='EPSG:32610',transform=tf,width=w,height=h,resampling=rs,nodata=0) as v:L.append(v.read(1).astype(np.float32))
        A=np.dstack(L);k=(A.min(2)>0)&(out.max(2)==0);out[k]=A[k]
    return out
if __name__=='__main__':
    a=mos(BOX,4096,5013,Resampling.average);print('gap',(a.max(2)==0).mean(),np.argwhere(a.max(2)==0).min(0) if (a.max(2)==0).any() else '');np.save('region.npy',a)
    print(np.percentile(a,[1,25,50,75,95,99],axis=(0,1)))
    x=np.clip(a/10000*2.6,0,1)**.5;cv2.imwrite('region.jpg',cv2.resize((x[...,::-1]*255).astype(np.uint8),(1000,1224),interpolation=cv2.INTER_AREA))
