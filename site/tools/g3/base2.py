import urllib.request,urllib.parse,os,time,numpy as np,cv2
from concurrent.futures import ThreadPoolExecutor
S='https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?'
J=[];A=[('valley',624000,4865000,24000,8)]+[(n,e,nn,w*1000,4) for n,e,nn,w in [['madras',644561,4937940,12],['prineville',668741,4901863,12],['redmond',641035,4897872,13],['sisters',611847,4901518,11],['bend',629038,4872417,15],['sunriver',620185,4851786,13],['lapine',613135,4831054,13]]]
for n,e,nn,w,k in A:
    s=w/k
    for j in range(k):
        for i in range(k):J.append((f'n/{n}_{i}_{j}.png',e+i*s,nn+w-(j+1)*s,s))
def get(a):
    f,e,nn,w=a
    if os.path.exists(f):return 1
    for i in range(7):
        try:
            d=urllib.request.urlopen(S+urllib.parse.urlencode(dict(bbox=f'{e},{nn},{e+w},{nn+w}',bboxSR=32610,imageSR=32610,size='1024,1024',format='png24',f='image')),timeout=90).read()
            if d[:4]==b'\x89PNG':open(f,'wb').write(d);return 1
        except Exception:time.sleep(1+i)
    print('miss',f,flush=True);return 0
with ThreadPoolExecutor(6) as ex:r=list(ex.map(get,J))
print('ALL',sum(r),len(r))
