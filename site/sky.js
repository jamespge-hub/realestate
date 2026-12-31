/* jamespagerealtor.com, the first screen alive: the photo of Mt. Bachelor under the sky Bend has right now. The hour is real, the clouds, snow, rain, fog and wind come from the Bend Airport weather station (National Weather Service), and a visitor can slide through the day. The picture in the page stays what loads first; this fades in over it once the page has finished, only on devices with a graphics chip. Loaded by jp.js. Plain WebGL2, no libraries. */
const $ = (s, r) => (r || document).querySelector(s), /* the same sky closes the page: sky.js?end is a second copy of this file, drawn behind the phone number, where scrolling brings the night on (lower.js) */
  END = /[?&]end/.test(import.meta.url), T = END ? { any: (self.JP_SKY || {}).any } : self.JP_SKY || {}; let room, sec, dusk, pic;
/* looked up when it starts, not when the file arrives: Lofty can rebuild the page in between */
const find = () => { room = $(END ? '.je' : '.jo-room'); sec = $(END ? '.je' : '.jo'); dusk = $(END ? '.je' : '.jo-dusk'); pic = $(END ? '.je-pic' : '.jo-pic'); return !!(room && sec && dusk && pic); };
/* inside Lofty's editor it always runs, so it can be checked there */
if (self !== top && /\/\/evrealestatecrm\.com/.test((location.ancestorOrigins && location.ancestorOrigins[0]) || document.referrer)) T.any = 1;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = matchMedia('(max-width:820px)').matches, net = navigator.connection || {}, thin = net.saveData || /2g|3g/.test(net.effectiveType || '') || (navigator.deviceMemory && navigator.deviceMemory < 3);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, RAD = Math.PI / 180;

/* ---------- the clock, the sun and the moon over Bend ---------- */
const hourReal = () => { const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(Date.now()), v = (t) => +p.find((x) => x.type === t).value; return v('hour') % 24 + v('minute') / 60; }, hourNow = () => T.h !== undefined ? T.h : hourReal();
const H0 = hourNow(), HR = hourReal(), T0 = Date.now(), at = (h) => T0 + (h - HR) * 36e5;
function place(ra, dc, d) { const H = ((18.697374558 + 24.06570982441908 * d) * 15 - 121.315) * RAD - ra, la = 44.058 * RAD, a = Math.asin(Math.sin(la) * Math.sin(dc) + Math.cos(la) * Math.cos(dc) * Math.cos(H)), w = Math.acos(clamp(-Math.tan(la) * Math.tan(dc), -1, 1)); return { up: a / RAD, x: Math.atan2(Math.sin(H), Math.cos(H)) / w }; }
function sun(h) { const d = at(h) / 864e5 - 10957.5, g = (357.529 + .98560028 * d) * RAD, L = (280.459 + .98564736 * d + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * RAD, e = 23.439 * RAD; return Object.assign(place(Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), Math.asin(Math.sin(e) * Math.sin(L)), d), { L }); }
/* the moon, to about a degree: where it stands and how much of it is lit */
function moon(h) { const d = at(h) / 864e5 - 10957.5, l = (218.316 + 13.176396 * d) * RAD, m = (134.963 + 13.064993 * d) * RAD, f = (93.272 + 13.22935 * d) * RAD, L = l + 6.289 * RAD * Math.sin(m), B = 5.128 * RAD * Math.sin(f), e = 23.439 * RAD, ra = Math.atan2(Math.sin(L) * Math.cos(e) - Math.tan(B) * Math.sin(e), Math.cos(L)), dc = Math.asin(Math.sin(B) * Math.cos(e) + Math.cos(B) * Math.sin(e) * Math.sin(L)), p = ((L - sun(h).L) / RAD % 360 + 360) % 360; return Object.assign(place(ra, dc, d), { age: p / 360, lit: (1 - Math.cos(p * RAD)) / 2 }); }
const edge = (a, b, up) => { for (let h = a; h < b; h += 1 / 60) if ((sun(h).up > -.83) === up) return h; return up ? 7 : 17; }, RISE = edge(3, 12, true), SET = edge(12, 23, false);

/* ---------- the weather ---------- */
const WX = { cover: 0, snow: 0, rain: 0, fog: 0, wind: 6, say: '' };
function read(list) {
  const get = (f) => { for (const o of list) { const v = f(o.properties || {}); if (v !== undefined && v !== null && v !== '') return v; } }, w = { ...WX };
  const t = get((p) => p.temperature && p.temperature.value), text = get((p) => p.textDescription) || '', lay = get((p) => p.cloudLayers && p.cloudLayers.length ? p.cloudLayers : null), kn = get((p) => p.windSpeed && p.windSpeed.value);
  const A = { CLR: 0, SKC: 0, FEW: .2, SCT: .42, BKN: .74, OVC: 1, VV: 1 }; w.cover = lay ? Math.max(...lay.map((l) => A[l.amount] || 0)) : /overcast/i.test(text) ? 1 : /mostly cloudy/i.test(text) ? .74 : /partly/i.test(text) ? .42 : /few|mostly clear/i.test(text) ? .2 : /cloudy/i.test(text) ? .9 : 0;
  const now = (list[0].properties.presentWeather || []).map((x) => (x.intensity || '') + ' ' + (x.weather || '')).join(' ') + ' ' + text, k = /heavy/i.test(now) ? 1 : /light/i.test(now) ? .45 : .7;
  if (/snow|flurr|ice pellets/i.test(now)) w.snow = k; else if (/rain|drizzle|shower|thunder/i.test(now)) w.rain = k; if (/fog|mist/i.test(now)) w.fog = .75; else if (/haze|smoke/i.test(now)) w.fog = .4; if (w.snow || w.rain) w.cover = Math.max(w.cover, .8);
  if (kn !== undefined) w.wind = clamp(kn / 3.6, 0, 22); const f = t === undefined ? '' : Math.round(t * 1.8 + 32) + '\u00b0', s = text.trim().toLowerCase().replace(/fog\/mist/, 'fog'); w.say = f && s ? f + (/^(clear|fair|cloudy|overcast)$/.test(s) ? ' and ' : ', ') + s : f; return w;
}
async function weather() {
  if (END) return;
  if (T.wx) return Object.assign(WX, T.wx);
  try { let c = null; try { c = JSON.parse(sessionStorage.getItem('jpWx') || 'null'); } catch (e) { /* private window */ } if (!c || Date.now() - c.t > 6e5) { const r = await fetch('https://api.weather.gov/stations/KBDN/observations?limit=5', { signal: AbortSignal.timeout ? AbortSignal.timeout(6000) : undefined }); if (!r.ok) throw r.status; const j = await r.json(); c = { t: Date.now(), f: j.features.slice(0, 5).map((o) => { const p = o.properties; return { properties: { timestamp: p.timestamp, temperature: p.temperature, textDescription: p.textDescription, cloudLayers: p.cloudLayers, windSpeed: p.windSpeed, presentWeather: p.presentWeather } }; }) }; try { sessionStorage.setItem('jpWx', JSON.stringify(c)); } catch (e) { /* private window */ } }
    /* a report older than an hour and a half isn't the weather right now */
    const l = c.f.filter((o) => Date.now() - new Date(o.properties.timestamp) < 54e5); if (l.length) Object.assign(WX, read(l)); } catch (e) { /* no report: the hour alone */ }
}

/* ---------- colour: seven steps from the horizon up, for each height of the sun. The dusk row is the page's own sky, so the hand over can't be seen ---------- */
const hex = (s) => s.split(' ').map((c) => [0, 2, 4].map((i) => parseInt(c.substr(i, 2), 16) / 255)), STOP = [0, .076, .1656, .22, .304, .492, 1];
const SKY = [[-18, '101b30 0f1a2f 0d182c 0b1528 091223 060c19 03060e'], [-11, '3d4666 353f61 2b3658 243050 1d2947 131c36 0a1022'], [-6, 'b97b6c 99727a 73667e 566078 43506d 2b3a5a 18233c'], [-1.5, 'dba682 d4a48c b4938e 8c7e88 656877 434f60 29313e'], [4, 'f0c48f e0b894 bba79f 94999f 7088a0 446588 26426a'], [7.5, 'efd2a8 d6c5ae 9dafb8 7296b0 4f7a9f 2f5b85 1b406b'], [11, 'b0c8d4 8fb3c9 6997ba 5084ad 3b709d 255788 143a66'], [28, 'a0c5dc 7dadd0 5a93c2 4380b5 316da4 1e538c 103867']].map(([e, s]) => [e, hex(s)]);
const GREY = hex('a7afb6 949da6 7b8691 687480 566270 444f5c 333d49');
/* what the light does to the photo: [sun height, gain in the shade, gain in the sun, colour kept, brightness of day] */
const LIGHT = [[-18, [.030, .050, .105], [.030, .060, .150], .35, 0], [-11, [.075, .105, .20], [.060, .100, .22], .5, .06], [-6, [.42, .47, .66], [.40, .42, .60], .8, .3], [-1.5, [1, 1, 1], [1, 1, 1], 1, .6], [4, [1.35, 1.35, 1.45], [1.42, 1.42, 1.38], 1.04, .85], [11, [1.75, 1.95, 2.7], [1.42, 1.85, 2.75], 1.05, 1], [28, [2.0, 2.25, 3.2], [1.5, 2.08, 3.3], 1.08, 1]];
const row = (K, e) => { let i = 0; while (i < K.length - 2 && e > K[i + 1][0]) i++; return [K[i], K[i + 1], smooth(K[i][0], K[i + 1][0], e)]; }, lerp3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

/* ---------- shaders ---------- */
const HEAD = '#version 300 es\nprecision highp float;precision highp int;\n', VS = HEAD + 'void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}';
const NOISE = `float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
`;
const FS_SKY = HEAD + NOISE + `uniform vec2 uRes,uSun,uMoon,uDrift;uniform float uPx,uU,uBase,uHor,uTop,uCover,uDay,uNight,uSunI,uMoonI,uAge,uT,uTurn,uFog,uWarm,uGo,uIn;uniform vec3 uS[7],uGlow;out vec4 o;
vec3 grad(float t){const float k[7]=float[7](0.,.076,.1656,.22,.304,.492,1.);t=clamp(t,0.,1.);vec3 c=uS[0];for(int i=0;i<6;i++)c=mix(c,uS[i+1],clamp((t-k[i])/(k[i+1]-k[i]),0.,1.));return c;}
void main(){vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uPx;float w=uRes.x/uPx;float t=(uBase-p.y)/(2500.*uU);vec3 c=grad(t),b0=c;
 vec2 sd=(p-uSun)/w;float r=length(sd*vec2(1.,1.25)),R=length(p-uSun);
 c+=uGlow*(exp(-r*5.)*mix(.30,.13,uDay)+exp(-r*20.)*mix(.30,.16,uDay))*uSunI;
 float open=1.-smoothstep(.55,1.,uCover);
 if(uNight>.01){vec2 q=(p-vec2(w*.62,uHor+w*.9));float a=uTurn;q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;
  float mw=exp(-pow((dot(normalize(vec2(.8,.6)),q)+w*.62)/(w*.13),2.));float dust=fbm(q*.0065);c+=vec3(.105,.125,.185)*mw*smoothstep(.30,.75,dust)*uNight*open*smoothstep(.02,.3,t);
  for(int i=0;i<3;i++){float z=i==0?26.:i==1?47.:88.;vec2 g=q/z,id=floor(g);float h=hash(id+float(i)*19.7);if(h>.52){vec2 at=(id+.2+.6*vec2(hash(id+3.1),hash(id+8.7)))*z;float d=length(q-at),m=pow(fract(h*37.),5.);float tw=.78+.22*sin(uT*(1.2+h*3.)+h*90.);float s=(i==0?.55:i==1?.8:1.05)+m*.7;c+=mix(vec3(.72,.83,1.),vec3(1.,.88,.72),fract(h*71.))*exp(-d*d/(s*s))*(.34+1.0*m+.18*float(i))*tw*uNight*open*smoothstep(-.01,.12,t);}}}
 if(uMoonI>.01){float rad=w<700.?13.:17.;vec2 q=(p-uMoon)/rad;float d=length(q);c+=vec3(.42,.52,.72)*exp(-d*.42)*.35*uMoonI;if(d<1.1){float z=sqrt(max(0.,1.-dot(q,q))),ph=uAge*6.28318;float l=smoothstep(-.06,.10,dot(vec3(q.x,-q.y,z),vec3(sin(ph),0.,-cos(ph))));float mare=.80+.26*vn(q*2.3+4.)*vn(q*4.+1.7);vec3 mc=vec3(1.,.97,.90)*mare*mix(.045,1.,l);c=mix(c,max(c,mc),smoothstep(1.,.90,d)*uMoonI);}}
 float disc=(smoothstep(uGo*1.02,uGo*.62,R)+.42*exp(-max(R-uGo*.8,0.)/(uGo*.75)))*uSunI;disc=min(disc,1.);
 if(uCover>.02){float y=max(.055,(uHor-p.y)/w+.03);vec2 q=vec2((p.x/w-.5)/y*.55,.34/y)+uDrift;q.x+=.6*vn(q*.35);float n=fbm(q*1.15),th=mix(.72,.20,uCover);float a=smoothstep(th,th+.26,n);
  if(a>.002){vec2 l=normalize(uSun-p+1e-3);float n2=fbm(q*1.15+vec2(l.x,-l.y)*.20);float lit=clamp(.55+(n-n2)*2.6,0.,1.);vec3 hi=mix(uS[1],vec3(1.),.62*uDay)+uGlow*.38*uWarm+uGlow*exp(-r*4.)*.5*uSunI,lo=mix(uS[4],uS[2],.35)*mix(.55,.92,uDay);vec3 cc=mix(lo,hi,lit*mix(1.,.45,smoothstep(.7,1.,uCover)));float fade=smoothstep(-.02,.10,t);c=mix(c,cc,a*fade*mix(.9,.75,uDay));disc*=1.-a;}}
 {float hi=smoothstep(uHor-w*.03,uTop+40.,p.y)*uIn,l=dot(c,vec3(.25,.65,.1)),lb=dot(b0,vec3(.25,.65,.1)),lim=max(lb,mix(.62,.44,hi));if(l>lim)c=mix(c,b0,.68*hi*(l-lim)/max(l-lb,.001));c*=mix(1.,mix(.80,1.,smoothstep(20.,200.,p.y)),uIn);}
 c=mix(c,mix(vec3(1.,.82,.55),vec3(1.,.99,.95),uDay),disc*.97);
 c=mix(c,mix(uS[0],uS[1],.5),uFog*(1.-smoothstep(0.,.32,t))*.80);
 c+=(hash(gl_FragCoord.xy+fract(uT)*61.)-.5)/170.;o=vec4(c,1.);}`;
/* the cutout is read at full size, outside any if: read inside one, its blurred copies came up along the photo's top edge as a thin line across the sky */
const FS_LAND = HEAD + NOISE + `uniform sampler2D uPic,uCut;uniform vec2 uRes,uOff,uSun,uDrift,uFall;uniform vec4 uP;uniform float uPx,uKeep,uDay,uCover,uFog,uMist,uSnow,uRain,uT,uSunI,uHaze,uMoonI;uniform vec3 uShade,uLit,uAir,uGlow;out vec4 o;
void main(){vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uPx;float w=uRes.x/uPx;vec2 uv=(p-uP.xy)/uP.zw;
 float dep=mix(.22,1.,smoothstep(.02,.95,uv.y));vec2 q=(uv-.5)*(1.-.012*dep)+.5+uOff*dep;q.y=min(q.y,.998);
 float a=textureLod(uCut,clamp(q,vec2(.001),vec2(.999)),0.).r*step(.006,q.y);vec4 res=vec4(0.);
 if(a>.003){vec3 s=texture(uPic,clamp(q,vec2(.001),vec2(.999))).rgb;vec3 l=pow(s,vec3(2.2));float y=dot(l,vec3(.25,.65,.10));float warm=smoothstep(1.35,2.6,l.r/(l.b+.012))*smoothstep(.015,.12,l.r);
  vec3 c=mix(vec3(y),l,uKeep)*mix(uShade,uLit,warm);
  /* moonlight finds the snow */
  c+=vec3(.20,.28,.42)*y*uMoonI*.55;
  if(uCover>.05&&uDay>.05){vec2 g=vec2((q.x-.5)/(.30+q.y),1./(.30+q.y))*2.3+uDrift*1.5;float n=fbm(g),k=smoothstep(.40,.62,n)*(1.-smoothstep(.65,.95,uCover));c*=1.-.46*k*uDay*smoothstep(.05,.3,uCover);c*=1.-.30*smoothstep(.6,1.,uCover)*uDay;}
  if(uSnow>.01){float br=smoothstep(.02,.16,y)*.5+.12;c=mix(c,vec3(.66,.72,.80)*mix(.05,.80,uDay),br*uSnow*.80);}
  float r=length((p-uSun)/w*vec2(1.,1.25));vec3 v=pow(max(c,0.),vec3(1./2.2));
  float far=1.-smoothstep(.0,.50,uv.y);v=mix(v,uAir,far*uHaze);v=mix(v,uAir,smoothstep(.34,.46,s.b)*smoothstep(.02,.12,s.r-s.b)*(1.-smoothstep(.17,.21,q.x))*(1.-smoothstep(.31,.355,q.y)));
  v+=uGlow*exp(-r*7.)*.30*uSunI*far;
  if(uMist+uFog>.01){float n=fbm(vec2(q.x*5.+uDrift.x*.5,q.y*13.-uT*.004));float band=exp(-pow((q.y-.36)/.13,2.));v=mix(v,uAir,clamp(uMist*band*smoothstep(.28,.75,n)*.85+uFog*mix(.95,.35,smoothstep(.1,.9,uv.y))*(.7+.5*n),0.,.96));}
  res=vec4(clamp(v,0.,1.),1.)*a;}
 if(uSnow>.01){float f=0.;for(int i=0;i<8;i++){float z=float(i),sc=mix(20.,104.,z/7.);vec2 g=p/sc+vec2(uFall.x*uT*(.35+.13*z)+sin(uT*.5+z*2.+p.y*.006)*.22,-uT*(.52+.11*z))+z*17.3;vec2 id=floor(g),c=fract(g)-.5;float h=hash(id+z*3.7);vec2 at=(vec2(h,fract(h*57.3))-.5)*.62;float rad=mix(.050,.034,z/7.)*(.55+.8*fract(h*13.));f+=smoothstep(rad*1.25,rad*.15,length(c-at))*step(h,.40+.58*uSnow)*mix(.50,.80,fract(h*29.));}f=min(f,1.)*mix(.62,.92,uDay);res=vec4(mix(res.rgb,vec3(.96,.98,1.),f),res.a+f*(1.-res.a));}
 if(uRain>.01){float f=0.;for(int i=0;i<4;i++){float z=float(i);float cw=7.+z*8.;vec2 g=vec2((p.x+p.y*uFall.x*.16)/cw,p.y/(74.+z*34.)-uT*(5.+z*.8))+z*11.3;g.y+=hash(vec2(floor(g.x),z))*9.;vec2 id=floor(g),c=fract(g);float h=hash(vec2(id.x,id.y));f+=step(h,.16+.34*uRain)*smoothstep(.95,.25,abs(c.x-.5)*cw)*smoothstep(.1,.7,c.y)*smoothstep(1.,.86,c.y)*(.5+.18*z);}f=min(f,1.)*.42;res=vec4(mix(res.rgb,vec3(.80,.86,.92),f),res.a+f*(1.-res.a));}
 o=res;}`;

/* a small stage: one canvas, one program, a triangle over all of it */
class Stage {
  constructor(cls, fs, alpha) {
    const c = this.c = document.createElement('canvas'); c.className = cls; c.setAttribute('aria-hidden', 'true'); const g = this.g = c.getContext('webgl2', { alpha, antialias: false, depth: false, stencil: false, powerPreference: small ? 'default' : 'high-performance' }); if (!g) throw 0;
    const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); return x; }, p = this.p = g.createProgram(), a = sh(g.VERTEX_SHADER, VS), b = sh(g.FRAGMENT_SHADER, fs); g.attachShader(p, a); g.attachShader(p, b); g.linkProgram(p); this.sh = [a, b]; this.u = {}; this.ext = g.getExtension('KHR_parallel_shader_compile');
  }
  /* the shader is built off the page's own thread where the browser can do that */
  async ready() { const g = this.g, t = performance.now(); if (this.ext) while (!g.getProgramParameter(this.p, this.ext.COMPLETION_STATUS_KHR) && performance.now() - t < 12000) await new Promise((k) => setTimeout(k, 30)); if (!g.getProgramParameter(this.p, g.LINK_STATUS)) throw new Error('sky ' + this.sh.map((s) => g.getShaderInfoLog(s)).join(' ')); g.useProgram(this.p); g.bindVertexArray(g.createVertexArray()); const n = g.getProgramParameter(this.p, g.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const k = g.getActiveUniform(this.p, i); this.u[k.name.replace('[0]', '')] = [g.getUniformLocation(this.p, k.name), k.type, k.size]; } }
  set(o) { const g = this.g; for (const k in o) { const u = this.u[k]; if (!u) continue; const v = o[k]; if (u[1] === g.FLOAT) g.uniform1f(u[0], v); else if (u[1] === g.SAMPLER_2D) g.uniform1i(u[0], v); else g[u[1] === g.FLOAT_VEC2 ? 'uniform2fv' : u[1] === g.FLOAT_VEC3 ? 'uniform3fv' : 'uniform4fv'](u[0], v); } }
  tex(i, src) { const g = this.g; g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); }
  size(w, h, px) { const c = this.c, a = Math.round(w * px), b = Math.round(h * px); if (c.width !== a || c.height !== b) { c.width = a; c.height = b; this.g.viewport(0, 0, a, b); } this.set({ uRes: [a, b], uPx: px }); }
  draw() { this.g.drawArrays(this.g.TRIANGLES, 0, 3); }
}
function strong() { if (thin || calm || !self.WebGL2RenderingContext) return false; if (T.any) return true; const g = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (!g) return false; const r = g.getExtension('WEBGL_debug_renderer_info'), x = g.getExtension('WEBGL_lose_context'), soft = r && /swiftshader|llvmpipe|software|basic render/i.test(g.getParameter(r.UNMASKED_RENDERER_WEBGL)); if (x) x.loseContext(); return !soft; }

/* ---------- on the page ---------- */
const CSS = `.jo-dusk>.jo-air,.jo-dusk>.jo-front{position:absolute;left:0;top:0;width:100%!important;height:100%!important;max-width:none!important;opacity:0;transition:opacity .9s ease,transform 1.3s cubic-bezier(.4,0,.2,1);pointer-events:none}
.jo-dusk.live>.jo-air,.jo-dusk.live>.jo-front{opacity:1}.jo-dusk>.jo-front{transform-origin:var(--ox) var(--oy);will-change:transform}
#app .jo.blue .jo-front{transform:translateY(calc(var(--ph)*-.01)) scale(1.055)}#app .jo.night .jo-front{transform:translateY(calc(var(--ph)*-.016)) scale(1.085)}
#app .jo-dusk.over .jo-pic{opacity:0}
.jo-dusk.live .jo-word svg{filter:drop-shadow(0 0 22px rgba(16,38,66,.24))}
#app .jo-dusk.live .jo-word span{text-shadow:0 0 14px rgba(10,24,42,.55),0 1px 2px rgba(10,24,42,.35)}
.jo-day{pointer-events:auto;flex:none;width:min(400px,38vw);margin:0 max(0px,calc(236px - var(--pad))) 0 0;color:#fff;opacity:0;transition:opacity .8s .3s}.jo-day.on{opacity:1}
#app#app .jo-day p{display:flex;align-items:baseline;gap:10px;margin:0 0 2px!important;color:#fff!important;font:500 17px/24px var(--sans)!important;font-variant-numeric:tabular-nums}
#app#app .jo-day p b{font-weight:600!important;white-space:nowrap}.jo-day p span{white-space:nowrap}
#app#app .jo-day button{margin:0 0 0 auto!important;padding:0!important;min-height:0!important;height:24px!important;border:0!important;background:none!important;color:#fff!important;font:600 15px/24px var(--sans)!important;text-decoration:underline;text-decoration-color:#C8102E;text-decoration-thickness:2px;text-underline-offset:5px;cursor:pointer;white-space:nowrap}
#app#app .jo-day button[hidden]{display:none!important}
#app#app .jo-day input{-webkit-appearance:none;appearance:none;display:block;width:100%!important;height:32px!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;background:none!important;cursor:grab;touch-action:pan-y}
#app .jo-day input:active{cursor:grabbing}
.jo-day input::-webkit-slider-runnable-track{height:3px;background:var(--track)}.jo-day input::-moz-range-track{height:3px;background:var(--track)}
.jo-day input::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;margin-top:-9.5px;border:0;border-radius:50%;background:var(--ball,#fff);box-shadow:var(--halo,0 0 0 6px rgba(255,214,150,.28))}.jo-day input::-moz-range-thumb{width:22px;height:22px;border:0;border-radius:50%;background:var(--ball,#fff);box-shadow:var(--halo,0 0 0 6px rgba(255,214,150,.28))}
.jo-day input:focus-visible{outline:2px solid #fff!important;outline-offset:4px}
@media(max-width:767px){.jo-text:has(.jo-day){flex-wrap:wrap;align-content:flex-end;gap:10px}.jo-day{order:-1;width:100%;margin:0}#app#app .jo-day p{font-size:16px!important}}
@media(max-width:767px) and (max-height:600px),(max-height:520px){.jo-day{display:none}}`;

let sky, land, day, box, G = {}, tod = H0, goal = H0, live = true, k0 = 0, born = 0, raf = 0, last = 0, seen = true, mx = 0, my = 0, ox = 0, oy = 0, touched = 0, dead = false, q = 1, avg = 12, clock = 0, drift = [3.1, 1.7], bad = 0, frames = 0, show = null, tries = 0, eyes = [];
const clock24 = (h) => ((h % 24) + 24) % 24;
const words = (h) => { let m = Math.round(clock24(h) * 60) % 1440, a = Math.floor(m / 60); m %= 60; return (a % 12 || 12) + ':' + String(m).padStart(2, '0') + (a < 12 ? ' AM' : ' PM'); };
function measure() {
  const w = dusk.clientWidth, h = dusk.clientHeight, tag = $('.jo-word span', dusk), tr = room.getBoundingClientRect(); if (!w || !h) return; const P = [pic.offsetLeft, pic.offsetTop, pic.offsetWidth, pic.offsetHeight], tall = P[3] / P[2] > .55, u = P[2] / (tall ? 2300 : 3840), fy = tall ? .0208696 : .0125, sy = P[1] + fy * P[2];
  G = { w, h, P, u, sy, base: sy + 392 * u, hor: P[1] + P[3] * .30, top: tag ? w < 700 ? Math.max(92, tag.offsetTop - 34) : Math.max(100, tag.offsetTop + 10) : 110 };
  dusk.style.setProperty('--ph', P[3] + 'px'); dusk.style.setProperty('--ox', P[0] + P[2] * (tall ? .53478 : .65625) + 'px'); dusk.style.setProperty('--oy', sy + 'px');
}
/* an arc across the picture, from the ridge on the left to the ridge on the right */
const arc = (x) => [G.w * (.5 + .47 * x), G.hor - (G.hor - G.top) * Math.cos(clamp(x, -1.3, 1.3) * Math.PI / 2)];
function state() {
  const s = sun(tod), m = moon(tod), e = mix(-1.5, s.up, k0), [a, b, t] = row(SKY, e), [c, d, r] = row(LIGHT, e), dayl = mix(c[4], d[4], r), cov = WX.cover * k0, gk = smooth(.45, 1, cov) * .92, am = clock24(tod) < 12 ? smooth(-9, -3, e) * (1 - smooth(4, 12, e)) * k0 : 0;
  const S = []; for (let i = 0; i < 7; i++) { let v = lerp3(a[1][i], b[1][i], t); if (am && i < 4) v = [v[0], mix(v[1], v[1] * .93, am), mix(v[2], Math.min(1, v[2] * 1.12), am)]; const f = GREY[i].map((x) => x * mix(.13, 1, dayl)); S.push(...lerp3(v, f, gk)); }
  const flat = 1 - .22 * gk, up = smooth(-1.6, .6, s.up) * k0 * (1 - gk * .9), warm = 1 - smooth(3, 16, e), sp = arc(s.x), mi = smooth(-1, 5, m.up) * (1 - smooth(-8, 3, e)) * k0 * (1 - gk), mp = arc(m.x), lit = m.lit * smooth(-2, 12, m.up);
  return { s, m, e, S, dayl, night: smooth(-7, -15, e) * k0, up, warm, sp, mi, mp, cov, moonlight: smooth(-6, -13, e) * lit * (1 - gk) * k0, shade: lerp3(c[1], d[1], r).map((v, i) => v * mix(1, [1.12, 1.10, .98][i], gk)), lit: lerp3(c[2], d[2], r).map((v, i) => v * flat * mix(1, [.86, .92, .95][i], gk)), keep: mix(c[3], d[3], r) * (1 - .25 * gk), glow: lerp3([1, .50, .20], [1, .93, .78], smooth(1, 14, e)) };
}
function paint() {
  const z = state(), W = G.w, H = G.h, dpr = self.devicePixelRatio || 1, cap = (n, m) => Math.min(n, Math.sqrt(m / (W * H)));
  sky.size(W, H, cap(z.cov > .05 ? .62 : Math.min(dpr, 1.75), small ? 9e5 : 2.6e6) * q); land.size(W, H, cap(Math.min(dpr, 2), small ? 1.5e6 : 3.4e6) * q);
  const air = z.S.slice(3, 6).map((v) => v * mix(.8, .96, z.dayl)), wind = Math.min(WX.wind, 14);
  sky.set({ uIn: k0, uU: G.u, uBase: G.base, uHor: G.hor, uTop: G.top, uS: z.S, uCover: z.cov, uDay: z.dayl, uNight: z.night, uSun: z.sp, uSunI: z.up, uGlow: z.glow, uMoon: z.mp, uMoonI: z.mi, uAge: z.m.age, uT: clock, uTurn: (tod - 12) * .07, uDrift: drift, uFog: WX.fog * k0, uWarm: z.warm * smooth(-9, -2, z.e), uGo: W < 700 ? 15 : 20 }); sky.draw();
  land.set({ uP: G.P, uOff: [-ox * .010, -oy * .006], uShade: z.shade, uLit: z.lit, uKeep: z.keep, uDay: z.dayl, uCover: z.cov, uDrift: drift, uFog: WX.fog * k0, uMist: clock24(tod) < 12 && WX.wind < 5 ? smooth(-8, -1, z.e) * (1 - smooth(4, 13, z.e)) * .8 * k0 : 0, uSnow: WX.snow * k0, uRain: WX.rain * k0, uT: clock, uSun: z.sp, uSunI: z.up, uGlow: z.glow, uAir: air, uHaze: (.05 + .16 * z.dayl) * smooth(0, 1, k0) * (z.e > 2 ? 1 : .5), uFall: [clamp(wind * .06, .05, .8), 0], uMoonI: z.moonlight }); land.g.clear(land.g.COLOR_BUFFER_BIT); land.draw();
  if (self.JP_SKY_SEE) self.JP_SKY_SEE({ z, q, avg, G, k0, tod });
}
function tell() {
  if (END || !day) return; const h = show ? tod : goal, b = $('b', day), s = $('span', day), i = $('input', day), n = sun(h).up < -.83; b.textContent = words(h) + (live ? ' in Bend' : ''); s.textContent = live && !show ? WX.say : ''; $('button', day).hidden = live; i.value = Math.round(clock24(h) * 60); i.setAttribute('aria-valuetext', words(h) + (n ? ', night' : ''));
  day.style.setProperty('--ball', n ? '#dfe7f5' : '#fff'); day.style.setProperty('--halo', n ? '0 0 0 6px rgba(160,185,235,.24)' : '0 0 0 6px rgba(255,214,150,.30)');
}
function go(h, mine) { if (tod < 0) tod += 24; show = null; goal = h; live = !mine; dusk.dataset.day = mine ? 'mine' : 'done'; touched = performance.now(); tell(); clearTimeout(go.t); go.t = setTimeout(() => dispatchEvent(new CustomEvent('jp-hour', { detail: mine ? goal : -1 })), 220); wake(); }
function controls() {
  if (END) { day = document.createElement('i'); live = false; k0 = 1; const f = () => { const b = dusk.getBoundingClientRect(), x = clamp((innerHeight - b.top) / Math.max(1, Math.min(b.height, innerHeight * 1.15)), 0, 1); goal = mix(SET - 2.1, SET + 2.6, smooth(.22, .98, x)); touched = performance.now(); wake(); }; addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); f(); tod = goal; return; }
  day = document.createElement('div'); day.className = 'jo-day'; day.innerHTML = '<p><b></b><span></span><button type="button" hidden>Show the sky right now</button></p><input type="range" min="0" max="1435" step="5" aria-label="Time of day. Slide to watch the light change over Mt. Bachelor">';
  const p = (h) => (h / 23.92 * 100).toFixed(1) + '%'; day.style.setProperty('--track', `linear-gradient(90deg,#5f7096 0,#5f7096 ${p(RISE - .9)},#ffb488 ${p(RISE)},#fff ${p(RISE + 1.4)},#fff ${p(SET - 1.4)},#ff9f74 ${p(SET)},#5f7096 ${p(SET + .9)},#5f7096 100%)`);
  const i = $('input', day); i.addEventListener('input', () => go(+i.value / 60, true)); $('button', day).addEventListener('click', () => { go(hourNow(), false); i.focus({ preventScroll: true }); }); $('.jo-text').append(day); tell();
  /* a mouse can also take hold of the sky itself. Touch is left alone, so the page always scrolls */
  let g = null; dusk.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button || e.clientY - room.getBoundingClientRect().top > G.h * .62) return; g = [e.clientX, goal]; try { dusk.setPointerCapture(e.pointerId); } catch (x) { /* gone already */ } e.preventDefault(); });
  dusk.addEventListener('pointermove', (e) => { if (g && Math.abs(e.clientX - g[0]) > 3) { dusk.style.cursor = 'grabbing'; go(clamp(g[1] + (e.clientX - g[0]) / G.w * 13, 0, 23.9), true); } }); const end = () => { g = null; dusk.style.cursor = ''; }; dusk.addEventListener('pointerup', end); dusk.addEventListener('pointercancel', end);
  if (!small) room.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; touched = performance.now(); wake(); }, { passive: true });
  const n = $('.jo-note p'); if (n) n.append(' The sky on the first picture is drawn for the hour in Bend, or the hour on its slider. Clouds, rain, snow, fog, wind and the temperature follow the latest report from the Bend Airport weather station, through the National Weather Service. The evening at the end of the page is tonight\u2019s sunset hour and moon, without the clouds. Both are drawings over a photo, not a live camera.');
}
/* while the drone film covers this picture (six.js), nothing is drawn */
let away = false; if (!END) addEventListener('jp:film', (e) => { away = e.detail; if (sky && day) wake(); });
const wake = () => { if (!raf && !dead && seen && !away && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
/* back to the plain picture, on a device where this doesn't run well */
function stop() { dead = true; const old = [sky, land]; eyes.forEach((o) => o.disconnect()); eyes = []; cancelAnimationFrame(raf); raf = 0; dusk.classList.remove('live', 'over'); if (day) day.remove(); setTimeout(() => old.forEach((s) => { if (s) { const x = s.g.getExtension('WEBGL_lose_context'); s.c.remove(); if (x) x.loseContext(); } }), 1000); }
function frame(now) {
  raf = 0; if (dead || !seen || away) return; const gap = last ? now - last : 16, quiet = now - touched > (small ? 9000 : 20000), weather2 = WX.snow || WX.rain || WX.cover > .05, turning = show || Math.abs(goal - tod) > .002 || k0 < 1;
  /* full speed while something moves under a hand; half that when nobody is touching it; and with clear skies, still, after a while */
  if (last && !turning && gap < (now - touched > 1500 ? 30 : 14)) { raf = requestAnimationFrame(frame); return; } last = now; const dt = Math.min(.06, gap / 1000);
  if (!born) born = now; k0 = T.now || END ? 1 : smooth(0, 1, (now - born - 500) / 2600); const was = tod;
  /* the first look: the day runs from first light to this minute (before dawn: from yesterday afternoon). A hand on the slider ends it */
  if (show) { if (!show.t) show.t = now; const x = clamp((now - show.t - 700) / show.d, 0, 1); tod = mix(show.a, goal, x * x * (3 - 2 * x)); if (x === 1) { show = null; tod = goal; dusk.dataset.day = 'done'; } tell(); } else { const g = goal - tod; tod = Math.abs(g) < .002 ? goal : tod + g * (1 - Math.exp(-dt * 7)); }
  clock += dt; const v = .006 + WX.wind * .0016; drift[0] += dt * v + (tod - was) * .42; drift[1] += dt * v * .3;
  const br = quiet ? 0 : 1, tx = (small ? 0 : mx) + Math.sin(clock * .23) * .55 * br, ty = (small ? 0 : my * .6) + Math.sin(clock * .17 + 1) * .3 * br; ox += (tx - ox) * (1 - Math.exp(-dt * 2.4)); oy += (ty - oy) * (1 - Math.exp(-dt * 2.4));
  paint(); dusk.style.setProperty('--wx', (ox * 2.2).toFixed(2) + 'px');
  /* 30 pictures a second is fine (a phone saving its battery is held to that), and the first seconds don't count, while the rest of the page is still loading. Smaller first, and only a device that stays slow gets the photo back */
  if (now - born > 5000 && gap < 400) { frames++; avg += (gap - avg) * .06; if (!T.any && frames % 40 === 0 && avg > 50) { q *= .8; avg = 34; if (q < .4) { if (++bad > 3) return stop(); q = .4; } } }
  if (quiet && !weather2 && !turning && Math.abs(ox - tx) < .01) return; raf = requestAnimationFrame(frame);
}
async function begin() {
  if (!find() || !strong()) return; if (!$('#jp-day')) { const st = document.createElement('style'); st.id = 'jp-day'; st.textContent = CSS; document.head.append(st); }
  try {
    if (!pic.complete || !pic.naturalWidth) await new Promise((k, no) => { pic.addEventListener('load', k, { once: true }); setTimeout(no, 20000); });
    sky = new Stage('jo-air', FS_SKY, false); land = new Stage('jo-front', FS_LAND, true); const wx = weather();
    const [bm] = await Promise.all([fetch(pic.currentSrc || pic.src).then((r) => { if (!r.ok) throw r.status; return r.blob(); }).then((b) => createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })), sky.ready(), land.ready()]);
    /* the ridge is the one the page already cuts the photo along */
    const cut = document.createElement('canvas'), pts = [...getComputedStyle(pic).clipPath.matchAll(/([\d.]+)(%|px)\s+([\d.]+)(%|px)/g)].map((m) => [m[2] === '%' ? m[1] / 100 : m[1] / pic.offsetWidth, m[4] === '%' ? m[3] / 100 : m[3] / pic.offsetHeight]); if (pts.length < 20) throw 0;
    cut.width = 2048; cut.height = Math.round(2048 * pic.offsetHeight / pic.offsetWidth); const c = cut.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, cut.width, cut.height); c.fillStyle = '#fff'; c.beginPath(); pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](p[0] * cut.width, p[1] * cut.height)); c.fill();
    land.tex(0, bm); land.tex(1, cut); land.set({ uPic: 0, uCut: 1 }); bm.close(); land.g.clearColor(0, 0, 0, 0);
    await Promise.race([wx, new Promise((k) => setTimeout(k, 1500))]); wx.then(() => { tell(); wake(); });
    measure(); if (!G.w) throw 0; for (const s of [sky, land]) s.c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!dead) stop(); });
    if (!dusk.isConnected) throw new Error('the page was rebuilt');
    if (!END) { const a = goal > RISE + .6 ? RISE - .4 : SET - 27; if (!T.now && live) { tod = a; show = { a, d: clamp((goal - a) * 480, 2600, 5200) }; } dusk.dataset.day = show ? 'run' : 'done'; }
    dusk.prepend(sky.c); (dusk.querySelector('picture') || pic).after(land.c); controls(); paint();
    const wide = matchMedia('(max-aspect-ratio:19/20)'); wide.addEventListener('change', () => stop()); /* the other photo needs the page's own version */
    let rs = 0; addEventListener('resize', () => { cancelAnimationFrame(rs); rs = requestAnimationFrame(() => { measure(); wake(); }); });
    requestAnimationFrame(() => { dusk.classList.add('live'); day.classList.add('on'); setTimeout(() => dead || dusk.classList.add('over'), 950); touched = performance.now(); wake(); });
    /* nothing is drawn while the first screen isn't showing: scrolled past, behind the map, or in another tab */
    let there = true; const look = () => { const hid = sec.classList.contains('night'); clearTimeout(look.t); if (there && !hid) { seen = true; wake(); } else look.t = setTimeout(() => { seen = false; }, hid ? 1400 : 0); };
    const io = new IntersectionObserver((l) => { there = l[l.length - 1].isIntersecting; look(); }), mo = new MutationObserver(look); eyes = [io, mo]; io.observe(dusk); mo.observe(sec, { attributes: true, attributeFilter: ['class'] }); document.addEventListener('visibilitychange', wake);
    ['touchstart', 'scroll'].forEach((e) => addEventListener(e, () => { touched = performance.now(); wake(); }, { passive: true }));
    setInterval(() => { if (live && !dead) { goal = hourNow(); tell(); wake(); } }, 6e4); setInterval(() => { if (!document.hidden && !dead && seen) weather().then(tell); }, 9e5);
  } catch (e) { if (T.any) console.log('sky', e && e.message || e); if (sky) stop(); again(); }
}
/* one or two more tries, when the page was rebuilt or the photo didn't come */
function again() { if (++tries > 2) return; setTimeout(() => { sky = land = day = null; dead = false; seen = true; k0 = born = last = 0; show = null; begin(); }, 2500); }
/* after the page's own things, but never held up by a slow add-on: two and a half seconds at most */
let off = 0; const later = () => { if (off) return; off = 1; (self.requestIdleCallback || ((f) => setTimeout(f, 200)))(begin, { timeout: 1200 }); };
if (document.readyState === 'complete') later(); else { addEventListener('load', later, { once: true }); setTimeout(later, 2500); }
/* if Lofty swaps the block for a new copy soon after, start again on that one */
{ let n = 0; const t = setInterval(() => { if (++n > 20) return clearInterval(t); if (day && !dead && !END && !dusk.isConnected && $('.jo-dusk')) { stop(); again(); } }, 1000); }
