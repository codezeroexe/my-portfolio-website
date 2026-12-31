/* The portrait on the About page: a cut-out photo drawn only with the mark's ripple, which starts at the lens of the phone in
   the picture. Lines are thick where the photo is dark. Around the pointer they open until the photo shows; a click sends
   a wave from the lens that changes the whole picture, and the next click takes it back. */

import { NODES } from "./drawing-kit";

const PHOTO = { src: "/about/hari.webp", tone: "/about/hari-tone.webp", shape: 1800 / 1524, lens: [0.472, 0.466] };
const SPOTS = [72, 48]; // the grid that remembers where the pointer has been

const VERTEX = "#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0,1);}";
/* box: the picture on the canvas (x, y, width, height), D: device pixels per pixel, p: from line to line, S: size of the mark,
   wave: how far the change has come, was/now: 1 for the photo and 0 for the lines, before and behind the wave */
const FRAGMENT = `#version 300 es
precision highp float;uniform sampler2D M,I,L,P;uniform vec2 size;uniform vec4 box;uniform float D,p,S,flow,wave,was,now;uniform vec2 lens;out vec4 o;
const vec3 INK=vec3(.043,.039,.043),RED=vec3(.898,.188,.122);
float dist(vec2 q){vec2 u=(q/S+142.)/284.,c=clamp(u,.004,.996);return (textureLod(M,c,0.).r+length(u-c)*284.)*S;}
float line(float d,float w){float u=d/p-flow;return clamp((w-abs(u-floor(u)-.5))*p*D+.5,0.,1.);}
void main(){vec2 X=vec2(gl_FragCoord.x,size.y*D-gl_FragCoord.y)/D,q=(X-box.xy)/box.zw;
float d=dist(X-lens),gone=wave-d;
float base=mix(was,now,smoothstep(0.,p*9.,gone)),spot=smoothstep(.12,.7,texture(P,X/size).r),r=mix(base,1.-base,spot);
float edge=wave>0.?exp(-pow((gone-p*3.)/(p*5.),2.)):0.;
bool on=all(greaterThan(q,vec2(0)))&&all(lessThan(q,vec2(1)));
vec4 me=on?texture(I,q):vec4(0);
float far=exp(-max(d,0.)/(box.z*.42));
float s=line(d,.06+.12*edge)*max(far*.9,edge*.8);
vec4 k=vec4(mix(vec3(1),RED,edge)*s,s);
if(me.a>0.){float lum=texture(L,q).r,w=mix(.47,.03,smoothstep(.1,.82,lum));
float a=line(d,mix(w,.6,smoothstep(0.,.75,r)));
vec3 c=mix(vec3(1),mix(mix(INK,RED,edge*.9),me.rgb/me.a,smoothstep(.12,.5,r)),a);
float m=clamp(.5-d*D,0.,1.)*(1.-smoothstep(.1,.5,r));c=mix(c,RED,m);
k=mix(k,vec4(c,1),me.a);}
o=k;}`;

/** Distance to the mark's outline, negative inside, on a square of 284 units around its middle. */
function field(n: number) {
  const half = NODES.length;
  const all = Array.from({ length: half * 2 }, (_, j) => {
    const [a, i, o] = NODES[j % half];
    const s = j < half ? 1 : -1;
    const at = j < half ? a : [204 - a[0], 204 - a[1]];
    return { x: at[0], y: at[1], i: [at[0] + i[0] * s, at[1] + i[1] * s], o: [at[0] + o[0] * s, at[1] + o[1] * s] };
  });
  const line: number[][] = all.flatMap((a, j) => {
    const b = all[(j + 1) % all.length];
    return Array.from({ length: 12 }, (_, q) => {
      const t = q / 12;
      const [e, f, g, h] = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3];
      return [e * a.x + f * a.o[0] + g * b.i[0] + h * b.x, e * a.y + f * a.o[1] + g * b.i[1] + h * b.y];
    });
  });
  const out = new Float32Array(n * n);
  for (let k = 0; k < out.length; k++) {
    const x = (((k % n) + 0.5) / n) * 284 - 40;
    const y = ((Math.floor(k / n) + 0.5) / n) * 284 - 40;
    let near = 1e9;
    let inside = false;
    for (let j = 0; j < line.length; j++) {
      const [ax, ay] = line[j];
      const [bx, by] = line[(j + 1) % line.length];
      const [dx, dy] = [bx - ax, by - ay];
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
      near = Math.min(near, (ax + dx * t - x) ** 2 + (ay + dy * t - y) ** 2);
      if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * dx) inside = !inside;
    }
    out[k] = Math.sqrt(near) * (inside ? -1 : 1);
  }
  return out;
}

const load = (src: string) =>
  new Promise<HTMLImageElement>((done, fail) => {
    const i = new Image();
    i.onload = () => i.decode().then(() => done(i), () => done(i));
    i.onerror = fail;
    i.src = src;
  });

/** Draws on `canvas`; `place` is the element the picture fills. Gives back null where the browser can't draw it. */
export function portrait(canvas: HTMLCanvasElement, place: HTMLElement) {
  const g = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!g) return null;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const [cols, rows] = SPOTS;
  const spots = new Float32Array(cols * rows);
  const bytes = new Uint8Array(cols * rows);
  let at: Record<string, WebGLUniformLocation | null> = {};
  let pictures: HTMLImageElement[] = [];
  let shape: Float32Array | undefined;
  let [seen, ready, dead, warm, odd] = [false, false, false, false, false];
  let [was, now, wave, flow, last, frame] = [0, 0, 0, 0, 0, 0];
  let hand: { x: number; y: number; ox: number; oy: number } | null = null;

  const texture = (unit: number, mips = false) => {
    g.activeTexture(g.TEXTURE0 + unit);
    g.bindTexture(g.TEXTURE_2D, g.createTexture());
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, mips ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
    for (const n of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, n, g.CLAMP_TO_EDGE);
  };
  const init = () => {
    const p = g.createProgram();
    for (const [type, code] of [[g.VERTEX_SHADER, VERTEX], [g.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const s = g.createShader(type)!;
      g.shaderSource(s, code);
      g.compileShader(s);
      g.attachShader(p, s);
    }
    g.linkProgram(p);
    g.useProgram(p);
    at = Object.fromEntries(["M", "I", "L", "P", "size", "box", "D", "p", "S", "flow", "wave", "was", "now", "lens"].map((n) => [n, g.getUniformLocation(p, n)]));
    ["M", "I", "L", "P"].forEach((n, i) => g.uniform1i(at[n], i));
    texture(0);
    g.texImage2D(g.TEXTURE_2D, 0, g.R16F, 128, 128, 0, g.RED, g.FLOAT, (shape ??= field(128)));
    pictures.forEach((picture, i) => {
      texture(1 + i, true);
      g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, i === 0);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, picture);
      g.generateMipmap(g.TEXTURE_2D);
    });
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    g.pixelStorei(g.UNPACK_ALIGNMENT, 1);
    texture(3);
    g.texImage2D(g.TEXTURE_2D, 0, g.R8, cols, rows, 0, g.RED, g.UNSIGNED_BYTE, bytes);
  };

  const draw = () => {
    const [w, h] = [canvas.clientWidth, canvas.clientHeight];
    if (!ready || dead || !w || !h || g.isContextLost()) return;
    const D = Math.min(2, devicePixelRatio || 1, Math.max(1, 3000 / w));
    const [a, b] = [Math.round(w * D), Math.round(h * D)];
    if (canvas.width !== a || canvas.height !== b) [canvas.width, canvas.height] = [a, b];
    const wide = place.offsetWidth;
    const box = [place.offsetLeft, place.offsetTop, wide, wide / PHOTO.shape];
    g.viewport(0, 0, a, b);
    g.uniform2f(at.size, w, b / D);
    g.uniform4f(at.box, box[0], box[1], box[2], box[3]);
    g.uniform2f(at.lens, box[0] + PHOTO.lens[0] * box[2], box[1] + PHOTO.lens[1] * box[3]);
    g.uniform1f(at.D, D);
    g.uniform1f(at.p, Math.max(3.6, wide / 150));
    g.uniform1f(at.S, wide * 0.00042);
    g.uniform1f(at.flow, flow % 1);
    g.uniform1f(at.wave, wave);
    g.uniform1f(at.was, was);
    g.uniform1f(at.now, now);
    if (warm) {
      for (let i = 0; i < bytes.length; i++) bytes[i] = Math.min(255, spots[i] * 255);
      g.activeTexture(g.TEXTURE3);
      g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, cols, rows, g.RED, g.UNSIGNED_BYTE, bytes);
    }
    g.drawArrays(g.TRIANGLES, 0, 3);
  };

  const remember = (dt: number) => {
    if (!hand && !warm) return;
    const [w, h] = [canvas.clientWidth, canvas.clientHeight];
    const reach = place.offsetWidth * 0.1;
    const fade = Math.exp(-dt * 1.7);
    let most = 0;
    for (let i = 0; i < spots.length; i++) {
      let v = spots[i] * fade;
      if (hand) {
        // how near this spot is to the way the pointer just went
        const x = (((i % cols) + 0.5) / cols) * w;
        const y = ((Math.floor(i / cols) + 0.5) / rows) * h;
        const [dx, dy] = [hand.x - hand.ox, hand.y - hand.oy];
        const t = Math.max(0, Math.min(1, ((x - hand.ox) * dx + (y - hand.oy) * dy) / (dx * dx + dy * dy || 1)));
        const near = Math.exp(-((hand.ox + dx * t - x) ** 2 + (hand.oy + dy * t - y) ** 2) / (reach * reach));
        if (near > v) v += (near - v) * (1 - Math.exp(-dt * 16));
      }
      spots[i] = v;
      if (v > most) most = v;
    }
    if (hand) [hand.ox, hand.oy] = [hand.x, hand.y];
    if (most < 0.01) spots.fill(0);
    warm = true;
    if (most < 0.01 && !hand) {
      draw(); // once more, with an empty grid
      warm = false;
    }
  };

  const run = (t: number) => {
    const dt = Math.max(0, Math.min(0.05, (t - last) / 1000));
    last = t;
    flow += dt * 0.22;
    if (wave) {
      const far = Math.hypot(canvas.clientWidth, canvas.clientHeight);
      wave += dt * (far * 0.35 + wave * 1.5);
      if (wave > far * 1.3) [was, wave] = [now, 0];
    }
    remember(dt);
    odd = !odd;
    if (wave || warm || odd) draw(); // the slow drift alone needs only every second frame
    frame = requestAnimationFrame(run);
  };
  const start = () => {
    cancelAnimationFrame(frame);
    if (!seen || !ready || dead) return;
    if (calm.matches) return draw();
    last = performance.now();
    frame = requestAnimationFrame(run);
  };

  const sight = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    start();
  });
  const size = new ResizeObserver(draw);
  const lost = (e: Event) => e.preventDefault();
  const back = () => {
    init();
    start();
  };
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", back);
  calm.addEventListener("change", start);
  sight.observe(canvas);
  size.observe(canvas);
  Promise.all([load(PHOTO.src), load(PHOTO.tone)]).then((both) => {
    if (dead) return;
    pictures = both;
    init();
    ready = true;
    start();
  }, () => {});

  return {
    /** 1 for the photo, 0 for the lines */
    turn(to: number) {
      if (calm.matches) {
        was = now = to;
        return draw();
      }
      was = now;
      now = to;
      wave = 1;
    },
    /** where the pointer is on the canvas, or nothing when it has left */
    point(x?: number, y?: number) {
      if (x === undefined || y === undefined || calm.matches) hand = null;
      else hand = hand ? { ...hand, x, y } : { x, y, ox: x, oy: y };
    },
    stop() {
      dead = true;
      cancelAnimationFrame(frame);
      sight.disconnect();
      size.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", back);
      calm.removeEventListener("change", start);
    },
  };
}
