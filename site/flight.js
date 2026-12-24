/* A night flight over the real Central Oregon terrain. Plain WebGL2, no libraries. */
(function () {
'use strict';
var VX = 1.9, TW = 1000, TH = 1224, CELL = 0.125, N = 32, NX = 31, NZ = 38, RAD = Math.PI / 180, E0 = 573, N1 = 4967;
var LAT = 44.06 * RAD, GRID = 1.15 * RAD; // map grid north sits a little east of true north here
function mix(a, b, t) { return a + (b - a) * t; }
function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
// a breath between the heavy steps, so taps and scrolling are never held up
function rest() { return new Promise(function (go) { setTimeout(go, 0); }); }
function smooth(a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }

/* sky and light colours, keyed to how high the sun is */
var KEY = [
  [-18, [.0036, .0068, .0185], [.0150, .0275, .0580], [0, 0, 0], [0, 0, 0]],
  [-12, [.0050, .0104, .0290], [.0190, .0335, .0700], [.050, .020, .010], [0, 0, 0]],
  [-8, [.0085, .0210, .0620], [.0300, .0520, .1100], [.185, .064, .012], [.003, .002, .005]],
  [-5, [.0180, .0480, .1320], [.0700, .1020, .1950], [.340, .118, .016], [.034, .016, .026]],
  [-2, [.0270, .0720, .2000], [.0820, .1180, .2250], [.560, .215, .045], [.150, .056, .070]],
  [.5, [.0400, .1100, .2900], [.1150, .1640, .2950], [.950, .420, .130], [.225, .086, .092]],
  [4, [.0600, .1700, .4200], [.2200, .2900, .4400], [1.25, .760, .380], [.080, .046, .044]],
  [10, [.1000, .2700, .6200], [.4200, .5400, .7000], [.900, .720, .500], [0, 0, 0]],
  [24, [.1100, .3600, .9500], [.6200, .9200, 1.340], [.200, .190, .170], [0, 0, 0]]
];
var SUN = [[-2.2, [0, 0, 0]], [-1.4, [.70, .170, .130]], [-.5, [1.55, .440, .300]], [1, [1.95, .720, .400]], [3, [2.35, 1.15, .650]], [6, [3.4, 2.2, 1.45]], [12, [3.8, 3.1, 2.4]], [26, [4.1, 3.75, 3.2]]];
var AMB = [[-12, [.030, .043, .080]], [-8, [.034, .051, .098]], [-5, [.046, .070, .135]], [-2, [.066, .102, .195]], [.5, [.092, .136, .245]], [4, [.170, .220, .330]], [10, [.380, .430, .520]], [26, [.47, .53, .62]]];
function key(T, k, x) {
  var i = 0; while (i < T.length - 2 && x > T[i + 1][0]) i++;
  var a = T[i], b = T[i + 1], t = clamp((x - a[0]) / (b[0] - a[0]), 0, 1);
  return [mix(a[k][0], b[k][0], t), mix(a[k][1], b[k][1], t), mix(a[k][2], b[k][2], t)];
}

/* where the camera waits: town easting, northing and height, then heading, km back, and degrees down to the town */
var SHOTS = [
  { e: 648.4, n: 4943.9, g: .685, a: 267, d: 14, u: 7.4 },
  { e: 672.7, n: 4907.5, g: .878, a: 253, d: 13.5, u: 8.6 },
  { e: 645.7, n: 4903.8, g: .915, a: 250, d: 17, u: 7.6 },
  { e: 615.7, n: 4905.2, g: .971, a: 221, d: 11.5, u: 7.6 },
  { e: 635.2, n: 4879.7, g: 1.105, a: 265, d: 18.5, u: 8.0 },
  { e: 625.5, n: 4859.3, g: 1.271, a: 301, d: 12.5, u: 7.8 },
  { e: 620.6, n: 4836.6, g: 1.291, a: 336, d: 12.5, u: 7.8 }
];
var INTRO = { e: 648.4, n: 4934, g: .8, a: 262, d: 34, u: 9 }, OUTRO = { e: 622, n: 4884, g: 1.3, a: 292, d: 20, u: 7 };

var COMMON = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DArray;\n#define VX ' + VX.toFixed(2) + '\n';
var SKY = [
'uniform vec3 uZen,uHor,uGlo,uAnt,uSun,uMoon;uniform float uSunE,uMoonI;',
'vec3 sky(vec3 v){',
' float h=max(v.y,0.);vec2 d=normalize(v.xz+1e-5);float mu=dot(d,normalize(uSun.xz));',
' vec3 c=mix(uZen,uHor,exp(-h*5.2));',
' float side=pow(clamp(.5+.5*mu,0.,1.),2.6);',
' float dk=side*exp(-h*10.)*smoothstep(-13.,-6.,uSunE)*(1.-smoothstep(0.,7.,uSunE));c*=mix(vec3(1.),vec3(.90,.52,.20),dk);',
' c+=uGlo*exp(-h*15.)*side;',
' c+=uGlo*vec3(.30,.30,.42)*exp(-h*6.5)*side*side;',
' float back=smoothstep(.25,-.85,mu);',
' c+=uAnt*exp(-pow((h-.105)/.07,2.))*back*1.5;',
' c*=1.-.32*back*exp(-h*26.)*smoothstep(-7.,-1.,uSunE)*(1.-smoothstep(1.,5.,uSunE));',
' float m=max(dot(v,uMoon),0.);c+=vec3(.55,.66,.9)*(pow(m,900.)*.16+pow(m,60.)*.03+pow(m,7.)*.010)*uMoonI;',
' return c;}'].join('\n');

var VS_TERRAIN = COMMON + [
'layout(location=0) in vec3 a;layout(location=1) in vec4 t;',
'uniform sampler2D uH;uniform mat4 uVP;uniform vec3 uCam,uGr;out vec3 w;out float hh;flat out float lay;',
'void main(){ivec2 p=ivec2(t.xy+a.xy);float h=texelFetch(uH,p,0).r;hh=h;',
' w=vec3(uGr.x+float(p.x)*uGr.z,(h-a.z*.4)*VX,uGr.y+float(p.y)*uGr.z);vec2 q=w.xz-uCam.xz;w.y-=dot(q,q)/12742.*VX;',
' lay=t.z;gl_Position=uVP*vec4(w,1.);}'].join('\n');
var FS_TERRAIN = COMMON + SKY + [
'in vec3 w;in float hh;flat in float lay;uniform vec3 uCam;uniform sampler2D uN,uS,uM;uniform sampler2DArray uI,uW;uniform vec4 uIB[7],uNu;',
'uniform vec3 uAmb,uSunC,uMoonC;uniform float uCity,uHaze,uT,uNight,uFine,uQk,uDay;uniform sampler2D uX,uQ,uY;uniform vec4 uXB,uQB,uPk,uYB;out vec4 o;',
'float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}',
'void main(){',
' vec2 uv=w.xz/vec2(125.,153.);vec2 gx=dFdx(w.xz),gy=dFdy(w.xz);',
' vec2 g=texture(uN,w.xz*uNu.xy+uNu.zw).rg;vec2 g0=g;',
/* the volcanoes up close: slopes from the sharper survey */
' if(uFine>0.){vec2 fq=(w.xz-uXB.xy)*uXB.zw,fe=smoothstep(vec2(0.),vec2(.05),fq)*smoothstep(vec2(0.),vec2(.05),1.-fq);float fk=fe.x*fe.y;if(fk>0.){vec2 d=vec2(texture(uX,vec2(fq.x,fq.y*.5)).r,texture(uX,vec2(fq.x,.5+fq.y*.5)).r)*2.-1.;g=mix(g,sign(d)*d*d*1.7,fk);float D0=length(w-uCam),q0=exp(-D0*.075)*(.10+min(length(g),1.)*.45);g+=(vec2(vn(w.xz*41.),vn(w.xz*41.+31.7))-.5)*q0+(vec2(vn(w.xz*97.+3.),vn(w.xz*97.+61.7))-.5)*q0*.8;}}',
' vec4 m=texture(uM,uv);vec3 al=texture(uS,uv).rgb;float wat=m.a;',
' vec4 b=uIB[int(max(lay,0.))];vec2 q=(w.xz-b.xy)*b.z;vec2 ed=smoothstep(vec2(0.),vec2(.09),q)*smoothstep(vec2(0.),vec2(.09),1.-q);float k=lay<0.?0.:ed.x*ed.y;',
' vec3 ic=textureGrad(uI,vec3(q,max(lay,0.)),gx*b.z,gy*b.z).rgb;float iw=textureGrad(uW,vec3(q,max(lay,0.)),gx*b.z,gy*b.z).r;',
' al=mix(al,ic,k);wat=mix(wat,iw,k);if(uYB.w>0.){vec2 yq=(w.xz-uYB.xy)*uYB.z,ye=smoothstep(vec2(0.),vec2(.05),yq)*smoothstep(vec2(0.),vec2(.05),1.-yq);al=mix(al,textureGrad(uY,yq,gx*uYB.z,gy*uYB.z).rgb,ye.x*ye.y*uYB.w);}if(uQk>0.){vec2 qq=(w.xz-uQB.xy)*uQB.zw,qe=smoothstep(vec2(0.),vec2(.18),qq)*smoothstep(vec2(0.),vec2(.18),1.-qq);al=mix(al,textureGrad(uQ,qq,gx*uQB.zw,gy*uQB.zw).rgb,qe.x*qe.y*uQk);}al*=al;float l0=dot(al,vec3(.3,.5,.2));al=mix(al,l0*vec3(1.04,1.,.94),mix(.34,0.,uDay));al=mix(al,l0*vec3(.66,.98,1.30),uNight*.84);',
' vec3 V=w-uCam;float D=length(V);vec3 v=V/D;',
' float near=exp(-D*.16);float nz=vn(w.xz*9.)*.6+vn(w.xz*23.)*.4;',
' float lum=dot(al,vec3(.3,.5,.2));float sl=uFine>0.?mix(length(g0),length(g),.55)*.86:length(g);',
' float sn=smoothstep(1.42,2.02,hh+(lum-.10)*1.25+(nz-.5)*.22)*(1.-smoothstep(uFine>0.?.66:.75,uFine>0.?1.02:1.25,sl+(nz-.5)*uFine*.34));',
' sn*=mix(.55,1.,smoothstep(.03,.12,lum+(hh-1.9)*.10))*(1.-uDay);',
' al=mix(al,vec3(.80,.85,.93)*(.82+.6*min(lum,.35)),sn);al*=1.+(nz-.5)*.35*near;',
' vec3 n=normalize(vec3(-g.x*VX,1.,-g.y*VX));float ao=mix(.30,1.,m.g*m.g);',
' float ha=m.r*m.r*27.-3.;float vis=mix(smoothstep(ha-.30,ha+.42,uSunE),smoothstep(-1.,2.,uSunE),uDay);',
' vec3 L=uAmb*ao*(.55+.45*n.y);',
' L+=uMoonC*(max(dot(n,uMoon),0.)*(.85+uFine*1.5)+.15*max(uMoon.y,0.))*ao;',
' if(uFine>0.){vec2 sh=normalize(uSun.xz);float fs=dot(n.xz,sh)*1.6;L*=clamp(1.+fs*.55,.45,1.7);L+=(uZen*1.1+uHor*.32+uAnt*.55)*max(-fs,0.)*ao*uFine;L+=uGlo*max(fs,0.)*.30*ao*smoothstep(-9.,0.,uSunE);}',
' vec3 sd=normalize(vec3(uSun.x,max(uSun.y,.035),uSun.z));',
' L+=uSunC*(max(dot(n,sd),0.)*.94+.02)*vis*mix(.7,1.,ao);',
' vec3 c=al*L;',
' if(uPk.w>0.){vec2 pd=w.xz-uPk.xy;float p2=dot(pd,pd)/(uPk.z*uPk.z);c+=al*vec3(1.,.60,.24)*uPk.w*(exp(-p2)+.13*exp(-p2*.10));}',
' float gl=m.b*m.b;c+=(al*1.5+.006)*vec3(1.,.56,.25)*min(gl,.55)*uCity*1.25;',
' if(wat>.02){vec2 rp=(vec2(vn(w.xz*60.+uT*.5),vn(w.xz*60.-uT*.4+9.))-.5)*.10*near;vec3 wn=normalize(vec3(rp.x,1.,rp.y));vec3 r=reflect(v,wn);r.y=abs(r.y);',
'  float F=.04+.96*pow(1.-max(dot(-v,wn),0.),4.);vec3 wc=vec3(.006,.012,.020)*(uAmb*2.+uMoonC)+sky(r)*F*1.15;',
'  wc+=uMoonC*pow(max(dot(r,uMoon),0.),90.)*2.6;wc+=vec3(1.,.6,.3)*gl*uCity*.10;c=mix(c,wc,smoothstep(.15,.6,wat)*(1.-uDay*.82));}',
' vec3 fd=normalize(vec3(v.x,.018,v.z));float fog=1.-exp(-D*uHaze);',
' float lo=exp(-max(hh-.72,0.)*2.6);fog=max(fog,1.-exp(-D*uHaze*(1.+2.2*lo)));',
' c=mix(c,sky(fd)*.62+uHor*.26,fog*.94);o=vec4(c,1.);}'].join('\n');

var VS_FULL = COMMON + 'out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,1.,1.);}';
var FS_SKY = COMMON + SKY + [
'in vec2 uv;uniform vec3 uR,uU,uF;uniform vec2 uTan;uniform mat3 uGal;uniform float uStar,uMoonR,uDip;uniform sampler2D uFace;out vec4 o;',
'float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}',
'float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}',
'void main(){vec2 q=uv*2.-1.;vec3 v=normalize(uF+uR*q.x*uTan.x+uU*q.y*uTan.y);vec3 c=sky(v);',
' if(uStar>.01){vec3 g=uGal*v;float b=asin(clamp(g.z,-1.,1.));float n=vn(g*5.)*.5+vn(g*13.)*.3+vn(g*31.)*.2;c+=vec3(.30,.36,.52)*exp(-b*b*26.)*(n*n)*.060*uStar*smoothstep(-.02,.16,v.y);}',
' float sd=degrees(acos(clamp(dot(v,uSun),-1.,1.)));float up=smoothstep(-.004,.004,v.y+uDip);',
' c+=(vec3(14.,8.6,4.6)*smoothstep(.62,.50,sd)+vec3(1.6,.86,.40)*exp(-sd*.55)+vec3(.55,.30,.16)*exp(-sd*.13))*smoothstep(-1.2,.6,uSunE)*up;',
' vec3 mx=normalize(cross(vec3(0,1,0),uMoon)),my=cross(uMoon,mx);vec2 mp=vec2(dot(v,mx),dot(v,my))/uMoonR;float md=length(mp);',
' if(dot(v,uMoon)>0.&&md<1.2){float e=smoothstep(1.,.955,md);float f=texture(uFace,vec2(mp.x,-mp.y)/2.04+.5).r;f=mix(.34,1.06,pow(f,.8));',
'  float low=smoothstep(.02,.30,uMoon.y);vec3 mc=mix(vec3(1.06,.90,.66),vec3(1.02,1.,.95),low)*f*mix(1.05,.86,uStar);c=mix(c,max(mc,c*.9)+c*.12,e*up*clamp(uMoonI*2.5,0.,1.));}',
' o=vec4(c,1.);}'].join('\n');

var VS_LIGHT = COMMON + [
'layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform mat4 uVP;uniform vec3 uCam;uniform float uK,uT,uOn,uGain;out vec3 col;',
'void main(){vec3 p=a.xyz;vec2 q=p.xz-uCam.xz;p.y-=dot(q,q)/12742.*VX;gl_Position=uVP*vec4(p,1.);float d=gl_Position.w;',
' float r=uK/max(d,.4)*(.75+.5*a.w);float s=clamp(r,1.45,18.);float e=min(1.,(r*r)/(s*s));',
' float tw=1.+.16*sin(uT*(2.+b.y*5.)+b.x*40.)*smoothstep(8.,30.,d);',
' float on=smoothstep(b.x-.06,b.x+.02,uOn);',
' vec3 c=b.z<.5?vec3(1.,.47,.155):b.z<1.5?vec3(1.,.68,.36):b.z<2.5?vec3(.80,.89,1.):b.y<.4?vec3(1.,.13,.08):b.y<.7?vec3(.22,.95,.52):vec3(.32,.52,1.);',
' col=c*a.w*e*tw*on*uGain*exp(-d*.0075);gl_PointSize=on<.01?0.:s*2.2;}'].join('\n');
var FS_LIGHT = COMMON + 'in vec3 col;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float g=exp(-r*7.)*1.7+exp(-r*2.2)*.16*(1.-r);o=vec4(col*g,0.);}';
var VS_CAR = COMMON + [
'layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform mat4 uVP;uniform vec3 uCam;uniform float uK,uGain;out vec3 col;',
'void main(){vec3 p=a.xyz;vec2 q=p.xz-uCam.xz;p.y-=dot(q,q)/12742.*VX;gl_Position=uVP*vec4(p,1.);float d=gl_Position.w;',
' float r=uK/max(d,.4)*1.25;float s=clamp(r,2.,20.);float e=min(1.,(r*r)/(s*s));',
' vec2 to=normalize(uCam.xz-p.xz);float f=dot(to,b.xy);vec3 c=mix(vec3(1.,.07,.03)*.8,vec3(1.,.93,.80)*1.7,smoothstep(-.25,.35,f));',
' col=c*a.w*e*uGain*exp(-d*.0075);gl_PointSize=s*2.2;}'].join('\n');
var VS_STAR = COMMON + [
'layout(location=0) in vec4 a;layout(location=1) in float bv;uniform mat4 uVR;uniform mat3 uEq;uniform float uStar,uPx,uT;out vec3 col;',
'void main(){vec3 d=uEq*a.xyz;gl_Position=uVR*vec4(d*100.,1.);gl_Position.z=gl_Position.w*.99999;float m=a.w;',
' float I=pow(2.512,-(m-2.2)*.62);float s=clamp(1.25+I*.62,1.4,4.2)*uPx;float ext=smoothstep(-.01,.14,d.y);',
' float tw=1.+.28*sin(uT*(3.+fract(m*77.)*6.)+m*91.)*(1.-smoothstep(.1,.6,d.y));',
' col=mix(vec3(.62,.76,1.),vec3(1.,.80,.56),clamp(bv*.75+.1,0.,1.))*clamp(I*2.1,.50,4.4)*ext*tw*uStar;gl_PointSize=d.y<-.01?0.:s*2.;}'].join('\n');
var FS_STAR = COMMON + 'in vec3 col;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;o=vec4(col*exp(-r*4.5),0.);}';
var VS_WORD = COMMON + [
'layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform mat4 uVR;uniform vec3 uF,uR;uniform float uPix,uV,uDrop,uHold;uniform vec4 uDot;out vec2 uv;out float hy,al;',
'void main(){float k=clamp(uV*1.7-.7*b.w,0.,1.);k=1.-pow(1.-k,3.);vec2 p=a.xy;p.y-=(1.-k)*uDrop;al=b.z>1.5?uHold:1.;',
' vec3 d=uF+(uR*p.x+vec3(0,1,0)*p.y)/uPix;gl_Position=uVR*vec4(d*200.,1.);gl_Position.z=gl_Position.w*.9998;uv=a.zw;hy=p.y;}'].join('\n');
var FS_WORD = COMMON + 'in vec2 uv;in float hy,al;uniform sampler2D uA;uniform vec3 uInk,uMist,uClear;uniform float uEm;out vec4 o;void main(){float t=texture(uA,uv).r,w=clamp(fwidth(t)*.7,.06,.5),a=smoothstep(.5-w,.5+w,t)*al*smoothstep(uClear.x,uClear.y,uClear.z-gl_FragCoord.y);float m=exp(-max(hy,0.)/uEm*4.2)*.46;o=vec4(mix(uInk,uMist,m)*a,a);}';
var FS_DOWN = COMMON + 'in vec2 uv;uniform sampler2D uA;uniform vec2 uD;uniform float uCut;out vec4 o;void main(){vec3 c=texture(uA,uv+uD*vec2(-1,-1)).rgb+texture(uA,uv+uD*vec2(1,-1)).rgb+texture(uA,uv+uD*vec2(-1,1)).rgb+texture(uA,uv+uD*vec2(1,1)).rgb;c*=.25;if(uCut>0.){c*=texture(uA,uv).a;float l=max(c.r,max(c.g,c.b));c*=smoothstep(uCut*.35,uCut*1.6,l);c=min(c,vec3(9.));}o=vec4(c,1.);}';
var FS_UP = COMMON + 'in vec2 uv;uniform sampler2D uA;uniform vec2 uD;uniform float uG;out vec4 o;void main(){vec3 c=texture(uA,uv).rgb*4.;c+=(texture(uA,uv+uD*vec2(1,0)).rgb+texture(uA,uv-uD*vec2(1,0)).rgb+texture(uA,uv+uD*vec2(0,1)).rgb+texture(uA,uv-uD*vec2(0,1)).rgb)*2.;c+=texture(uA,uv+uD).rgb+texture(uA,uv-uD).rgb+texture(uA,uv+uD*vec2(1,-1)).rgb+texture(uA,uv+uD*vec2(-1,1)).rgb;o=vec4(c/16.*uG,1.);}';
var FS_OUT = COMMON + [
'in vec2 uv;uniform sampler2D uA,uB;uniform float uBl,uWhite,uExp,uT,uAsp,uSat,uDay;uniform vec4 uLux;out vec4 o;',
'float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}',
'void main(){vec3 c=texture(uA,uv).rgb+texture(uB,uv).rgb*uBl;c*=uExp;',
' vec2 q=(uv-.5)*vec2(min(uAsp,1.6),1.);c*=1.-.42*(1.-uDay*.8)*smoothstep(.30,1.05,length(q));',
/* black, silver and champagne: whatever is warm turns to pale gold, everything else to silver, and shadows go deeper. uLux: on, how much deeper, the middle that stays, and richer gold for lights */
' if(uLux.x>0.){float l=dot(c,vec3(.30,.55,.15)),w=smoothstep(mix(.10,.02,uLux.w),mix(1.,.55,uLux.w),(c.r-c.b*.90)/max(l,1e-4));l*=pow(clamp(l/uLux.z,.01,4.),uLux.y);vec3 a=mix(vec3(.87,.965,1.20),vec3(.965,1.,1.06),smoothstep(0.,.30,l)),b=mix(mix(vec3(1.36,.95,.50),vec3(1.62,.95,.30),uLux.w),mix(vec3(1.18,.99,.77),vec3(1.55,.98,.36),uLux.w),smoothstep(.05,.9,l));c=mix(c,l*mix(a,b,w),uLux.x);}',
' c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));',
' if(uSat!=0.)c=clamp(mix(vec3(dot(c,vec3(.25,.60,.15))),c,1.+uSat),0.,1.);c=mix(c,vec3(1.),uWhite);c+=(h(gl_FragCoord.xy+fract(uT)*61.)-.5)/200.;o=vec4(c,1.);}'].join('\n');

function mul(a, b) { var o = new Float32Array(16); for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; }
function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function unit(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
function aim(az, alt) { az = az * RAD - GRID; alt *= RAD; return [Math.sin(az) * Math.cos(alt), Math.sin(alt), -Math.cos(az) * Math.cos(alt)]; }
function bytes(s) { var b = atob(s), o = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) o[i] = b.charCodeAt(i); return o; }

/* every file has a second source: if the delivery service turns a visitor away, it comes straight from GitHub */
/* a page may have asked for a file before this script was here (JPF holds those answers) */
function get(u) { var ok = function (r) { if (!r.ok) throw new Error(r.status + ' ' + u); return r; }, early = self.JPF && self.JPF[u]; if (early) delete self.JPF[u]; return (early || fetch(u)).then(ok).catch(function () { return fetch(u.replace('cdn.jsdelivr.net/gh/jamespge-hub/realestate@', 'raw.githubusercontent.com/jamespge-hub/realestate/')).then(ok); }); }
/* some phones can't make a bitmap from every format; an ordinary image works there too */
function pic(u) { return get(u).then(function (r) { return r.blob(); }).then(function (b) { return createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }).catch(function () { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = URL.createObjectURL(b); }); }); }); }
function fit(bm, n) { return createImageBitmap(bm, { resizeWidth: n, resizeHeight: n, resizeQuality: 'high', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }).catch(function () { var c = document.createElement('canvas'); c.width = c.height = n; c.getContext('2d').drawImage(bm, 0, 0, n, n); return c; }); }
function Flight(canvas, files, opt) {
  opt = opt || {};
  this.canvas = canvas; this.files = files; this.opt = opt;
  this.p = 0; this.clock = 20; this.px = 0; this.py = 0; this.sx = 0; this.sy = 0; this.roll = 0; this.white = 0; this.ready = false; this.scale = 1; this.slow = 0; this.count = 0;
  var gl = this.gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!(opt.keep  || this.opt.hold)});
  if (!gl) throw new Error('no webgl2');
  this.hdr = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
  gl.getExtension('OES_texture_float_linear');
  this.aniso = gl.getExtension('EXT_texture_filter_anisotropic');
}
Flight.prototype = {
  prog: function (vs, fs) {
    var gl = this.gl, p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (s) { var h = gl.createShader(s[0]); gl.shaderSource(h, s[1]); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); });
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var a = gl.getActiveUniform(p, i), nm = a.name.replace('[0]', ''); u[nm] = gl.getUniformLocation(p, a.name); }
    return { p: p, u: u };
  },
  load: function () {
    var me = this, f = this.files, pic = this.pic;
    var need = [pic(f.height), pic(f.maps), pic(f.region), get(f.night).then(function (r) { return r.json(); }), pic(f.water), pic(f.crest), pic(f.moon)];
    return Promise.all(need).then(function (r) {
      return me.build(r[0], r[1], r[2], r[3], r[4], r[5], r[6]); }).then(function () { me.ready = true;
      // the sharp town pictures stream in after the first frame can already draw
      var z = me.opt.inset || 1024; return Promise.all(me.opt.later ? [] : f.towns.map(function (t, i) { return pic(t.src).then(function (bm) { return bm.width === z ? bm : fit(bm, z); }).then(function (bm) { me.inset(bm, i); }); }));
    });
  },
  pic: pic,
  read: function (bm) { var c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; var g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bm, 0, 0); return g.getImageData(0, 0, bm.width, bm.height).data; },
  tex: function (target, wrap, min, mag, an) { var gl = this.gl, t = gl.createTexture(); gl.bindTexture(target, t); gl.texParameteri(target, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(target, gl.TEXTURE_WRAP_T, wrap); gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(target, gl.TEXTURE_MAG_FILTER, mag); if (an && this.aniso) gl.texParameterf(target, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(an, gl.getParameter(this.aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); return t; },
  build: async function (bh, bm, bs, nt, bw, bc, bf) {
    var gl = this.gl, i, j, k, px = this.read(bh), n = TW * TH, H = this.H = new Float32Array(n);
    for (i = 0; i < n; i++) { var hi = px[i * 4], lo = px[i * 4 + 1]; H[i] = ((hi * 256 + (hi & 1 ? 255 - lo : lo)) / 2 + 300) / 1000; }
    var T2 = gl.TEXTURE_2D, C = gl.CLAMP_TO_EDGE;
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    this.tH = this.tex(T2, C, gl.NEAREST, gl.NEAREST); gl.texImage2D(T2, 0, gl.R32F, TW, TH, 0, gl.RED, gl.FLOAT, H);
    await rest(); this.tN = this.slopes(H, TW, TH, CELL); await rest();
    // the Cascade crest again, three times sharper
    var cp = this.read(bc), CW = bc.width, CH = bc.height, HC = new Float32Array(CW * CH), CC = CELL / 3; for (i = 0; i < HC.length; i++) { hi = cp[i * 4]; lo = cp[i * 4 + 1]; HC[i] = (hi * 256 + (hi & 1 ? 255 - lo : lo) + 300) / 1000; }
    this.tHc = this.tex(T2, C, gl.NEAREST, gl.NEAREST); gl.texImage2D(T2, 0, gl.R32F, CW, CH, 0, gl.RED, gl.FLOAT, HC); await rest(); this.tNc = this.slopes(HC, CW, CH, CC); await rest();
    this.grids = [{ h: this.tH, n: this.tN, gr: [CELL / 2, CELL / 2, CELL], nu: [1 / 125, 1 / 153, 0, 0] }, { h: this.tHc, n: this.tNc, gr: [16 + CELL / 2, 16 + CELL / 2, CC], nu: [1 / (CW * CC), 1 / (CH * CC), (.5 - (16 + CELL / 2) / CC) / CW, (.5 - (16 + CELL / 2) / CC) / CH] }];
    var mp = this.read(bm), M = new Uint8Array(n * 4); for (k = 0; k < 4; k++) for (i = 0; i < n; i++) M[i * 4 + k] = mp[(k * n + i) * 4]; await rest();
    this.tM = this.tex(T2, C, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, 8); gl.texImage2D(T2, 0, gl.RGBA8, TW, TH, 0, gl.RGBA, gl.UNSIGNED_BYTE, M); gl.generateMipmap(T2);
    this.tS = this.tex(T2, C, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, 8); gl.texImage2D(T2, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bs); gl.generateMipmap(T2); await rest();
    var TA = gl.TEXTURE_2D_ARRAY, zI = this.opt.inset || 1024, wl = Math.log2(zI) + 1;
    this.tI = this.tex(TA, C, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, 8); gl.texStorage3D(TA, wl, gl.RGBA8, zI, zI, 7);
    var wd = this.read(bw), WW = new Uint8Array(512 * 512 * 7); for (i = 0; i < WW.length; i++) WW[i] = wd[i * 4];
    this.tW = this.tex(TA, C, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, 4); gl.texImage3D(TA, 0, gl.R8, 512, 512, 7, 0, gl.RED, gl.UNSIGNED_BYTE, WW); gl.generateMipmap(TA);
    this.tF = this.tex(T2, C, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR); gl.texImage2D(T2, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bf); gl.generateMipmap(T2);
    await rest(); this.IB = new Float32Array(28); this.have = [0, 0, 0, 0, 0, 0, 0]; var me = this;
    this.files.towns.forEach(function (t, q) { var b = t.box; me.IB[q * 4] = b[0] / 1000 - E0; me.IB[q * 4 + 1] = N1 - b[3] / 1000; me.IB[q * 4 + 2] = 1000 / (b[2] - b[0]); });
    // ground tiles: height range and how much each coarser version would be off
    this.tiles = [];
    var tile = function (g, A, aw, ox, oz, bx0, bz0, cs) {
      var lo2 = 9, hi2 = 0, er = [0, 0, 0, 0], i, j, k;
      for (j = 0; j <= N; j++) for (i = 0; i <= N; i++) { var v = A[(oz + j) * aw + ox + i]; if (v < lo2) lo2 = v; if (v > hi2) hi2 = v; for (k = 1; k < 4; k++) { var s = 1 << k, i0 = i & -s, j0 = j & -s, i1 = Math.min(i0 + s, N), j1 = Math.min(j0 + s, N), fu = (i - i0) / s, fv = (j - j0) / s, q0 = (oz + j0) * aw + ox, q1 = (oz + j1) * aw + ox, e = Math.abs(v - mix(mix(A[q0 + i0], A[q0 + i1], fu), mix(A[q1 + i0], A[q1 + i1], fu), fv)); if (e > er[k]) er[k] = e; } }
      var x0 = bx0 + ox * cs, z0 = bz0 + oz * cs, x1 = x0 + N * cs, z1 = z0 + N * cs, lay = -1;
      for (k = 0; k < 7; k++) { var bx = me.IB[k * 4], bz = me.IB[k * 4 + 1], sz = 1 / me.IB[k * 4 + 2]; if (x1 > bx && x0 < bx + sz && z1 > bz && z0 < bz + sz) lay = k; }
      me.tiles.push({ g: g, ox: ox, oz: oz, x0: x0, x1: x1, z0: z0, z1: z1, lo: (lo2 - .4) * VX, hi: hi2 * VX, er: er, lay: lay });
    };
    for (var tz = 0; tz < NZ; tz++) for (var tx = 0; tx < NX; tx++) { if (tx < 4 || tx > 9 || tz < 4 || tz > 25) tile(0, H, TW, tx * N, tz * N, CELL / 2, CELL / 2, CELL); if (tx === NX - 1 && tz % 6 === 5) await rest(); }
    for (tz = 0; tz < (CH - 1) / N; tz++) { for (tx = 0; tx < (CW - 1) / N; tx++) tile(1, HC, CW, tx * N, tz * N, 16 + CELL / 2, 16 + CELL / 2, CC); if (tz % 12 === 11) await rest(); }
    await rest();
    var room = this.tiles.length; this.lods = [0, 1, 2, 3, 4, 5, 6, 7].map(function (LL) {
      var L = LL & 3, s = 1 << L, m = N / s, vtx = [], idx = [], id = function (a, b) { return b * (m + 1) + a; };
      for (j = 0; j <= m; j++) for (i = 0; i <= m; i++) vtx.push(i * s, j * s, 0);
      for (j = 0; j < m; j++) for (i = 0; i < m; i++) { var a = id(i, j), b = id(i + 1, j), c = id(i, j + 1), d = id(i + 1, j + 1); idx.push(a, c, b, b, c, d); }
      var side = function (list) { var base = vtx.length / 3; list.forEach(function (q) { vtx.push(vtx[q * 3], vtx[q * 3 + 1], 1); }); for (var q = 0; q < list.length - 1; q++) idx.push(list[q], list[q + 1], base + q, list[q + 1], base + q + 1, base + q); };
      var A = [], B = [], Cc = [], Dd = []; for (i = 0; i <= m; i++) { A.push(id(i, 0)); B.push(id(i, m)); Cc.push(id(0, i)); Dd.push(id(m, i)); } side(A); side(B); side(Cc); side(Dd);
      var vao = gl.createVertexArray(); gl.bindVertexArray(vao); var vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vtx), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
      var ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
      var inst = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferData(gl.ARRAY_BUFFER, room * 16, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, 1); gl.bindVertexArray(null);
      return { vao: vao, inst: inst, count: idx.length, data: new Float32Array(room * 4), n: 0, g: LL >> 2 };
    });
    await rest(); // lights along the real streets
    var B = bytes(nt.lights), P = [], Z = [], x = 0, z = 0, seed = 11, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (i = 0; i < B.length;) { if (B[i] === 128) { x = B[i + 1] | B[i + 2] << 8; z = B[i + 3] | B[i + 4] << 8; i += 5; } else { x += B[i] << 24 >> 24; z += B[i + 1] << 24 >> 24; i += 2; } var q = B[i++], X = x / 100, Zz = z / 100; P.push(X, this.ground(X, Zz) * VX + .034, Zz, (q & 63) / 25); Z.push(rnd(), rnd(), q >> 6, 0); }
    this.nl = P.length / 4; this.vl = this.points(P, Z); await rest();
    this.routes = nt.routes.map(function (r) { var a = [], L = [0]; for (var i = 0; i < r.length; i += 2) { a.push([r[i] / 100, r[i + 1] / 100]); if (i) L.push(L[L.length - 1] + Math.hypot(r[i] - r[i - 2], r[i + 1] - r[i - 1]) / 100); } return { a: a, L: L, len: L[L.length - 1] }; });
    var tot = 0; this.routes.forEach(function (r) { tot += r.len; }); this.cars = [];
    for (i = 0; i < 620; i++) { var u2 = rnd() * tot, ri = 0; while (u2 > this.routes[ri].len) { u2 -= this.routes[ri].len; ri++; } this.cars.push({ r: ri, s: u2, d: rnd() < .5 ? 1 : -1, v: .075 + rnd() * .05, b: .7 + rnd() * .7, k: 0 }); }
    this.cp = new Float32Array(this.cars.length * 4); this.cq = new Float32Array(this.cars.length * 4); this.vc = this.points(this.cp, this.cq, true);
    var ST = bytes(nt.stars), sp = [], sb = []; for (i = 0; i < ST.length; i += 6) { var ra = (ST[i] | ST[i + 1] << 8) / 65535 * 2 * Math.PI, de = (ST[i + 2] | ST[i + 3] << 8) / 65535 * Math.PI - Math.PI / 2; sp.push(Math.cos(de) * Math.cos(ra), Math.cos(de) * Math.sin(ra), Math.sin(de), ST[i + 4] / 32 - 1.6); sb.push(ST[i + 5] / 100 - .4); }
    this.ns = sb.length; this.vs = gl.createVertexArray(); gl.bindVertexArray(this.vs); [[sp, 4], [sb, 1]].forEach(function (d, i) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d[0]), gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, d[1], gl.FLOAT, false, 0, 0); }); gl.bindVertexArray(null);
    this.eph = nt.eph; this.none = gl.createVertexArray();
    var sh = { terrain: [VS_TERRAIN, FS_TERRAIN], sky: [VS_FULL, FS_SKY], light: [VS_LIGHT, FS_LIGHT], car: [VS_CAR, FS_LIGHT], star: [VS_STAR, FS_STAR], down: [VS_FULL, FS_DOWN], up: [VS_FULL, FS_UP], out: [VS_FULL, FS_OUT], word: [VS_WORD, FS_WORD] }, pg = {};
    for (var nm in sh) { await rest(); pg[nm] = this.prog(sh[nm][0], sh[nm][1]); }
    this.P = pg; await rest();
    this.letters(); await rest();
    this.path = [INTRO].concat(SHOTS, [OUTRO]).map(function (s) { return [s.e - E0 - Math.sin(s.a * RAD) * s.d, s.g * VX + s.d * Math.tan(s.u * RAD), N1 - s.n + Math.cos(s.a * RAD) * s.d, s.a, 0]; });
  },
  // every letter the sky needs, drawn once from the page's own typeface
  letters: function () {
    var gl = this.gl, z = 500, pad = 26, c = document.createElement('canvas'), g = c.getContext('2d'), set = {}, me = this, x = 0, y = 0; c.width = 4096; c.height = 2048;
    var fnt = '600 ' + z + 'px myFont-CrimsonText-SemiBold, "Crimson Text", Georgia, serif'; g.fillStyle = '#000'; g.fillRect(0, 0, 4096, 2048); g.fillStyle = '#fff'; g.font = fnt; g.textBaseline = 'alphabetic';
    'Where do you want to wake up?MadrasPrinevilleRedmondSistersBendSunriverLa Pine\u0131.'.split('').forEach(function (h) { if (set[h] || h === ' ') return; var m = g.measureText(h), l = Math.ceil(m.actualBoundingBoxLeft), rr = Math.ceil(m.actualBoundingBoxRight), up = Math.ceil(m.actualBoundingBoxAscent), dn = Math.ceil(m.actualBoundingBoxDescent), w = l + rr + pad * 2, hh = up + dn + pad * 2; set[h] = { l: l, up: up, w: w, h: hh, r: rr, dn: dn }; });
    var row = 0; Object.keys(set).sort(function (a, b) { return set[b].h - set[a].h; }).forEach(function (h) { var q = set[h]; if (x + q.w > 4096) { x = 0; y += row; row = 0; } row = Math.max(row, q.h); q.x = x; q.y = y; g.fillText(h, x + pad + q.l, y + pad + q.up); x += q.w; });
    this.tA = this.tex(gl.TEXTURE_2D, gl.CLAMP_TO_EDGE, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, 4); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
    this.used = y + row; this.G = { set: set, z: z, pad: pad, adv: function (s) { return g.measureText(s).width / z; } }; this.wv = null;
  },
  // how high the mountains stand across the frame for one camera, in page pixels from eye level
  skyline: function (i) {
    var c = this.path[i], out = [], pix = this.pixc, n = 60;
    for (var k = 0; k <= n; k++) { var px = (k / n - .5) * this.cw, d = Math.atan(px / pix), a = c[3] * RAD + d, sx = Math.sin(a), sz = -Math.cos(a), best = -9; for (var r = 4; r < 110; r *= 1.012) { var x = c[0] + sx * r, z = c[2] + sz * r; if (x < 0 || z < 0 || x > 125 || z > 153) break; var e = (this.ground(x, z) * VX - r * r / 12742 * VX - c[1]) / r; if (e > best) best = e; } out.push([px, best / Math.cos(d) * pix]); }
    return out;
  },
  // set the words for this window: how big, how high, and where the moon has to be
  compose: function () {
    var G = this.G, z = G.z, cw = this.cw, ch = this.ch, tall = cw / ch < .8, top = this.opt.top || 122, hor = this.hor * ch, lift = 0, pix = this.pixc, track = -.028, A = [], B = [], T = [], me = this;
    var sets = this.opt.rows || [tall ? ['Where do you', 'want to', 'wake up?'] : ['Where do you want', 'to wake up?']], names = ['Madras', 'Prineville', 'Redmond', 'Sisters', 'Bend', 'Sunr\u0131ver', 'La Pine'];
    function wide(s) { var w = 0; for (var i = 0; i < s.length; i++) w += (i + 1 < s.length ? G.adv(s[i] + s[i + 1]) - G.adv(s[i + 1]) + track : G.adv(s[i])); return w; }
    function put(rows, em, lead) {
      var from = A.length / 4, n = 0, tot = rows.join('').length, spot = null;
      rows.forEach(function (s, ri) {
        var w = wide(s) * em, x = -w / 2, base = lift + (rows.length - 1 - ri) * lead * em;
        for (var i = 0; i < s.length; i++) {
          var h = s[i], q = G.set[h], st = (i + 1 < s.length ? G.adv(h + s[i + 1]) - G.adv(s[i + 1]) + track : 0) * em;
          var quad = function (q, ox, oy, kind) { var k = em / z, x0 = x + (ox - q.l - G.pad) * k, y1 = base + (oy + q.up + G.pad) * k, x1 = x0 + q.w * k, y0 = y1 - q.h * k, u0 = q.x / 4096, v0 = q.y / 2048, u1 = (q.x + q.w) / 4096, v1 = (q.y + q.h) / 2048, f = n / Math.max(1, tot - 1); [[x0, y0, u0, v1], [x1, y0, u1, v1], [x0, y1, u0, v0], [x0, y1, u0, v0], [x1, y0, u1, v1], [x1, y1, u1, v0]].forEach(function (p) { A.push(p[0], p[1], p[2], p[3]); B.push(0, 0, kind, f); }); };
          if (q) quad(q, 0, 0, 0);
          if (h === '\u0131') { var I = G.set.i, d = G.set['.'], cx = (I.r - I.l) / 2, r2 = (d.r + d.l) / 2, cy = I.up - (d.up + d.dn) / 2; spot = { x: x + (cx - .012 * z) * em / z, y: base + cy * em / z, r: r2 * em / z }; quad(d, spot ? (spot.x - x) / em * z - (d.r - d.l) / 2 : 0, cy - (d.up - d.dn) / 2, 2); }
          x += st; n++;
        }
      });
      T.push({ from: from, count: A.length / 4 - from, em: em, spot: spot, drop: lift - floor + (rows.length - 1) * lead * em + em * .8 + pix * .02 });
    }
    var k = tall ? .87 : .80, hid = tall ? .36 : .46, floor = 0;
    function set(rows, i, lead, dry) {
      var sky = me.skyline(i), w = Math.max.apply(null, rows.map(wide)), em = k * cw / w, n = rows.length - 1;
      for (var t = 0; t < 3; t++) { var half = w * em / 2, up = -1e9, sum = 0, c = 0; floor = 1e9; sky.forEach(function (q) { if (Math.abs(q[0]) > half) return; up = Math.max(up, q[1]); floor = Math.min(floor, q[1]); sum += q[1]; c++; }); lift = i === 0 ? up + em * .34 : Math.min(up - hid * em * .66, sum / c + em * .10); em = Math.min(k * cw / w, (hor - top - lift) / (.70 + n * lead)); }
      if (!dry) put(rows, em, lead); return em;
    }
    var ask = sets[0], big = 0; if (sets.length > 1) sets.forEach(function (r) { var e = set(r, 0, .92, true); if (e > big) { big = e; ask = r; } });
    this.ask = { rows: ask, em: set(ask, 0, .92), base: hor - lift }; names.forEach(function (s, i) { set([s], i + 1, 1); });
    this.words = T; var gl = this.gl; if (!this.wv) this.wv = this.points(A, B); else [A, B].forEach(function (d, i) { gl.bindBuffer(gl.ARRAY_BUFFER, me.wv.b[i]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); });
    // the hour when tonight's real moon stands exactly where the i needs its dot
    var s5 = T[6].spot, want = Math.atan(s5.y / pix) / RAD, E = this.eph, lo = 5.6, hi = 7.35; for (var i = 0; i < 26; i++) { var m = (lo + hi) / 2, f = (m - E[0][0]) / .5, a = f | 0, alt = mix(E[a][4], E[a + 1][4], f - a); if (alt > want) lo = m; else hi = m; }
    var f2 = (lo - E[0][0]) / .5, a2 = f2 | 0, az = mix(E[a2][3], E[a2 + 1][3], f2 - a2) - GRID / RAD, turn = az - Math.atan(s5.x / pix) / RAD;
    this.hours = [this.opt.dusk || 16.98, 17.42, 18.9, 20.6, 22.6, 25.2, lo + 24, 31.65, 31.97]; this.path[6][3] = turn; this.moonR = s5.r * 1.22 / pix; this.dot = s5;
  },
  hourAt: function (p) { var q = clamp(p + 1, 0, this.hours.length - 1), i = Math.min(this.hours.length - 2, q | 0); return mix(this.hours[i], this.hours[i + 1], q - i); },
  // steepness east and south, with hand made smaller copies so far ground does not shimmer
  slopes: function (H, w, h, cell) {
    var gl = this.gl, T2 = gl.TEXTURE_2D, S = new Float32Array(w * h * 2), i, j, k;
    for (j = 0; j < h; j++) for (i = 0; i < w; i++) { var a = j * w + i, l = i ? a - 1 : a, r = i < w - 1 ? a + 1 : a, u = j ? a - w : a, d = j < h - 1 ? a + w : a; S[a * 2] = (H[r] - H[l]) / ((r - l) * cell); S[a * 2 + 1] = (H[d] - H[u]) / ((d - u) / w * cell); }
    var t = this.tex(T2, gl.CLAMP_TO_EDGE, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, 8);
    for (var lev = 0; ; lev++) {
      gl.texImage2D(T2, lev, gl.RG16F, w, h, 0, gl.RG, gl.FLOAT, S); if (w === 1 && h === 1) break;
      var w2 = Math.max(1, w >> 1), h2 = Math.max(1, h >> 1), Q = new Float32Array(w2 * h2 * 2);
      for (j = 0; j < h2; j++) for (i = 0; i < w2; i++) { var x0 = Math.min(i * 2, w - 1), x1 = Math.min(x0 + 1, w - 1), y0 = Math.min(j * 2, h - 1), y1 = Math.min(y0 + 1, h - 1); for (k = 0; k < 2; k++) Q[(j * w2 + i) * 2 + k] = (S[(y0 * w + x0) * 2 + k] + S[(y0 * w + x1) * 2 + k] + S[(y1 * w + x0) * 2 + k] + S[(y1 * w + x1) * 2 + k]) / 4; }
      S = Q; w = w2; h = h2;
    }
    return t;
  },
  points: function (a, b, live) { var gl = this.gl, v = gl.createVertexArray(), o = []; gl.bindVertexArray(v); [a, b].forEach(function (d, i) { var q = gl.createBuffer(); o.push(q); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, d instanceof Float32Array ? d : new Float32Array(d), live ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 0, 0); }); gl.bindVertexArray(null); return { v: v, b: o }; },
  // the sharper survey of one box, in map km: east, north, width, height
  finer: function (bm, e, n, w, h) { var gl = this.gl, T2 = gl.TEXTURE_2D; this.tX = this.tex(T2, gl.CLAMP_TO_EDGE, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, 8); gl.texImage2D(T2, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, bm); gl.generateMipmap(T2); this.xb = [e - E0, N1 - n, 1 / w, 1 / h]; },
  // a sharp photo of the streets around one place: its north west corner and its width, in map km
  close: function (bm, e, n, w, same) { var gl = this.gl, T2 = gl.TEXTURE_2D; if (this.tQ) gl.deleteTexture(this.tQ); this.tQ = this.tex(T2, gl.CLAMP_TO_EDGE, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, 16); gl.texImage2D(T2, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bm); gl.generateMipmap(T2); this.qb = [e - E0, N1 - n, 1 / w, 1 / w]; if (!same) this.qk = 0; },
  // sharper ground that arrives later: the whole region again, and one wide square of it (north west corner and width, in map km)
  photo: function (bm) { var gl = this.gl, T2 = gl.TEXTURE_2D; if (Math.max(bm.width, bm.height) > gl.getParameter(gl.MAX_TEXTURE_SIZE)) return; gl.deleteTexture(this.tS); this.tS = this.tex(T2, gl.CLAMP_TO_EDGE, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, 16); gl.texImage2D(T2, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bm); gl.generateMipmap(T2); },
  valley: function (bm, e, n, w) { var gl = this.gl, T2 = gl.TEXTURE_2D; this.tY = this.tex(T2, gl.CLAMP_TO_EDGE, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, 16); gl.texImage2D(T2, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bm); gl.generateMipmap(T2); this.yb = [e - E0, N1 - n, 1 / w, 1]; },
  inset: function (bm, i) { var gl = this.gl, A = gl.TEXTURE_2D_ARRAY, z = this.opt.inset || 1024; gl.bindTexture(A, this.tI); gl.texSubImage3D(A, 0, 0, 0, i, z, z, 1, gl.RGBA, gl.UNSIGNED_BYTE, bm); gl.generateMipmap(A); this.have[i] = 1; },
  ground: function (x, z) { var c = clamp(x / CELL - .5, 0, TW - 1.001), r = clamp(z / CELL - .5, 0, TH - 1.001), i = c | 0, j = r | 0, u = c - i, v = r - j, a = j * TW + i, H = this.H; return mix(mix(H[a], H[a + 1], u), mix(H[a + TW], H[a + TW + 1], u), v); },
  target: function (w, h, depth, samples) {
    var gl = this.gl, f = gl.createFramebuffer(), o = { f: f, w: w, h: h }; gl.bindFramebuffer(gl.FRAMEBUFFER, f); var F = this.hdr ? gl.RGBA16F : gl.RGBA8;
    if (samples) { o.c = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, o.c); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, F, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, o.c); }
    else { o.t = this.tex(gl.TEXTURE_2D, gl.CLAMP_TO_EDGE, gl.LINEAR, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, F, w, h, 0, gl.RGBA, this.hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, o.t, 0); }
    if (depth) { o.d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, o.d); if (samples) gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT24, w, h); else gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, o.d); }
    return o;
  },
  drop: function (o) { var gl = this.gl; if (!o) return; if (o.t) gl.deleteTexture(o.t); if (o.c) gl.deleteRenderbuffer(o.c); if (o.d) gl.deleteRenderbuffer(o.d); gl.deleteFramebuffer(o.f); },
  resize: function () {
    var c = this.canvas, cw = c.clientWidth || 300, ch = c.clientHeight || 200, cap = this.opt.pixels || 2300000, r = Math.min(this.opt.ratio || window.devicePixelRatio || 1, Math.sqrt(cap / (cw * ch))) * this.scale;
    var w = Math.max(2, Math.round(cw * r)), h = Math.max(2, Math.round(ch * r)); this.cw = cw; this.ch = ch; this.ratio = r;
    var asp = cw / ch, key = cw + 'x' + ch; if (this.lay !== key) { this.lay = key; var half = 20.5 + 4.5 * clamp((asp - 1.6) / .6, 0, 1); this.fv = asp > 1 ? Math.min(40 * RAD, 2 * Math.atan(Math.tan(half * RAD) / Math.min(asp, 2.4))) : 50 * RAD; this.pixc = ch / (2 * Math.tan(this.fv / 2)); this.hor = this.opt.horizon || (asp < .8 ? .42 : asp > 1.8 ? .43 : .45); if (this.opt.frame) { var fr = this.opt.frame(cw, ch); this.pixc = fr.f; this.fv = 2 * Math.atan(ch / 2 / fr.f); this.hor = fr.h; } this.compose(); }
    if (this.w === w && this.h === h) return; this.w = w; this.h = h; c.width = w; c.height = h;
    var gl = this.gl, me = this; [this.fm, this.fa].concat(this.fb || []).forEach(function (o) { me.drop(o); });
    var s = this.opt.samples === undefined ? 4 : this.opt.samples; if (s) { var ok = gl.getInternalformatParameter(gl.RENDERBUFFER, this.hdr ? gl.RGBA16F : gl.RGBA8, gl.SAMPLES); s = Math.min(s, ok && ok.length ? ok[0] : 0); }
    this.fm = s ? this.target(w, h, true, s) : null; this.fa = this.target(w, h, !s); this.fb = []; var a = w, b = h; for (var i = 0; i < 6 && a > 8 && b > 8; i++) { a = Math.max(1, a >> 1); b = Math.max(1, b >> 1); this.fb.push(this.target(a, b)); }
  },
  spline: function (p) {
    var A = this.path, q = clamp(p + 1, 0, A.length - 1), i = Math.min(A.length - 2, q | 0), t = q - i, a = A[Math.max(0, i - 1)], b = A[i], c = A[i + 1], d = A[Math.min(A.length - 1, i + 2)], o = [];
    for (var k = 0; k < 5; k++) o.push(.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t));
    var leg = Math.hypot(c[0] - b[0], c[2] - b[2]), s = Math.sin(Math.PI * t); o[1] += s * s * leg * .055; o[4] = -s * s * Math.min(2.6, leg * .055);
    var g = this.ground(o[0], o[2]) * VX + .9; if (o[1] < g) o[1] = g; return o;
  },
  // fly to a stop by itself: along the curve to a neighbour, straight across to any other
  fly: function (to, secs) {
    var c = this.now || this.spline(this.p), b = this.path[to + 1], leg = Math.hypot(b[0] - c[0], b[2] - c[2]);
    this.hop = { t: 0, d: secs || clamp(2.6 + leg / 30, 3.2, 5.6), a: c.slice(), b: b, leg: leg, by: Math.abs(to - this.p) < 1.01, pa: this.p, pb: to, ha: this.hr === undefined ? this.hourAt(this.p) : this.hr, hb: this.hourAt(to) };
  },
  where2: function (dt) {
    if (this.view) return this.view(dt);
    var h = this.hop, c, me = this; if (!h) { this.hr = this.hourAt(this.p); return this.spline(this.p); }
    h.t = this.opt.calm ? 1 : Math.min(1, h.t + dt / h.d); var t = h.t, e = t * t * t * (t * (t * 6 - 15) + 10), s = Math.sin(Math.PI * e);
    if (t >= 1) { this.p = h.pb; this.hop = null; this.hr = h.hb; return this.spline(this.p); }
    if (h.by) { this.p = mix(h.pa, h.pb, e); this.hr = this.hourAt(this.p); return this.spline(this.p); }
    this.p = t < .5 ? mix(h.pa, Math.floor(h.pa) + .5, smooth(0, .40, t)) : h.pb + (h.pb > h.pa ? -.5 : .5) * (1 - smooth(.56, 1, t)); this.hr = mix(h.ha, h.hb, e);
    c = h.a.map(function (v, i) { return mix(v, h.b[i], e); }); c[1] += s * s * h.leg * .050; c[4] -= s * s * Math.min(2.6, h.leg * .05); return c;
  },
  heaven: function () {
    var E = this.eph, h = clamp(this.clock - 24, E[0][0], E[E.length - 1][0] - .001), f = (h - E[0][0]) / .5, i = f | 0, t = f - i, a = E[i], b = E[i + 1], sw = function (k) { var d = b[k] - a[k]; if (d > 180) d -= 360; if (d < -180) d += 360; return a[k] + d * t; };
    var S = this.S = { e: mix(a[2], b[2], t), sun: aim(sw(1), mix(a[2], b[2], t)), ma: mix(a[4], b[4], t), moon: aim(sw(3), mix(a[4], b[4], t)), lst: sw(6) * RAD };
    if (this.sun) { S.e = this.sun[1]; S.sun = aim(this.sun[0], this.sun[1]); } // a page can put the sun where it wants it: azimuth and height in degrees
    var e = S.e, day = smooth(-9, 2, e); S.day = day; S.zen = key(KEY, 1, e); S.hor = key(KEY, 2, e); S.glo = key(KEY, 3, e); S.ant = key(KEY, 4, e); S.sc = key(SUN, 1, e);
    var mi = S.mi = smooth(-1.2, 9, S.ma) * (1 - .92 * smooth(-8, 0, e)); S.mc = [.150 * mi, .190 * mi, .285 * mi];
    S.amb = key(AMB, 1, e);
    S.star = smooth(-5.5, -12, e); S.city = 1 - smooth(-3.5, 1.5, e);
    var k = this.clock; S.on = k < 22 ? 1.1 : k < 26 ? mix(1.1, .62, (k - 22) / 4) : k < 29 ? .62 : mix(.62, 1.05, clamp((k - 29) / 1.4, 0, 1)); S.on *= 1 - smooth(-2.5, 1.2, e);
    return S;
  },
  set3: function (l, v) { if (l) this.gl.uniform3f(l, v[0], v[1], v[2]); },
  skyU: function (u) { var gl = this.gl, S = this.S; this.set3(u.uZen, S.zen); this.set3(u.uHor, S.hor); this.set3(u.uGlo, S.glo); this.set3(u.uAnt, S.ant); this.set3(u.uSun, S.sun); this.set3(u.uMoon, S.moon); gl.uniform1f(u.uSunE, S.e); gl.uniform1f(u.uMoonI, S.mi); },
  bind: function (n, target, t, loc) { var gl = this.gl; gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(target, t); gl.uniform1i(loc, n); },
  draw: function (now) {
    if (!this.ready) return; this.resize(); var gl = this.gl, me = this, i, T = now / 1000, dt = clamp(T - (this.lt === undefined ? T : this.lt), 0, .1); this.lt = T;
    var c = this.where2(dt), g0; if (this.soft && this.now && !this.opt.calm) { g0 = 1 - Math.exp(-dt * 8); c = c.map(function (v, k) { return mix(me.now[k], v, g0); }); g0 = this.ground(c[0], c[2]) * VX + .9; if (c[1] < g0) c[1] = g0; } this.now = c;
    if (this.auto) this.clock = mix(this.hr, 31.80 + (this.late || 0), this.wake || 0);
    var S = this.heaven(), asp = this.w / this.h, calm = this.opt.calm;
    this.sx += (this.px - this.sx) * (1 - Math.exp(-dt * 2.4)); this.sy += (this.py - this.sy) * (1 - Math.exp(-dt * 2.4));
    var near = this.near === undefined ? 1 : this.near, sway = calm ? 0 : Math.sin(Math.max(0, T - (this.t0 || 0)) * .115) * near, fv = this.zoom ? 2 * Math.atan(Math.tan(this.fv / 2) / this.zoom) : this.fv, hd = c[3] + this.sx * 1.3 + sway * .8, sh = this.opt.shift ? (2 * this.hor - 1) * Math.tan(fv / 2) : 0, ti = (this.opt.shift ? 0 : -Math.atan((1 - 2 * this.hor) * Math.tan(fv / 2)) / RAD) + c[4] - this.sy * .7; // shift: the lens moves up or down instead of the camera tilting, so a photo and the live picture agree whatever part of them a screen shows
    if (this.lh !== undefined && dt > 0) { var rate = (c[3] - this.lh) / dt; this.roll += (clamp(-rate * .10, -6, 6) - this.roll) * (1 - Math.exp(-dt * 2.2)); } this.lh = c[3];
    var F = [Math.sin(hd * RAD) * Math.cos(ti * RAD), Math.sin(ti * RAD), -Math.cos(hd * RAD) * Math.cos(ti * RAD)], R = unit(cross(F, [0, 1, 0])), U = cross(R, F), ro = (calm ? 0 : this.roll) * RAD, cr = Math.cos(ro), sr = Math.sin(ro);
    var R2 = [0, 1, 2].map(function (k) { return R[k] * cr + U[k] * sr; }), U2 = [0, 1, 2].map(function (k) { return U[k] * cr - R[k] * sr; }); R = R2; U = U2; var Fs = [0, 1, 2].map(function (k) { return F[k] + U[k] * sh; });
    var cam = this.cam = [c[0] - R[0] * sway * .55, c[1] + (calm ? 0 : Math.sin(Math.max(0, T - (this.t0 || 0)) * .17) * .05 * near), c[2] - R[2] * sway * .55];
    var ty = Math.tan(fv / 2), tx = ty * asp, zn = .06, zf = 240, Pj = new Float32Array([1 / tx, 0, 0, 0, 0, 1 / ty, 0, 0, 0, sh / ty, -(zf + zn) / (zf - zn), -1, 0, 0, -2 * zf * zn / (zf - zn), 0]);
    var Vr = new Float32Array([R[0], U[0], -F[0], 0, R[1], U[1], -F[1], 0, R[2], U[2], -F[2], 0, 0, 0, 0, 1]), V = new Float32Array(Vr); for (i = 0; i < 3; i++) V[12 + i] = -(V[i] * cam[0] + V[4 + i] * cam[1] + V[8 + i] * cam[2]);
    var VP = this.VP = mul(Pj, V), VR = mul(Pj, Vr);
    // choose tiles
    var pl = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]].map(function (q) { return [0, 1, 2, 3].map(function (k) { return VP[k * 4 + 3] + q[0] * VP[k * 4] + q[1] * VP[k * 4 + 1]; }); }), L = this.lods, pix = this.h / (2 * ty), tol = this.opt.tol || 1.1; L.forEach(function (l) { l.n = 0; }); this.shown = 0;
    this.tiles.forEach(function (t) {
      var dx = Math.max(t.x0 - cam[0], 0, cam[0] - t.x1), dz = Math.max(t.z0 - cam[2], 0, cam[2] - t.z1), dy = Math.max(cam[1] - t.hi, 0), d2 = dx * dx + dz * dz, drop = d2 / 12742 * VX, d = Math.sqrt(d2 + dy * dy) + .05;
      for (var k = 0; k < 4; k++) { var q = pl[k]; if (q[0] * (q[0] > 0 ? t.x1 : t.x0) + q[1] * (q[1] > 0 ? t.hi : t.lo - drop * 1.6 - .2) + q[2] * (q[2] > 0 ? t.z1 : t.z0) + q[3] < 0) return; }
      var l = 0; for (k = 3; k > 0; k--) if (t.er[k] * VX / d * pix < tol) { l = k; break; }
      var G = L[l + t.g * 4], o = G.n * 4; G.data[o] = t.ox; G.data[o + 1] = t.oz; G.data[o + 2] = t.lay >= 0 && me.have[t.lay] ? t.lay : -1; G.n++; me.shown++;
    });
    var dst = this.fm || this.fa, town = this.street === undefined ? 1 : this.street, lamps = this.lamps === undefined ? Math.pow(town, 1.6) : this.lamps; gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); gl.viewport(0, 0, this.w, this.h); gl.depthMask(true); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND);
    var p = this.P.terrain, u = p.u, T2 = gl.TEXTURE_2D, TA = gl.TEXTURE_2D_ARRAY; gl.useProgram(p.p); gl.uniformMatrix4fv(u.uVP, false, VP); this.set3(u.uCam, cam); this.skyU(u); this.set3(u.uAmb, S.amb); this.set3(u.uSunC, S.sc); this.set3(u.uMoonC, S.mc); gl.uniform1f(u.uCity, S.city * town); gl.uniform1f(u.uHaze, mix(mix(.0042, .0050, S.day), .0024, this.day || 0)); gl.uniform1f(u.uT, T); gl.uniform1f(u.uNight, S.city); gl.uniform1f(u.uDay, this.day || 0); gl.uniform4fv(u.uIB, this.IB); gl.uniform1f(u.uFine, this.tX ? 1 : 0); this.bind(6, T2, this.tX || this.tF, u.uX); gl.uniform4fv(u.uXB, this.xb || [0, 0, 1, 1]); gl.uniform1f(u.uQk, this.tQ ? this.qk : 0); this.bind(7, T2, this.tQ || this.tF, u.uQ); gl.uniform4fv(u.uQB, this.qb || [0, 0, 1, 1]); this.bind(8, T2, this.tY || this.tF, u.uY); gl.uniform4fv(u.uYB, this.yb || [0, 0, 1, 0]); gl.uniform4fv(u.uPk, this.glow || [0, 0, 1, 0]);
    this.bind(2, T2, this.tS, u.uS); this.bind(3, T2, this.tM, u.uM); this.bind(4, TA, this.tI, u.uI); this.bind(5, TA, this.tW, u.uW);
    var on = -1; L.forEach(function (l) { if (!l.n) return; if (on !== l.g) { on = l.g; var g = me.grids[on]; me.bind(0, T2, g.h, u.uH); me.bind(1, T2, g.n, u.uN); me.set3(u.uGr, g.gr); gl.uniform4fv(u.uNu, g.nu); } gl.bindVertexArray(l.vao); gl.bindBuffer(gl.ARRAY_BUFFER, l.inst); gl.bufferSubData(gl.ARRAY_BUFFER, 0, l.data, 0, l.n * 4); gl.drawElementsInstanced(gl.TRIANGLES, l.count, gl.UNSIGNED_SHORT, 0, l.n); });
    // sky behind everything
    p = this.P.sky; u = p.u; gl.useProgram(p.p); gl.depthMask(false); this.skyU(u); this.set3(u.uR, R); this.set3(u.uU, U); this.set3(u.uF, Fs); gl.uniform2f(u.uTan, tx, ty); gl.uniform1f(u.uStar, S.star); gl.uniform1f(u.uMoonR, this.moonR || .0135); gl.uniform1f(u.uDip, this.dip || 0); this.bind(0, T2, this.tF, u.uFace);
    var sl = Math.sin(LAT), cl = Math.cos(LAT), st = Math.sin(S.lst), ct = Math.cos(S.lst), cg = Math.cos(GRID), sg = Math.sin(GRID);
    // columns: where each equatorial axis points in the scene
    var eq = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(function (q) { var cH = q[0] * ct + q[1] * st, sH = q[0] * st - q[1] * ct, ea = -sH, no = q[2] * cl - cH * sl, up = q[2] * sl + cH * cl; return [ea * cg - no * sg, up, -(no * cg + ea * sg)]; });
    var EQ = new Float32Array([].concat(eq[0], eq[1], eq[2])), ga = [[-.054876, -.873437, -.483835], [.494109, -.44483, .746982], [-.867666, -.198076, .455984]], W2G = new Float32Array(9); for (var r = 0; r < 3; r++) for (var q = 0; q < 3; q++) W2G[q * 3 + r] = ga[r][0] * eq[0][q] + ga[r][1] * eq[1][q] + ga[r][2] * eq[2][q];
    gl.uniformMatrix3fv(u.uGal, false, W2G); gl.bindVertexArray(this.none); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
    if (S.star > .01) { p = this.P.star; u = p.u; gl.useProgram(p.p); gl.uniformMatrix4fv(u.uVR, false, VR); gl.uniformMatrix3fv(u.uEq, false, EQ); gl.uniform1f(u.uStar, S.star); gl.uniform1f(u.uPx, Math.max(1, this.ratio * .85)); gl.uniform1f(u.uT, calm ? 0 : T); gl.bindVertexArray(this.vs); gl.drawArrays(gl.POINTS, 0, this.ns); }
    gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);
    p = this.P.word; u = p.u; gl.useProgram(p.p); gl.uniformMatrix4fv(u.uVR, false, VR); gl.uniform1f(u.uPix, this.pixc); this.set3(u.uClear, [this.opt.clear * this.ratio || 0, (this.opt.clear * 1.24 || 1) * this.ratio, this.h]); this.bind(0, gl.TEXTURE_2D, this.tA, u.uA); gl.bindVertexArray(this.wv.v);
    var glow = smooth(-3.5, .8, S.e), low = [S.hor[0] + S.ant[0], S.hor[1] + S.ant[1], S.hor[2] + S.ant[2]], ink = [mix(.70, 1.28, glow), mix(.74, 1.02, glow), mix(.82, .88, glow)];
    this.words.forEach(function (w, i) {
      if (!i && me.mute) return;
      var v = me.show !== undefined && me.show !== null ? (i - 1 === me.show ? 1 : 0) : 1 - smooth(.17, .47, Math.abs(me.p - (i - 1))); if (v < .004) return;
      var a = (me.path[i][3]) * RAD; gl.uniform3f(u.uF, Math.sin(a), 0, -Math.cos(a)); gl.uniform3f(u.uR, Math.cos(a), 0, Math.sin(a)); gl.uniform1f(u.uV, v); gl.uniform1f(u.uDrop, w.drop); gl.uniform1f(u.uEm, w.em); me.set3(u.uInk, ink); me.set3(u.uMist, low);
      var far = 0; if (w.spot) { var mg = Math.atan2(S.moon[0], -S.moon[2]) - a, mx = Math.tan(mg) * me.pixc, my = S.moon[1] / Math.hypot(S.moon[0], S.moon[2]) * me.pixc; far = smooth(1.1, 3.4, Math.hypot(mx - w.spot.x, my - w.spot.y) / w.spot.r); }
      gl.uniform1f(u.uHold, far); gl.drawArrays(gl.TRIANGLES, w.from, w.count);
    });
    gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
    if (S.on > .02) {
      var K = pix * .0098; p = this.P.light; u = p.u; gl.useProgram(p.p); gl.uniformMatrix4fv(u.uVP, false, VP); this.set3(u.uCam, cam); gl.uniform1f(u.uK, K); gl.uniform1f(u.uT, calm ? 0 : T); gl.uniform1f(u.uOn, S.on); gl.uniform1f(u.uGain, .40 * (.35 + .65 * S.city) * lamps); gl.bindVertexArray(this.vl.v); gl.drawArrays(gl.POINTS, 0, this.nl);
      this.traffic(calm ? 0 : dt); p = this.P.car; u = p.u; gl.useProgram(p.p); gl.uniformMatrix4fv(u.uVP, false, VP); this.set3(u.uCam, cam); gl.uniform1f(u.uK, K); gl.uniform1f(u.uGain, .95 * (.3 + .7 * S.city) * lamps); gl.bindVertexArray(this.vc.v); gl.drawArrays(gl.POINTS, 0, Math.round(this.cars.length * (this.clock > 25 && this.clock < 29 ? .45 : 1)));
    }
    var cx = { VP: VP, VR: VR, cam: cam, F: Fs, R: R, U: U, tx: tx, ty: ty, pix: pix, T: calm ? 0 : T, dt: dt, zn: zn, zf: zf, S: S };
    if (this.addLights) this.addLights(cx);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(this.none);
    if (this.fm) { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.fm.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.fa.f); gl.blitFramebuffer(0, 0, this.w, this.h, 0, 0, this.w, this.h, gl.COLOR_BUFFER_BIT, gl.NEAREST); }
    if (this.addAir) this.addAir(cx);
    var B = this.fb; p = this.P.down; u = p.u; gl.useProgram(p.p);
    for (i = 0; i < B.length; i++) { var src = i ? B[i - 1] : this.fa; gl.bindFramebuffer(gl.FRAMEBUFFER, B[i].f); gl.viewport(0, 0, B[i].w, B[i].h); gl.uniform2f(u.uD, .5 / src.w * (i ? 1 : 1), .5 / src.h); gl.uniform1f(u.uCut, i ? 0 : .55); this.bind(0, T2, src.t, u.uA); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    p = this.P.up; u = p.u; gl.useProgram(p.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    for (i = B.length - 1; i > 0; i--) { gl.bindFramebuffer(gl.FRAMEBUFFER, B[i - 1].f); gl.viewport(0, 0, B[i - 1].w, B[i - 1].h); gl.uniform2f(u.uD, 1 / B[i].w, 1 / B[i].h); gl.uniform1f(u.uG, .82); this.bind(0, T2, B[i].t, u.uA); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    gl.disable(gl.BLEND); p = this.P.out; u = p.u; gl.useProgram(p.p); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.w, this.h); this.bind(0, T2, this.fa.t, u.uA); this.bind(1, T2, B[0].t, u.uB); gl.uniform1f(u.uBl, mix(.40, .24, S.day) * (this.bloom === undefined ? 1 : this.bloom)); gl.uniform1f(u.uWhite, this.white); gl.uniform1f(u.uExp, mix(1.18, 1.06, S.day) * (this.expo || 1)); gl.uniform1f(u.uT, calm ? 0 : T); gl.uniform1f(u.uAsp, asp); gl.uniform1f(u.uSat, this.sat || 0); gl.uniform1f(u.uDay, this.day || 0); gl.uniform4fv(u.uLux, this.lux || [0, 0, 1, 0]); gl.drawArrays(gl.TRIANGLES, 0, 3); if (this.addDots) this.addDots(cx);
  },
  traffic: function (dt) {
    var me = this, P = this.cp, Q = this.cq, gl = this.gl;
    this.cars.forEach(function (c, i) {
      var r = me.routes[c.r]; c.s += c.v * c.d * dt; if (c.s > r.len) { c.s -= r.len; c.k = 0; } else if (c.s < 0) { c.s += r.len; c.k = 0; }
      var L = r.L; while (c.k < L.length - 2 && c.s > L[c.k + 1]) c.k++; while (c.k > 0 && c.s < L[c.k]) c.k--;
      var a = r.a[c.k], b = r.a[c.k + 1], g = L[c.k + 1] - L[c.k] || 1, t = (c.s - L[c.k]) / g, hx = (b[0] - a[0]) / g * c.d, hz = (b[1] - a[1]) / g * c.d, x = mix(a[0], b[0], t) - hz * .012, z = mix(a[1], b[1], t) + hx * .012, o = i * 4, e = smooth(0, 1.2, c.s) * smooth(0, 1.2, r.len - c.s);
      P[o] = x; P[o + 1] = me.ground(x, z) * VX + .030; P[o + 2] = z; P[o + 3] = c.b * e; Q[o] = hx; Q[o + 1] = hz;
    });
    [P, Q].forEach(function (d, i) { gl.bindBuffer(gl.ARRAY_BUFFER, me.vc.b[i]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d); });
  },
  // page position of a real place; up lifts the point, in km
  where: function (e, n, hgt, up) {
    if (!this.VP) return null; var x = e / 1000 - E0, z = N1 - n / 1000, cam = this.cam, dx = x - cam[0], dz = z - cam[2], y = hgt / 1000 * VX + (up || 0) - (dx * dx + dz * dz) / 12742 * VX, m = this.VP, w = m[3] * x + m[7] * y + m[11] * z + m[15]; if (w < .1) return null;
    var X = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w, Y = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w, hid = false;
    for (var t = .08; t < .96; t += .022) { var gx = cam[0] + dx * t, gz = cam[2] + dz * t, q = (dx * dx + dz * dz) * t * t / 12742 * VX; if (this.ground(gx, gz) * VX - q > cam[1] + (y + .10 - cam[1]) * t) { hid = true; break; } }
    return { x: (X * .5 + .5) * this.cw, y: (.5 - Y * .5) * this.ch, d: w, hid: hid, on: Math.abs(X) < 1 && Math.abs(Y) < 1 };
  },
  kill: function () { var x = this.gl && this.gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); this.ready = false; }
};
Flight.SKY = SKY; window.CentralOregonFlight = Flight;
})();
