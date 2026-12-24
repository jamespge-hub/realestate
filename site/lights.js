/* The homes for sale, added to the flight as one red dot each. Plain WebGL2, no libraries. */
(function () {
'use strict';
var P = window.CentralOregonFlight.prototype, VX = 1.9;
var HEAD = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n#define VX 1.90\n';
/* a dot is a flat disc in the site's red with a white edge, the same by day and by night. It is drawn after everything else, so no light or haze changes its color; a hill in front of it hides it */
var VS_DOT = HEAD + [
'layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform mat4 uVP;uniform vec3 uCam;uniform vec4 uWave,uPick;uniform float uGain,uPx;uniform sampler2D uH;out float sz,al;',
'float gr(vec2 q){return texelFetch(uH,clamp(ivec2(q*8.),ivec2(0),ivec2(999,1223)),0).r*VX;}',
'void main(){vec3 p=a.xyz;vec2 q=p.xz-uCam.xz;float q2=dot(q,q)/12742.*VX;p.y-=q2;gl_Position=uVP*vec4(p,1.);float d=gl_Position.w;',
' float on=clamp((uWave.z-length(p.xz-uWave.xy)-b.x*uWave.w)/1.1,0.,1.),pop=1.+.8*exp(-pow((on-.45)/.22,2.));on=smoothstep(0.,.5,on);',
' float pk=uPick.w*step(distance(a.xz,uPick.xy),.0005);',
' for(int i=2;i<30&&on>0.;i++){float t=float(i)/32.;vec2 g=mix(uCam.xz,p.xz,t);if(gr(g)-q2*t*t>mix(uCam.y,p.y+.10,t))on=0.;}',
' sz=clamp(4.6+62./max(d,1.),5.4,17.)*uPx*(1.+.7*pk)*pop;al=on*min(1.,uGain);if(on<.01||d<.05){gl_Position=vec4(2.,2.,2.,1.);sz=0.;}gl_PointSize=sz+2.;}'].join('\n');
var FS_DOT = HEAD + 'in float sz,al;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*(sz+2.),R=sz*.5,e=max(1.,sz*.11),a=clamp(R-r+.5,0.,1.),k=clamp(R-e-r+.5,0.,1.);o=vec4(mix(vec3(1.),vec3(.7843,.0627,.1804),k)*a,a)*al;}';

P.lightsUp = function () { this.Q = this.prog(VS_DOT, FS_DOT); this.gold = { n: 0, gain: 0, wave: [0, 0, 0, 0], pick: [0, 0, 0, 0] }; };
P.homes = function (list) {
  var a = [], b = [], me = this, s = 7, r = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
  list.forEach(function (h) { a.push(h[0], me.ground(h[0], h[1]) * VX + .05, h[1], 1); b.push(r(), r(), r(), 0); }); this.gold.v = this.points(a, b, true); this.gold.n = list.length; this.gold.at = a;
};
/* put one light exactly where its home is */
P.settle = function (i, x, z) { var g = this.gold, gl = this.gl, q = [x, this.ground(x, z) * VX + .05, z, 1]; if (!g.v) return; for (var k = 0; k < 4; k++) g.at[i * 4 + k] = q[k]; gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, g.v.b[0]); gl.bufferSubData(gl.ARRAY_BUFFER, i * 16, new Float32Array(q)); };
P.addDots = function (x) {
  var gl = this.gl, g = this.gold, p = this.Q, u; if (!g || !g.n || g.gain <= .003) return;
  u = p.u; gl.useProgram(p.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniformMatrix4fv(u.uVP, false, x.VP); this.set3(u.uCam, x.cam); this.bind(0, gl.TEXTURE_2D, this.tH, u.uH); gl.uniform1f(u.uPx, this.ratio || 1); gl.uniform1f(u.uGain, g.gain); gl.uniform4fv(u.uWave, g.wave); gl.uniform4fv(u.uPick, g.pick); gl.bindVertexArray(g.v.v); gl.drawArrays(gl.POINTS, 0, g.n); gl.disable(gl.BLEND);
};
})();
