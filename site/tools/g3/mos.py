import os,sys,re,numpy as np,rasterio,cv2
from rasterio.vrt import WarpedVRT
from rasterio.transform import from_bounds
from rasterio.enums import Resampling
os.environ.update(AWS_NO_SIGN_REQUEST='YES',GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',GDAL_HTTP_MAX_RETRY='4',GDAL_HTTP_MULTIPLEX='YES',GDAL_CACHEMAX='600')
import glob
ca=os.path.expanduser('~/.ccr/ca-bundle.crt')
if os.path.exists(ca):os.environ.update(CURL_CA_BUNDLE=ca,GDAL_CURL_CA_INFO=ca)
import json,urllib.request
def items(day,plat):
    b=dict(collections=['sentinel-2-l2a'],bbox=[-122.09,43.46,-120.52,44.86],datetime=f'{day}T00:00:00Z/{day}T23:59:59Z',limit=50)
    r=urllib.request.Request('https://earth-search.aws.element84.com/v1/search',json.dumps(b).encode(),{'Content-Type':'application/json'})
    return [f for f in json.load(urllib.request.urlopen(r,timeout=60))['features'] if f['properties']['platform']==plat]
def mosaic(day,plat,box,w,h,bands=('red','green','blue')):
    out=np.zeros((h,w,3),np.float32);tf=from_bounds(*box,w,h)
    for f in sorted(items(day,plat),key=lambda f:f['properties'].get('s2:nodata_pixel_percentage',0)):
        L=[]
        for b in bands:
            a=f['assets'][b];u=a['href'].replace('https://sentinel-cogs.s3.us-west-2.amazonaws.com','/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com')
            with rasterio.open(u) as s, WarpedVRT(s,crs='EPSG:32610',transform=tf,width=w,height=h,resampling=Resampling.average if (box[2]-box[0])/w>11 else Resampling.cubic,nodata=0) as v:L.append(v.read(1).astype(np.float32))
            off=(a.get('raster:bands') or [{}])[0].get('offset',0)
        A=np.dstack(L);k=(A.min(2)>0)&(out.max(2)==0);out[k]=A[k];print(f['id'],off,f['properties'].get('earthsearch:boa_offset_applied'),flush=True)
    return out
BOX=(573000,4814000,698000,4967000)
