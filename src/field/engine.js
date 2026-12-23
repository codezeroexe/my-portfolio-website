import { atlas, GLYPHS } from "./glyphs.js";
import { HEAD, MAIN } from "./glsl.js";
import { LAND } from "./land.js";
import aurora from "./scenes/aurora.js";
import burrow from "./scenes/burrow.js";
import drift from "./scenes/drift.js";
import hole from "./scenes/hole.js";
import horizon from "./scenes/horizon.js";
import koi from "./scenes/koi.js";
import lantern from "./scenes/lantern.js";
import legion from "./scenes/legion.js";
import orbit from "./scenes/orbit.js";
import rain from "./scenes/rain.js";
import terraces from "./scenes/terraces.js";
import tide from "./scenes/tide.js";

/**
 * The living field: the engine of Dithergrain Tab, drawing one scene at a time.
 * A scene is a shader that returns light; the passes here turn that light into
 * characters or ordered dots, with a glow, and take it apart again on the way out.
 */
export var SCENES = { aurora, burrow, drift, hole, horizon, koi, lantern, legion, orbit, rain, terraces, tide };
var sceneKey = (s) => s in SCENES ? s : "drift";
var VERT = "#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
var TOP = `#version 300 es
precision highp float;precision highp int;
#ifdef PACK
#define UN(c) ((c)*(c)*16.)
#define PK(c) sqrt((c)/16.)
#else
#define UN(c) (c)
#define PK(c) (c)
#endif
`;
var PICK = `${TOP}
uniform sampler2D S;uniform vec2 N;uniform vec3 M;uniform float FD,BODY,EDGE,CODE,SS;uniform vec4 RI[4];
out vec4 o;
float bay(ivec2 p){int x=p.x&3,y=p.y&3;x^=y;return (float(((x&1)<<3)|((y&1)<<2)|(x&2)|((y&2)>>1))+.5)/16.;}
float L(vec2 c){vec3 l=UN(texture(S,(c+.5)/N).rgb);return 1.-exp(-1.7*max(l.r,max(l.g,l.b)));}
void main(){vec2 c=floor(gl_FragCoord.xy);
 vec3 l=UN(texture(S,(c+.5)/N).rgb);float m=max(l.r,max(l.g,l.b));
 float fill=BODY*smoothstep(.3,2.,m);
 if(CODE>.5){float g=floor(texelFetch(S,ivec2(c*SS),0).a*255.+.5);
if(g>.5){float big=step(127.5,g);o=vec4((g-128.*big)/255.,fill,big,1.);return;}}
 float t=pow(1.-exp(-1.7*m),.86);
 if(t<.05){o=vec4(0.);return;}
 float gx=L(c+vec2(1.,0.))-L(c-vec2(1.,0.)),gy=L(c+vec2(0.,1.))-L(c-vec2(0.,1.));
 float e=length(vec2(gx,gy));float g;
 if(e>EDGE&&t<.86){float a=atan(gy,gx)/3.14159265*4.;int q=int(floor(a+8.5))&3;g=q==0?10.:q==1?11.:q==2?3.:12.;}
 else g=clamp(floor(t*9.6+(bay(ivec2(c))-.5)*1.1),1.,9.);
 o=vec4(g/255.,fill,0.,1.);}`;
var BRIGHT = `${TOP}
uniform sampler2D S;uniform vec2 N;uniform float TH;out vec4 o;
void main(){vec2 u=gl_FragCoord.xy/N,d=.5/N;vec3 s=vec3(0.);float w=0.;
 for(int i=0;i<4;i++){vec3 c=UN(texture(S,u+d*vec2(i&1,i>>1)*1.-d*.5).rgb);float m=max(c.r,max(c.g,c.b));
c*=max(0.,m-TH)/(m+1e-4);float k=1./(1.+m*.25);s+=c*k;w+=k;}
 o=vec4(PK(s/w),1.);}`;
var DOWN = `${TOP}
uniform sampler2D S;uniform vec2 N;out vec4 o;
void main(){vec2 u=gl_FragCoord.xy/N,d=.5/N;vec3 s=UN(texture(S,u).rgb)*4.;
 s+=UN(texture(S,u+d).rgb)+UN(texture(S,u-d).rgb)+UN(texture(S,u+vec2(d.x,-d.y)).rgb)+UN(texture(S,u-vec2(d.x,-d.y)).rgb);
 o=vec4(PK(s/8.),1.);}`;
var UP = `${TOP}
uniform sampler2D S,B;uniform vec2 N,ND;uniform float W;out vec4 o;
void main(){vec2 u=gl_FragCoord.xy/N,d=1./ND;vec3 s=vec3(0.);
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++)s+=UN(texture(S,u+d*vec2(i,j)).rgb)*float((2-abs(i))*(2-abs(j)));
 o=vec4(PK(UN(texture(B,u).rgb)+s/16.*W),1.);}`;
var GRADE = `
uniform float MONO,GLOW,LIFT,SAT;uniform vec3 TINT;uniform vec4 DZ;
// near ink, with only a breath of the scene's own colour
vec3 grade(vec3 c){if(MONO<.5){float m=mix(dot(c,vec3(.3,.59,.11)),max(c.r,max(c.g,c.b)),.5);return mix(vec3(m),c,SAT);}float l=dot(c,vec3(.3,.59,.11));l=mix(l,max(c.r,max(c.g,c.b)),.35);
 return MONO<1.5?vec3(l):TINT*l*1.25+vec3(.5)*max(0.,l-1.1);}
// bright light keeps its colour, then burns toward white
vec3 tone(vec3 c){float m=max(c.r,max(c.g,c.b))+1e-5;float t=pow(1.-exp(-1.45*m),.74);return mix(c/m,vec3(1.),smoothstep(1.4,7.,m)*.75)*t;}
// leaving: cells go out in no order, soonest around the point that was pressed
float gone(vec2 c,float fd){float r=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);float d=length((c+.5)*fd-DZ.xy)/length(RES);return step(DZ.z*2.1,.001+r*.8+min(1.,d*1.5)*1.2);}
float nz(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))))-.5;}
`;
var COMPOSE = `${TOP}
uniform sampler2D S,K,B,AF,AC;uniform vec2 RES,N;uniform float FD,CD,TF,TC,CODE;out vec4 o;${GRADE}
const float G=${GLYPHS.length}.;
void main(){vec2 p=vec2(gl_FragCoord.x,RES.y-gl_FragCoord.y);vec2 q=p/FD;
 vec4 k=texelFetch(K,ivec2(q),0);vec3 c=vec3(0.);
 vec3 b=grade(UN(texture(B,q/N).rgb))*GLOW;
 if(k.a>.5){float g=floor(k.r*255.+.5),a;
if(k.b>.5){vec2 l=clamp(fract(p/CD),.5/TC,1.-.5/TC);a=texture(AC,vec2((g+l.x)/G,l.y)).a;}
else{vec2 l=clamp(fract(q),.5/TF,1.-.5/TF);a=texture(AF,vec2((g+l.x)/G,l.y)).a;}
vec2 at=CODE>.5?(floor(q)+.5)/N:q/N;
c=tone(grade(UN(texture(S,at).rgb))*LIFT);
c*=min(1.,a*1.15)+k.g*(1.-min(1.,a*1.15));}
 b=tone(b)*(1.-DZ.z)*(1.-DZ.z);c*=gone(floor(q),FD);
 c=1.-(1.-c)*(1.-b);
 o=vec4(c+nz(gl_FragCoord.xy)/255.,1.);}`;
var GRAIN = `${TOP}
uniform sampler2D S,B;uniform vec2 RES,N;uniform float FD;out vec4 o;${GRADE}
float bayer(ivec2 p){int x=p.x&7,y=p.y&7;x^=y;int v=((x&1)<<5)|((y&1)<<4)|((x&2)<<2)|((y&2)<<1)|((x&4)>>1)|((y&4)>>2);return (float(v)+.5)/64.;}
void main(){vec2 p=vec2(gl_FragCoord.x,RES.y-gl_FragCoord.y);vec2 q=p/FD;ivec2 c=ivec2(q);
 vec3 l=grade(UN(texelFetch(S,c,0).rgb))*LIFT;float v=max(l.r,max(l.g,l.b));v=v*1.03-.03;
 vec2 f=fract(q)*FD;float e=max(1.,floor(FD*.24+.25));
 float on=step(bayer(c),v)*step(f.x,FD-e+.01)*step(f.y,FD-e+.01);
 vec3 hue=UN(texelFetch(S,c,0).rgb);hue/=max(hue.r,max(hue.g,hue.b))+1e-4;vec3 ink=.96*mix(vec3(1.),hue,SAT);
 vec3 b=tone(grade(UN(texture(B,q/N).rgb))*GLOW)*(1.-DZ.z)*(1.-DZ.z);
 vec3 o3=ink*on*gone(floor(q),FD);o3=1.-(1.-o3)*(1.-b);o=vec4(o3+nz(gl_FragCoord.xy)/255.,1.);}`;
var DEFAULTS = {
  style: "hole",
  cell: 12,
  speed: 5,
  density: 0.5,
  color: true,
  sat: 0.3,
  palette: "",
  glow: 0.5,
  knob: null,
  align: "left",
  pointer: true,
  press: true,
  phase: null
};
export var Field = class {
  constructor(canvas) {
    this.canvas = canvas;
    const gl = this.gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false
    });
    if (!gl) throw new Error("no webgl2");
    this.half = !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"));
    this.opt = { ...DEFAULTS };
    this.t = 40;
    this.ent = 1;
    this.entDur = 0;
    this.press = [];
    this.px = this.py = this.sx = this.sy = -9999;
    this.pon = this.ptarget = 0;
    this.fx = this.fy = null;
    this.word = "hello";
    this.pin = -1;
    this.leave = [0, 0, 0, 0];
    this.veil = [0, 0, 1, 0];
    this.edge = 0;
    this.programs = /* @__PURE__ */ new Map();
    this.targets = {};
    this.states = /* @__PURE__ */ new Map();
    this.buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.disable(gl.DITHER);
    this.noise = this.makeNoise();
    this.atl = /* @__PURE__ */ new Map();
  }
  // ---- gl odds and ends ---------------------------------------------------------
  program(key, frag) {
    let p = this.programs.get(key);
    if (p) return p;
    const { gl } = this;
    if (!this.half) frag = frag.replace("#version 300 es", "#version 300 es\n#define PACK");
    const pr = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(pr, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(key + ": " + gl.getShaderInfoLog(s));
    }
    gl.bindAttribLocation(pr, 0, "a");
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(key + ": " + gl.getProgramInfoLog(pr));
    const u = {};
    for (let i = 0, n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); i < n; i++) {
      const name = gl.getActiveUniform(pr, i).name.replace("[0]", "");
      u[name] = gl.getUniformLocation(pr, name);
    }
    this.programs.set(key, p = { p: pr, u });
    return p;
  }
  /** build a scene's program ahead of time */
  compile(key) {
    this.program("scene-" + key, HEAD + SCENES[key].frag + MAIN);
  }
  texture(filter, wrap, target) {
    const { gl } = this;
    const t = gl.createTexture();
    target ||= gl.TEXTURE_2D;
    gl.activeTexture(gl.TEXTURE7);
    gl.bindTexture(target, t);
    gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(target, gl.TEXTURE_MAG_FILTER, filter);
    for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(target, w, wrap);
    return t;
  }
  makeNoise() {
    const { gl } = this;
    const n = 64;
    const d = new Uint8Array(n ** 3);
    let s = 20231217;
    for (let i = 0; i < d.length; i++) d[i] = (s = s * 48271 % 2147483647) >>> 8 & 255;
    const t = this.texture(gl.LINEAR, gl.REPEAT, gl.TEXTURE_3D);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, n, n, n, 0, gl.RED, gl.UNSIGNED_BYTE, d);
    return t;
  }
  land() {
    if (this.landTex) return this.landTex;
    const { gl } = this;
    const bits = Uint8Array.from(atob(LAND), (c) => c.charCodeAt(0));
    const px = new Uint8Array(512 * 256);
    for (let i = 0; i < px.length; i++) px[i] = bits[i >> 3] >> (i & 7) & 1 ? 255 : 0;
    this.landTex = this.texture(gl.LINEAR, gl.REPEAT);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 512, 256, 0, gl.RED, gl.UNSIGNED_BYTE, px);
    return this.landTex;
  }
  picture(key, w, h, draw) {
    const { gl } = this;
    if (this.pic?.key === key) return this.pic.t;
    const cv = new OffscreenCanvas(w, h);
    draw(cv.getContext("2d"), w, h);
    const t = this.pic?.t || this.texture(gl.LINEAR, gl.CLAMP_TO_EDGE);
    gl.activeTexture(gl.TEXTURE7);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv);
    this.pic = { key, t };
    return t;
  }
  glyphs(size) {
    const a = atlas(size);
    let t = this.atl.get(a);
    if (!t) {
      const { gl } = this;
      t = this.texture(gl.LINEAR, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, a);
      this.atl.set(a, t);
    }
    return { t, size: a.height };
  }
  target(name, w, h, bytes) {
    const { gl } = this;
    let t = this.targets[name];
    if (t && t.w === w && t.h === h) return t;
    if (!t) t = this.targets[name] = { t: this.texture(bytes ? gl.NEAREST : gl.LINEAR, gl.CLAMP_TO_EDGE), f: gl.createFramebuffer() };
    t.w = w;
    t.h = h;
    gl.activeTexture(gl.TEXTURE7);
    gl.bindTexture(gl.TEXTURE_2D, t.t);
    if (this.half && !bytes) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, t.f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.t, 0);
    return t;
  }
  pass(prog, to, tex, set) {
    const { gl } = this;
    gl.useProgram(prog.p);
    let unit = 0;
    for (const [name, t, kind] of tex) {
      if (prog.u[name] === void 0) continue;
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(kind || gl.TEXTURE_2D, t);
      gl.uniform1i(prog.u[name], unit++);
    }
    for (const k in set) {
      const at = prog.u[k];
      if (at === void 0) continue;
      const v = set[k];
      if (typeof v === "number") gl.uniform1f(at, v);
      else if (v.v4) gl.uniform4fv(at, v.v4);
      else gl[`uniform${v.length}fv`](at, v);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null);
    gl.viewport(0, 0, to ? to.w : this.pw, to ? to.h : this.ph);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  // ---- settings and events --------------------------------------------------------
  resize(w, h, dpr) {
    this.W = w;
    this.H = h;
    this.dpr = dpr;
    this.pw = this.canvas.width = Math.max(1, Math.round(w * dpr));
    this.ph = this.canvas.height = Math.max(1, Math.round(h * dpr));
    for (const s of this.states.values()) s.resize?.(this);
  }
  focusX() {
    if (this.fx != null) return this.fx;
    return this.opt.align === "right" ? 0.3 : this.opt.align === "center" ? 0.5 : 0.7;
  }
  focusY() {
    return this.fy ?? 0.47;
  }
  intro(now, rate = 1) {
    this.entDur = (SCENES[sceneKey(this.opt.style)].enter || 3e3) / rate;
    this.entT0 = now;
    this.ent = 0;
    this.press = [];
    this.state()?.prep?.(this);
  }
  click(x, y) {
    this.press.push({ x, y, t: 0, r: Math.random() });
    if (this.press.length > 6) this.press.shift();
    this.state()?.press?.(x, y, this);
  }
  state() {
    const k = sceneKey(this.opt.style);
    const S2 = SCENES[k];
    if (!S2.make) return null;
    if (!this.states.has(k)) this.states.set(k, S2.make(this));
    return this.states.get(k);
  }
  // ---- a frame ---------------------------------------------------------------------
  frame(now, dt) {
    const { gl, opt } = this;
    const key = sceneKey(opt.style);
    const S2 = SCENES[key];
    if (this.ent < 1) this.ent = Math.min(1, (now - this.entT0) / this.entDur);
    const k = 0.2 + opt.speed * 0.16;
    this.real = dt;
    dt *= k;
    this.t += dt;
    this.dt = dt;
    this.press = this.press.filter((p) => (p.t += dt) < 14);
    this.sx = this.sx < -999 ? this.px : this.sx + (this.px - this.sx) * 0.3;
    this.sy = this.sy < -999 ? this.py : this.sy + (this.py - this.sy) * 0.3;
    this.pon += (this.ptarget - this.pon) * 0.1;
    if (!S2.frag) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return;
    }
    const st = this.state();
    st?.step?.(dt, this.t, this);
    const grain = S2.mode === "grain";
    const code = S2.mode === "code";
    const cell = grain ? opt.cell / 3 : opt.cell / 2;
    const ss = grain ? 1 : S2.ss || 2;
    const nx = Math.ceil(this.W / cell);
    const ny = Math.ceil(this.H / cell);
    const light = this.target("light", nx * ss, ny * ss);
    const pal = S2.palettes ? S2.palettes[opt.palette] || Object.values(S2.palettes)[0] : null;
    const pr = new Float32Array(24).fill(-1);
    this.press.forEach((p, i) => pr.set([p.x, p.y, p.t, p.r], i * 4));
    const side = opt.align === "right" ? -1 : opt.align === "center" ? 0 : 1;
    const tex = [["NT", this.noise, gl.TEXTURE_3D]];
    if (S2.land) tex.push(["LD", this.land()]);
    if (S2.picture) tex.push(["PIC", S2.picture(this)]);
    const set = {
      R: [this.W, this.H],
      T: this.t,
      E: this.ent,
      A: opt.density,
      K: opt.knob ?? S2.knob?.def ?? 0.5,
      FX: this.focusX() * this.W,
      FY: this.focusY() * this.H,
      VL: this.veil,
      VE: this.edge,
      SIDE: side,
      C: opt.cell,
      PX: cell / ss,
      PR: { v4: pr },
      M: opt.pointer ? [this.sx, this.sy, this.pon] : [0, 0, 0],
      ...pal && Object.fromEntries(pal.map((c, i) => [`P${i}`, c])),
      ...st?.uniforms?.(this)
    };
    this.pass(this.program("scene-" + key, HEAD + S2.frag + MAIN), light, tex, set);
    const glow = opt.glow * 2 * (S2.glow ?? 1);
    const N2 = [];
    let w = light.w, h = light.h;
    let bloom = null;
    const levels = 5;
    for (let i = 0; i < levels; i++) {
      w = Math.max(2, w >> 1);
      h = Math.max(2, h >> 1);
      N2.push([w, h]);
    }
    const d = [];
    d[0] = this.target("d0", ...N2[0]);
    if (glow > 1e-3) {
      this.pass(this.program("bright", BRIGHT), d[0], [["S", light.t]], { N: N2[0], TH: S2.threshold ?? 0.7 });
      for (let i = 1; i < levels; i++) {
        d[i] = this.target("d" + i, ...N2[i]);
        this.pass(this.program("down", DOWN), d[i], [["S", d[i - 1].t]], { N: N2[i] });
      }
      let up = d[levels - 1];
      for (let i = levels - 2; i >= 0; i--) {
        const u = this.target("u" + i, ...N2[i]);
        this.pass(this.program("up", UP), u, [["S", up.t], ["B", d[i].t]], { N: N2[i], ND: N2[i + 1], W: S2.spread ?? 0.9 });
        up = u;
      }
      bloom = up;
    } else bloom = d[0];
    const common = {
      RES: [this.pw, this.ph],
      N: [nx, ny],
      FD: cell * this.dpr,
      GLOW: glow * 0.2,
      LIFT: S2.lift ?? 1,
      MONO: 0,
        SAT: opt.sat,
        DZ: this.leave,
      TINT: [1, 1, 1]
    };
    if (grain) {
      this.pass(this.program("grain", GRAIN), null, [["S", light.t], ["B", bloom.t]], common);
      return;
    }
    const pick = this.target("pick", nx, ny, true);
    this.pass(this.program("pick", PICK), pick, [["S", light.t]], {
      N: [nx, ny],
      BODY: S2.body ?? 0.5,
      EDGE: S2.edge ?? 9,
      CODE: code ? 1 : 0,
      SS: ss
    });
    const fine = this.glyphs(cell * this.dpr);
    const big = code ? this.glyphs(cell * 2 * this.dpr) : fine;
    this.pass(
      this.program("compose", COMPOSE),
      null,
      [["S", light.t], ["K", pick.t], ["B", bloom.t], ["AF", fine.t], ["AC", big.t]],
      { ...common, CD: cell * 2 * this.dpr, TF: fine.size, TC: big.size, CODE: code ? 1 : 0 }
    );
  }
};
