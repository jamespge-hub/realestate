"""Builds data/roads.bin.gz: the roads of Central Oregon as a small graph, for "A day from here" (site/day.js).
Source: OpenStreetMap (ODbL, (c) OpenStreetMap contributors), Overpass JSON files with `out body geom`. Run by hand when roads change: python3 build_roads.py r_*.json out.bin.gz"""
import json,sys,math,gzip,struct,re
from array import array
LA0,LO0,LAS,LOS=43.44,-121.96,1.47,1.37
W={}
for f in sys.argv[1:-1]:
    for e in json.load(open(f))['elements']:
        if e['type']=='way' and e.get('nodes') and e.get('geometry'):W[e['id']]=e
MPH={'motorway':65,'trunk':55,'primary':50,'secondary':45,'tertiary':38,'unclassified':32,'residential':25,'living_street':12}
def speed(t):
    h=t['highway'].replace('_link','');v=MPH[h];m=re.match(r'(\d+)',t.get('maxspeed',''))
    if m:v=int(m[1])
    if '_link' in t['highway'] and not m:v=30
    if t.get('surface') in('unpaved','gravel','dirt','ground','compacted','fine_gravel','sand','cinder'):v=min(v,25)
    # towns: signals, stops and turns. Open road: a little under the sign
    return v*(.62 if v<=25 else .68 if v<=35 else .88 if v<=45 else 1.0)
def dist(a,b):return math.hypot((a[0]-b[0])*111132,(a[1]-b[1])*111320*math.cos(math.radians(44.05)))
P={};use={}
for w in W.values():
    n=w['nodes'];g=w['geometry']
    for i,(k,p) in enumerate(zip(n,g)):
        P[k]=(p['lat'],p['lon']);use[k]=use.get(k,0)+(2 if i in(0,len(n)-1) else 1)
E=[]
for w in W.values():
    t=w['tags'];
    o=t.get('oneway');one=1 if o in('yes','1','true') or t.get('junction')=='roundabout' or t['highway']=='motorway' else -1 if o=='-1' else 0
    v=speed(t)*.44704;n=w['nodes'] if one>=0 else w['nodes'][::-1];s=0
    for i in range(1,len(n)):
        if use[n[i]]>1 or i==len(n)-1:
            q=n[s:i+1];s=i
            if not all(LA0<P[k][0]<LA0+LAS and LO0<P[k][1]<LO0+LOS for k in q):continue
            d=sum(dist(P[a],P[b]) for a,b in zip(q,q[1:]));E.append([q,d/v,abs(one)])
# join chains through nodes where only two pieces of the same direction meet
adj={}
for i,(q,_,_) in enumerate(E):adj.setdefault(q[0],set()).add(i);adj.setdefault(q[-1],set()).add(i)
for k in list(adj):
    a=adj[k]
    if len(a)!=2:continue
    i,j=a;A,B=E[i],E[j]
    if A[0][0]==A[0][-1] or B[0][0]==B[0][-1] or A[2]!=B[2]:continue
    if A[2]:
        if A[0][-1]!=k:A,B,i,j=B,A,j,i
        if A[0][-1]!=k or B[0][0]!=k:continue
        qa,qb=A[0],B[0]
    else:qa=A[0] if A[0][-1]==k else A[0][::-1];qb=B[0] if B[0][0]==k else B[0][::-1]
    if qa[0]==qb[-1] and len(qa)+len(qb)<6:continue
    E[i]=[qa+qb[1:],A[1]+B[1],A[2]];E[j]=None;end=qb[-1];adj[end].discard(j);adj[end].add(i);adj[k]=set()
E=[e for e in E if e]
# only what hangs together
nb={}
for q,_,_ in E:nb.setdefault(q[0],[]).append(q[-1]);nb.setdefault(q[-1],[]).append(q[0])
seen={};best=None
for k in nb:
    if k in seen:continue
    st=[k];c=[];seen[k]=1
    while st:
        x=st.pop();c.append(x)
        for y in nb[x]:
            if y not in seen:seen[y]=1;st.append(y)
    if best is None or len(c)>len(best):best=c
keep=set(best);E=[e for e in E if e[0][0] in keep]
def slim(q,tol):
    p=[P[k] for k in q]
    if len(p)<3:return p
    out=[0,len(p)-1];st=[(0,len(p)-1)];K=math.cos(math.radians(44.05))
    while st:
        a,b=st.pop();ax,ay=p[a][1]*K,p[a][0];dx,dy=p[b][1]*K-ax,p[b][0]-ay;L=math.hypot(dx,dy);m=0;mi=0
        for i in range(a+1,b):
            x,y=p[i][1]*K-ax,p[i][0]-ay;d=abs(x*dy-y*dx)/L if L else math.hypot(x,y)
            if d>m:m=d;mi=i
        if m*111132>tol:out.append(mi);st+=[(a,mi),(mi,b)]
    return [p[i] for i in sorted(out)]
ids=sorted(keep,key=lambda k:(int(P[k][0]*60),P[k][1]));ix={k:i for i,k in enumerate(ids)}
u=lambda p:(round((p[0]-LA0)/LAS*65535),round((p[1]-LO0)/LOS*65535))
E.sort(key=lambda e:ix[e[0][0]]);N=[u(P[k]) for k in ids];a=[];b=[];t=[];c=[];S=[]
for q,s,o in E:
    g=[u(p) for p in slim(q,12)][1:-1];a.append(ix[q[0]]);b.append(ix[q[-1]]);t.append(min(65535,round(s*10)));c.append((min(len(g),32767)<<1)|o);S+=g
z=lambda fmt,v:array(fmt,v).tobytes()
raw=struct.pack('<3I4d',len(N),len(E),len(S),LA0,LO0,LAS,LOS)+z('I',a)+z('I',b)+z('H',[x[0] for x in N])+z('H',[x[1] for x in N])+z('H',t)+z('H',c)+z('H',[x[0] for x in S])+z('H',[x[1] for x in S])
open(sys.argv[-1],'wb').write(gzip.compress(raw,9,mtime=0));print('ways',len(W),'nodes',len(N),'edges',len(E),'shape',len(S),'raw',len(raw),'gz',len(gzip.compress(raw,9)))
