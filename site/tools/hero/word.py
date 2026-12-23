# the hero words as outlines, from Crimson Text Regular (open licence), kerned, both phone lines cut to one measure
import uharfbuzz as hb,json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
P='/home/claude/hero/f/fontsource-crimson-text-5.3.1/package/files/crimson-text-latin-400-normal.woff2'
F=TTFont(P);F.flavor=None;F.save('/tmp/ct.ttf');F=TTFont('/tmp/ct.ttf');GS=F.getGlyphSet();U=F['head'].unitsPerEm;face=hb.Face(open('/tmp/ct.ttf','rb').read());font=hb.Font(face)
def line(t,tr):
    b=hb.Buffer();b.add_str(t);b.guess_segment_properties();hb.shape(font,b,{'kern':True,'liga':False});x=0;out=[]
    for i,p in zip(b.glyph_infos,b.glyph_positions):out.append((F.getGlyphName(i.codepoint),x+p.x_offset));x+=p.x_advance+tr*U
    return out
def box(L):
    x0=y0=1e9;x1=y1=-1e9
    for n,x in L:
        bp=BoundsPen(GS);GS[n].draw(bp)
        if bp.bounds:a,b,c,d=bp.bounds;x0=min(x0,a+x);y0=min(y0,b);x1=max(x1,c+x);y1=max(y1,d)
    return x0,y0,x1,y1
def path(L,s,ox,oy):
    r=[]
    for n,x in L:
        sp=SVGPathPen(GS,ntos=lambda v:('%.1f'%v).rstrip('0').rstrip('.') or '0');GS[n].draw(TransformPen(sp,(s,0,0,-s,ox+x*s,oy)));r.append(sp.getCommands())
    return ''.join(r)
xh=F['OS/2'].sxHeight;cap=F['OS/2'].sCapHeight;print('em',U,'x',xh,'cap',cap)
# phones: two lines, each 1000 wide
o=line('Oregon',-.035);bo=box(o);so=1000/(bo[2]-bo[0]);lo,hi=-.08,.08
for _ in range(50):
    m=(lo+hi)/2;c=line('Central',m);bc=box(c);w=(bc[2]-bc[0])*so
    if w<1000:lo=m
    else:hi=m
em=so*U;pitch=.825*em;top=bc[3]*so;H=top+pitch;print('phone: em',round(em,1),'tracking of Central',round(m,4),'height to the baseline',round(H,1),'pitch',round(pitch,1))
T=path(c,so,-bc[0]*so,top)+path(o,so,-bo[0]*so,top+pitch)
# computers: one line, 2000 wide
q=line('Central Oregon',-.04);bq=box(q);sq=2000/(bq[2]-bq[0]);h=bq[3]*sq;print('computer: em',round(sq*U,1),'height to the baseline',round(h,1))
W=path(q,sq,-bq[0]*sq,h)
json.dump({'t':T,'w':W,'th':H,'wh':h,'tem':em,'wem':sq*U},open('word.json','w'));print(len(T),len(W))
