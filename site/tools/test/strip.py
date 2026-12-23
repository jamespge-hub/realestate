# frames from a film, every `step` ms from the pink mark on: python3 strip.py in.webm out.png step count cols
import sys,glob,subprocess
from PIL import Image
f,o,st,n,cols=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
subprocess.run('rm -rf /tmp/fr;mkdir /tmp/fr;ffmpeg -v error -i %s -vf fps=25 /tmp/fr/%%04d.png'%f,shell=True,check=True)
F=sorted(glob.glob('/tmp/fr/*.png'));k=next((i for i,x in enumerate(F) if (lambda p:p[0]>190 and p[1]<90 and p[2]>190)(Image.open(x).convert('RGB').getpixel((5,5)))),0);print(len(F),'mark at',k)
S=[F[min(k+int(i*st/40),len(F)-1)] for i in range(n)];a=Image.open(S[0]);w=264 if a.height>a.width else 480;h=round(a.height*w/a.width);r=(n+cols-1)//cols;s=Image.new('RGB',(w*cols+10*(cols-1),h*r+10*(r-1)),'white')
for i,x in enumerate(S):s.paste(Image.open(x).convert('RGB').resize((w,h),Image.LANCZOS),((i%cols)*(w+10),(i//cols)*(h+10)))
s.save(o)
