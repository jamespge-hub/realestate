/* The homes for sale, added to the flight as one gold light each. Plain WebGL2, no libraries. */
(function () {
'use strict';
var P = window.CentralOregonFlight.prototype, VX = 1.9;
var HEAD = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n#define VX 1.90\n';
var VS_GOLD = HEAD + [
'layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform mat4 uVP;uniform vec3 uCam;uniform vec4 uWave,uPick;uniform float uK,uT,uGain;out vec3 col;',
'void main(){vec3 p=a.xyz;vec2 q=p.xz-uCam.xz;p.y-=dot(q,q)/12742.*VX;p.y-=.040*(1.-smoothstep(.7,3.6,length(p-uCam)));gl_Position=uVP*vec4(p,1.);float d=gl_Position.w,dd=d<3.4?3.4*pow(max(d,.2)/3.4,.42):d;',
' float on=clamp((uWave.z-length(p.xz-uWave.xy)-b.x*uWave.w)/1.1,0.,1.),pop=1.+2.6*exp(-pow((on-.45)/.22,2.));on=smoothstep(0.,.5,on);',
' float pk=uPick.w*step(distance(a.xz,uPick.xy),.0005);',
' float r=uK/max(dd,.25)*(1.25+1.1*pk),s=clamp(r,2.3,64.),e=min(1.,(r*r)/(s*s)+.10);float tw=1.+.10*sin(uT*(1.2+b.y*2.6)+b.x*40.);',
' col=mix(vec3(1.,.66,.26),vec3(1.,.80,.48),b.z)*e*tw*on*pop*uGain*(1.+1.4*pk)*exp(-d*.0045);gl_PointSize=on<.01?0.:s*2.4;}'].join('\n');
var FS_GOLD = HEAD + 'in vec3 col;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float g=exp(-r*26.)*5.2+exp(-r*5.)*.55*(1.-r)+exp(-r*1.8)*.07*(1.-r);o=vec4(col*g,0.);}';

P.lightsUp = function () { this.Q = this.prog(VS_GOLD, FS_GOLD); this.gold = { n: 0, gain: 0, wave: [0, 0, 0, 0], pick: [0, 0, 0, 0] }; };
P.homes = function (list) {
  var a = [], b = [], me = this, s = 7, r = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
  list.forEach(function (h) { a.push(h[0], me.ground(h[0], h[1]) * VX + .05, h[1], 1); b.push(r(), r(), r(), 0); }); this.gold.v = this.points(a, b, true); this.gold.n = list.length; this.gold.at = a;
};
/* put one light exactly where its home is */
P.settle = function (i, x, z) { var g = this.gold, gl = this.gl, q = [x, this.ground(x, z) * VX + .05, z, 1]; if (!g.v) return; for (var k = 0; k < 4; k++) g.at[i * 4 + k] = q[k]; gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, g.v.b[0]); gl.bufferSubData(gl.ARRAY_BUFFER, i * 16, new Float32Array(q)); };
P.addLights = function (x) {
  var gl = this.gl, g = this.gold, p = this.Q, u; if (!g || !g.n || g.gain <= .003) return;
  u = p.u; gl.useProgram(p.p); gl.uniformMatrix4fv(u.uVP, false, x.VP); this.set3(u.uCam, x.cam); gl.uniform1f(u.uK, x.pix * .027); gl.uniform1f(u.uT, Math.max(0, x.T - (this.t0 || 0))); gl.uniform1f(u.uGain, g.gain); gl.uniform4fv(u.uWave, g.wave); gl.uniform4fv(u.uPick, g.pick); gl.bindVertexArray(g.v.v); gl.drawArrays(gl.POINTS, 0, g.n);
};
})();
