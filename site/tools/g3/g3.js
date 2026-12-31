/* The homes for sale over Google's Photorealistic 3D Tiles. It answers to the same calls as flight.js, so open.js can use either. Built with esbuild from tools/g3 into site/g3.js. */
import { Vector2, WebGLRenderer, Scene, PerspectiveCamera, Matrix4, Vector3, Vector4, WebGLRenderTarget, DepthTexture, HalfFloatType, FloatType, BufferGeometry, BufferAttribute, ShaderMaterial, Points, Mesh, Group, MeshBasicMaterial, CanvasTexture, SRGBColorSpace, LinearFilter, NearestFilter, AdditiveBlending, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, GLSL3, LinearSRGBColorSpace } from 'three';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { TilesRenderer } from '3d-tiles-renderer/three';
import { GoogleCloudAuthPlugin, GLTFExtensionsPlugin, TileCompressionPlugin, TilesFadePlugin } from '3d-tiles-renderer/plugins';
const RAD = Math.PI / 180, E0 = 573, N1 = 4967, TW = 1000, TH = 1224, CELL = .125, GRID = 1.15 * RAD, GEOID = -21.3, A6 = 6378137, F6 = 1 / 298.257223563, E2 = F6 * (2 - F6);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/* map km (UTM 10) to latitude and longitude in radians */
function geo(e, n) { const k0 = .9996, m = n * 1000 / k0, x = (e * 1000 - 500000) / k0, e1 = (1 - Math.sqrt(1 - E2)) / (1 + Math.sqrt(1 - E2)), mu = m / (A6 * (1 - E2 / 4 - 3 * E2 * E2 / 64 - 5 * E2 ** 3 / 256)), p = mu + (1.5 * e1 - 27 * e1 ** 3 / 32) * Math.sin(2 * mu) + (21 * e1 * e1 / 16) * Math.sin(4 * mu) + 151 * e1 ** 3 / 96 * Math.sin(6 * mu), ep = E2 / (1 - E2), c = ep * Math.cos(p) ** 2, t = Math.tan(p) ** 2, N = A6 / Math.sqrt(1 - E2 * Math.sin(p) ** 2), R = A6 * (1 - E2) / Math.pow(1 - E2 * Math.sin(p) ** 2, 1.5), D = x / N; return [p - N * Math.tan(p) / R * (D * D / 2 - (5 + 3 * t + 10 * c - 4 * c * c - 9 * ep) * D ** 4 / 24), -123 * RAD + (D - (1 + 2 * t + c) * D ** 3 / 6 + (5 - 2 * c + 28 * t) * D ** 5 / 120) / Math.cos(p)]; }
const ecef = (la, lo, h) => { const N = A6 / Math.sqrt(1 - E2 * Math.sin(la) ** 2); return new Vector3((N + h) * Math.cos(la) * Math.cos(lo), (N + h) * Math.cos(la) * Math.sin(lo), (N * (1 - E2) + h) * Math.sin(la)); };
const axes = (la, lo) => [new Vector3(-Math.sin(lo), Math.cos(lo), 0), new Vector3(-Math.sin(la) * Math.cos(lo), -Math.sin(la) * Math.sin(lo), Math.cos(la)), new Vector3(Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la))];
const G0 = geo(635.2, 4879.7), O0 = ecef(G0[0], G0[1], 0), AX = axes(...G0), FRAME = new Matrix4().makeBasis(...AX).setPosition(O0), INV = FRAME.clone().invert();
/* map km and height above the sea in km to the scene: metres around downtown Bend */
const put = (x, y, z) => { const g = geo(x + E0, N1 - z); return ecef(g[0], g[1], y * 1000 + GEOID).applyMatrix4(INV); };
const lean = (x, z) => { const g = geo(x + E0, N1 - z), a = axes(...g).map((v) => v.transformDirection(INV)), c = Math.cos(GRID), s = Math.sin(GRID); return [a[0].clone().multiplyScalar(c).addScaledVector(a[1], -s), a[1].clone().multiplyScalar(c).addScaledVector(a[0], s), a[2]]; };

/* sky, haze and light by how high the sun is: [height, top of the sky, horizon, glow at the sun, light on the ground, how bright, colour kept] */
const KEY = [
  [-16, [.0012, .0040, .019], [.008, .034, .088], [.016, .012, .030], [.36, .58, 1.14], .30, .55],
  [-8, [.012, .030, .095], [.115, .110, .215], [.46, .15, .07], [.50, .62, 1.12], .42, .66],
  [-3, [.046, .090, .230], [.480, .250, .230], [.95, .32, .09], [.86, .74, .98], .46, .9],
  [0, [.100, .190, .400], [.840, .470, .290], [1.15, .42, .16], [1.12, .90, .80], .76, 1.1],
  [4, [.110, .260, .540], [.820, .640, .460], [1.0, .56, .24], [1.24, .99, .76], .92, 1.12],
  [12, [.110, .310, .680], [.540, .680, .820], [.50, .42, .30], [1.08, 1.0, .92], .98, 1.05],
  [26, [.110, .330, .740], [.560, .730, .900], [.26, .25, .22], [1.0, 1.0, 1.0], 1.02, 1.05]
];
function key(e) { let i = 0; while (i < KEY.length - 2 && e > KEY[i + 1][0]) i++; const a = KEY[i], b = KEY[i + 1], t = clamp((e - a[0]) / (b[0] - a[0]), 0, 1); return a.slice(1).map((v, k) => Array.isArray(v) ? v.map((q, j) => mix(q, b[k + 1][j], t)) : mix(v, b[k + 1], t)); }

const QUAD = 'out vec2 uv0;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv0=p;gl_Position=vec4(p*2.-1.,0.,1.);}';
const FINAL = `precision highp float;precision highp sampler2D;in vec2 uv0;out vec4 o;uniform sampler2D tC,tD,tL,tB,tW;uniform mat4 uIP;uniform mat4 uIV;uniform vec3 uUp,uSun,uZen,uHor,uGlo,uTint;uniform float uDim,uLamp,uGain,uSat,uHaze,uNight,uSunE,uVeil;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
vec3 lin(vec3 c){return pow(max(c,0.),vec3(2.2));}
vec3 sky(vec3 v){float h=max(dot(v,uUp),0.);vec3 sf=normalize(uSun-uUp*dot(uSun,uUp)),vf=normalize(v-uUp*dot(v,uUp)+1e-5);float mu=.5+.5*dot(sf,vf);vec3 c=mix(uZen,uHor,exp(-h*5.2));c+=uGlo*exp(-h*11.)*pow(mu,3.)*.62;float d=max(dot(v,uSun),0.);c+=uGlo*(pow(d,60.)*.35+pow(d,900.)*2.2)*smoothstep(-3.,1.,uSunE);return c;}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
float stars(vec3 v,float k,float few,float r){vec3 g=floor(v*k),j=vec3(hs(g+3.1),hs(g+7.7),hs(g+1.3))*.5+.25;float s=hs(g+.37);return step(few,s)*(.30+pow(fract(s*7919.),3.)*2.6)*smoothstep(r,0.,length(fract(v*k)-j));}
vec3 heaven(vec3 v){float h=dot(v,uUp),b=dot(v,normalize(vec3(.34,.62,.71))),m=exp(-pow((b-.10+.10*vn(v*3.))/.19,2.));float d=vn(v*7.)*.55+vn(v*17.)*.3+vn(v*41.)*.15;vec3 c=vec3(.82,.9,1.)*(stars(v,130.,.985,.26)+stars(v,270.,.982,.36)*(.6+m*2.));return c*smoothstep(.0,.10,h);}
void main(){float z=texture(tD,uv0).r;vec4 p=uIP*vec4(uv0*2.-1.,z*2.-1.,1.);vec3 q=p.xyz/p.w;float D=length(q);vec3 v=normalize((uIV*vec4(q,0.)).xyz);vec3 c;
 if(z>=.999999){c=sky(v);if(uNight>.01)c+=heaven(v)*uNight;}
 else{c=texture(tC,uv0).rgb;float l=dot(c,vec3(.25,.62,.13));vec3 a=mix(vec3(l),c,uSat);
  if(uNight>.01){float w=smoothstep(.30,.85,l)*(1.-smoothstep(.03,.16,(max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)))));vec3 lampy=(texture(tB,uv0).rgb*2.6+texture(tW,uv0).rgb*2.6)*uDim;lampy/=1.+dot(lampy,vec3(.5));vec3 n=a*uTint*uGain*mix(1.,.62+1.1*smoothstep(.02,.5,l),uNight);n+=vec3(.32,.42,.62)*w*.34*uNight*smoothstep(3000.,16000.,D);n+=(a*2.6+.10)*lampy*uNight;c=mix(a*uTint*uGain,n,uNight)+texture(tL,uv0).rgb*uNight*uLamp;}else c=a*uTint*uGain;vec3 f=normalize(v-uUp*(dot(v,uUp)-.015));c=mix(c,sky(f),1.-exp(-pow(D*uHaze,1.35)));}
 {vec3 g=(texture(tB,uv0).rgb*.5+texture(tW,uv0).rgb*.6)*uDim;c+=g/(1.+dot(g,vec3(1.3)))*uNight;}c*=1.-.16*smoothstep(.45,1.1,length((uv0-.5)*vec2(1.4,1.)));c=mix(c,c/(1.+max(c-.75,0.)),1.);o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(h1(gl_FragCoord.xy)-.5)/255.,1.);}`;
const DOTV = `in vec4 pos;in float rnd,lit;uniform vec3 uUp;uniform float uDark;uniform vec4 uWave,uPick;uniform float uPx,uGain;out float sz,al,hl;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float d=-m.z/1000.;m.xyz*=1.-min(.12,.17/max(d,.3));gl_Position=projectionMatrix*m;float on=clamp((uWave.z-length(pos.xz-uWave.xy)-rnd*uWave.w)/1.1,0.,1.),pop=1.+.8*exp(-pow((on-.45)/.22,2.));on=smoothstep(0.,.5,on);float pk=uPick.w*step(distance(pos.xz,uPick.xy),.0005);sz=clamp(5.+34./max(d,.6),5.6,19.)*uPx*(1.+.7*pk)*pop;sz*=mix(.3,1.,lit)*mix(1.,1.12,uDark);on*=lit;al=on*min(1.,uGain);hl=1.+2.6*uDark;if(on<.01||d<.01){gl_Position=vec4(2.,2.,2.,1.);sz=0.;}gl_PointSize=(sz+2.)*hl;}`;
const DOTF = 'precision highp float;in float sz,al,hl;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*(sz+2.)*hl,R=sz*.5,e=max(1.,sz*.11),a=clamp(R-r+.5,0.,1.),k=clamp(R-e-r+.5,0.,1.);o=vec4(mix(vec3(1.),vec3(.7843,.0627,.1804),k)*a,a);if(hl>1.01){float g=pow(clamp(1.-r/((sz+2.)*hl*.5),0.,1.),2.4)*.62*(1.-a);o.rgb+=vec3(1.,.10,.16)*g;o.a+=g*.25;}o*=al;}';
const LAMPV = 'in vec2 lm;uniform float uPx;out vec3 col;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float d=-m.z/1000.;m.xyz*=1.-min(.03,.02/max(d,.3));gl_Position=projectionMatrix*m;float r=uPx*26./max(d,.35),s=clamp(r,3.2,60.),e=min(1.,pow(r/s,1.35));col=(lm.y<.5?vec3(1.,.50,.17):lm.y<1.5?vec3(1.,.70,.38):vec3(.8,.89,1.))*lm.x*e*3.6*exp(-d*.008);gl_PointSize=s;}';
const LAMPF = 'precision highp float;in vec3 col;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;o=vec4(col*(exp(-r*11.)*1.8+exp(-r*2.4)*.22*(1.-r)),1.);}';
const shader = (vs, fs, u, more) => new ShaderMaterial({ glslVersion: GLSL3, vertexShader: vs, fragmentShader: fs, uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])), ...more });

/* a route through the air: a ribbon as wide on the screen as it should be, drawn up to its head, softer the older it is */
const WAYV = 'in vec3 a,b;in vec2 k;uniform vec2 uRes;uniform float uPx;out float vs,vt;void main(){vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.),A=projectionMatrix*modelViewMatrix*vec4(a,1.),B=projectionMatrix*modelViewMatrix*vec4(b,1.);if(p.w<5.||A.w<5.||B.w<5.){gl_Position=vec4(2.,2.,2.,1.);return;}vec2 d=(B.xy/B.w-A.xy/A.w)*uRes;float l=length(d);d=l<1e-4?vec2(1.,0.):d/l;gl_Position=p;gl_Position.xy+=vec2(-d.y,d.x)*k.x*uPx/uRes*2.*p.w;vs=k.x;vt=k.y;}';
const WAYF = 'precision highp float;in float vs,vt;uniform float uHead,uAl,uPx;out vec4 o;void main(){if(vt>uHead)discard;float r=abs(vs)*uPx,W=uPx*.30,c=clamp(W-r+.6,0.,1.),h=exp(-pow(max(r-W*.6,0.)/(uPx*.34),2.))*.42*(1.-smoothstep(.75,1.,abs(vs))),f=uAl*mix(.35,1.,smoothstep(-.55,0.,vt-uHead))*smoothstep(0.,.02,vt+.004);vec3 q=mix(vec3(.90,.07,.20),vec3(1.,.86,.88),clamp(W*.36-r+.5,0.,1.));o=vec4(q*c,c+(1.-c)*h)*f;}';

export default class G3 {
  constructor(canvas, files, opt) {
    Object.assign(this, { canvas, files, opt: opt || {}, scale: 1, ready: false, seen: false, busy: false, px: 0, py: 0, sx: 0, sy: 0, near: 1, clock: 12, day: 1, sun: [180, 20], street: 1, lamps: 1, qk: 1, tQ: null, g3: true });
    const r = this.r = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: true }); r.outputColorSpace = LinearSRGBColorSpace; r.autoClear = false; r.setPixelRatio(1); this.gl = r.getContext();
    this.scene = new Scene(); this.lampScene = new Scene(); this.dotScene = new Scene(); this.c3 = new PerspectiveCamera(40, 1, 5, 3e5); this.c3.matrixAutoUpdate = false;
    this.gold = { n: 0, gain: 0, wave: [0, 0, 0, 0], pick: [0, 0, 0, 0], at: [] }; this.fin = shader(QUAD, FINAL, { tC: null, tD: null, tL: null, tB: null, tW: null, uIP: new Matrix4(), uIV: new Matrix4(), uUp: new Vector3(), uSun: new Vector3(), uZen: new Vector3(), uHor: new Vector3(), uGlo: new Vector3(), uTint: new Vector3(), uDim: 1, uLamp: 1, uGain: 1, uSat: 1, uHaze: .00001, uNight: 0, uSunE: 10 }, { depthTest: false, depthWrite: false });
    const q = new BufferGeometry(); q.setAttribute('position', new BufferAttribute(new Float32Array(9), 3)); this.quad = new Mesh(q, this.fin); this.quad.frustumCulled = false; this.last = new Scene(); this.last.add(this.quad);
  }
  get = (u) => { const K = self.JPF, early = K && K[u]; if (early) delete K[u]; return (early || fetch(u)).then((r) => { if (!r.ok) throw r.status; return r; }).catch(() => fetch(u.replace('cdn.jsdelivr.net/gh/jamespge-hub/realestate@', 'raw.githubusercontent.com/jamespge-hub/realestate/')).then((r) => { if (!r.ok) throw r.status; return r; })); };
  pic = async (u) => createImageBitmap(await (await this.get(u)).blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  async load() {
    const [bh, nt] = await Promise.all([this.pic(this.files.height), this.get(this.files.night).then((r) => r.json())]), c = document.createElement('canvas'); c.width = TW; c.height = TH; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bh, 0, 0); const px = g.getImageData(0, 0, TW, TH).data, H = this.H = new Float32Array(TW * TH);
    for (let i = 0; i < H.length; i++) { const hi = px[i * 4], lo = px[i * 4 + 1]; H[i] = ((hi * 256 + (hi & 1 ? 255 - lo : lo)) / 2 + 300) / 1000; } this.nt = nt; this.ready = true; if (this.opt.standin) await this.standin();
  }
  ground(x, z) { const c = clamp(x / CELL - .5, 0, TW - 1.001), r = clamp(z / CELL - .5, 0, TH - 1.001), i = c | 0, j = r | 0, u = c - i, v = r - j, a = j * TW + i, H = this.H; return mix(mix(H[a], H[a + 1], u), mix(H[a + TW], H[a + TW + 1], u), v); }
  /* the paid part. Nothing is asked of Google before this is called, and it is called once */
  start() {
    if (this.begun) return; this.begun = performance.now(); if (this.opt.standin) return;
    const t = this.tiles = new TilesRenderer(), d = new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
    t.registerPlugin(new GoogleCloudAuthPlugin({ apiToken: this.opt.key, autoRefreshToken: true })); t.registerPlugin(new GLTFExtensionsPlugin({ dracoLoader: d })); t.registerPlugin(new TileCompressionPlugin()); t.registerPlugin(this.fades = new TilesFadePlugin({ fadeDuration: 260 }));
    t.errorTarget = this.opt.small ? 26 : 16; t.lruCache.maxBytesSize = (this.opt.small ? .22 : .8) * 2 ** 30; t.lruCache.minBytesSize = t.lruCache.maxBytesSize * .75; t.setCamera(this.c3); t.group.matrixAutoUpdate = false; t.group.matrix.copy(INV); t.group.matrixWorldNeedsUpdate = true; this.scene.add(t.group);
    t.addEventListener('load-error', (e) => { if (!this.count && this.opt.fail && !this.failed) { this.failed = true; this.opt.fail(e.error); } }); t.addEventListener('load-model', () => { this.count = (this.count || 0) + 1; });
  }
  /* street lamps where the streets are, for the evening */
  lightsUp() {
    const B = Uint8Array.from(atob(this.nt.lights), (c) => c.charCodeAt(0)), P = [], L = []; let x = 0, z = 0;
    for (let i = 0; i < B.length;) { if (B[i] === 128) { x = B[i + 1] | B[i + 2] << 8; z = B[i + 3] | B[i + 4] << 8; i += 5; } else { x += B[i] << 24 >> 24; z += B[i + 1] << 24 >> 24; i += 2; } const q = B[i++], X = x / 100, Z = z / 100; if (this.opt.small && i % 2) continue; const p = put(X, this.ground(X, Z) + .009, Z); P.push(p.x, p.y, p.z); L.push((q & 63) / 25, q >> 6); }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('lm', new BufferAttribute(new Float32Array(L), 2)); this.lm = shader(LAMPV, LAMPF, { uPx: 1 }, { transparent: true, blending: AdditiveBlending, depthWrite: false }); const m = new Points(g, this.lm); m.frustumCulled = false; this.lampScene.add(m);
  }
  finer() {} photo() {} valley() {} inset() {} close() {}
  homes(list) {
    const n = list.length, P = new Float32Array(n * 3), M = new Float32Array(n * 4), R = new Float32Array(n); list.forEach((h, i) => { const y = this.ground(h[0], h[1]) + .012, p = put(h[0], y, h[1]); P.set([p.x, p.y, p.z], i * 3); M.set([h[0], y, h[1], 1], i * 4); R[i] = (i * .61803) % 1; });
    if (this.dp) { this.dotScene.remove(this.dp); this.dg.dispose(); this.dm.dispose(); }
    const g = this.dg = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('pos', new BufferAttribute(M, 4)); g.setAttribute('rnd', new BufferAttribute(R, 1)); this.dm = shader(DOTV, DOTF, { uDark: 0, uUp: new Vector3(), uWave: new Vector4(), uPick: new Vector4(), uPx: 1, uGain: 0 }, { transparent: true, depthWrite: false, depthTest: true, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor });
    this.on = new Float32Array(n).fill(1); this.to = new Float32Array(n).fill(1); g.setAttribute('lit', new BufferAttribute(this.on, 1)); const m = this.dp = new Points(g, this.dm); m.frustumCulled = false; this.dotScene.add(m); this.gold.n = n; this.gold.at = M;
  }
  /* which dots are lit: a list of 0 and 1, reached softly */
  light(f) { if (!this.to) return; for (let i = 0; i < this.to.length; i++) this.to[i] = f(i) ? 1 : 0; this.fading = true; }
  fade(dt) { if (!this.fading) return; let far = 0; const k = 1 - Math.exp(-dt * 11), a = this.on, b = this.to; for (let i = 0; i < a.length; i++) { const d = b[i] - a[i]; if (d) { a[i] = Math.abs(d) < .01 ? b[i] : a[i] + d * k; far = 1; } } this.dg.attributes.lit.needsUpdate = true; if (!far) this.fading = false; }
  settle(i, x, z) { if (!this.dg) return; const y = this.ground(x, z) + .012, p = put(x, y, z), a = this.dg.attributes; a.position.setXYZ(i, p.x, p.y, p.z); a.pos.setXYZW(i, x, y, z, 1); a.position.needsUpdate = a.pos.needsUpdate = true; }
  target(w, h, depth) { const t = new WebGLRenderTarget(w, h, { samples: depth ? this.opt.samples || 0 : 0, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: !!depth, type: HalfFloatType }); if (depth) t.depthTexture = new DepthTexture(w, h, FloatType); return t; }
  bleed() {
    if (!this.bq) { const down = 'precision highp float;precision highp sampler2D;in vec2 uv0;out vec4 o;uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++)c+=min(texture(t,uv0+(vec2(x,y)-.5)*px).rgb,vec3(6.));o=vec4(c/16.,1.);}', blur = 'precision highp float;precision highp sampler2D;in vec2 uv0;out vec4 o;uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture(t,uv0).rgb*.1964;c+=(texture(t,uv0+px*1.411).rgb+texture(t,uv0-px*1.411).rgb)*.2969;c+=(texture(t,uv0+px*3.294).rgb+texture(t,uv0-px*3.294).rgb)*.0945;c+=(texture(t,uv0+px*5.18).rgb+texture(t,uv0-px*5.18).rgb)*.0104;o=vec4(c,1.);}', o = { depthTest: false, depthWrite: false }; this.bd = shader(QUAD, down, { t: null, px: new Vector2() }, o); this.bb = shader(QUAD, blur, { t: null, px: new Vector2() }, o); this.bq = this.quad.clone(); this.bs = new Scene(); this.bs.add(this.bq); }
    const R = this.r, go = (m, from, to, x, y) => { this.bq.material = m; m.uniforms.t.value = from.texture; m.uniforms.px.value.set(x, y); R.setRenderTarget(to); R.render(this.bs, this.c3); }, [a, a2, b, b2] = this.gl4;
    go(this.bd, this.lt2, a, 1 / this.w, 1 / this.h); go(this.bb, a, a2, 1 / a.width, 0); go(this.bb, a2, a, 0, 1 / a.height); go(this.bd, a, b, 1 / a.width, 1 / a.height); for (const k of [1, 2.2]) { go(this.bb, b, b2, k / b.width, 0); go(this.bb, b2, b, 0, k / b.height); }
  }
  resize() {
    const c = this.canvas, cw = c.clientWidth || 300, ch = c.clientHeight || 200, r = Math.min(this.opt.ratio || devicePixelRatio || 1, Math.sqrt((this.opt.pixels || 2.3e6) / (cw * ch))) * this.scale, w = Math.max(2, Math.round(cw * r)), h = Math.max(2, Math.round(ch * r)); this.cw = cw; this.ch = ch; this.ratio = r;
    const k = cw + 'x' + ch; if (this.lay !== k) { this.lay = k; const f = this.opt.frame(cw, ch); this.fv = 2 * Math.atan(ch / 2 / f.f); this.hor = f.h; }
    if (this.w === w && this.h === h) return; this.w = w; this.h = h; this.r.setSize(w, h, false); if (this.rt) { this.rt.depthTexture.dispose(); this.rt.dispose(); this.lt2.dispose(); } this.rt = this.target(w, h, true); this.lt2 = this.target(w, h, false); this.lt2.depthTexture = this.rt.depthTexture; (this.gl4 || []).forEach((t) => t.dispose()); this.gl4 = [4, 4, 16, 16].map((d) => this.target(Math.max(2, Math.round(w / d)), Math.max(2, Math.round(h / d)), false)); if (this.tiles) this.tiles.setResolution(this.c3, cw * Math.min(1.5, r), ch * Math.min(1.5, r));
  }
  /* the line of a trip: points in map km. head: how much of it is drawn. null takes it away */
  route(pts) {
    if (this.wg) { this.ways.remove(this.wo); this.wg.dispose(); this.wg = null; } if (!pts) return; const n = pts.length, V = pts.map((p) => put(...p)), P = [], A = [], B = [], K = [], I = [];
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const a = V[Math.max(0, i - 1)], b = V[Math.min(n - 1, i + 1)]; P.push(V[i].x, V[i].y, V[i].z); A.push(a.x, a.y, a.z); B.push(b.x, b.y, b.z); K.push(s, i / (n - 1)); if (s > 0 && i) I.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i, 2 * i - 1, 2 * i + 1); }
    const g = this.wg = new BufferGeometry(), at = (k, a, c) => g.setAttribute(k, new BufferAttribute(new Float32Array(a), c)); at('position', P, 3); at('a', A, 3); at('b', B, 3); at('k', K, 2); g.setIndex(I);
    if (!this.wm) { this.wm = shader(WAYV, WAYF, { uRes: new Vector2(), uPx: 1, uHead: 0, uAl: 1 }, { transparent: true, depthTest: false, depthWrite: false, side: 2, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor }); this.ways = new Scene(); } this.wo = new Mesh(g, this.wm); this.wo.frustumCulled = false; this.ways.add(this.wo); this.wm.uniforms.uHead.value = 0;
  }
  head(v, al = 1) { if (this.wm) { this.wm.uniforms.uHead.value = v; this.wm.uniforms.uAl.value = al; } }
  /* where a flight is going to end: the ground there is asked for while the camera is still on its way */
  ahead(c) {
    const t = this.tiles; if (!t) return; if (!c) { if (this.c2on) { t.deleteCamera(this.c2); this.c2on = false; } return; }
    if (!this.c2) { this.c2 = new PerspectiveCamera(40, 1, 5, 3e5); this.c2.matrixAutoUpdate = false; } this.pose(this.c2, c[0], c[1], c[2], c[3] * RAD, c[4] * RAD); if (!this.c2on) { t.setCamera(this.c2); this.c2on = true; } t.setResolution(this.c2, this.cw * .8, this.ch * .8);
  }
  pose(k, x, y, z, hd, pt) {
    const [ge, gn, up] = lean(x, z), C = put(x, y, z), f = gn.clone().multiplyScalar(Math.cos(hd) * Math.cos(pt)).addScaledVector(ge, Math.sin(hd) * Math.cos(pt)).addScaledVector(up, Math.sin(pt)), rt = new Vector3().crossVectors(f, up).normalize(), u = new Vector3().crossVectors(rt, f), ty = Math.tan(this.fv / 2), tx = ty * this.cw / this.ch, agl = (y - this.ground(x, z)) * 1000, n = clamp(agl * .15, 3, 120), fr = 2.6e5, sh = (2 * this.hor - 1);
    k.matrix.makeBasis(rt, u, f.clone().negate()).setPosition(C); k.matrixWorld.copy(k.matrix); k.matrixWorldInverse.copy(k.matrix).invert(); k.matrixWorldAutoUpdate = false; k.near = n; k.far = fr; k.fov = this.fv / RAD; k.aspect = this.cw / this.ch; k.projectionMatrix.makePerspective(-tx * n, tx * n, ty * n * (1 + sh), ty * n * (-1 + sh), n, fr); k.projectionMatrixInverse.copy(k.projectionMatrix).invert(); return [ge, gn, up, C];
  }
  draw(now) {
    if (!this.ready) return; this.resize(); const T = now / 1000, dt = clamp(T - (this.lt ?? T), 0, .1), c = this.view(dt), calm = this.opt.calm; this.lt = T; this.sx += (this.px - this.sx) * (1 - Math.exp(-dt * 2.4)); this.sy += (this.py - this.sy) * (1 - Math.exp(-dt * 2.4));
    const sway = calm ? 0 : Math.sin(Math.max(0, T - (this.t0 || 0)) * .115) * this.near, floor = this.ground(c[0], c[2]) + .035, x = c[0], y = Math.max(c[1], floor), z = c[2], hd = (c[3] + this.sx * 1.3 * this.near + sway * .8) * RAD, pt = (c[4] - this.sy * .7 * this.near) * RAD;
    this.off = [hd / RAD - c[3], pt / RAD - c[4]]; this.pt = pt; const k = this.c3, [ge, gn, up, C] = this.pose(k, x, y, z, hd, pt);
    this.cam = [x, y, z]; const M = new Matrix4().makeBasis(ge.clone().multiplyScalar(1000), up.clone().multiplyScalar(1000), gn.clone().multiplyScalar(-1000)), off = new Vector3(x, y, z).applyMatrix4(M); M.setPosition(C.clone().sub(off)); this.VP = new Matrix4().multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse).multiply(M).elements;
    const t = this.tiles; if (t) { t.setResolution(k, this.cw * Math.min(1.5, this.ratio), this.ch * Math.min(1.5, this.ratio)); t.update(); const s = t.stats; this.busy = s.downloading + s.parsing + (s.queued || 0) > 0; if (!this.seen && ((this.count || 0) > 12 && !this.busy || (this.count || 0) > 30 && now - this.begun > 700 || (this.count || 0) > 12 && now - this.begun > 2500)) this.seen = true; } else if (this.opt.standin && this.begun) this.seen = true;
    const e = this.sun[1], K = key(e), U = this.fin.uniforms, night = 1 - smooth(-7, 1, e), az = this.sun[0] * RAD - GRID, al = e * RAD, S = gn.clone().multiplyScalar(Math.cos(az) * Math.cos(al)).addScaledVector(ge, Math.sin(az) * Math.cos(al)).addScaledVector(up, Math.sin(al));
    const R = this.r; R.setRenderTarget(this.rt); R.setClearColor(0, 1); R.clear(); R.render(this.scene, k); R.setRenderTarget(this.lt2); R.setClearColor(0, 0); R.clear(true, false, false); if (night > .01 && this.lm) { this.lm.uniforms.uPx.value = this.ratio * this.ch / 900; R.render(this.lampScene, k); this.bleed(); } this.fade(dt);
    U.tC.value = this.rt.texture; U.tD.value = this.rt.depthTexture; U.tL.value = this.lt2.texture; U.tB.value = this.gl4[0].texture; U.tW.value = this.gl4[2].texture; U.uIP.value.copy(k.projectionMatrixInverse); U.uIV.value.copy(k.matrixWorld); U.uUp.value.copy(up); U.uSun.value.copy(S); U.uZen.value.set(...K[0]); U.uHor.value.set(...K[1]); U.uGlo.value.set(...K[2]); U.uTint.value.set(...K[3]); U.uGain.value = K[4]; U.uDim.value = Math.min(1, Math.pow(this.w * this.h / 3.4e6, .8)); { const ph = this.opt.phone && this.opt.phone(); U.uLamp.value = ph ? .4 : 1; if (ph) U.uDim.value *= .7; } U.uSat.value = K[5]; U.uHaze.value = 1 / mix(88000, 150000, this.day); U.uNight.value = night; U.uSunE.value = e;
    R.setRenderTarget(null); R.setClearColor(0, 1); R.clear(); R.render(this.last, k); if (this.dm && this.gold.gain > .003) { const d = this.dm.uniforms, g = this.gold; d.uWave.value.set(...g.wave); d.uPick.value.set(...g.pick); const ph = this.opt.phone && this.opt.phone(); d.uPx.value = this.ratio * (ph ? .72 : 1); d.uGain.value = g.gain; d.uDark.value = night * (ph ? .5 : 1); this.keepDepth(); R.render(this.dotScene, k); }
    if (this.wg) { const w = this.wm.uniforms; w.uRes.value.set(this.w, this.h); w.uPx.value = this.ratio * (this.cw < 768 ? 11 : 13); R.render(this.ways, k); }
    if (t && this.opt.credit && now - (this.said || 0) > 900) { this.said = now; const a = t.getAttributions([]).map((q) => q.value).join('; '); if (a !== this.was) { this.was = a; this.opt.credit(a); } }
  }
  /* the dots are drawn on the finished picture; the ground's depth is put back first so hills and houses can stand in front of them */
  keepDepth() { if (!this.dq) { this.dq = shader(QUAD, 'precision highp float;precision highp sampler2D;in vec2 uv0;uniform sampler2D tD;void main(){gl_FragDepth=texture(tD,uv0).r;}', { tD: null }, { colorWrite: false, depthTest: true, depthWrite: true, depthFunc: 1 }); const m = this.quad.clone(); m.material = this.dq; this.ds = new Scene(); this.ds.add(m); } this.dq.uniforms.tD.value = this.rt.depthTexture; this.r.render(this.ds, this.c3); }
  where(e, n, hgt, up) {
    if (!this.VP) return null; const x = e / 1000 - E0, z = N1 - n / 1000, y = hgt / 1000 + (up || 0), p = put(x, y, z).applyMatrix4(this.c3.matrixWorldInverse), w = -p.z; if (w < 2) return null; p.applyMatrix4(this.c3.projectionMatrix); const c = this.cam, dx = x - c[0], dz = z - c[2]; let hid = false; for (let t = .06; t < .95; t += .03) { const q = (dx * dx + dz * dz) / 12742; if (this.ground(c[0] + dx * t, c[2] + dz * t) - q * t * t > mix(c[1], y - q + .02, t)) { hid = true; break; } } return { x: (p.x * .5 + .5) * this.cw, y: (.5 - p.y * .5) * this.ch, d: w / 1000, hid, on: Math.abs(p.x) < 1 && Math.abs(p.y) < 1 };
  }
  /* the place on the ground under a point of the screen, in map km. Near and above the horizon it is taken from just below it */
  under(px, py) {
    const k = this.c3, sky = this.ch * this.hor + this.ch / 2 / Math.tan(this.fv / 2) * Math.tan((this.pt || 0)), y0 = Math.max(py, sky + this.ch * .07), v = new Vector3(px / this.cw * 2 - 1, 1 - y0 / this.ch * 2, .5).applyMatrix4(k.projectionMatrixInverse).transformDirection(k.matrixWorld), [ge, gn, up] = lean(this.cam[0], this.cam[2]), dz = v.dot(up); let g = this.ground(this.cam[0], this.cam[2]), x = 0, z = 0;
    for (let i = 0; i < 4; i++) { const t = Math.min(30, (this.cam[1] - g) / Math.max(1e-3, -dz)); x = this.cam[0] + v.dot(ge) * t; z = this.cam[2] - v.dot(gn) * t; g = this.ground(x, z); } return [x, z, g];
  }
  kill() { if (this.tiles) this.tiles.dispose(); this.r.dispose(); this.r.forceContextLoss(); this.ready = false; }
  /* ground of our own, only for checking the engine without calling Google */
  async standin() { const add = async (url, x0, z0, w, hh, n) => { const bm = await this.pic(url), c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; c.getContext('2d').drawImage(bm, 0, 0); const tx = new CanvasTexture(c); tx.flipY = false; tx.colorSpace = SRGBColorSpace; tx.anisotropy = 8; const m = Math.round(n * hh / w), P = [], V = [], I = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const X = x0 + w * i / n, Z = z0 + hh * j / m, p = put(X, this.ground(X, Z) + (n > 500 ? .004 : -.03), Z); P.push(p.x, p.y, p.z); V.push(i / n, j / m); if (i < n && j < m) { const a = j * (n + 1) + i; I.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2); } } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(V), 2)); g.setIndex(I); const o = new Mesh(g, new MeshBasicMaterial({ map: tx, side: 2 })); o.frustumCulled = false; this.scene.add(o); }; await add(this.opt.standin + 'region.avif', 0, 0, 125, 153, 400); await add(this.opt.standin + 'valley.avif', 51, 78, 24, 24, 510); this.count = 99; }
}
