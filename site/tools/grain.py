# a tile of film grain, one to three brightness steps, that keeps the compressed sky from showing steps: python3 grain.py
import numpy as np,zlib,struct
rng=np.random.default_rng(7);n=128
w=rng.random((n,n));f=np.fft.fft2(w);fx=np.fft.fftfreq(n)[:,None];fy=np.fft.fftfreq(n)[None];r=np.hypot(fx,fy);f*=np.clip(r/.28,0,1)**1.2;f[0,0]=0;w=np.fft.ifft2(f).real
q=np.digitize(w,np.quantile(w,[.25,.5,.75]));P=[(0,0,0,5),(255,255,255,0),(255,255,255,1),(255,255,255,3)];rows=b''
for y in range(n):
    b=bytearray(n//4)
    for x in range(n):b[x//4]|=int(q[y,x])<<(6-2*(x%4))
    rows+=b'\0'+bytes(b)
def ch(t,d):return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d))
open('/home/claude/site/out/home/grain.png','wb').write(b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',n,n,2,3,0,0,0))+ch(b'PLTE',b''.join(bytes(p[:3]) for p in P))+ch(b'tRNS',bytes(p[3] for p in P))+ch(b'IDAT',zlib.compress(rows,9))+ch(b'IEND',b''))
