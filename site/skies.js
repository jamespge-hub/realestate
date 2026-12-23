/* The sea of clouds, the letters standing in it and the lights of the homes for sale, added to the flight. Plain WebGL2, no libraries. */
(function () {
'use strict';
var K = window.CentralOregonFlight, P = K.prototype, VX = 1.9, RAD = Math.PI / 180, SPAN = 96;
function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
function rest() { return new Promise(function (go) { setTimeout(go, 0); }); }
var HEAD = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n#define VX 1.90\n';
var FULL = HEAD + 'out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,1.,1.);}';

/* one picture of cloud tops, 96 km wide, that repeats without a seam: r is height, g is slower swells, b and a are puffs */
var FS_NOISE = HEAD + [
'in vec2 uv;out vec4 o;',
'uvec2 pcg(uvec2 v){v=v*1664525u+1013904223u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;return v;}',
'vec2 h2(ivec2 p,int per,uint s){p=((p%per)+per)%per;uvec2 q=pcg(uvec2(p)+uvec2(s*7919u,s*104729u));return vec2(q)/4294967295.;}',
'float grad(vec2 p,int per,uint s){ivec2 i=ivec2(floor(p));vec2 f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);vec4 g;for(int k=0;k<4;k++){ivec2 c=ivec2(k&1,k>>1);vec2 a=h2(i+c,per,s)*6.2831853;g[k]=dot(vec2(cos(a.x),sin(a.x)),f-vec2(c));}return mix(mix(g.x,g.y,u.x),mix(g.z,g.w,u.x),u.y);}',
'float cell(vec2 p,int per,uint s){ivec2 i=ivec2(floor(p));vec2 f=fract(p);float m=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 c=ivec2(x,y);vec2 d=vec2(c)+h2(i+c,per,s)-f;m=min(m,dot(d,d));}return 1.-clamp(m,0.,1.);}',
'float fbm(vec2 p,int per,uint s,int n){float a=.5,r=0.;for(int i=0;i<n;i++){r+=a*grad(p,per,s+uint(i));p*=2.;per*=2;a*=.5;}return r;}',
'void main(){',
' vec2 w=uv+vec2(fbm(uv*14.,14,11u,4),fbm(uv*14.,14,17u,4))*.030;',
' float low=.5+fbm(w*7.,7,1u,4)*1.15,c1=cell(w*17.,17,23u),c2=cell(w*47.+.3,47,31u),c3=cell(w*121.+.7,121,41u),c4=cell(uv*331.,331,47u);',
' float bl=c1*.52+c2*.33+c3*.15,h=smoothstep(.18,.86,low)*.46+smoothstep(.34,.96,bl)*.50+c4*.04;',
' o=vec4(clamp(h,0.,1.),clamp(low,0.,1.),clamp(c2*.55+c3*.32+c4*.13,0.,1.),clamp(c3*.6+c4*.4,0.,1.));}'].join('\n');

var FS_CLOUD = function (sky, steps) { return HEAD + sky + [
'in vec2 uv;layout(location=0) out vec4 o0;uniform sampler2D uC,uD,uZ,uM;uniform vec3 uCam,uF,uR,uU,uSunC,uAmb,uMoonC;uniform vec4 uZB;uniform vec2 uTan;uniform vec4 uMist;uniform float uPx,uTop,uBot,uCov,uT,uZn,uZf,uFog,uKey,uFill,uTex,uCity,uDim,uGo,uWarm,uFr;',
'float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}',
'float alt(vec3 p){vec2 q=p.xz-uCam.xz;return p.y+dot(q,q)/12742.*VX;}',
/* how high the cloud tops stand over one spot */
'float top(vec2 q,float l){return mix(uBot,uTop,textureLod(uC,(q+uT*vec2(.011,.004))/96.,l).r);}',
/* small billows; the picture slides sideways with height, so they roll instead of standing up like grass */
'float puff(vec2 q,float h,float l){q+=uT*vec2(.016,.007);return textureLod(uC,(q+h*vec2(.62,.34))/7.38+.37,l).b*.56+textureLod(uC,(q.yx-h*vec2(.71,-.45))/5.17+.11,l+.3).b*.44;}',
'void clouds(out vec4 o){',
' vec2 q=uv*2.-1.;vec3 v=uF+uR*q.x*uTan.x+uU*q.y*uTan.y;float vl=length(v);vec3 n=v/vl;',
' float zz=texture(uD,uv).r,z=zz*2.-1.;float far=zz>=.99999?1e4:2.*uZn*uZf/((uZf+uZn)-z*(uZf-uZn));',
' float ht=mix(uBot,uTop,1.04),k=dot(v.xz,v.xz)/12742.*VX;',
' /* where the look enters and leaves the layer */',
' float t0=0.,t1=min(far,235.),A=k,B=v.y,C=uCam.y-ht,D=B*B-4.*A*C;o=vec4(0.,0.,0.,1.);',
' if(C>0.){if(D<=0.||B>0.)return;float s=sqrt(D);t0=2.*C/(-B+s);t1=min(t1,(-B+s)/(2.*A));}else t1=min(t1,(-B+sqrt(max(D,0.)))/(2.*A));',
' float C2=uCam.y-uBot+.35,D2=B*B-4.*A*C2;if(C2>0.){if(D2>0.&&B<0.)t1=min(t1,2.*C2/(-B+sqrt(D2)));}else t0=max(t0,(-B+sqrt(max(D2,0.)))/(2.*A));',
' if(t1<=t0)return;',
' vec3 L=normalize(vec3(uSun.x,max(uSun.y,.02),uSun.z));vec2 Lh=normalize(uSun.xz);float rs=L.y/length(L.xz),mu=dot(n,normalize(uSun));',
' float hg=.62+.38*mu*mu+.85*pow(max(mu,0.),5.)+1.5*pow(max(mu,0.),60.);',
' vec3 fd=normalize(vec3(v.x,.018,v.z));vec3 haze=sky(fd)*.70+uHor*.24;vec3 back=sky(normalize(vec3(-Lh.x,.16,-Lh.y))),front=(uGlo*.34+uAnt*.5)*uFill*smoothstep(-10.,-1.,uSunE),dome=uZen*1.9+uHor*.42+back*.42;',
' float g1=fract(ign(gl_FragCoord.xy)+uFr*.61803),g2=.62+.76*fract(g1*7.31+.37);float T=1.,t=t0+max(.03,t0*.010)*g1,dt;vec3 col=vec3(0.);',
' for(int i=0;i<'+steps+';i++){if(t>t1||T<.015)break;vec3 p=uCam+v*t;float h=alt(p),l=max(log2(max(t*vl*uPx/uTex,1e-3)),0.),nr=exp(-t*vl*.045),am=.36*nr,sf=mix(.24,.085,nr);',
'  float pf=nr>.02?puff(p.xz,h,max(l-3.7,0.)):.5;float H=top(p.xz,l)+(pf-.55)*am;float gap=h-H;dt=max(.028,t*.0105);',
'  if(gap>sf*.4){float sl=max(-(v.y+2.*k*t),.02);t+=max(dt*.6,min((gap-sf*.3)*.5/sl,.05+t*.04)*g2);continue;}',
'  float d=clamp((sf*.4-gap)/sf,0.,1.);d*=uCov;if(d>.004){',
'   h=mix(h,H,.55);float n1=.10+t*.004,n2=.45+t*.008,n3=1.7+t*.016;float s1=top(p.xz+Lh*n1,l)+(nr>.02?(puff(p.xz+Lh*n1,h,max(l-3.7,0.))-.55)*am:0.)-(h+rs*n1),s2=top(p.xz+Lh*n2,l+.7)-(h+rs*n2),s3=top(p.xz+Lh*n3,l+1.8)-(h+rs*n3);',
'   float tau=clamp(s1+.05,0.,.4)*6.5+clamp(s2+.05,0.,.5)*4.2+clamp(s3+.04,0.,.6)*2.6;',
'   float ha=texture(uZ,(p.xz-uZB.xy)*uZB.zw).r*20.-4.;float vis=smoothstep(ha-.55,ha+.95,uSunE);',
'   float hb=mix(uBot,uTop,textureLod(uC,(p.xz+uT*vec2(.011,.004))/96.,5.4).r),hs=top(p.xz,l+3.2),occ=clamp((hb-h)/.46+.38,0.,1.)*.5+clamp((hs-h)/.085+.34,0.,1.)*.5,dp=clamp(-gap/.30,0.,1.);',
'   float sg=clamp(.42-(s2+rs*n2+h-H)*2.1-(s1+rs*n1+h-H)*1.5*nr,0.,1.25);vec3 c=uSunC*vec3(1.,1.12,.86)*exp(-tau)*hg*vis*uKey*(.16+1.25*sg*sg)*(1.-.45*occ)+front*sg*(1.-.6*occ);c+=dome*(1.14-1.02*occ)*(1.-.35*dp)*uFill+uAmb*.10;',
'   c+=uMoonC*(1.08-.95*occ)*(1.-.4*dp)*.62;float gl=texture(uM,p.xz/vec2(125.,153.)).b;c+=vec3(1.,.50,.20)*gl*gl*uCity*.16*(.35+.65*occ);',
'   float fog=1.-exp(-t*vl*uFog);c=mix(c*uDim,haze,fog);',
'   float a=1.-exp(-d*dt*vl*mix(9.,26.,nr));col+=c*a*T;T*=1.-a;dt*=.7;}',
'  t+=dt;}',
' if(T>.02&&t<t1){float hm=uCam.y-mix(uBot,uTop,.52),dm=B*B-4.*A*hm,tm=(hm>0.&&dm>0.&&B<0.)?2.*hm/(-B+sqrt(dm)):t1;tm=clamp(tm,t,t1);float fg=1.-exp(-tm*vl*uFog);vec3 c=uSunC*vec3(1.,1.12,.86)*hg*uKey*.20*smoothstep(-.4,1.2,uSunE)+dome*uFill*.62+uAmb*.08+uMoonC*.34;col+=mix(c,haze,fg)*T;T=0.;}',
' if(T<.02){col/=1.-T;T=0.;}o=vec4(col,T);}',
/* inside the cloud: a veil that closes and opens in wisps */
'void main(){vec4 c=vec4(0.,0.,0.,1.);float m=0.;vec3 mc=vec3(0.);if(uMist.w>.001){vec2 q=uv*2.-1.;vec2 s=vec2(q.x*uTan.x,q.y*uTan.y)/(.22+uGo*.16);float w=textureLod(uC,s*.055+vec2(.21,.63)+uT*.0011,1.5).r*.6+textureLod(uC,s*.16+vec2(.71,.13)-uT*.0017,2.).r*.4;m=smoothstep(0.,1.,clamp(uMist.w*1.9-w*.9,0.,1.));mc=uMist.rgb*(.52+.96*w)+vec3(1.,.55,.21)*uWarm*exp(-(q.x*q.x*1.1+(q.y+.02)*(q.y+.02)*1.9))*(.35+1.3*w);}if(uCov>.002&&m<.99)clouds(c);if(m>0.){c.rgb=mix(c.rgb,mc,m);c.a*=1.-m;}o0=c;}'].join('\n'); };
/* lay the clouds over the picture; a tap that belongs to another distance counts for less, so ridges stay clean */
var FS_LAY = HEAD + 'in vec2 uv;uniform sampler2D uA,uD;uniform vec2 uS;uniform float uZn,uZf;out vec4 o;float dz(vec2 p){float z=texture(uD,p).r*2.-1.;return 1./(2.*uZn*uZf/((uZf+uZn)-z*(uZf-uZn)));}void main(){float z=dz(uv);vec4 c=texture(uA,uv)*.5;float w=.5;vec2 k[4];k[0]=vec2(1.2,.4);k[1]=vec2(-1.2,-.4);k[2]=vec2(-.4,1.2);k[3]=vec2(.4,-1.2);for(int i=0;i<4;i++){vec2 p=uv+uS*k[i];float g=.24*exp(-abs(dz(p)-z)/max(z,.004)*9.);c+=texture(uA,p)*g;w+=g;}o=c/w;}';

/* the four letters: a cut block with polished, rounded faces, traced through its own distance picture. The faces mirror the sky and the sea of clouds */
var VS_BLOCK = HEAD + 'layout(location=0) in vec3 a;uniform mat4 uVP;uniform vec3 uLo,uLx,uLz,uHa;out vec3 lp;void main(){lp=vec3(a.x*uHa.x,(a.y*.5+.5)*uHa.y,a.z*uHa.z);vec3 w=uLo+uLx*lp.x+vec3(0,1,0)*lp.y+uLz*lp.z;gl_Position=uVP*vec4(w,1.);}';
var FS_BLOCK = function (sky) { return HEAD + sky + [
'in vec3 lp;out vec4 o;uniform sampler2D uT,uC;uniform mat4 uVP;uniform vec3 uCam,uLo,uLx,uLz,uHa,uSunC,uAmb,uMoonC,uFl;uniform vec4 uTx;uniform float uKm,uDn,uBe,uRo,uPx,uHaze,uUp,uSea,uDrift,uLift;',
'float a2(vec2 p){return textureLod(uT,p*uTx.xy+uTx.zw,0.).r*uKm;}',
'vec3 env(vec3 r,vec3 W,float far){float y=.5*(r.y+sqrt(r.y*r.y+.004));vec3 s=sky(normalize(vec3(r.x,y,r.z)));float k=smoothstep(.03,-.05,r.y);if(k<.004)return s;float t=max(W.y-uSea,.06)/max(-r.y,.02);vec2 q=W.xz+r.xz*t+uDrift*vec2(.011,.004);float n=textureLod(uC,q/96.,clamp(log2(t*.8+1.),0.,6.)).r,m=textureLod(uC,q/21.,clamp(log2(t*3.6+1.),0.,7.)).b;vec3 c=uFl*mix(max(.34+1.05*n+.5*(m-.55),.12),.95,far);c=mix(c,s*.85+uFl*.12,1.-exp(-t*.011));return mix(s,c,k);}',
'void main(){vec3 rc=vec3(dot(uCam-uLo,uLx),uCam.y-uLo.y,dot(uCam-uLo,uLz)),rd=normalize(lp-rc),iv=1./rd,ta=(vec3(-uHa.x,0.,-uHa.z)-rc)*iv,tb=(vec3(uHa.x,uHa.y,uHa.z)-rc)*iv,mn=min(ta,tb),mx=max(ta,tb);',
' float t=max(max(mn.x,mn.y),max(mn.z,0.)),te=min(mx.x,min(mx.y,mx.z)),best=1e3,bt=t,hd=uHa.z-.001;bool hit=false;',
' for(int i=0;i<56;i++){vec3 p=rc+rd*t;float a=a2(p.xy),z=abs(p.z)-hd,d=max(max(a,z),(a+z+uBe)*.7071);float r=d/(t*uPx);if(r<best){best=r;bt=t;}if(r<.12){hit=true;break;}t+=max(d*.94,t*uPx*.35);if(t>te)break;}',
' float cv=hit?1.:clamp(.62-best*.75,0.,1.);if(cv<.01)discard;t=bt;vec3 p=rc+rd*t;float e=uKm*2.6,a=a2(p.xy),z=abs(p.z)-hd;',
' vec2 g=vec2(a2(p.xy+vec2(e,0))-a2(p.xy-vec2(e,0)),a2(p.xy+vec2(0,e))-a2(p.xy-vec2(0,e)));g/=max(length(g),1e-5);float sz=sign(p.z),w=max(t*uPx*1.4,uBe*.05);',
' float b=(a+z+uBe)*.7071,fr=smoothstep(-w,w,z-max(a,b)),sd=smoothstep(-w,w,a-max(z,b));float s=clamp(-a/uRo,0.,1.),la=(1.-s)*.985;vec3 ln=normalize(mix(vec3(g*la,sz*sqrt(1.-la*la)),vec3(g,0.),sd)+1e-5);',
' vec3 N=uLx*ln.x+vec3(0,1,0)*ln.y+uLz*ln.z,V=uLx*rd.x+vec3(0,1,0)*rd.y+uLz*rd.z,W=uCam+V*t,R=reflect(normalize(V+vec3(0.,uLift*step(p.y,uDn+uKm*199.),0.)),N);float nv=max(dot(-V,N),0.),F=.80+.20*pow(1.-nv,4.);',
' vec3 L=normalize(vec3(uSun.x,max(uSun.y,.01),uSun.z));float sd2=max(dot(N,L),0.);vec3 c=env(R,W,smoothstep(9.,27.,t))*F*vec3(1.,.985,.97);float lu=dot(c,vec3(.3,.5,.2)),dy=smoothstep(-7.,-1.,uSunE);c=mix(vec3(lu)*mix(vec3(.96,1.,1.06),vec3(.86,1.,1.14),dy),c,mix(.22,.07,dy));c*=mix(mix(.62,4.4,smoothstep(.03,.17,lu)),mix(.55,2.4,smoothstep(.10,.42,lu)),dy);',
' c+=uSunC*vec3(1.,1.5,1.25)*(sd2*sd2*.05+pow(max(dot(R,L),0.),40.)*.8+pow(max(dot(R,L),0.),240.)*4.)*smoothstep(-2.2,.4,uSunE);c+=uMoonC*(max(dot(N,uMoon),0.)*.62+pow(max(dot(R,uMoon),0.),14.)*1.2+pow(max(dot(R,uMoon),0.),120.)*3.);',
' float D=length(W-uCam),fog=1.-exp(-D*uHaze);vec3 fd=normalize(vec3(V.x,.018,V.z));float low=exp(-max(p.y-uDn,0.)/(uKm*36.))*.30;vec3 hz=sky(fd)*.62+uHor*.26;c=mix(c,mix(vec3(dot(hz,vec3(.3,.5,.2)))*vec3(.92,1.,1.1),hz,.25),clamp(fog*.10+low*.8,0.,.85));',
' cv*=uUp;vec4 q=uVP*vec4(W,1.);gl_FragDepth=cv>.5?clamp(q.z/q.w*.5+.5,0.,1.):1.;o=vec4(c*cv,cv);}'].join('\n'); };

/* homes for sale: one gold light each */
var VS_GOLD = HEAD + [
'layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform mat4 uVP;uniform vec3 uCam;uniform vec4 uWave,uPick;uniform float uK,uT,uGain;out vec3 col;',
'void main(){vec3 p=a.xyz;vec2 q=p.xz-uCam.xz;p.y-=dot(q,q)/12742.*VX;p.y-=.040*(1.-smoothstep(.7,3.6,length(p-uCam)));gl_Position=uVP*vec4(p,1.);float d=gl_Position.w,dd=d<3.4?3.4*pow(max(d,.2)/3.4,.42):d;',
' float on=clamp((uWave.z-length(p.xz-uWave.xy)-b.x*uWave.w)/1.1,0.,1.),pop=1.+2.6*exp(-pow((on-.45)/.22,2.));on=smoothstep(0.,.5,on);',
' float pk=uPick.w*step(distance(a.xz,uPick.xy),.0005);',
' float r=uK/max(dd,.25)*(1.25+1.1*pk),s=clamp(r,2.3,64.),e=min(1.,(r*r)/(s*s)+.10);float tw=1.+.10*sin(uT*(1.2+b.y*2.6)+b.x*40.);',
' col=mix(vec3(1.,.66,.26),vec3(1.,.80,.48),b.z)*e*tw*on*pop*uGain*(1.+1.4*pk)*exp(-d*.0045);gl_PointSize=on<.01?0.:s*2.4;}'].join('\n');
var FS_GOLD = HEAD + 'in vec3 col;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float g=exp(-r*26.)*5.2+exp(-r*5.)*.55*(1.-r)+exp(-r*1.8)*.07*(1.-r);o=vec4(col*g,0.);}';

function prog(me, v, f) { return me.prog(v, f); }
P.airUp = async function (o) {
  o = this.air = Object.assign({ size: 2048, steps: 56, half: 2 }, o || {}); var gl = this.gl, T2 = gl.TEXTURE_2D, n = o.size, me = this, SKY = K.SKY;
  this.Q = {}; this.sea = { top: 2.46, bot: 1.84, cov: 1, fog: .0082, key: .52, fill: .46, dim: 1 };
  var bake = this.prog(FULL, FS_NOISE); await rest();
  var t = this.tC = this.tex(T2, gl.REPEAT, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR), f = gl.createFramebuffer(), lv = Math.log2(n) + 1, b = 4; gl.texStorage2D(T2, lv, gl.RGBA8, n, n);
  // baked in strips, so the page never waits for it
  for (var y = 0; y < b * b; y++) { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, T2, t, 0); gl.viewport(0, 0, n, n); gl.enable(gl.SCISSOR_TEST); gl.scissor((y % b) * n / b, (y / b | 0) * n / b, n / b, n / b); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(bake.p); gl.bindVertexArray(this.none); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.flush(); await rest(); }
  gl.deleteFramebuffer(f); gl.bindTexture(T2, t); gl.generateMipmap(T2); await rest();
  if (o.glyph) this.glyph = o.glyph; await this.shade(); await this.block(o.word || 'Central Oregon'); await rest();
  this.Q.cloud = this.prog(FULL, FS_CLOUD(SKY, o.steps)); await rest(); this.Q.lay = this.prog(FULL, FS_LAY); await rest();
  this.Q.block = this.prog(VS_BLOCK, FS_BLOCK(SKY)); await rest(); this.Q.gold = this.prog(VS_GOLD, FS_GOLD); this.gold = { n: 0, gain: 0, wave: [0, 0, 0, 0], pick: [0, 0, 0, 0] };
};
/* how high the sun has to be before its light clears the peaks and reaches the cloud tops */
P.shade = async function () {
  var gl = this.gl, w = 240, h = 320, c = .25, x0 = 0, z0 = 38, A = new Uint8Array(w * h), az = 123.5 * RAD - 1.15 * RAD, sx = Math.sin(az), sz = -Math.cos(az), yc = 2.16, i, j, r;
  for (j = 0; j < h; j++) { for (i = 0; i < w; i++) { var x = x0 + (i + .5) * c, z = z0 + (j + .5) * c, m = -4; for (r = .4; r < 60; r *= 1.055) { var X = x + sx * r, Z = z + sz * r; if (X > 124 || Z > 152) break; var q = Math.atan((this.ground(X, Z) - yc - r * r / 12742) * VX / r) / RAD; if (q > m) m = q; } A[j * w + i] = clamp((m + 4) / 20 * 255, 0, 255); } if (j % 40 === 39) await rest(); }
  this.tZ = this.tex(gl.TEXTURE_2D, gl.CLAMP_TO_EDGE, gl.LINEAR, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, w, h, 0, gl.RED, gl.UNSIGNED_BYTE, A); this.zb = [x0, z0, 1 / (w * c), 1 / (h * c)];
};
/* distance to the outline of the letters, from the page's own typeface. Lines are split at \n; y counts up from the last line's base */
P.block = async function (words) {
  var gl = this.gl, gq = this.glyph || 1, z = 272 * gq, m = 40 * gq, lead = Math.round(z * .80), c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), f = '600 ' + z + 'px myFont-CrimsonText-SemiBold, "Crimson Text", Georgia, serif', i, j, L = words.split('\n');
  g.font = f; var tr = -.015 * z, W = 0, rows = L.map(function (t) { var x = 0, at = t.split('').map(function (h, k) { var o = x; x += (k + 1 < t.length ? g.measureText(h + t[k + 1]).width - g.measureText(t[k + 1]).width + tr : g.measureText(h).width); return o; }); W = Math.max(W, x); return { t: t, at: at, x: x }; });
  var a0 = g.measureText(L[0]), a1 = g.measureText(L[L.length - 1]), up = Math.ceil(a0.actualBoundingBoxAscent), dn = Math.ceil(a1.actualBoundingBoxDescent), w = Math.ceil(W) + m * 2, base = m + up + lead * (L.length - 1), h = base + dn + m, gate = null;
  c.width = w; c.height = h; g.font = f; g.fillStyle = '#fff'; rows.forEach(function (r, n) { var y = m + up + lead * n, x0 = (w - r.x) / 2; r.t.split('').forEach(function (s, k) { g.fillText(s, x0 + r.at[k], y); if (s === 'O') { var b = g.measureText('O'); gate = [(x0 + r.at[k] + (b.actualBoundingBoxRight - b.actualBoundingBoxLeft) / 2 - w / 2) / z, (base - y + b.actualBoundingBoxAscent * .5) / z]; } }); });
  var px = g.getImageData(0, 0, w, h).data, n = w * h, O = new Float64Array(n), I = new Float64Array(n), big = 1e12; for (i = 0; i < n; i++) { var a = px[i * 4 + 3] / 255; O[i] = a === 1 ? 0 : a === 0 ? big : Math.pow(Math.max(0, .5 - a), 2); I[i] = a === 1 ? big : a === 0 ? 0 : Math.pow(Math.max(0, a - .5), 2); }
  var M = Math.max(w, h), F = new Float64Array(M), V = new Uint16Array(M), Z = new Float64Array(M + 1), line = function (d, o, s, n) { var k = 0, q, r; V[0] = 0; Z[0] = -big; Z[1] = big; for (q = 0; q < n; q++) F[q] = d[o + q * s]; for (q = 1; q < n; q++) { var u; do { r = V[k]; u = (F[q] - F[r] + q * q - r * r) / (q - r) / 2; } while (u <= Z[k] && --k > -1); k++; V[k] = q; Z[k] = u; Z[k + 1] = big; } for (q = 0, k = 0; q < n; q++) { while (Z[k + 1] < q) k++; r = V[k]; d[o + q * s] = F[r] + (q - r) * (q - r); } };
  for (var e = 0; e < 2; e++) { var d = e ? I : O; await rest(); for (i = 0; i < w; i++) line(d, i, w, h); await rest(); for (j = 0; j < h; j++) line(d, j * w, 1, w); }
  await rest(); var S = new Float32Array(n); for (i = 0; i < n; i++) S[i] = Math.sqrt(O[i]) - Math.sqrt(I[i]);
  var S2 = new Float32Array(n), kr = [.06, .24, .4, .24, .06]; [[1, S, S2], [w, S2, S]].forEach(function (d) { for (j = 2; j < h - 2; j++) for (i = 2; i < w - 2; i++) { var a = 0, o = j * w + i; for (var q = -2; q < 3; q++) a += d[1][o + q * d[0]] * kr[q + 2]; d[2][o] = a; } });
  if (gq !== 1) for (i = 0; i < n; i++) S[i] /= gq;
  if (this.tB) gl.deleteTexture(this.tB); this.tB = this.tex(gl.TEXTURE_2D, gl.CLAMP_TO_EDGE, gl.LINEAR, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, w, h, 0, gl.RED, gl.FLOAT, S);
  // sizes in ems; gate is the middle of the O, the way through: right of the middle, and up from the line
  this.B = { w: w, h: h, z: z, wide: W / z, base: base + dn + 2, dn: dn + 2, gate: gate || [0, .3], say: words };
  if (this.vB) return; var q = [], face = [[0, 1, 2, 2, 1, 3], [4, 6, 5, 5, 6, 7], [0, 2, 4, 4, 2, 6], [1, 5, 3, 3, 5, 7], [0, 4, 1, 1, 4, 5], [2, 3, 6, 6, 3, 7]]; face.forEach(function (s) { s.forEach(function (v) { q.push(v & 1 ? 1 : -1, v & 2 ? 1 : -1, v & 4 ? 1 : -1); }); });
  this.vB = gl.createVertexArray(); gl.bindVertexArray(this.vB); var bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(q), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
};
/* stand the word at a place (scene km), so many km to the em, turned to face a heading */
P.stand = function (x, z, y, em, face) { var a = face * RAD; this.word = { x: x, z: z, y: y, em: em, lx: [Math.cos(a), 0, Math.sin(a)], lz: [-Math.sin(a), 0, Math.cos(a)], up: 1 }; };
P.homes = function (list) {
  var a = [], b = [], me = this, s = 7, r = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
  list.forEach(function (h) { a.push(h[0], me.ground(h[0], h[1]) * VX + .05, h[1], 1); b.push(r(), r(), r(), 0); }); this.gold.v = this.points(a, b, true); this.gold.n = list.length; this.gold.at = a;
};
/* put one light exactly where its home is */
P.settle = function (i, x, z) { var g = this.gold, gl = this.gl, q = [x, this.ground(x, z) * VX + .05, z, 1]; if (!g.v) return; for (var k = 0; k < 4; k++) g.at[i * 4 + k] = q[k]; gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, g.v.b[0]); gl.bufferSubData(gl.ARRAY_BUFFER, i * 16, new Float32Array(q)); };
P.addLights = function (x) {
  var gl = this.gl, T2 = gl.TEXTURE_2D, S = x.S, w = this.word, B = this.B, p, u, me = this; if (!this.Q) return;
  if (w && w.up > .003 && this.Q.block) {
    var dx = w.x - x.cam[0], dz = w.z - x.cam[2], k = w.em / B.z, hw = (B.w / 2 - 4) * k, hh = (B.base - 4) * k, dep = w.em * .085, lo = [w.x, w.y - B.dn * k - (dx * dx + dz * dz) / 12742 * VX, w.z];
    p = this.Q.block; u = p.u; gl.useProgram(p.p); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.enable(gl.CULL_FACE); gl.cullFace(gl.FRONT);
    this.skyU(u); gl.uniformMatrix4fv(u.uVP, false, x.VP); this.set3(u.uCam, x.cam); this.set3(u.uLo, lo); this.set3(u.uLx, w.lx); this.set3(u.uLz, w.lz); this.set3(u.uHa, [hw, hh, dep]); this.set3(u.uSunC, S.sc); this.set3(u.uAmb, S.amb); this.set3(u.uMoonC, S.mc);
    var d = S.day; this.set3(u.uFl, [0, 1, 2].map(function (i) { return (S.zen[i] * 1.4 + S.hor[i] * .5 + S.ant[i] * .7) * .55 + S.sc[i] * .32 + S.mc[i] * .55; })); gl.uniform1f(u.uRo, w.em * .052); gl.uniform1f(u.uSea, (this.sea.bot * .45 + this.sea.top * .55) * VX); gl.uniform1f(u.uDrift, x.T || 0); this.bind(1, T2, this.tC, u.uC);
    gl.uniform4f(u.uTx, 1 / (k * B.w), -1 / (k * B.h), .5, B.base / B.h); gl.uniform1f(u.uKm, w.em / 272); gl.uniform1f(u.uDn, B.dn * k); gl.uniform1f(u.uBe, w.em * .030); gl.uniform1f(u.uPx, x.ty * 2 / this.h); gl.uniform1f(u.uHaze, .0040); gl.uniform1f(u.uLift, B.say.indexOf('\n') < 0 ? 0 : this.lift !== undefined ? this.lift : Math.min(.16, 218 * w.em / 272 / Math.sqrt(dx * dx + dz * dz))); gl.uniform1f(u.uUp, w.up); this.bind(0, T2, this.tB, u.uT);
    gl.bindVertexArray(this.vB); gl.drawArrays(gl.TRIANGLES, 0, 36); gl.disable(gl.CULL_FACE); gl.depthMask(false); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
  }
  var g = this.gold; if (g && g.n && g.gain > .003) {
    p = this.Q.gold; u = p.u; gl.useProgram(p.p); gl.uniformMatrix4fv(u.uVP, false, x.VP); this.set3(u.uCam, x.cam); gl.uniform1f(u.uK, x.pix * .020); gl.uniform1f(u.uT, Math.max(0, x.T - (this.t0 || 0))); gl.uniform1f(u.uGain, g.gain); gl.uniform4fv(u.uWave, g.wave); gl.uniform4fv(u.uPick, g.pick); gl.bindVertexArray(g.v.v); gl.drawArrays(gl.POINTS, 0, g.n);
  }
};
P.airRoom = function () {
  var gl = this.gl, T2 = gl.TEXTURE_2D; if (this.dw === this.w && this.dh === this.h) return; this.dw = this.w; this.dh = this.h;
  if (this.fd) { gl.deleteTexture(this.fd.t); gl.deleteFramebuffer(this.fd.f); this.drop(this.fc); }
  var t = this.tex(T2, gl.CLAMP_TO_EDGE, gl.NEAREST, gl.NEAREST), f = gl.createFramebuffer(); gl.texImage2D(T2, 0, gl.DEPTH_COMPONENT24, this.w, this.h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
  gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, T2, t, 0); this.fd = { t: t, f: f };
  var h = this.air.half; this.fc = this.target(Math.max(2, Math.round(this.w / h)), Math.max(2, Math.round(this.h / h)));
};
P.addAir = function (x) {
  var s = this.sea; var ms = s.mist || [0, 0, 0, 0]; if (!this.Q || !this.Q.lay || (s.cov <= .002 && ms[3] <= .001)) return; var gl = this.gl, T2 = gl.TEXTURE_2D, S = x.S; this.airRoom();
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, (this.fm || this.fa).f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.fd.f); gl.blitFramebuffer(0, 0, this.w, this.h, 0, 0, this.w, this.h, gl.DEPTH_BUFFER_BIT, gl.NEAREST);
  gl.bindFramebuffer(gl.FRAMEBUFFER, this.fc.f); gl.viewport(0, 0, this.fc.w, this.fc.h); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
  var p = this.Q.cloud, u = p.u; gl.useProgram(p.p); gl.bindVertexArray(this.none); this.skyU(u); this.bind(0, T2, this.tC, u.uC); this.bind(1, T2, this.fd.t, u.uD); this.bind(2, T2, this.tZ, u.uZ); this.bind(3, T2, this.tM, u.uM);
  this.set3(u.uCam, x.cam); this.set3(u.uF, x.F); this.set3(u.uR, x.R); this.set3(u.uU, x.U); this.set3(u.uSunC, S.sc); this.set3(u.uAmb, S.amb); this.set3(u.uMoonC, S.mc); gl.uniform4fv(u.uZB, this.zb);
  gl.uniform2f(u.uTan, x.tx, x.ty); gl.uniform1f(u.uPx, x.ty * 2 / this.fc.h); gl.uniform1f(u.uTex, SPAN / this.air.size); gl.uniform1f(u.uTop, s.top * VX); gl.uniform1f(u.uBot, s.bot * VX); gl.uniform1f(u.uCov, s.cov); gl.uniform1f(u.uT, Math.max(0, x.T - (this.t0 || 0))); gl.uniform1f(u.uZn, x.zn); gl.uniform1f(u.uZf, x.zf); gl.uniform1f(u.uFog, s.fog); gl.uniform1f(u.uKey, s.key); gl.uniform1f(u.uFill, s.fill); gl.uniform1f(u.uCity, S.city); gl.uniform1f(u.uDim, s.dim); gl.uniform4fv(u.uMist, ms); gl.uniform1f(u.uGo, s.go || 0); gl.uniform1f(u.uWarm, s.warm || 0); this.fr = ((this.fr || 0) + 1) % 64; gl.uniform1f(u.uFr, x.T > (this.t0 || 0) && !this.opt.keep ? this.fr : 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, this.fa.f); gl.viewport(0, 0, this.w, this.h); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.SRC_ALPHA, gl.ZERO, gl.ONE);
  p = this.Q.lay; u = p.u; gl.useProgram(p.p); this.bind(0, T2, this.fc.t, u.uA); this.bind(1, T2, this.fd.t, u.uD); gl.uniform2f(u.uS, 1 / this.fc.w, 1 / this.fc.h); gl.uniform1f(u.uZn, x.zn); gl.uniform1f(u.uZf, x.zf); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.BLEND);
};
})();
