import { HEAD, MAIN } from "./glsl.js";
import cells from "./scenes/cells.js";
import core from "./scenes/core.js";
import cube from "./scenes/cube.js";
import dawn from "./scenes/dawn.js";
import gimbal from "./scenes/gimbal.js";
import halves from "./scenes/halves.js";
import hole from "./scenes/hole.js";
import loop from "./scenes/loop.js";
import maze from "./scenes/maze.js";
import pair from "./scenes/pair.js";
import plates from "./scenes/plates.js";
import prism from "./scenes/prism.js";
import pulsar from "./scenes/pulsar.js";
import ribbon from "./scenes/ribbon.js";
import shells from "./scenes/shells.js";
import split from "./scenes/split.js";
import strands from "./scenes/strands.js";
import web from "./scenes/web.js";

/**
 * The living field, drawing one scene at a time.
 * A scene is a shader that returns light; the passes here turn that light into
 * ordered dots, with a glow, and take it apart again on the way out.
 */
export var SCENES = { cells, core, cube, dawn, gimbal, halves, hole, loop, maze, pair, plates, prism, pulsar, ribbon, shells, split, strands, web };
var sceneKey = (s) => s in SCENES ? s : "hole";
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
uniform float MONO,GLOW,LIFT,SAT,BASE;uniform vec3 TINT;uniform vec4 DZ;
// near ink, with only a breath of the scene's own colour
vec3 grade(vec3 c){if(MONO<.5){float m=mix(dot(c,vec3(.3,.59,.11)),max(c.r,max(c.g,c.b)),.5);return mix(vec3(m),c,SAT);}float l=dot(c,vec3(.3,.59,.11));l=mix(l,max(c.r,max(c.g,c.b)),.35);
 return MONO<1.5?vec3(l):TINT*l*1.25+vec3(.5)*max(0.,l-1.1);}
// bright light keeps its colour, then burns toward white
vec3 tone(vec3 c){float m=max(c.r,max(c.g,c.b))+1e-5;float t=pow(1.-exp(-1.45*m),.74);return mix(c/m,vec3(1.),smoothstep(1.4,7.,m)*.75*(min(c.r,min(c.g,c.b))/m*.85+.15))*t;}
// leaving: cells go out in no order
float gone(vec2 c,float fd){float r=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);return step(DZ.z*1.05,.001+r);}
float nz(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))))-.5;}
`;
var GRAIN = `${TOP}
uniform sampler2D S,B;uniform vec2 RES,N;uniform float FD;out vec4 o;${GRADE}
float bayer(ivec2 p){int x=p.x&7,y=p.y&7;x^=y;int v=((x&1)<<5)|((y&1)<<4)|((x&2)<<2)|((y&2)<<1)|((x&4)>>1)|((y&4)>>2);return (float(v)+.5)/64.;}
void main(){vec2 p=vec2(gl_FragCoord.x,RES.y-gl_FragCoord.y);vec2 q=p/FD;ivec2 c=ivec2(q);
 vec3 l=grade(UN(texelFetch(S,c,0).rgb))*LIFT;float v=max(l.r,max(l.g,l.b));v=v*1.03-.03;
 vec2 f=fract(q)*FD;float e=max(1.,floor(FD*.24+.25));
 float on=step(bayer(c),v)*step(f.x,FD-e+.01)*step(f.y,FD-e+.01);
 vec3 hue=UN(texelFetch(S,c,0).rgb);hue/=max(hue.r,max(hue.g,hue.b))+1e-4;vec3 ink=.96*mix(vec3(1.),hue,SAT);
 vec3 b=tone(grade(UN(texture(B,q/N).rgb))*GLOW)*(1.-DZ.z)*(1.-DZ.z);
 vec3 o3=mix(ink*on,max(ink*on,tone(l)*BASE),step(.001,BASE))*gone(floor(q),FD);o3=1.-(1.-o3)*(1.-b);o=vec4(o3+nz(gl_FragCoord.xy)/255.,1.);}`;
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
  }
  // ---- gl odds and ends ---------------------------------------------------------
  program(key, frag, vert = VERT) {
    let p = this.programs.get(key);
    if (p) return p;
    const { gl } = this;
    if (!this.half) frag = frag.replace("#version 300 es", "#version 300 es\n#define PACK");
    const pr = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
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
    const S = SCENES[key];
    this.program("scene-" + key, HEAD + S.frag + MAIN);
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
  target(name, w, h) {
    const { gl } = this;
    let t = this.targets[name];
    if (t && t.w === w && t.h === h) return t;
    if (!t) t = this.targets[name] = { t: this.texture(gl.LINEAR, gl.CLAMP_TO_EDGE), f: gl.createFramebuffer() };
    t.w = w;
    t.h = h;
    gl.activeTexture(gl.TEXTURE7);
    gl.bindTexture(gl.TEXTURE_2D, t.t);
    if (this.half) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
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
    // a zoomed scene is pressed in its own coordinates
    const z = this.zoom || 1, cx = this.focusX() * this.W, cy = this.focusY() * this.H;
    if (z !== 1) [x, y] = [cx + (x - cx) / z, cy + (y - cy) / z];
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
    if (!S2.frag) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return;
    }
    const st = this.state();
    st?.step?.(dt, this.t, this);
    const cell = opt.cell / 3;
    const nx = Math.ceil(this.W / cell);
    const ny = Math.ceil(this.H / cell);
    const light = this.target("light", nx, ny);
    const pal = S2.palettes ? S2.palettes[opt.palette] || Object.values(S2.palettes)[0] : null;
    const pr = new Float32Array(24).fill(-1);
    this.press.forEach((p, i) => pr.set([p.x, p.y, p.t, p.r], i * 4));
    const side = opt.align === "right" ? -1 : opt.align === "center" ? 0 : 1;
    const tex = [["NT", this.noise, gl.TEXTURE_3D]];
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
      ZM: this.zoom || 1,
      SIDE: side,
      C: opt.cell,
      PX: cell,
      PR: { v4: pr },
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
      BASE: S2.base ?? 0,
      MONO: 0,
      SAT: opt.sat,
      DZ: this.leave,
      TINT: [1, 1, 1]
    };
    this.pass(this.program("grain", GRAIN), null, [["S", light.t], ["B", bloom.t]], common);
  }
};
