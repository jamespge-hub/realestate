# finished pictures to AVIF: python3 pack.py t [w m]
import sys,os
from PIL import Image
d='/home/claude/site/dev/stills/';o='/home/claude/site/out/home/'
for k in sys.argv[1:]:
    for n in('on','o1','o2','o3','od') if k=='t' else ('on','od'):
        i=Image.open(f'{d}{n}-{k}.png').convert('RGB')
        for nm,w,q in ({'t':[('t',1320,64),('t2',880,62)],'m':[('m',2048,58)],'w':[('w',2400,58),('w3',3456,54)]}[k]):
            j=i if i.width==w else i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
            j.save(f'{o}{n}-{nm}.avif',quality=q,speed=4,subsampling='4:2:0');print(n,nm,j.size,os.path.getsize(f'{o}{n}-{nm}.avif')//1024,'KB')
