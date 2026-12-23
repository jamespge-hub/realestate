import sys,glob,os,subprocess;sys.path.insert(0,'/home/claude/site/live');from rig import run
W,H,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];d='/tmp/film';subprocess.run(['rm','-rf',d]);os.makedirs(d)
run('/',W,H,['wait:self.J&&J.get().state==2',2500,'(()=>{const b=document.createElement("div");b.id="mk";b.style.cssText="position:fixed;left:0;top:0;width:12px;height:12px;background:#f0f;z-index:99999";document.body.append(b);document.querySelector(".jo-fly").click();return 0})()',6000],'v',dpr=1,cookie=False,opt=('{"samples":0,"pixels":%s}'%(sys.argv[4] if len(sys.argv)>4 else 60000),'{}'),video=d)
os.replace(glob.glob(d+'/*.webm')[0],out);print(os.path.getsize(out))
