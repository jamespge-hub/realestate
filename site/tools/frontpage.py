# the homepage's first Embed: python3 site/tools/frontpage.py <commit of the site files> -> site/embed/front.html
import re,sys
import os
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','')
def css():
    keep=[]
    for l in open(O+'home.css').read().split('\n'):
        t=l.strip()
        if re.match(r'(#app )?\.(jh|jg|jf)[-.{:\s]',t) and not t.startswith('#app .jh{order'):continue
        if t.startswith(('@keyframes jh-','.jl{')) and 'jh-' in t[:16]:continue
        keep.append(l)
    s='\n'.join(keep).replace(':has(.jh)',':has(.jo)').replace('@media(min-width:640px){.jh-dial,#app #askF','@media(min-width:640px){#app #askF').replace('@property --n{syntax:"<number>";inherits:true;initial-value:0}\n','')
    s=re.sub(r'@media\(hover:hover\)\{\}','',s)
    return re.sub(r'\n\s*\n+','\n',s)+open(O+'open.css').read()
def lean(s):return re.sub(r'\n\s*\n+','\n',re.sub(r'/\*.*?\*/','',s,flags=re.S)).strip()  # the notes stay in the repo
def page(base):return open(O+'open.html').read().replace('@@CSS@@',lean(css())).replace('@@B@@',base)
if __name__=='__main__':
    b=f'https://cdn.jsdelivr.net/gh/jamespge-hub/realestate@{sys.argv[1]}/site/';h=page(b);open(O+'embed/front.html','w').write(h);print(len(h),'chars')
