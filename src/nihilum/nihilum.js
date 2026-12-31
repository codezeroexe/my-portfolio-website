"use client";

// src/index.jsx
import React2, { useEffect as useEffect2, useId, useMemo, useRef as useRef2 } from "react";

// src/core.js
var TIDE = "M-8.50 150.80L-8.62 150.86L-8.73 150.92L-8.83 151.00L-8.93 151.09L-9.01 151.18L-9.09 151.29L-9.15 151.40L-9.21 151.52L-9.25 151.64L-9.28 151.77L-9.30 151.90L-9.30 152.03L-9.29 152.15L-9.27 152.28L-9.23 152.41L-9.19 152.53L-9.13 152.64L-9.06 152.75L-8.98 152.85L-8.89 152.95L-8.79 153.03L-8.68 153.11L-8.57 153.17L-8.45 153.22L-8.33 153.26L-8.20 153.28L-8.07 153.30L-7.94 153.30L-7.81 153.29L-7.69 153.26L-7.56 153.22L-3.70 151.85L-3.65 151.83L0.05 150.33L0.10 150.31L3.66 148.69L3.71 148.67L7.13 146.95L7.18 146.92L10.47 145.09L10.51 145.07L13.67 143.14L13.71 143.11L16.75 141.09L16.79 141.07L19.71 138.96L19.75 138.93L22.56 136.75L22.60 136.72L25.30 134.47L25.34 134.44L27.95 132.12L27.98 132.09L30.49 129.71L30.52 129.68L32.95 127.24L32.98 127.22L35.33 124.73L35.35 124.71L37.63 122.18L37.65 122.16L39.86 119.60L39.88 119.58L42.03 116.99L42.04 116.97L44.13 114.36L44.15 114.34L46.19 111.71L46.20 111.70L48.20 109.05L48.21 109.04L50.17 106.40L50.18 106.39L52.11 103.75L52.12 103.74L54.02 101.10L54.03 101.10L55.91 98.48L57.79 95.88L59.65 93.31L61.51 90.77L63.38 88.28L65.25 85.84L67.14 83.45L69.04 81.12L70.95 78.89L71.53 78.33L72.13 77.79L72.71 77.32L73.27 76.90L73.81 76.54L74.32 76.23L74.80 75.99L75.25 75.79L75.67 75.65L76.05 75.55L76.39 75.50L76.69 75.49L76.95 75.51L77.18 75.56L77.37 75.63L77.55 75.72L77.71 75.84L77.86 76.00L78.01 76.20L78.15 76.44L78.28 76.74L78.39 77.10L78.49 77.52L78.55 77.99L78.58 78.52L78.58 79.10L78.55 79.73L78.47 80.41L78.36 81.15L78.20 81.93L78.00 82.75L77.75 83.63L77.29 85.11L76.81 86.61L76.33 88.10L75.84 89.61L75.35 91.11L74.85 92.62L74.35 94.13L73.85 95.65L73.33 97.17L72.82 98.71L72.30 100.25L71.77 101.79L71.25 103.35L70.72 104.92L70.18 106.49L69.64 108.08L69.10 109.68L68.56 111.30L68.56 111.30L68.01 112.92L68.01 112.92L67.46 114.56L67.46 114.57L66.91 116.22L66.91 116.22L66.36 117.89L66.36 117.89L65.81 119.58L65.80 119.58L65.25 121.28L65.25 121.29L64.69 123.01L64.69 123.01L64.13 124.75L64.13 124.75L63.57 126.51L63.57 126.51L63.01 128.29L63.01 128.29L62.45 130.09L62.44 130.09L61.88 131.91L61.88 131.92L61.32 133.76L61.32 133.76L60.76 135.62L60.74 135.67L60.40 136.97L60.39 137.02L60.11 138.30L60.10 138.36L59.88 139.61L59.87 139.67L59.72 140.89L59.72 140.96L59.63 142.15L59.63 142.22L59.60 143.39L59.60 143.46L59.64 144.60L59.65 144.67L59.75 145.78L59.76 145.86L59.93 146.93L59.94 147.01L60.17 148.05L60.19 148.13L60.49 149.14L60.51 149.22L60.87 150.19L60.90 150.28L61.32 151.21L61.36 151.29L61.84 152.19L61.88 152.27L62.42 153.13L62.48 153.20L63.08 154.02L63.14 154.09L63.80 154.87L63.86 154.94L64.59 155.67L64.66 155.74L65.44 156.43L65.51 156.48L66.36 157.13L66.43 157.18L67.34 157.78L67.41 157.83L68.38 158.38L68.45 158.42L69.48 158.93L69.55 158.96L70.64 159.42L70.71 159.44L71.85 159.85L71.92 159.87L73.13 160.23L73.19 160.25L74.46 160.55L74.52 160.57L75.85 160.82L75.91 160.83L77.30 161.03L77.36 161.03L78.80 161.18L78.86 161.18L80.36 161.27L80.41 161.27L81.98 161.30L82.00 161.30L96.00 161.30L96.02 161.30L97.79 161.27L97.83 161.27L99.57 161.18L99.62 161.18L101.33 161.03L101.38 161.02L103.06 160.81L103.11 160.81L104.77 160.54L104.82 160.53L106.45 160.19L106.50 160.18L108.11 159.78L108.17 159.77L109.75 159.31L109.80 159.30L111.37 158.77L111.42 158.75L112.96 158.16L113.01 158.14L114.54 157.49L114.59 157.46L116.09 156.74L116.14 156.72L117.63 155.93L117.67 155.90L119.14 155.05L119.18 155.02L120.64 154.09L120.68 154.06L122.12 153.07L122.15 153.04L123.58 151.97L123.61 151.94L125.02 150.81L125.06 150.78L126.45 149.57L126.49 149.54L127.87 148.26L127.90 148.23L129.27 146.87L129.30 146.85L130.66 145.42L130.69 145.39L132.04 143.89L132.07 143.86L133.41 142.28L133.43 142.25L134.77 140.60L134.79 140.57L136.12 138.84L136.14 138.82L137.47 137.01L137.48 136.99L138.81 135.10L138.82 135.08L140.14 133.11L140.15 133.09L141.47 131.04L141.48 131.02L142.79 128.89L142.80 128.87L144.12 126.66L144.13 126.64L145.63 124.01L145.63 124.01L147.13 121.36L148.63 118.70L150.13 116.04L151.65 113.37L153.18 110.71L154.73 108.05L156.30 105.40L157.90 102.77L159.54 100.15L161.21 97.54L162.92 94.96L164.68 92.41L166.49 89.89L168.35 87.39L170.26 84.94L172.25 82.52L174.30 80.15L176.42 77.82L178.61 75.54L180.89 73.31L183.25 71.14L185.69 69.03L188.24 66.98L190.88 64.99L193.62 63.08L196.47 61.23L199.43 59.47L202.50 57.78L205.70 56.17L209.02 54.64L212.50 53.20L212.62 53.14L212.73 53.08L212.83 53.00L212.93 52.91L213.01 52.82L213.09 52.71L213.15 52.60L213.21 52.48L213.25 52.36L213.28 52.23L213.30 52.10L213.30 51.97L213.29 51.85L213.27 51.72L213.23 51.59L213.19 51.47L213.13 51.36L213.06 51.25L212.98 51.15L212.89 51.05L212.79 50.97L212.68 50.89L212.57 50.83L212.45 50.78L212.33 50.74L212.20 50.72L212.07 50.70L211.94 50.70L211.81 50.71L211.69 50.74L211.56 50.78L207.70 52.15L207.65 52.17L203.95 53.67L203.90 53.69L200.34 55.31L200.29 55.33L196.87 57.05L196.82 57.08L193.53 58.91L193.49 58.93L190.33 60.86L190.29 60.89L187.25 62.91L187.21 62.93L184.29 65.04L184.25 65.07L181.44 67.25L181.40 67.28L178.70 69.53L178.66 69.56L176.05 71.88L176.02 71.91L173.51 74.29L173.48 74.32L171.05 76.76L171.02 76.78L168.67 79.27L168.65 79.29L166.37 81.82L166.35 81.84L164.14 84.40L164.12 84.42L161.97 87.01L161.96 87.03L159.87 89.64L159.85 89.66L157.81 92.29L157.80 92.30L155.80 94.95L155.79 94.96L153.83 97.60L153.82 97.61L151.89 100.25L151.88 100.26L149.98 102.90L149.97 102.90L148.09 105.52L146.21 108.12L144.35 110.69L142.49 113.23L140.62 115.72L138.75 118.16L136.86 120.55L134.96 122.88L133.05 125.11L132.47 125.67L131.87 126.21L131.29 126.68L130.73 127.10L130.19 127.46L129.68 127.77L129.20 128.01L128.75 128.21L128.33 128.35L127.95 128.45L127.61 128.50L127.31 128.51L127.05 128.49L126.82 128.44L126.63 128.37L126.45 128.28L126.29 128.16L126.14 128.00L125.99 127.80L125.85 127.56L125.72 127.26L125.61 126.90L125.51 126.48L125.45 126.01L125.42 125.48L125.42 124.90L125.45 124.27L125.53 123.59L125.64 122.85L125.80 122.07L126.00 121.25L126.25 120.37L126.71 118.89L127.19 117.39L127.67 115.90L128.16 114.39L128.65 112.89L129.15 111.38L129.65 109.87L130.15 108.35L130.67 106.83L131.18 105.29L131.70 103.75L132.23 102.21L132.75 100.65L133.28 99.08L133.82 97.51L134.36 95.92L134.90 94.32L135.44 92.70L135.44 92.70L135.99 91.08L135.99 91.08L136.54 89.44L136.54 89.43L137.09 87.78L137.09 87.78L137.64 86.11L137.64 86.11L138.19 84.42L138.20 84.42L138.75 82.72L138.75 82.71L139.31 80.99L139.31 80.99L139.87 79.25L139.87 79.25L140.43 77.49L140.43 77.49L140.99 75.71L140.99 75.71L141.55 73.91L141.56 73.91L142.12 72.09L142.12 72.08L142.68 70.24L142.68 70.24L143.24 68.38L143.26 68.33L143.60 67.03L143.61 66.98L143.89 65.70L143.90 65.64L144.12 64.39L144.13 64.33L144.28 63.11L144.28 63.04L144.37 61.85L144.37 61.78L144.40 60.61L144.40 60.54L144.36 59.40L144.35 59.33L144.25 58.22L144.24 58.14L144.07 57.07L144.06 56.99L143.83 55.95L143.81 55.87L143.51 54.86L143.49 54.78L143.13 53.81L143.10 53.72L142.68 52.79L142.64 52.71L142.16 51.81L142.12 51.73L141.58 50.87L141.52 50.80L140.92 49.98L140.86 49.91L140.20 49.13L140.14 49.06L139.41 48.33L139.34 48.26L138.56 47.57L138.49 47.52L137.64 46.87L137.57 46.82L136.66 46.22L136.59 46.17L135.62 45.62L135.55 45.58L134.52 45.07L134.45 45.04L133.36 44.58L133.29 44.56L132.15 44.15L132.08 44.13L130.87 43.77L130.81 43.75L129.54 43.45L129.48 43.43L128.15 43.18L128.09 43.17L126.70 42.97L126.64 42.97L125.20 42.82L125.14 42.82L123.64 42.73L123.59 42.73L122.02 42.70L122.00 42.70L108.00 42.70L107.98 42.70L106.21 42.73L106.17 42.73L104.43 42.82L104.38 42.82L102.67 42.97L102.62 42.98L100.94 43.19L100.89 43.19L99.23 43.46L99.18 43.47L97.55 43.81L97.50 43.82L95.89 44.22L95.83 44.23L94.25 44.69L94.20 44.70L92.63 45.23L92.58 45.25L91.04 45.84L90.99 45.86L89.46 46.51L89.41 46.54L87.91 47.26L87.86 47.28L86.37 48.07L86.33 48.10L84.86 48.95L84.82 48.98L83.36 49.91L83.32 49.94L81.88 50.93L81.85 50.96L80.42 52.03L80.39 52.06L78.98 53.19L78.94 53.22L77.55 54.43L77.51 54.46L76.13 55.74L76.10 55.77L74.73 57.13L74.70 57.15L73.34 58.58L73.31 58.61L71.96 60.11L71.93 60.14L70.59 61.72L70.57 61.75L69.23 63.40L69.21 63.43L67.88 65.16L67.86 65.18L66.53 66.99L66.52 67.01L65.19 68.90L65.18 68.92L63.86 70.89L63.85 70.91L62.53 72.96L62.52 72.98L61.21 75.11L61.20 75.13L59.88 77.34L59.87 77.36L58.37 79.99L58.37 79.99L56.87 82.64L55.37 85.30L53.87 87.96L52.35 90.63L50.82 93.29L49.27 95.95L47.70 98.60L46.10 101.23L44.46 103.85L42.79 106.46L41.08 109.04L39.32 111.59L37.51 114.11L35.65 116.61L33.74 119.06L31.75 121.48L29.70 123.85L27.58 126.18L25.39 128.46L23.11 130.69L20.75 132.86L18.31 134.97L15.76 137.02L13.12 139.01L10.38 140.92L7.53 142.77L4.57 144.53L1.50 146.22L-1.70 147.83L-5.02 149.36Z";
var X0 = -150;
var Y0 = -60;
var FW = 1010;
var FH = 650;
var Q = 2;
var F = null;
function* measure() {
  const c = document.createElement("canvas");
  c.width = FW;
  c.height = FH;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.scale(Q, Q);
  g.translate(-X0, -Y0);
  g.fill(new Path2D(TIDE));
  const a = g.getImageData(0, 0, FW, FH).data, n = FW * FH, INF = 1e9;
  const v = new Int32Array(FW), z = new Float32Array(FW + 1), h = new Float32Array(FW);
  function* edt(on2) {
    const f = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const v2 = a[i * 4 + 3] / 255, q2 = on2 ? v2 : 1 - v2;
      f[i] = q2 >= 0.999 ? 0 : q2 <= 1e-3 ? INF : Math.max(0, 0.5 - q2) ** 2 + (q2 < 0.5 ? 0 : 0);
    }
    yield;
    const line2 = (L, st, o) => {
      for (let q2 = 0; q2 < L; q2++) h[q2] = f[o + q2 * st];
      let k = 0;
      v[0] = 0;
      z[0] = -INF;
      z[1] = INF;
      for (let q2 = 1; q2 < L; q2++) {
        let s;
        do {
          const r = v[k];
          s = (h[q2] + q2 * q2 - h[r] - r * r) / (2 * q2 - 2 * r);
        } while (s <= z[k] && --k > -1);
        k++;
        v[k] = q2;
        z[k] = s;
        z[k + 1] = INF;
      }
      k = 0;
      for (let q2 = 0; q2 < L; q2++) {
        while (z[k + 1] < q2) k++;
        f[o + q2 * st] = (q2 - v[k]) ** 2 + h[v[k]];
      }
    };
    for (let x2 = 0; x2 < FW; x2++) {
      line2(FH, FW, x2);
      if (x2 % 32 === 0) yield;
    }
    for (let y = 0; y < FH; y++) {
      line2(FW, 1, y * FW);
      if (y % 32 === 0) yield;
    }
    return f;
  }
  yield;
  const p = yield* edt(true), q = yield* edt(false), d = new Float32Array(n);
  for (let i = 0; i < n; i++) d[i] = (Math.sqrt(p[i]) - Math.sqrt(q[i])) / Q;
  return d;
}
var dist = (x2, y) => {
  let u = (x2 - X0) * Q, v = (y - Y0) * Q, e = 0;
  const cu = u < 0 ? 0 : u > FW - 2 ? FW - 2 : u, cv = v < 0 ? 0 : v > FH - 2 ? FH - 2 : v;
  if (cu !== u || cv !== v) e = Math.hypot(u - cu, v - cv) / Q;
  const i = cu | 0, j = cv | 0, a = cu - i, b = cv - j, k = j * FW + i;
  return e + (F[k] * (1 - a) + F[k + 1] * a) * (1 - b) + (F[k + FW] * (1 - a) + F[k + FW + 1] * a) * b;
};
var CX = 102;
var CY = 102;
var R = [229, 48, 31];
var W = [255, 255, 255];
var K = [11, 10, 11];
var B = [31, 92, 150];
var SET = { a: { bg: R, m: W, c0: W, c1: K, s: [K, R, W] }, b: { bg: B, m: W, c0: W, c1: K, s: [K, W, B] }, c: { bg: K, m: R, c0: R, c1: B, s: [R, K, B] } };
var V = {
  R2: { s: 0.27, p: 6.5, at: 50, room: 98, hover: 6, click: 15, born: 1 },
  R5: { s: 0.68, p: 9, at: 0, room: 30, hover: 3, click: 13, cell: 13 },
  K1: { s: 0.27, p: 6.5, at: 50, room: 98, hover: 0, click: 15, born: 1, hold: 1 },
  K2: { s: 0.27, p: 6.5, at: 50, room: 98, hover: 0, click: 15, born: 1, hold: 1, out: 1 }
};
var still = false;
var MG = 380;
var begun = null;
var rest = () => new Promise((r) => {
  const c = new MessageChannel();
  c.port1.onmessage = () => {
    c.port1.close();
    r();
  };
  c.port2.postMessage(0);
});
var begin = () => begun || (begun = (async () => {
  const g = measure();
  let t = performance.now();
  for (; ; ) {
    const q = g.next();
    if (q.done) {
      F = q.value;
      break;
    }
    if (performance.now() - t > 5) {
      await rest();
      t = performance.now();
    }
  }
  const m = matchMedia("(prefers-reduced-motion:reduce)");
  still = m.matches;
  m.addEventListener?.("change", () => {
    still = m.matches;
  });
})());
var S = null;
var within = (s, f) => {
  const was = S;
  S = s;
  try {
    return f();
  } finally {
    S = was;
  }
};
var off = (f) => S.off.push(f);
var on = (e, t, g) => {
  const s = S, f = (v) => within(s, () => g(v));
  e.addEventListener(t, f);
  off(() => e.removeEventListener(t, f));
};
var later = (f, ms) => {
  const s = S, id = setTimeout(() => {
    if (!s.dead) within(s, f);
  }, ms);
  s.off.push(() => clearTimeout(id));
  return id;
};
var seen = (e, f) => {
  const r = new ResizeObserver(f);
  r.observe(e);
  off(() => r.disconnect());
  f();
};
var GY = [217, 213, 216];
var clamp = (x2, a = 0, b = 1) => x2 < a ? a : x2 > b ? b : x2;
var ease = (t) => t * t * (3 - 2 * t);
var Mist = class {
  constructor(cv, o) {
    this.o = o;
    this.cv = cv;
    this.D = Math.min(2, devicePixelRatio || 1);
    cv.width = (o.w + 2 * MG) * this.D;
    cv.height = (52 + 2 * MG) * this.D;
    const g = this.g = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true });
    if (!g) return;
    const sh = (t2, c) => {
      const x2 = g.createShader(t2);
      g.shaderSource(x2, "#version 300 es\nprecision highp float;" + c);
      g.compileShader(x2);
      return x2;
    }, p = this.p = g.createProgram();
    g.attachShader(p, sh(g.VERTEX_SHADER, "void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0,1);}"));
    g.attachShader(p, sh(g.FRAGMENT_SHADER, `uniform sampler2D F;uniform vec2 size,at;uniform float D,S,P,flow;uniform vec3 A,B;uniform vec2 sent[6],ink[4];out vec4 o;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float dist(vec2 p){vec2 u=(p/S+vec2(${CX}.,${CY}.)-vec2(${X0}.,${Y0}.))*${Q}.,c=clamp(u,vec2(1),vec2(${FW - 2}.,${FH - 2}.));return (textureLod(F,c/vec2(${FW}.,${FH}.),0.).r+length(u-c)/${Q}.)*S;}
void main(){vec2 X=vec2(gl_FragCoord.x,size.y*D-gl_FragCoord.y)/D-${MG}.;vec2 w=vec2(size.x-${2 * MG}.,52.);float e=length(max(max(-X,X-w),0.));
if(e<=0.||e>${MG}.){o=vec4(0);return;}
float k=smoothstep(2.,105.,e),R=k*k*34.+k*5.;vec4 sum=vec4(0);
for(int i=0;i<7;i++){vec2 q=gl_FragCoord.xy+float(i)*vec2(17.13,41.7);float a=h(q)*6.2832,m=sqrt(h(q+91.7))*R;float d=dist(X-at+vec2(cos(a),sin(a))*m),u=d/P-flow,id=floor(u),b=-(id+.5);
float hit=0.;for(int j=0;j<6;j++)if(b>=sent[j].x&&b<=sent[j].y)hit=1.;if(hit<.5)continue;
float on=clamp((.25-abs(u-id-.5))*P*D+.5,0.,1.);on=mix(on,.62,k*.75);
float t=mod(id,6.)>3.?1.:0.;for(int j=0;j<4;j++)if(b>=ink[j].x&&b<=ink[j].y)t=1.;
sum+=vec4(mix(A,B,t),1)*on;}
sum/=7.;float n=h(gl_FragCoord.xy+7.3),f=pow(1.-e/${MG}.,1.35);float g=mix(1.,.62+.76*n,k);o=sum*f*g;}`));
    g.linkProgram(p);
    g.useProgram(p);
    const t = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, t);
    g.texImage2D(g.TEXTURE_2D, 0, g.R16F, FW, FH, 0, g.RED, g.FLOAT, F);
    for (const x2 of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, x2, g.LINEAR);
    for (const x2 of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, x2, g.CLAMP_TO_EDGE);
    const at2 = {};
    this.u = (n) => at2[n] || (at2[n] = g.getUniformLocation(p, n));
    off(() => g.getExtension("WEBGL_lose_context")?.loseContext());
    g.viewport(0, 0, cv.width, cv.height);
  }
  paint() {
    const g = this.g, o = this.o;
    if (!g) return;
    const S2 = o.sent.filter((x2) => x2[2]).slice(-6);
    if (!S2.length) {
      if (this.on) {
        g.clearColor(0, 0, 0, 0);
        g.clear(g.COLOR_BUFFER_BIT);
      }
      this.on = 0;
      return;
    }
    this.on = 1;
    const pad = (a, n) => {
      const f = [];
      for (let i = 0; i < n; i++) f.push(a[i] ? a[i][0] : 1, a[i] ? Math.min(1e6, a[i][1]) : 0);
      return f;
    }, c = o.v.hold ? R : o.c.bg, k = o.v.hold || c === R ? K : c === K ? R : K;
    g.uniform2f(this.u("size"), o.w + 2 * MG, 52 + 2 * MG);
    g.uniform2f(this.u("at"), o.w - o.at, 26);
    g.uniform1f(this.u("D"), this.D);
    g.uniform1f(this.u("S"), o.v.s);
    g.uniform1f(this.u("P"), o.v.p);
    g.uniform1f(this.u("flow"), o.flow);
    g.uniform3f(this.u("A"), ...c.map((x2) => x2 / 255));
    g.uniform3f(this.u("B"), ...k.map((x2) => x2 / 255));
    g.uniform2fv(this.u("sent"), pad(S2, 6));
    g.uniform2fv(this.u("ink"), pad(o.ink, 4));
    g.drawArrays(g.TRIANGLES, 0, 3);
  }
};
var Sender = class {
  constructor(e, v, set) {
    const o = this;
    o.e = e;
    o.v = V[v];
    o.c = SET[set];
    o.w = e.offsetWidth;
    o.tw = o.w - o.v.room;
    o.at = o.v.at || o.w / 2;
    o.s = S;
    o.D = Math.min(3, Math.max(2, devicePixelRatio || 1));
    o.in = o.plate(e.querySelector(".n-in"), 0, o.D);
    o.ex = null;
    o.flow = 0;
    o.vel = 0;
    o.over = o.down = o.holding = o.q = 0;
    o.px = o.w / 2;
    o.py = 26;
    o.rad = 0;
    o.sent = [];
    o.now = null;
    o.ink = [];
    o.fill = null;
    o.done = 0;
    const c = (x2, y) => dist(CX + x2 / o.v.s, CY + y / o.v.s) * o.v.s;
    o.far = o.u(Math.max(c(o.at - o.w, -26), c(o.at - o.w, 26)));
    o.edge = o.far + (o.v.out ? o.u(MG) : 0);
    o.run = 0;
    o.draw();
  }
  /* the surface around the button is made when the pointer arrives, not before */
  ready() {
    if (this.v.out && !this.ex) this.ex = within(this.s, () => new Mist(this.e.querySelector(".n-out"), this));
  }
  u(d) {
    const { p, zoom: z } = this.v;
    return d <= 0 ? d / p : z ? Math.log(1 + d / z) * z / p : d / p;
  }
  plate(cv, m, D2) {
    const o = this, W3 = cv.width = Math.round((o.w + 2 * m) * D2), H = cv.height = Math.round((52 + 2 * m) * D2), n = W3 * H, d = new Float32Array(n), u = new Float32Array(n), g = new Float32Array(n), { s, p, zoom: z } = o.v;
    for (let y = 0, k = 0; y < H; y++) for (let x3 = 0; x3 < W3; x3++, k++) {
      const q = dist(CX + ((x3 + 0.5) / D2 - m - (o.w - o.at)) / s, CY + ((y + 0.5) / D2 - m - 26) / s) * s;
      d[k] = q;
      u[k] = o.u(q);
      g[k] = (z ? (z + Math.max(0, q)) / z * p : p) * D2;
    }
    const x2 = cv.getContext("2d");
    return { W: W3, H, D: D2, m, d, u, g, x: x2, im: x2.createImageData(W3, H) };
  }
  send() {
    if (!this.now) {
      this.now = [this.flow, Infinity, 0];
      this.sent.push(this.now);
    }
  }
  stop() {
    if (this.now) {
      this.now[1] = this.flow;
      this.now = null;
    }
  }
  push() {
    const o = this;
    if (o.v.born) {
      o.stop();
      o.now = [o.flow, Infinity, 1];
      o.sent.push(o.now);
      o.burst = 0.9;
    }
    o.ink.push([o.flow, o.flow + 4]);
    o.vel = Math.max(o.vel, o.v.click);
  }
  // a click: a run of lines in the second colour
  step(dt) {
    const o = this, v = o.v;
    if (v.hold && !o.done) {
      const q = Math.max(0, Math.min(1, o.q + (o.holding ? dt / 2 : -dt / 0.5)));
      o.q = q;
      o.flow = q * o.far;
      o.sent = [[0, 1e9, 0]];
      return o.holding || q > 0;
    }
    if (o.burst > 0) {
      o.burst -= dt;
      if (o.burst <= 0) {
        o.stop();
        if (o.over && !v.hold) o.send();
      }
    }
    const busy2 = v.born ? o.sent.length > 0 : o.over, goal = o.down ? v.hover * 0.4 : busy2 ? v.born ? Math.max(v.hover, !o.over || v.hold ? 8 : 0) : v.hover : 0;
    o.vel += (goal - o.vel) * Math.min(1, dt * (o.vel > goal ? 1.7 : 4));
    o.flow += o.vel * dt;
    o.sent = o.sent.filter((x2) => o.flow - x2[1] < o.edge + 1);
    o.ink = o.ink.filter((x2) => o.flow - x2[1] < o.edge + 1);
    o.rad += ((o.down ? 80 : o.over ? 46 : 0) - o.rad) * Math.min(1, dt * 8);
    if (o.fill) {
      o.fill.r += dt * o.fill.s;
      if (o.fill.r > o.w + 60) {
        if (o.fill.back) o.fill = null;
        else o.fill.r = o.w + 61;
      }
    }
    return o.vel > 0.02 || o.over || o.down || o.rad > 0.5 || o.sent.length || o.fill && o.fill.r < o.w + 60 || o.done;
  }
  draw() {
    this.paint(this.in);
    if (this.ex) this.ex.paint();
  }
  paint(P2) {
    const o = this, { v, c, flow, w, tw } = o, { W: W3, H, D: D2, m, d, u, g } = P2, A = P2.im.data, lo = Math.floor(-flow) - 2, N = Math.ceil(o.edge) + 6, col = new Array(N);
    for (let i = 0; i < N; i++) {
      const id = i + lo, b = -(id + 0.5);
      let hit = v.born ? 0 : 1, ex = 0;
      for (const s of o.sent) if (b >= s[0] && b <= s[1]) {
        hit = 1;
        ex = ex || s[2];
      }
      let k = (id % 6 + 6) % 6 > 3 ? 1 : 0;
      for (const s of o.ink) if (b >= s[0] && b <= s[1]) k = 1;
      col[i] = hit && (!m || ex) ? k + 1 : 0;
    }
    const bg0 = c.bg, to = c.bg === R ? K : R, U = c.s, C = v.cell, l0 = C ? U[1] : c.c0, l1 = C ? U[2] : c.c1, mk = C ? U[1] : c.m, F2 = o.fill;
    let open = null, cols = 0;
    if (C) {
      cols = Math.ceil(w / C);
      open = new Uint8Array(cols * 4);
      for (let j = 0; j < 4; j++) for (let i = 0; i < cols; i++) {
        const x2 = (i + 0.5) * C, y = (j + 0.5) * C, q = (i * 7 + j * 13) % 5 / 4, kk = Math.min(H - 1, y * D2 | 0) * W3 + Math.min(W3 - 1, x2 * D2 | 0), b = flow - Math.max(0, u[kk]);
        let z = Math.hypot(x2 - o.px, y - o.py) + q * 24 < o.rad;
        for (const s of o.wave || []) {
          const f = s.r - Math.hypot(x2 - s.x, y - s.y) - q * 16;
          if (f > 0 && f < s.l) z = true;
        }
        open[j * cols + i] = z ? 1 : 0;
      }
    }
    for (let y = 0, k = 0; y < H; y++) {
      const Y = (y + 0.5) / D2;
      for (let x2 = 0; x2 < W3; x2++, k++) {
        const X = (x2 + 0.5) / D2, q = k * 4, dd = d[k], op = C ? open[Math.min(cols - 1, X / C | 0) + Math.min(3, Y / C | 0) * cols] : 1, f = F2 ? Math.max(0, Math.min(1, (F2.r - Math.max(0, dd)) * D2 + 0.5)) : 0, fi = F2 && F2.back ? 1 - f : f;
        const G = C && op ? U[0] : bg0;
        let r0 = G[0] + (to[0] - G[0]) * fi, g0 = G[1] + (to[1] - G[1]) * fi, b0 = G[2] + (to[2] - G[2]) * fi, on2 = 0, L = mk;
        if (dd < 0.5 / D2) {
          on2 = Math.min(1, 0.5 - dd * D2);
          if (fi > 0.5) L = to === R ? W3 : c.m === K ? W3 : c.m;
        }
        if (dd > -0.5 / D2) {
          const z0 = u[k] - flow, id = Math.floor(z0), t = col[id - lo];
          if (t) {
            const a = Math.max(0, Math.min(1, (0.25 - Math.abs(z0 - id - 0.5)) * g[k] + 0.5));
            if (a > on2) {
              on2 = a;
              L = t === 2 ? l1 : l0;
              if (fi > 0.5) L = to === R ? t === 2 ? K : W3 : t === 2 ? R : W3;
            }
          }
        }
        if (C) {
          if (!op) on2 = 0;
          else if (X > 18 && X < tw + 10 && Y > 12 && Y < 40) on2 = 0;
        } else if (dd > 0) {
          const s = Math.max(0, Math.min(1, (X - tw + 10) / 26));
          on2 *= 0.2 + 0.8 * s;
        }
        if (on2 > 0) {
          r0 += (L[0] - r0) * on2;
          g0 += (L[1] - g0) * on2;
          b0 += (L[2] - b0) * on2;
        }
        A[q] = r0;
        A[q + 1] = g0;
        A[q + 2] = b0;
        A[q + 3] = 255;
      }
    }
    P2.x.putImageData(P2.im, 0, 0);
  }
  waves(dt) {
    if (this.wave) this.wave = this.wave.filter((s) => (s.r += dt * 230, s.r - s.l < this.w + 40));
  }
  tick(dt) {
    this.waves(dt);
    const g = this.step(dt);
    return g || this.wave?.length;
  }
  wake() {
    if (this.run) return;
    this.run = 1;
    this.e.classList.add("n-live");
    let last = performance.now(), acc = 0;
    const f = (n) => {
      if (this.s.dead) return;
      acc = Math.max(0, Math.min(0.06, acc + (n - last) / 1e3));
      last = n;
      let go = true, did = 0;
      while (acc >= 1 / 60) {
        go = this.tick(1 / 60);
        acc -= 1 / 60;
        did = 1;
      }
      if (did) this.draw();
      if (go) requestAnimationFrame(f);
      else {
        this.run = 0;
        this.draw();
        this.e.classList.remove("n-live");
      }
    };
    requestAnimationFrame(f);
  }
  click(x2, y) {
    this.push();
    if (this.v.cell) (this.wave || (this.wave = [])).push({ x: x2, y, r: 0, l: 110 });
  }
  finish() {
    const o = this;
    o.done = 1;
    o.q = 0;
    o.holding = 0;
    o.fill = { r: 0, s: 260, back: 0 };
    o.vel = o.v.click;
    o.now = o.sent[0] = [0, Infinity, 0];
    o.sent = [o.now];
    o.stop();
    o.now = [o.flow, Infinity, 1];
    o.sent.push(o.now);
    o.burst = 1.1;
  }
  again() {
    this.fill = { r: 0, s: 260, back: 1 };
    this.sent = [];
    this.ink = [];
    this.now = null;
    this.flow = 0;
    this.vel = 0;
    later(() => {
      this.done = 0;
    }, 700);
  }
};
var line = (d, p, flow, D2) => {
  const u = d / p - flow;
  return clamp((0.25 - Math.abs(u - Math.floor(u) - 0.5)) * p * D2 + 0.5);
};
var motor = (step, draw) => {
  let on2 = 0, last = 0;
  const s = S, f = (n) => {
    if (s.dead) return;
    const dt = Math.max(0.001, Math.min(0.04, (n - last) / 1e3)); // a frame can carry a time from before the start
    last = n;
    const go = step(dt);
    draw();
    if (go) requestAnimationFrame(f);
    else on2 = 0;
  };
  return () => {
    if (s.dead) return;
    if (still) {
      for (let i = 0; i < 900 && step(1 / 60); i++) ;
      draw();
      return;
    }
    if (!on2) {
      on2 = 1;
      last = performance.now();
      requestAnimationFrame(f);
    }
  };
};
var toward = (v, goal, rate, dt) => v < goal ? Math.min(goal, v + rate * dt) : Math.max(goal, v - rate * dt);
var poly = (P2) => (x2, y) => {
  let m = 1e9, s = 1;
  for (let i = 0, j = P2.length - 1; i < P2.length; j = i++) {
    const [a, b] = P2[i], [c, d] = P2[j], ex = c - a, ey = d - b, wx = x2 - a, wy = y - b, k = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey));
    m = Math.min(m, Math.hypot(wx - ex * k, wy - ey * k));
    const p = y >= b, q = y < d, r = ex * wy > ey * wx;
    if (p && q && r || !p && !q && !r) s = -s;
  }
  return s * m;
};
var rot = (P2, a) => P2.map(([x2, y]) => [18 + (x2 - 18) * Math.cos(a) - (y - 18) * Math.sin(a), 18 + (x2 - 18) * Math.sin(a) + (y - 18) * Math.cos(a)]);
var AL = 8.6;
var BW = 2.3;
var OO = 18;
var SHAPE = {
  tick: poly([[8, 18.4], [11.2, 15.2], [15.6, 19.6], [25, 10.2], [28.2, 13.4], [15.6, 26]]),
  cross: poly(rot([[OO - BW, OO - AL - 1], [OO + BW, OO - AL - 1], [OO + BW, OO - BW], [OO + AL + 1, OO - BW], [OO + AL + 1, OO + BW], [OO + BW, OO + BW], [OO + BW, OO + AL + 1], [OO - BW, OO + AL + 1], [OO - BW, OO + BW], [OO - AL - 1, OO + BW], [OO - AL - 1, OO - BW], [OO - BW, OO - BW]], Math.PI / 4)),
  square: poly([[12, 12], [24, 12], [24, 24], [12, 24]]),
  diamond: poly([[18, 9.5], [26.5, 18], [18, 26.5], [9.5, 18]]),
  small: poly([[18, 12], [24, 18], [18, 24], [12, 18]]),
  bar: poly([[9, 15.6], [27, 15.6], [27, 20.4], [9, 20.4]]),
  mark: (x2, y) => dist(CX + (x2 - 18) / 0.145, CY + (y - 18) / 0.145) * 0.145
};
SHAPE.bang = (() => {
  const a = poly([[15.6, 9], [20.4, 9], [20.4, 20.5], [15.6, 20.5]]), b = poly([[15.6, 23.2], [20.4, 23.2], [20.4, 28], [15.6, 28]]);
  return (x2, y) => Math.min(a(x2, y), b(x2, y));
})();
var maps = {};
var mapOf = (sh, F2) => {
  const k = sh + F2.W;
  if (maps[k]) return maps[k];
  const f = SHAPE[sh], a = new Float32Array(F2.W * F2.H);
  for (let y = 0, i = 0; y < F2.H; y++) for (let x2 = 0; x2 < F2.W; x2++) a[i++] = f((x2 + 0.5) / F2.D, (y + 0.5) / F2.D);
  return maps[k] = a;
};
var Box = (i, shape, dia) => {
  const cv = i.querySelector("canvas"), D2 = Math.min(3, Math.max(2, devicePixelRatio || 1)), W1 = cv.width = cv.height = Math.round(36 * D2), g = cv.getContext("2d"), im = g.createImageData(W1, W1), A = im.data, F2 = { W: W1, H: W1, D: D2 };
  let M = mapOf(shape, F2), on2 = 0, q = 0, t = 9;
  const draw = () => {
    const head = t * 46 + 1, tail = (t - 0.75) * 46, fl = t * 46 / 4.4, reach = q * 34, white = clamp(q * 5);
    for (let y = 0, k = 0, j = 0; y < W1; y++) {
      const Y = (y + 0.5) / D2;
      for (let x2 = 0; x2 < W1; x2++, k++, j += 4) {
        const X = (x2 + 0.5) / D2;
        let al = 255, r, gg, b, e;
        if (dia) {
          const m = (Math.abs(X - 18) + Math.abs(Y - 18) - 18) * 0.7071;
          al = 255 * clamp(0.5 - m * D2);
          if (!al) {
            A[j + 3] = 0;
            continue;
          }
          e = clamp(0.5 - (m + 2) * D2);
        } else e = X >= 2 && Y >= 2 && X <= 34 && Y <= 34 ? 1 : 0;
        r = 11 + 244 * e;
        gg = 10 + 245 * e;
        b = 11 + 244 * e;
        if (q > 0) {
          const d = M[k];
          if (d < reach) {
            r = 229;
            gg = 48;
            b = 31;
            if (d > 0 && d > tail && d < head) {
              const l = line(d, 4.4, fl, D2);
              r += 26 * l;
              gg += 207 * l;
              b += 224 * l;
            }
          }
          const w = clamp(0.5 - d * D2) * white;
          r += (255 - r) * w;
          gg += (255 - gg) * w;
          b += (255 - b) * w;
        }
        A[j] = r;
        A[j + 1] = gg;
        A[j + 2] = b;
        A[j + 3] = al;
      }
    }
    g.putImageData(im, 0, 0);
  };
  draw();
  const go = motor((dt) => {
    q = toward(q, on2, on2 ? 2.2 : 4.5, dt);
    t += dt;
    return q !== on2 || on2 && t < 1.6;
  }, draw), put2 = (v, s, first) => {
    if (s) M = mapOf(s, F2);
    if (v && !first) t = 0;
    else if (first) {
      q = v;
      t = 9;
    }
    on2 = v;
    if (first) draw();
    else go();
  };
  put2.again = () => {
    if (on2 && t > 1.6 && !still) {
      t = 0;
      go();
    }
  };
  return put2;
};
var turnN = 0;
var loop = (e, f) => {
  const sc = S;
  let k = turnN++, on2 = 0, t0 = performance.now();
  if (still) {
    f(1.2);
    return;
  }
  f(0);
  const s = (n) => {
    if (!on2 || sc.dead) return;
    if (k++ & 1) f((n - t0) / 1e3);
    requestAnimationFrame(s);
  };
  const io2 = new IntersectionObserver((a) => {
    const v = a[a.length - 1].isIntersecting;
    if (v && !on2) {
      on2 = 1;
      requestAnimationFrame(s);
    } else if (!v) on2 = 0;
  });
  io2.observe(e);
  off(() => io2.disconnect());
};
var GPU = /* @__PURE__ */ (() => {
  let g, par, cv, W22 = 0, H2 = 0, gen = 0;
  const buf = new Float32Array(96);
  const field = (g2) => {
    g2.bindTexture(g2.TEXTURE_2D, g2.createTexture());
    g2.texImage2D(g2.TEXTURE_2D, 0, g2.R16F, FW, FH, 0, g2.RED, g2.FLOAT, F);
    for (const x2 of [g2.TEXTURE_MIN_FILTER, g2.TEXTURE_MAG_FILTER]) g2.texParameteri(g2.TEXTURE_2D, x2, g2.LINEAR);
    for (const x2 of [g2.TEXTURE_WRAP_S, g2.TEXTURE_WRAP_T]) g2.texParameteri(g2.TEXTURE_2D, x2, g2.CLAMP_TO_EDGE);
  };
  const init = () => {
    if (g !== void 0) return g;
    cv = document.createElement("canvas");
    g = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true }) || null;
    if (!g) {
      document.documentElement.classList.add("n-flat");
      return g;
    }
    gen++;
    par = g.getExtension("KHR_parallel_shader_compile");
    cv.addEventListener("webglcontextlost", () => {
      g = void 0;
      W22 = H2 = 0;
    });
    field(g);
    g.enable(g.SCISSOR_TEST);
    return g;
  };
  const v3 = (c) => `vec3(${c.map((x2) => (x2 / 255).toFixed(4))})`, head = () => `#version 300 es
precision highp float;uniform sampler2D F;uniform vec2 size;uniform float D,v[96];out vec4 o;const vec3 H=vec3(.776,.761,.773),P=vec3(.91,.898,.906),K=${v3(K)},R=${v3(R)},G=${v3(GY)},M=${v3([82, 77, 80])},W=vec3(1);
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float dist(vec2 p,float S){vec2 u=(p/S+vec2(${CX}.,${CY}.)-vec2(${X0}.,${Y0}.))*${Q}.,c=clamp(u,vec2(1),vec2(${FW - 2}.,${FH - 2}.));return (textureLod(F,c/vec2(${FW}.,${FH}.),0.).r+length(u-c)/${Q}.)*S;}
float line(float d,float p,float f,float w){float u=d/p-f;return clamp((w-abs(u-floor(u)-.5))*p*D+.5,0.,1.);}
bool in4(vec2 X,vec4 b){return X.x>b.x&&X.x<b.x+b.z&&X.y>b.y&&X.y<b.y+b.w;}
void main(){vec2 X=vec2(gl_FragCoord.x,size.y*D-gl_FragCoord.y)/D;vec4 c=vec4(K,1);
`;
  return Object.assign((body) => {
    let p, U, mine = 0;
    const make2 = () => {
      p = g.createProgram();
      for (const [t, s] of [[g.VERTEX_SHADER, "#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0,1);}"], [g.FRAGMENT_SHADER, head() + body + "\no=vec4(c.rgb*c.a,c.a);}"]]) {
        const x2 = g.createShader(t);
        g.shaderSource(x2, s);
        g.compileShader(x2);
        g.attachShader(p, x2);
      }
      g.linkProgram(p);
      U = 0;
    }, ready2 = () => {
      if (U) return 1;
      if (par && !g.isContextLost() && !g.getProgramParameter(p, par.COMPLETION_STATUS_KHR)) return 0;
      U = { s: g.getUniformLocation(p, "size"), D: g.getUniformLocation(p, "D"), v: g.getUniformLocation(p, "v") };
      return 1;
    };
    const wait = /* @__PURE__ */ new Map();
    let polling = 0;
    const poll = () => {
      polling = 0;
      if (!g) return wait.clear();
      if (!ready2()) return ask();
      for (const [c, a] of wait) {
        wait.delete(c);
        if (c.isConnected) run2(c, ...a);
      }
    }, ask = () => {
      if (!polling) polling = requestAnimationFrame(poll);
    };
    const run2 = (cv2, w, h, vals) => {
      if (!init()) return;
      if (mine !== gen) {
        make2();
        mine = gen;
      }
      if (!ready2()) {
        wait.set(cv2, [w, h, vals.slice ? vals.slice() : vals]);
        ask();
        return 0;
      }
      const D2 = Math.min(2, devicePixelRatio || 1), pw = Math.round(w * D2), ph = Math.round(h * D2);
      if (cv2.width !== pw || cv2.height !== ph) {
        cv2.width = pw;
        cv2.height = ph;
      }
      if (pw > W22 || ph > H2) {
        W22 = Math.max(W22, pw);
        H2 = Math.max(H2, ph);
        cv.width = W22;
        cv.height = H2;
      }
      g.useProgram(p);
      g.viewport(0, 0, pw, ph);
      g.scissor(0, 0, pw, ph);
      g.uniform2f(U.s, w, ph / D2);
      g.uniform1f(U.D, D2);
      for (let i = 0; i < 96; i++) buf[i] = vals[i] || 0;
      g.uniform1fv(U.v, buf);
      g.drawArrays(g.TRIANGLES, 0, 3);
      const c = cv2.ctx || (cv2.ctx = cv2.getContext("2d"));
      c.globalCompositeOperation = "copy";
      c.drawImage(cv, 0, H2 - ph, pw, ph, 0, 0, pw, ph);
      c.globalCompositeOperation = "source-over";
      return 1;
    };
    return run2;
  }, { field, head });
})();
var spring = (o, to, k, c, dt) => {
  o.v += ((to - o.x) * k - o.v * c) * dt;
  o.x += o.v * dt;
  if (Math.abs(to - o.x) < 0.15 && Math.abs(o.v) < 2) {
    o.x = to;
    o.v = 0;
    return 0;
  }
  return 1;
};
var dm = (x2, y, s) => dist(CX + x2 / s, CY + y / s) * s;
var glide = (v, draw, rate = 9) => {
  const o = { v: [...v], t: [...v], fl: 0.25, s: 0, hold: 0 };
  o.go = motor((dt) => {
    let k = 0;
    o.v = o.v.map((x2, i) => {
      const d = o.t[i] - x2;
      if (Math.abs(d) < 0.01) return o.t[i];
      k = 1;
      return x2 + d * (1 - Math.exp(-dt * rate));
    });
    o.s = k || o.hold ? Math.min(4, o.s + dt * 14) : o.s * Math.exp(-dt * 2.6);
    o.fl += o.s * dt;
    return k || o.hold || o.s > 0.05;
  }, () => draw(o));
  o.to = (...t) => {
    o.t = t;
    o.go();
  };
  return o;
};
var drawW = /* @__PURE__ */ GPU(`vec3 k=v[1]<.5?W:v[1]<1.5?G:K;float A=v[1]<0.?0.:1.;float d=dist(X-vec2(v[2],v[3]),v[4]);for(int i=0;i<17;i++){if(float(i)>=v[5])break;int j=6+i*5;if(in4(X,vec4(v[j],v[j+1],v[j+2],v[j+3]))){float m=v[j+4];A=1.;k=m<.5?mix(K,R,d>0.?line(d,v[95]>0.?v[95]:8.,v[0],.25):1.):m<1.5?K:m<2.5?G:m<3.5?W:R;}}c=vec4(k,A);`);
var drawC = /* @__PURE__ */ GPU(`vec3 g=v[6]<1.?W:K,k=g;float d=dist(X-vec2(v[3],v[4]),v[5]);if(d>v[1]&&d<v[2])k=mix(g,R,line(d,v[8],v[0],.25*clamp((v[2]-d)/30.+.35,0.,1.)));if(v[7]>.5)k=mix(k,v[7]<1.5?W:v[7]<2.5?R:K,clamp(.5-d*D,0.,1.));c=vec4(k,1);if(v[6]<1.)c=d>v[1]&&d<v[2]?vec4(R,line(d,v[8],v[0],.25*clamp((v[2]-d)/30.+.35,0.,1.))):vec4(0);`);
// Changed for this site: only the lines, the open page and the logo are painted, the rest is clear, so the bar can be glass.
// v 13: 0 draws in white, 1 in ink. It follows the class "n-light", so the bar can change while it is open.
// v 40-49: how far each wave from a click on the logo or the word has come, and its strength.
// The drawing is 24px larger than the bar on every side, so the glow of the red lines can leave it.
var drawNav = /* @__PURE__ */ GPU(`vec2 at=vec2(v[1],v[2]);float d=dist(X-at,.3),p=7.,a=0.;vec2 z=max(vec2(24)-X,X-size+24.);float out_=max(max(z.x,z.y),0.);bool in_=out_<=0.,row=in_&&X.x>=v[3]&&X.y>=v[4];vec3 I=mix(W,K,v[13]),k=I;
float hot=v[8]*exp(-pow((d-v[7])/62.,2.)),fall=in_?1.:exp(-out_*out_/110.)*(1.-smoothstep(16.,24.,out_));
float haze=(.5*hot+.08*v[8]*smoothstep(8.,-8.,d-v[5]))*fall*smoothstep(v[3]-4.,v[3]+60.,X.x);
if(row){float m=max(v[5],v[6]);if(d<m){float u=(d-m)/p,dc=(floor(u)+.5)*p+m;bool on=dc<v[5];k=on?mix(R,vec3(1,.42,.26),hot*.75):I;a=line(d-m,p,0.,mix(.09,.36,hot))*(on?1.:.3);}}
for(int i=40;i<50;i+=2)if(v[i+1]>0.){float wave=d>0.?v[i+1]*exp(-pow((d-v[i])/(d<v[i]?80.:14.),2.)):0.;haze=max(haze,.42*wave*fall);
if(in_&&wave>.02){float l=line(d-v[i],p,0.,.36*min(1.,wave*1.4))*min(1.,wave*3.);k=l>a?mix(R,vec3(1,.42,.26),wave*.75):k;a=max(a,l);}}
for(int i=0;i<4;i++){vec4 b=vec4(v[16+i*4],v[17+i*4],v[18+i*4],v[19+i*4]);if(in4(X,b)){float s=v[36+i],q=v[32+i];k=I;a=X.x<b.x+b.z*s?1.:0.;if(X.y>b.y+b.w-3.&&abs(X.x-b.x-b.z*.5)<b.z*.5*q){k=s>.5?R:I;a=1.;}}}
float e=dist(X-at,.15);if(abs(X.x-at.x)<30.&&abs(X.y-at.y)<20.){if(v[14]>0.&&e>0.&&e<v[14]*14.){k=R;a=line(e,5.,v[14]*2.,.25)*(1.-v[14]);}float f=clamp(.5-e*D,0.,1.);if(f>0.){k=mix(I,R,v[15]);a=max(a,f);}}
float A=a+haze*(1.-a);c=vec4((k*a+R*haze*(1.-a))/max(A,.001),A);`);
var drawQ = /* @__PURE__ */ GPU(`float q=v[1];vec3 k=W;float n=0.;vec2 sg=vec2(size.x-28.,v[5]);
float d=dist(X-sg,.35);bool on=q>0.&&d<q*(size.x+40.);if(on){k=mix(K,R,line(d,7.4,v[2],.25));if(X.x<v[3]+24.&&X.x>8.&&abs(X.y-v[5])<v[6])k=K;}else if(X.y>size.y-2.)k=K;if(max(abs(X.x-sg.x),abs(X.y-sg.y))<20.)k=on?K:W;n=on?1.:0.;
vec2 t=abs(X-sg);vec3 ic=n>.5?W:v[4]>.5?R:K;if(t.x<8.&&t.y<1.5)k=ic;if(t.y<8.*(1.-q)&&t.x<1.5)k=ic;c=vec4(k,1);`);
var drawU = /* @__PURE__ */ GPU(`float C=12.;vec2 g=floor(X/C),mid=(g+.5)*C,O=vec2(size.x*.5,size.y*.42);float n=h(g),d=dist(X-O,.5),e=dist(mid-O,.5);float far=size.x*.62;vec3 k=K;
{float r=v[1]>0.?(1.-v[1])*far:v[2]*70.;if(d<r)k=mix(K,R,line(d,9.,v[0],.25));if(v[1]>0.){float a=e-r-n*46.+v[1]*90.;if(a>0.)k=a<16.&&v[6]<.5?R:W;}}
float m=clamp(.5-d*D,0.,1.);k=mix(k,mix(W,K,smoothstep(.35,.7,v[1])),m);c=vec4(k,1);`);
// Changed for this site: the footer paints straight onto its own canvas in one go, and only where the ripple and the
// letters are. The word is a texture made once per size. v 0: ring front, 1: flow, 2-3: middle, 4: size, 5: 1 for the word,
// 6-7: corner of the word's texture, 8: colours at rest (0 red, 1 blue), 9-13: fronts that switch them.
var footBody = `ivec2 T=ivec2(floor(X*D-vec2(v[6],v[7])));float m=1.;
if(v[5]>.5){ivec2 z=textureSize(N,0);if(T.x<0||T.y<0||T.x>=z.x||T.y>=z.y)discard;m=texelFetch(N,T,0).a;if(m==0.)discard;}
vec2 O=vec2(v[2],v[3]);float d=dist(X-O,v[4]),n=v[8];bool on=d<v[0];
for(int i=9;i<14;i++)if(v[i]>0.){float y=d+24.-v[i];n=mix(n,1.-n,max(clamp(.5-y*D,0.,1.),y>0.&&y<96.?line(y,12.,0.,.44*(1.-y/96.)*min(1.,v[i]/96.)):0.));}
if(v[5]<.5){vec3 k=mix(K,vec3(.925,.918,.922),n);if(!on)k=K;else if(d>0.)k=mix(k,mix(R,vec3(.122,.361,.588),n),line(d,12.,v[1],.25));c=vec4(mix(k,mix(W,K,n),clamp(.5-d*D,0.,1.)),1);}
else{vec3 k=W;if(on){vec2 z=gl_FragCoord.xy,q=X+(vec2(h(z),h(z+31.7))-.5)*34.;vec3 r=mix(R,vec3(.15,.42,.68),n);
float t=.5+.5*sin(dist(q-O,v[4])*.016-v[1]*.55+sin(q.x*.007+v[1]*.21)*1.7+q.y*.008);
k=t<.5?mix(r*.42,r,t*2.):mix(r,mix(vec3(1,.93,.9),vec3(.88,.94,1),n),pow(t*2.-1.,1.4));k+=(h(z+7.1)-.5)*.09;}c=vec4(mix(K,k,m),1);}`;
var footPaint = (cv, again) => {
  const g = cv.getContext("webgl2", { alpha: false, antialias: false });
  if (!g) return null;
  let p, U, par, tex, word;
  const buf = new Float32Array(96);
  const init = () => {
    U = 0;
    par = g.getExtension("KHR_parallel_shader_compile");
    GPU.field(g);
    g.activeTexture(g.TEXTURE1);
    g.bindTexture(g.TEXTURE_2D, tex = g.createTexture());
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST);
    if (word) g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, word);
    p = g.createProgram();
    for (const [t, s] of [[g.VERTEX_SHADER, "#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0,1);}"], [g.FRAGMENT_SHADER, GPU.head().replace("uniform vec2 size", "uniform sampler2D N;uniform vec2 size") + footBody + "\no=c;}"]]) {
      const x2 = g.createShader(t);
      g.shaderSource(x2, s);
      g.compileShader(x2);
      g.attachShader(p, x2);
    }
    g.linkProgram(p);
    g.enable(g.SCISSOR_TEST);
    g.clearColor(11 / 255, 10 / 255, 11 / 255, 1);
  };
  init();
  const lost = (q) => q.preventDefault(), back = () => {
    init();
    again();
  };
  cv.addEventListener("webglcontextlost", lost);
  cv.addEventListener("webglcontextrestored", back);
  off(() => {
    cv.removeEventListener("webglcontextlost", lost);
    cv.removeEventListener("webglcontextrestored", back);
  });
  return {
    word(c) {
      word = c;
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, c);
    },
    /* parts: [x, y, w, h, values], in css pixels */
    draw(w, h, D2, parts) {
      if (g.isContextLost()) return 1;
      if (!U) {
        if (par && !g.getProgramParameter(p, par.COMPLETION_STATUS_KHR)) return 0;
        U = {};
        for (const n of ["F", "N", "size", "D", "v"]) U[n] = g.getUniformLocation(p, n);
        g.useProgram(p);
        g.uniform1i(U.F, 0);
        g.uniform1i(U.N, 1);
      }
      const pw = Math.round(w * D2), ph = Math.round(h * D2);
      if (cv.width !== pw || cv.height !== ph) {
        cv.width = pw;
        cv.height = ph;
      }
      g.viewport(0, 0, pw, ph);
      g.scissor(0, 0, pw, ph);
      g.clear(g.COLOR_BUFFER_BIT);
      g.uniform2f(U.size, w, ph / D2);
      g.uniform1f(U.D, D2);
      for (const [x2, y, a, b, vals] of parts) {
        const l = Math.round(x2 * D2), t = Math.round(y * D2);
        g.scissor(l, ph - t - Math.round(b * D2), Math.round(a * D2), Math.round(b * D2));
        buf.fill(0);
        buf.set(vals);
        g.uniform1fv(U.v, buf);
        g.drawArrays(g.TRIANGLES, 0, 3);
      }
      return 1;
    }
  };
};
var drawL = /* @__PURE__ */ GPU(`float d=dist(X-vec2(-60.,size.y*.5),.9),z=(X.x-v[1])/v[2],a=exp(-z*z);c=vec4(mix(K,mix(M,R,smoothstep(.12,.5,a)),line(d,7.,v[0],mix(.07,.36,a))),1);`);
var drawD = /* @__PURE__ */ GPU(`float d=dist(X-vec2(42,22),.2),r=v[0];float cover=clamp((r-d)*D+.5,0.,1.);vec3 k;if(X.y>44.&&X.y<size.y-14.){k=W;float b=r-d;if(X.x<2.||X.x>size.x-2.)k=K;else if(v[1]<1.&&b<100.)k=mix(W,b<34.?K:R,line(d,10.,r/10.,.25));}else k=mix(K,R,line(d,8.,v[2],.25));
if(X.y<44.&&X.x<82.)k=K;if(X.y<44.5)k=mix(k,W,clamp(.5-d*D,0.,1.));c=vec4(k,cover);`);
var reel = (box, { n, P: P2, at: at2, vert, vis, item, on: on2, paint, label, open }) => {
  const pool = Array.from({ length: vis }, () => {
    const s = document.createElement("span");
    box.append(s);
    return s;
  });
  let len = 0, N = n, cur = at2, dr = 0, p0 = 0, v0 = 0, mv = 0, lp = 0, lt = 0, vel = 0;
  box.tabIndex = 0;
  box.setAttribute("role", "slider");
  box.setAttribute("aria-label", label);
  const draw = (m2) => {
    const L = len;
    if (!L) return;
    const u = m2.v[0], f = Math.round(u) - (vis >> 1);
    pool.forEach((s, k) => {
      const i = f + k, d = i - u;
      if (s.i !== i || s.N !== N) {
        s.i = i;
        s.N = N;
        s.style.visibility = i < 0 || i >= N ? "hidden" : "";
        if (i >= 0 && i < N) s.innerHTML = item(i);
      }
      s.dataset.s = Math.abs(d) < 0.5 ? 2 : 0;
      const o = L / 2 + d * P2 * (open ? open() : 1);
      s.style.transform = vert ? `translate(-50%,-50%) translate(0,${o}px)` : `translate(-50%,0) translateX(${o}px)`;
      s.style.setProperty("--k", clamp(1 - Math.abs(d), 0, 1).toFixed(3));
    });
    paint && paint(m2);
  };
  const m = glide([at2], draw, 9), set = (v, quiet) => {
    cur = clamp(Math.round(v), 0, N - 1);
    box.setAttribute("aria-valuemin", 0);
    box.setAttribute("aria-valuemax", N - 1);
    box.setAttribute("aria-valuenow", cur);
    m.to(cur);
    if (!quiet) on2(cur);
  };
  const pos = (v) => vert ? v.clientY : v.clientX;
  box.onpointerdown = (v) => {
    dr = 1;
    mv = vel = 0;
    p0 = lp = pos(v);
    lt = v.timeStamp;
    v0 = m.v[0];
    box.setPointerCapture(v.pointerId);
  };
  box.onpointermove = (v) => {
    if (!dr) return;
    const p = pos(v), dt = Math.max(1, v.timeStamp - lt);
    vel = vel * 0.6 + 0.4 * (p - lp) / dt;
    lp = p;
    lt = v.timeStamp;
    mv = Math.max(mv, Math.abs(p - p0));
    m.v[0] = m.t[0] = clamp(v0 - (p - p0) / P2, -0.45, N - 0.55);
    m.go();
  };
  box.onpointerup = (v) => {
    if (!dr) return;
    dr = 0;
    const r = box.getBoundingClientRect();
    if (mv < 5) set(m.v[0] + (vert ? v.clientY - r.top - r.height / 2 : v.clientX - r.left - r.width / 2) / P2);
    else set(m.v[0] - (v.timeStamp - lt < 60 ? vel * 170 / P2 : 0));
  };
  box.onpointercancel = () => {
    dr = 0;
    set(m.v[0]);
  };
  box.onkeydown = (v) => {
    const k = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: vert ? -1 : 1, ArrowDown: vert ? 1 : -1 }[v.key];
    if (k) {
      v.preventDefault();
      set(cur + k);
    }
  };
  set(at2, 1);
  seen(box, () => {
    len = vert ? box.offsetHeight : box.offsetWidth;
    draw(m);
  });
  return { set, m, jump: (i) => {
    m.v = [i];
    m.t = [i];
    set(i, 1);
    draw(m);
  }, size: (k) => {
    N = k;
    set(Math.min(cur, k - 1));
    draw(m);
  }, get cur() {
    return cur;
  }, draw: () => draw(m) };
};
var drawS = /* @__PURE__ */ GPU(`vec2 g=floor(X/14.);int j=int(v[2+int(min(g.y,2.))*6+int(min(g.x,5.))]+.5);vec3 k=H;if(j>0){float sl=j>3?float(j-4):float(j-1);float d=dist(vec2(sl*14.+X.x-g.x*14.-21.,X.y-21.),.15);k=mix(j>3?R:K,W,clamp(.5-d*D,0.,1.));}
else if(v[0]>0.){float d=dist(X-vec2(63,21),.15);if(d<v[0]+6.&&X.x>42.-v[0])k=mix(R,W,line(d,4.6,v[1],.25));}c=vec4(k,1);`);
var drawR = /* @__PURE__ */ GPU(`bool e=X.x>size.x-2.||X.y<2.||X.y>46.;vec3 k=e?K:W;if(X.x<48.)k=X.x>4.&&X.y>4.&&X.x<44.&&X.y<44.?mix(W,R,smoothstep(0.,1.,v[1]*3.)):K;else if(v[1]>0.){float d=dist(X-vec2(24),.5);if(d<=v[1]*size.x)k=X.x>56.&&X.x<v[2]&&X.y>12.&&X.y<36.?K:mix(K,R,line(d,7.,v[0],.25));}c=vec4(k,1);`);
var drawT = /* @__PURE__ */ GPU(`vec3 k=K;if(X.y>=28.&&X.y<=size.y-10.)k=X.x<2.||X.x>size.x-2.?K:W;else if(v[1]>0.&&!(X.x<v[2]&&X.y<28.)){vec2 g=floor(X/7.),o1=vec2(v[2]*.5,14);if(length(g*7.-o1)+h(g)*60.<v[1]*(size.x+130.)){float d=dist(X-o1,.5);k=d<=0.?R:mix(K,R,line(d,7.4,v[0],.25));}}c=vec4(k,1);`);
var drawN = /* @__PURE__ */ GPU(`vec2 p=X-78.;float r=length(p),u=mod(degrees(atan(p.x,-p.y))+495.,360.)/270.;vec3 k=G;float A=0.;if(u<=1.&&r<77.){if(u<=v[0]){float d=dist(p,.62);k=d<=0.?R:mix(K,R,line(d,7.4,v[1],.25));}A=clamp((76.-r)*D+.5,0.,1.)*clamp((r-57.)*D+.5,0.,1.);}
if(r<55.){k=K;A=clamp((53.-r)*D+.5,0.,1.);}float a=radians(-135.+270.*v[0]),s=sin(a),z=-cos(a),m=p.x*s+p.y*z,n=abs(p.x*z-p.y*s);if(m>34.&&m<76.&&(m<53.||m>57.))k=mix(k,m<53.?R:K,clamp((2.4-n)*D+.5,0.,1.));c=vec4(k,A);`);
var drawM = /* @__PURE__ */ GPU(`float d=dist(X-vec2(34,size.y*.5),.24);vec3 k=K;if(d>0.&&d<v[1]*230.&&d>(v[1]-.7)*230.&&!(X.x>v[2]&&X.x<v[3]&&X.y>v[4]&&X.y<v[5]))k=mix(K,R,line(d,7.,v[1]*230./7.,.25));c=vec4(mix(k,R,clamp(.5-d*D,0.,1.)),d<v[0]?1.:0.);`);
var drawP = /* @__PURE__ */ GPU(`vec3 k=W;float A=1.;if(v[0]<1.5){float nx=v[1]*(size.x-3.)+1.5,g=size.x/50.,n=floor(X.x/g);if(abs(X.x-nx)<1.5)k=R;else A=0.;if(A<.5&&(X.x-n*g<2.&&X.y>(mod(n,5.)>0.?8.:0.))){k=X.x<nx?K:H;A=1.;}}
else if(v[0]<2.5){float d=dist(X-66.,.27);k=K;if(X.x>2.&&X.y>2.&&X.x<130.&&X.y<130.)k=mix(d>0.&&d<v[1]*92.?mix(W,R,line(d,8.,0.,.25)):W,K,clamp(.5-d*D,0.,1.));}
else if(v[0]<3.5){float d=dist(X-48.,.24);k=mix(d>0.?mix(K,R,line(d,7.,v[1]*1.5,.25)):K,W,clamp(.5-d*D,0.,1.));}
else{float z=v[1];if(z>0.)X=(floor(X/z)+.5)*z;k=mix(R,W,clamp(.5-dist(X-48.,.3)*(z>0.?1.4/z:D),0.,1.));}c=vec4(k,A);`);
var drawG = /* @__PURE__ */ GPU(`int a[3]=int[3](int(v[10]),int(v[11]),int(v[12]));vec3 C[4]=vec3[4](K,R,W,P);vec3 bg=C[a[0]],ln=C[a[1]],mk=C[a[2]];float sh=v[5]*D;if(v[0]<.5){vec2 g=floor(X/20.);bool o1=length((g+.5)*20.-vec2(v[7],v[8]))+h(g)*80.<v[6];bg=o1?K:W;ln=mk=o1?R:P;}
if(v[9]>0.){X=(floor(X/v[9])+.5)*v[9];sh=99.;}float d=dist(X-vec2(v[2],v[3]),v[4]),t=clamp(.5-d*D,0.,1.);vec3 k=mix(bg,mk,t);if(t==0.&&(abs(v[0]-1.)>.5||d<v[6])){float u=d/v[5]-v[1];k=mix(bg,ln,clamp((.25-abs(u-floor(u)-.5))*sh+.5,0.,1.));}c=vec4(k,1);`);
var drawRip = /* @__PURE__ */ GPU(`float d=dist(X-vec2(v[1],v[2]),v[3]);vec3 k=mix(vec3(v[4],v[5],v[6]),vec3(v[7],v[8],v[9]),d>0.?line(d,14.*v[3],v[0]-.25,.25):0.);k=mix(k,vec3(v[10],v[11],v[12]),clamp(.5-d*D,0.,1.));c=vec4(k,1);`);

// src/parts.js
var x = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
var opt = (q) => typeof q === "object" && q ? q : { value: q, label: q };
var opts = (o) => (o.options || []).map(opt);
var hid = (o, v) => o.name ? `<input type="hidden" name="${x(o.name)}" value="${x(v)}"${v === "" || v == null ? " disabled" : ""}>` : "";
var keep = (e) => {
  const h = e.querySelector("input[type=hidden]");
  return (v) => {
    if (h) {
      h.value = v ?? "";
      h.disabled = v === "" || v == null;
    }
  };
};
var all = (e, s) => [...e.querySelectorAll(s)];
var at = (e, k, v) => e.setAttribute(k, v);
var cvh = '<canvas aria-hidden="true"></canvas>';
var href = (u) => /^\s*(javascript|data|vbscript):/i.test(u || "") ? "#" : x(u || "#");
var link = (l, c = "") => `<a href="${href(l.href)}"${c ? ` class="${c}"` : ""}>${x(l.label)}</a>`;
var go2 = (a, o) => (v) => {
  if (!o.onNavigate || v.defaultPrevented || v.button || v.metaKey || v.ctrlKey || v.shiftKey || v.altKey) return;
  v.preventDefault();
  o.onNavigate(a.getAttribute("href"));
};
var dis = (o) => o.disabled ? { disabled: "" } : {};
var arrows = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
var radios = (L, n, put2) => {
  let cur = -1;
  const pick = (k, fo, tell) => {
    if (k === cur && !fo) return;
    const ch = k !== cur;
    cur = k;
    L.forEach((q, j) => {
      at(q, "aria-checked", j === k);
      q.tabIndex = j === k || k < 0 && !j ? 0 : -1;
    });
    if (ch) put2(k, tell);
    if (fo) L[k].focus();
  };
  L.forEach((q, k) => {
    q.onclick = () => pick(k, 0, 1);
    q.onkeydown = (v) => {
      const s = arrows[v.key];
      if (s) {
        v.preventDefault();
        pick((k + s + L.length) % L.length, 1, 1);
      }
    };
  });
  pick(n);
  return pick;
};
var wide = (box, f) => {
  const A = { w: 0, h: 0 };
  seen(box, () => {
    const w = box.offsetWidth, h = box.offsetHeight;
    if (!w || w === A.w && h === A.h) return;
    A.w = w;
    A.h = h;
    f(A);
  });
  return A;
};
var bar = (cv, w, h, flow, rects, ground = 1) => {
  if (!w) return;
  const v = [flow, ground, w / 2, h / 2, 0.62, rects.length / 5, ...rects];
  v[95] = 7.4;
  drawW(cv, w, h, v);
};
var idx = (L, v) => L.findIndex((q) => q.value === v);
var sets = { red: "a", blue: "b", black: "c" };
var press = (e, v, set, done) => {
  let T = 0;
  const size = () => {
    e.style.width = "";
    const w = Math.ceil(e.getBoundingClientRect().width);
    if (!w) return 0;
    e.style.width = w + "px";
    return w;
  };
  if (!size()) return;
  const b = new Sender(e, v, set), lab = e.lastElementChild, L = lab.textContent;
  const pos = (n) => {
    const r = e.getBoundingClientRect();
    return [(n.clientX - r.left) * e.offsetWidth / r.width, (n.clientY - r.top) * 52 / r.height];
  }, mid = [b.w / 2, 26];
  if (e.disabled) return b;
  if (b.v.hold) {
    const start3 = () => {
      if (b.done || b.holding) return;
      b.ready();
      b.holding = 1;
      b.wake();
      const s = b.s, id = setInterval(() => {
        if (!b.holding || s.dead) {
          clearInterval(id);
          return;
        }
        if (b.q >= 1) {
          clearInterval(id);
          within(s, () => {
            b.finish();
            lab.textContent = done.label;
            done.f?.();
            later(() => {
              lab.textContent = L;
              b.again();
              b.wake();
            }, 2600);
          });
        }
      }, 16);
    }, stop = () => {
      b.holding = 0;
    };
    on(e, "pointerenter", () => b.ready());
    on(e, "pointerdown", (n) => {
      if (n.button === 0) start3();
    });
    for (const t of ["pointerup", "pointerleave", "pointercancel", "blur"]) on(e, t, stop);
    on(e, "contextmenu", (n) => n.preventDefault());
    on(e, "keydown", (n) => {
      if ((n.key === " " || n.key === "Enter") && !n.repeat) {
        n.preventDefault();
        start3();
      }
    });
    on(e, "keyup", stop);
    return b;
  }
  if (still) return b;
  const start2 = () => {
    b.over = 1;
    if (b.v.born && !(b.burst > 0)) b.send();
    b.wake();
  }, end = () => {
    b.over = b.down = 0;
    if (!(b.burst > 0)) b.stop();
    b.wake();
  };
  on(e, "pointerenter", (n) => {
    [b.px, b.py] = pos(n);
    if (n.pointerType !== "touch") start2();
  });
  on(e, "pointermove", (n) => {
    [b.px, b.py] = pos(n);
  });
  on(e, "pointerleave", end);
  on(e, "pointercancel", end);
  on(e, "pointerdown", (n) => {
    [b.px, b.py] = pos(n);
    b.down = 1;
    b.wake();
  });
  on(e, "pointerup", (n) => {
    if (b.down) {
      b.down = 0;
      b.click(...pos(n));
      b.wake();
    }
  });
  on(e, "focus", () => {
    if (e.matches(":focus-visible")) {
      [b.px, b.py] = mid;
      start2();
    }
  });
  on(e, "blur", end);
  on(e, "click", (n) => {
    if (n.detail === 0) {
      b.click(...mid);
      b.wake();
    }
  });
  return b;
};
var face = (o, out) => (out ? '<canvas class="n-out" aria-hidden="true"></canvas>' : "") + `<canvas class="n-in" aria-hidden="true"></canvas><span>${x(o.label)}</span>`;
var vOf = (o) => o.accent ? "R2" : "R5";
var hOf = (o) => o.spread ? "K2" : "K1";
var Button = {
  tag: (o) => o.href ? "a" : "button",
  cls: (o) => `n-press n-set-${sets[o.tone] || "c"} n-room-${vOf(o)}`,
  attrs: (o) => o.href ? { href: href(o.href) } : { type: o.type || "button", ...dis(o) },
  html: (o) => face(o),
  boot(e, o) {
    press(e, vOf(o), sets[o.tone] || "c");
    if (o.href) on(e, "click", go2(e, o));
  }
};
var HoldButton = {
  tag: () => "button",
  cls: (o) => `n-press n-hold n-set-${sets[o.tone] || "c"} n-room-K1`,
  attrs: (o) => ({ type: "button", ...dis(o) }),
  html: (o) => face(o, o.spread),
  boot(e, o) {
    press(e, hOf(o), sets[o.tone] || "c", { label: o.done || "Done", f: () => o.onHold?.() });
  }
};
var Switch = {
  value: "checked",
  tag: () => "button",
  cls: () => "n-set n-switch",
  attrs: (o) => ({ type: "button", role: "switch", "aria-checked": String(!!o.checked), ...dis(o) }),
  html: (o) => `<i>${cvh}</i><span>${x(o.label)}</span>${hid(o, o.checked ? "on" : "")}`,
  boot(e, o) {
    const cv = e.querySelector("canvas"), h2 = keep(e);
    let v = o.checked ? 1 : 0, s = v * 2, flow = 0.25, rest2 = 0.25;
    const settle = (m, q, dt) => {
      if (m) {
        flow += q * dt;
        rest2 = Math.ceil(flow) + 0.25;
        return true;
      }
      flow += (rest2 - flow) * (1 - Math.exp(-dt * 4));
      if (rest2 - flow < 4e-3) {
        flow = rest2;
        return false;
      }
      return true;
    };
    const draw = () => {
      const t = clamp(s), A = [clamp(s - 1) * 84, flow];
      for (let i = 2; i < 20; i++) A[i] = 0;
      for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) {
        const q = (c * 7 + r * 13) % 5 / 4, k = clamp((t * 1.75 - (2 - c) * 0.22 - q * 0.3) / 0.55);
        A[2 + r * 6 + Math.round(c + 3 * k)] = 1 + c + (k > 0.5 ? 3 : 0);
      }
      drawS(cv, 84, 42, A);
    };
    const go = motor((dt) => {
      const m = s !== v * 2;
      s = toward(s, v * 2, s > 1 || v && s === 1 ? 2.6 : 2.3, dt);
      return settle(s > 1 && m, 13, dt) || m;
    }, draw), set = (q) => {
      v = q ? 1 : 0;
      at(e, "aria-checked", !!v);
      h2(v ? "on" : "");
      go();
    };
    draw();
    e.onclick = () => {
      set(!v);
      o.onChange?.(!!v);
    };
    return set;
  }
};
var Check = {
  value: "checked",
  tag: () => "button",
  cls: () => "n-set n-check",
  attrs: (o) => ({ type: "button", role: "checkbox", "aria-checked": String(!!o.checked), ...dis(o) }),
  html: (o) => `<i>${cvh}</i><span>${x(o.label)}</span>${hid(o, o.checked ? "on" : "")}`,
  boot(e, o) {
    const p = Box(e.firstChild, o.shape === "logo" ? "mark" : o.shape || "tick"), h = keep(e);
    let v = !!o.checked;
    p(v ? 1 : 0, null, true);
    const set = (q) => {
      q = !!q;
      if (q === v) return;
      v = q;
      at(e, "aria-checked", v);
      h(v ? "on" : "");
      p(v ? 1 : 0);
    };
    e.onclick = () => {
      set(!v);
      o.onChange?.(v);
    };
    e.onpointerenter = p.again;
    return set;
  }
};
var has = (o, q) => (o.value || []).includes(q.value);
var group = (o, r = "group") => ({ role: r, "aria-label": o.label || "" });
var row = (role, on2, inner) => `<button type="button" role="${role}" aria-checked="${on2}" class="n-set n-check">${inner}</button>`;
var many = (e, o) => {
  const L = opts(o), h = keep(e);
  return { L, tell: (v) => {
    const a = L.filter((_, k) => v[k]).map((q) => q.value);
    h(a.join(","));
    o.onChange?.(a);
  } };
};
var CheckList = {
  value: "value",
  cls: () => "n-list",
  attrs: (o) => group(o),
  html: (o) => row("checkbox", false, `<i>${cvh}</i><span>${x(o.all || "Everything")}</span>`) + opts(o).map((q) => row("checkbox", has(o, q), `<i>${cvh}</i><span>${x(q.label)}</span>`)).join("") + hid(o, (o.value || []).join(",")),
  boot(e, o) {
    const sc = S, { L, tell } = many(e, o), [A, ...B3] = all(e, "button"), pa = Box(A.firstChild, "tick"), v = L.map((q) => has(o, q) ? 1 : 0), P2 = B3.map((b, k) => {
      const p = Box(b.firstChild, "tick");
      p(v[k], null, true);
      b.onpointerenter = p.again;
      return p;
    });
    let was = "";
    const say = (first) => {
      const n = v.reduce((a, b) => a + b, 0), st = n === 0 ? "false" : n === v.length ? "true" : "mixed";
      at(A, "aria-checked", st);
      if (st !== was) pa(n ? 1 : 0, n && n < v.length ? "bar" : n ? "tick" : null, first);
      was = st;
    }, put2 = (k, g, d) => {
      if (v[k] === g) return;
      v[k] = g;
      at(B3[k], "aria-checked", !!g);
      d && !still ? within(sc, () => later(() => P2[k](v[k]), d)) : P2[k](g);
    };
    B3.forEach((b, k) => b.onclick = () => {
      put2(k, v[k] ? 0 : 1);
      say();
      tell(v);
    });
    A.onclick = () => {
      const g = v.every((q) => q) ? 0 : 1;
      v.forEach((_, k) => put2(k, g, k * 70));
      say();
      tell(v);
    };
    say(true);
    return (a) => {
      L.forEach((q, k) => put2(k, (a || []).includes(q.value) ? 1 : 0));
      say();
    };
  }
};
var CheckBar = {
  value: "value",
  cls: () => "n-bar n-days",
  attrs: (o) => group(o),
  html: (o) => cvh + opts(o).map((q) => `<button type="button" role="checkbox" aria-checked="${has(o, q)}"><span>${x(q.label)}</span></button>`).join("") + hid(o, (o.value || []).join(",")),
  boot(e, o) {
    const { L, tell } = many(e, o), B3 = all(e, "button"), N = L.length, v = L.map((q2) => has(o, q2) ? 1 : 0), q = [...v];
    let flow = 0, sp = 0, pw = [], w = 0;
    const paint = () => {
      const c = w / N, a = [];
      q.forEach((z, k) => {
        if (z > 0) {
          const m = (k + 0.5) * c, g = z * c / 2, p = Math.min(pw[k], g);
          a.push(m - g, 0, g * 2, 48, 0, m - p, 13, p * 2, 22, 1);
        }
      });
      bar(e.firstChild, w, 48, flow, a);
    };
    wide(e, (A) => {
      w = A.w;
      pw = B3.map((b) => b.firstChild.offsetWidth / 2 + 5);
      paint();
    });
    const go = motor((dt) => {
      let m = 0;
      v.forEach((g, k) => {
        if (q[k] !== g) m = 1;
        q[k] = toward(q[k], g, 4.5, dt);
      });
      sp = m ? 7 : sp * Math.exp(-dt * 1.6);
      flow += sp * dt;
      return m || sp > 0.05;
    }, paint), say = () => B3.forEach((b, k) => at(b, "aria-checked", !!v[k]));
    B3.forEach((b, k) => b.onclick = () => {
      v[k] ^= 1;
      say();
      go();
      tell(v);
    });
    return (a) => {
      L.forEach((z, k) => v[k] = (a || []).includes(z.value) ? 1 : 0);
      say();
      go();
    };
  }
};
var TagPicker = {
  value: "value",
  cls: () => "n-tags",
  attrs: (o) => group(o),
  html: (o) => opts(o).map((q) => `<button type="button" role="checkbox" aria-checked="${has(o, q)}">${cvh}<span>${x(q.label)}</span></button>`).join("") + hid(o, (o.value || []).join(",")),
  boot(e, o) {
    const { L, tell } = many(e, o), B3 = all(e, "button"), v = L.map((q) => has(o, q) ? 1 : 0), G = B3.map((b, k) => {
      const w = Math.ceil(b.getBoundingClientRect().width) || 90;
      b.style.width = w + "px";
      let q = v[k], flow = k, sp = 0;
      const paint = () => {
        const g = q * w / 2, p = Math.min(g, w / 2 - 12);
        bar(b.firstChild, w, 44, flow, g ? [w / 2 - g, 0, g * 2, 44, 0, w / 2 - p, 11, p * 2, 22, 1] : []);
      };
      paint();
      const go = motor((dt) => {
        const m = q !== v[k];
        q = toward(q, v[k], 4.5, dt);
        sp = m ? 7 : sp * Math.exp(-dt * 1.6);
        flow += sp * dt;
        return m || sp > 0.05;
      }, paint), set = (g) => {
        if (v[k] === g) return;
        v[k] = g;
        at(b, "aria-checked", !!g);
        go();
      };
      b.onclick = () => {
        set(v[k] ? 0 : 1);
        tell(v);
      };
      return set;
    });
    return (a) => L.forEach((q, k) => G[k]((a || []).includes(q.value) ? 1 : 0));
  }
};
var one = (e, o, B3, put2) => {
  const L = opts(o), h = keep(e), p = radios(B3, idx(L, o.value), (k, tell) => {
    h(L[k]?.value);
    put2(k);
    if (tell) o.onChange?.(L[k].value);
  });
  return (v) => p(idx(L, v));
};
var rad = (o, inner, c = "") => opts(o).map((q, k) => `<button type="button" role="radio" aria-checked="${q.value === o.value}"${c ? ` class="${c}"` : ""}>${inner(q, k)}</button>`).join("") + hid(o, o.value);
var ChoiceBar = {
  value: "value",
  first: 1,
  cls: () => "n-bar n-choice",
  attrs: (o) => group(o, "radiogroup"),
  html: (o) => cvh + rad(o, (q) => `<span>${x(q.label)}</span>`),
  boot(e, o) {
    const B3 = all(e, "button"), N = B3.length;
    let to = Math.max(0, idx(opts(o), o.value)), q = to, v = 0, flow = 0, sp = 0, pw = [], w = 0;
    const paint = () => {
      const c = w / N, a = pw[Math.floor(q)] || 0, b = pw[Math.ceil(q)] || 0, p = a + (b - a) * (q % 1), m = (q + 0.5) * c;
      bar(e.firstChild, w, 48, flow, shown ? [q * c, 0, c, 48, 0, m - p, 13, p * 2, 22, 1] : []);
    };
    let shown = idx(opts(o), o.value) >= 0;
    wide(e, (A) => {
      w = A.w;
      pw = B3.map((b) => b.firstChild.offsetWidth / 2 + 11);
      paint();
    });
    const go = motor((dt) => {
      v += ((to - q) * 190 - v * 25) * dt;
      q += v * dt;
      sp = Math.max(sp * Math.exp(-dt * 1.6), Math.min(9, Math.abs(v) * 1.8));
      flow += sp * dt;
      if (Math.abs(to - q) < 1e-3 && Math.abs(v) < 0.01) {
        q = to;
        v = 0;
      }
      return q !== to || sp > 0.05;
    }, paint);
    return one(e, o, B3, (k) => {
      if (k >= 0) {
        to = k;
        if (!shown) {
          shown = true;
          q = k;
        }
        go();
      }
    });
  }
};
var looks = { list: "n-list", ripple: "n-bar n-col", letters: "n-let" };
var Radio = {
  value: "value",
  cls: (o) => looks[o.look] || "n-list",
  attrs: (o) => group(o, "radiogroup"),
  html: (o) => o.look === "ripple" ? cvh + rad(o, (q) => `<span>${x(q.label)}</span>`) : o.look === "letters" ? rad(o, (q, k) => `${cvh}<b>${String.fromCharCode(65 + k)}</b><span>${x(q.label)}</span>`) : rad(o, (q) => `<i>${cvh}</i><span>${x(q.label)}</span>`, "n-set n-check"),
  boot(e, o) {
    const B3 = all(e, "button"), i0 = idx(opts(o), o.value);
    if (o.look === "ripple") {
      let to = Math.max(0, i0) * 48, y = to, v = 0, flow = 0, sp = 0, W1 = [], w = 0, shown = i0 >= 0;
      const N = B3.length, paint = () => bar(e.firstChild, w, N * 48, flow, shown ? [0, y, w, 48, 0, 12, y + 12, 16 + W1[clamp(Math.round(y / 48), 0, N - 1)], 24, 1] : []);
      wide(e, (A) => {
        w = A.w;
        W1 = B3.map((b) => b.firstChild.offsetWidth);
        paint();
      });
      const go = motor((dt) => {
        v += ((to - y) * 190 - v * 25) * dt;
        y += v * dt;
        sp = Math.max(sp * Math.exp(-dt * 1.6), Math.min(9, Math.abs(v) / 40));
        flow += sp * dt;
        if (Math.abs(to - y) < 0.1 && Math.abs(v) < 1) {
          y = to;
          v = 0;
        }
        return y !== to || sp > 0.05;
      }, paint);
      return one(e, o, B3, (k) => {
        if (k >= 0) {
          to = k * 48;
          if (!shown) {
            shown = true;
            y = to;
          }
          go();
        }
      });
    }
    if (o.look === "letters") {
      const G = B3.map((b, k) => {
        let v = k === i0 ? 1 : 0, q = v, flow = 0, sp = 0, PW = 0, w = 0;
        const paint = () => w && drawR(b.firstChild, w, 48, [flow, q, PW]);
        wide(b, (A) => {
          w = A.w;
          PW = 76 + b.lastChild.offsetWidth;
          paint();
        });
        const go = motor((dt) => {
          const m = q !== v;
          q = toward(q, v, v ? 2.4 : 4.5, dt);
          sp = m ? 8 : sp * Math.exp(-dt * 1.8);
          flow += sp * dt;
          return m || sp > 0.05;
        }, paint);
        return (g) => {
          v = g;
          go();
        };
      });
      return one(e, o, B3, (k) => G.forEach((g, j) => g(j === k ? 1 : 0)));
    }
    const P2 = B3.map((b, k) => {
      const p = Box(b.querySelector("i"), "small", 1);
      b.onpointerenter = p.again;
      if (k === i0) p(1, null, true);
      return p;
    });
    let was = i0;
    return one(e, o, B3, (k) => {
      if (k === was) return;
      if (was >= 0) P2[was](0);
      if (k >= 0) P2[k](1);
      was = k;
    });
  }
};
var Menu = {
  value: "value",
  cls: () => "n-menu",
  attrs: () => ({}),
  html: (o) => {
    const L = opts(o), q = L.find((z) => z.value === o.value);
    return `<span class="n-label" id="${o.id}l">${x(o.label)}</span><div class="n-mb"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${o.id}" aria-labelledby="${o.id}l ${o.id}v"${o.disabled ? " disabled" : ""}><span id="${o.id}v">${x(q ? q.label : o.placeholder || "Choose")}</span><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 4L7 10L13 4"/></svg></button><div class="n-ml" role="listbox" id="${o.id}" aria-labelledby="${o.id}l" style="height:${L.length * 48}px">${cvh}${L.map((z, n) => `<div role="option" id="${o.id}-${n}" aria-selected="${z.value === o.value}"><span>${x(z.label)}</span></div>`).join("")}</div></div>${hid(o, o.value)}`;
  },
  boot(e, o) {
    const X02 = opts(o), b = e.querySelector("button"), l = e.querySelector(".n-ml"), O = all(l, "[role=option]"), h = keep(e), N = O.length, rh = 48;
    let open = false, sel = idx(X02, o.value), act = Math.max(0, sel);
    let v1 = 0, q = 0, to = 0, y = 0, v = 0, flow = 0, sp = 0, W1 = [], w = 0;
    const draw = () => {
      l.style.clipPath = `inset(0 0 ${(1 - ease(q)) * 100}% 0)`;
      l.style.visibility = q > 0 ? "visible" : "hidden";
      O.forEach((z, n) => z.style.color = Math.abs(y - n * rh) < 11 ? "#fff" : "");
      if (q > 0) {
        const n = clamp(Math.round(y / rh), 0, N - 1), a = Math.max(n * rh + 12, y), b2 = Math.min(n * rh + rh - 12, y + rh);
        bar(l.firstChild, w, N * rh, flow, [0, y, w, rh, 0, 12, a, 16 + W1[n], b2 - a, 1]);
      }
    };
    wide(l, (A) => {
      w = A.w;
      W1 = O.map((z) => z.firstChild.offsetWidth || 60);
      draw();
    });
    const go = motor((dt) => {
      q = toward(q, v1, v1 ? 5 : 7, dt);
      v += ((to - y) * 260 - v * 30) * dt;
      y += v * dt;
      sp = Math.max(sp * Math.exp(-dt * 1.8), Math.min(9, Math.abs(v) / 40), q !== v1 ? 5 : 0);
      flow += sp * dt;
      if (Math.abs(to - y) < 0.1 && Math.abs(v) < 1) {
        y = to;
        v = 0;
      }
      return q !== v1 || y !== to || sp > 0.05;
    }, draw);
    const show = () => {
      b.firstChild.textContent = sel < 0 ? o.placeholder || "Choose" : X02[sel].label;
      at(b, "aria-expanded", open);
      e.classList.toggle("n-open", open);
      O.forEach((z, n) => at(z, "aria-selected", n === sel));
      open ? at(b, "aria-activedescendant", O[act].id) : b.removeAttribute("aria-activedescendant");
      if (open && !v1 && q === 0) {
        y = act * rh;
        v = 0;
      }
      v1 = open ? 1 : 0;
      to = act * rh;
      go();
    };
    const turn = (z, n = Math.max(0, sel)) => {
      open = z;
      act = n;
      show();
    }, take = (n) => {
      const ch = n !== sel;
      sel = n;
      h(X02[n].value);
      turn(false);
      if (ch) o.onChange?.(X02[n].value);
    };
    b.onclick = () => open ? take(act) : turn(true);
    b.onblur = () => open && turn(false);
    b.onkeydown = (k) => {
      const s = { ArrowDown: 1, ArrowUp: -1 }[k.key];
      if (s) {
        k.preventDefault();
        open ? turn(true, (act + s + N) % N) : turn(true);
      } else if (open && k.key === "Escape") {
        k.preventDefault();
        k.stopPropagation();
        turn(false);
      } else if (open && (k.key === "Home" || k.key === "End")) {
        k.preventDefault();
        turn(true, k.key === "Home" ? 0 : N - 1);
      }
    };
    l.onpointerdown = (k) => k.preventDefault();
    O.forEach((z, n) => {
      z.onpointermove = () => {
        if (open && act !== n) turn(true, n);
      };
      z.onclick = () => take(n);
    });
    return (z) => {
      sel = idx(X02, z);
      h(z);
      show();
    };
  }
};
var mail = (v) => /^\S+@\S+\.\S+$/.test(v) ? "" : "This needs an @ and an ending, like name@site.com.";
var Field = {
  value: "value",
  cls: () => "n-field",
  attrs: () => ({}),
  html: (o) => {
    const a = `id="${o.id}" ${o.name ? `name="${x(o.name)}" ` : ""}${o.required ? "required " : ""}${o.disabled ? "disabled " : ""}${o.autoComplete ? `autocomplete="${x(o.autoComplete)}" ` : ""}aria-describedby="${o.id}h" placeholder="${x(o.placeholder)}"`;
    return `<div class="n-fb${o.rows ? " n-long" : ""}"${o.rows ? ` style="height:${o.rows * 24 + 62}px"` : ""}>${cvh}<label for="${o.id}">${x(o.label)}</label>${o.rows ? `<textarea ${a}>
${x(o.value)}</textarea>` : `<input ${a} type="${x(o.type || "text")}" value="${x(o.value)}">`}<i>${cvh}</i></div><p id="${o.id}h" role="status">${x(o.hint)}</p>`;
  },
  boot(e, o) {
    const fb = e.firstChild, [cv] = all(fb, "canvas"), n = fb.querySelector("input,textarea"), l = fb.querySelector("label"), h = e.lastChild, put2 = Box(fb.querySelector("i"), "tick"), test = (v2) => o.validate ? o.validate(v2) || "" : o.type === "email" ? mail(v2) : null;
    let st = "", W1 = 0, A = {};
    const set = (s, why) => {
      if (s === st) return;
      st = s;
      e.dataset.st = s;
      at(n, "aria-invalid", s === "bad");
      h.textContent = s === "bad" ? why : o.hint || "";
      if (s) put2(1, s === "bad" ? "bang" : "tick");
      else put2(0);
    }, check = () => {
      const r = n.value ? test(n.value) : null;
      set(r === null ? "" : r ? "bad" : "ok", r);
    };
    let v = 0, q = 0, flow = 0.25, to = 0.25;
    const draw = () => A.w && drawT(cv, A.w, A.h, [flow, q, W1]);
    wide(fb, (a) => {
      A = a;
      W1 = l.offsetWidth;
      draw();
    });
    const go = motor((dt) => {
      q = toward(q, v, v ? 2.6 : 4, dt);
      flow += (to - flow) * (1 - Math.exp(-dt * 8));
      return q !== v || to - flow > 5e-3;
    }, draw);
    n.onfocus = () => {
      v = 1;
      to += 4;
      go();
    };
    n.onblur = () => {
      v = 0;
      go();
      if (!o.error) check();
    };
    n.oninput = () => {
      to += 1;
      go();
      if (st && !o.error && !(st === "bad" && test(n.value))) check();
      o.onChange?.(n.value);
    };
    if (o.error) set("bad", o.error);
    return (z) => {
      if (n.value !== String(z ?? "")) n.value = z ?? "";
    };
  }
};
var FileUpload = {
  value: "progress",
  cls: () => "n-up",
  attrs: () => ({}),
  html: (o) => `${cvh}<input type="file" id="${o.id}" ${o.name ? `name="${x(o.name)}" ` : ""}${o.accept ? `accept="${x(o.accept)}" ` : ""}${o.multiple ? "multiple " : ""}aria-label="${x(o.label || "Choose a file")}"><label for="${o.id}"><span aria-live="polite">${x(o.label || "Drop a file here, or click")}</span></label>`,
  boot(e, o) {
    const cv = e.firstChild, f = e.querySelector("input"), t = e.querySelector("span");
    let name = "", st = 0, p = 0, q = 0, hv = 0, h = 0, px = 0, py = 0, fl = 0.25, s = 0, real = o.progress;
    const say = () => {
      const w = st === 0 ? o.label || "Drop a file here, or click" : st === 1 ? real == null ? name : `${name}, ${Math.round(real)}%` : `${name} is ready`;
      if (t.textContent !== w) t.textContent = w;
    };
    let Q2 = { w: 0 };
    const draw = () => {
      if (!Q2.w) return;
      say();
      drawU(cv, Q2.w, Q2.h, [fl, p, ease(hv), px, py, 5, q]);
    }, go = motor((dt) => {
      const a = [p, q, hv], goal = st ? real == null ? 1 : clamp(real / 100) : 0;
      p = toward(p, goal, st ? 0.42 : 2.4, dt);
      if (st === 1 && p === 1) st = 2;
      q = toward(q, st === 2 ? 1 : 0, 3, dt);
      hv = toward(hv, h && !st ? 1 : 0, 4, dt);
      const k = a[0] !== p || a[1] !== q || a[2] !== hv;
      s = k || h && !st ? -3 : s * Math.exp(-dt * 2.4);
      fl += s * dt;
      return k || h && !st || Math.abs(s) > 0.05;
    }, draw);
    const take = (F2) => {
      if (!F2.length) return;
      const a = [...F2], n = a[0].name;
      name = a.length > 1 ? a.length + " files" : n.length > 22 ? n.slice(0, 19) + "…" : n;
      st = 1;
      p = 0;
      q = 0;
      h = 0;
      o.onFiles?.(a);
      go();
    };
    f.onchange = () => take(f.files);
    const m = (v) => {
      const r = e.getBoundingClientRect();
      px = v.clientX - r.left;
      py = v.clientY - r.top;
    };
    e.onpointermove = (v) => {
      m(v);
      if (v.pointerType !== "touch") {
        h = 1;
        go();
      }
    };
    e.onpointerleave = () => {
      h = 0;
      go();
    };
    f.onfocus = () => {
      if (f.matches(":focus-visible")) {
        h = 1;
        go();
      }
    };
    f.onblur = () => {
      h = 0;
      go();
    };
    e.ondragover = (v) => {
      v.preventDefault();
      h = 1;
      go();
    };
    e.ondragleave = () => {
      h = 0;
      go();
    };
    e.ondrop = (v) => {
      v.preventDefault();
      let F2 = [...v.dataTransfer.files];
      if (!o.multiple) F2 = F2.slice(0, 1);
      if (!F2.length) return;
      try {
        const d = new DataTransfer();
        F2.forEach((q2) => d.items.add(q2));
        f.files = d.files;
      } catch {
      }
      take(F2);
    };
    wide(e, (a) => {
      Q2 = a;
      draw();
    });
    return (v) => {
      real = v;
      if (v != null && st === 2 && v < 100) st = 1;
      go();
    };
  }
};
var MN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var DatePicker = {
  value: "value",
  cls: () => "n-date",
  attrs: (o) => group(o),
  html: (o) => `<div class="n-dh" role="tablist" aria-label="${x(o.label || "Date")}: what the strip changes">${["Day", "Month", "Year"].map((z, i) => `<button type="button" role="tab" aria-label="${z}" aria-selected="${!i}">&nbsp;</button>`).join("")}<span aria-live="polite"></span></div><div class="n-rl">${cvh}<div class="n-rr"></div><div class="n-rr"></div><div class="n-rr"></div></div>${hid(o, o.value || "")}`,
  boot(e, o) {
    const Y02 = o.from || 2e3, YN = (o.to || 2099) - Y02 + 1, EP = Date.UTC(Y02, 0, 1), DAYS = Math.round((Date.UTC(Y02 + YN, 0, 1) - EP) / 864e5), day = (i) => new Date(EP + i * 864e5), ix = (y2, m, d) => clamp(Math.round((Date.UTC(y2, m, Math.min(d, new Date(Date.UTC(y2, m + 1, 0)).getUTCDate())) - EP) / 864e5), 0, DAYS - 1);
    const read = (v) => {
      const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(v || "");
      if (m) return ix(+m[1], m[2] - 1, +m[3]);
      const d = /* @__PURE__ */ new Date();
      return ix(d.getFullYear(), d.getMonth(), d.getDate());
    }, iso = () => day(t).toISOString().slice(0, 10);
    const B3 = all(e, ".n-dh button"), oo = e.querySelector(".n-dh span"), rl = e.querySelector(".n-rl"), cv = rl.firstChild, rows = all(rl, ".n-rr"), h = keep(e), H = 112;
    let t = read(o.value), u = 0, want = day(t).getUTCDate(), Rl = null, fl = 0.25, w = 0;
    const U = [
      { n: DAYS, P: 78, W: 104, k: 0.8, at: () => t, item: (i) => {
        const d = day(i), f = d.getUTCDate();
        return `<i>${f === 1 ? MN[d.getUTCMonth()].slice(0, 3) : WD[d.getUTCDay()].slice(0, 2)}</i><u>${f}</u>`;
      }, put: (i) => {
        t = i;
        want = day(i).getUTCDate();
      } },
      { n: YN * 12, P: 164, W: 188, k: 0.12, at: () => (day(t).getUTCFullYear() - Y02) * 12 + day(t).getUTCMonth(), item: (i) => `<i>${i % 12 === 0 ? Y02 + i / 12 : String(i % 12 + 1).padStart(2, "0")}</i><u>${MN[i % 12]}</u>`, put: (i) => {
        t = ix(Y02 + Math.floor(i / 12), i % 12, want);
      } },
      { n: YN, P: 128, W: 148, k: 0.45, at: () => day(t).getUTCFullYear() - Y02, item: (i) => `<u>${Y02 + i}</u>`, put: (i) => {
        t = ix(Y02 + i, day(t).getUTCMonth(), want);
      } }
    ];
    const say = () => {
      const d = day(t);
      [d.getUTCDate(), MN[d.getUTCMonth()], d.getUTCFullYear()].forEach((z, i2) => {
        if (B3[i2].textContent !== String(z)) B3[i2].textContent = z;
      });
      oo.textContent = WD[d.getUTCDay()];
      const i = U[u].at();
      at(rows[u], "aria-valuetext", `${WD[d.getUTCDay()]} ${d.getUTCDate()} ${MN[d.getUTCMonth()]} ${d.getUTCFullYear()}`);
    };
    const y = { x: 0, v: 0 }, ww = { x: U[0].W, v: 0 }, lay = () => {
      if (!w || !Rl) return;
      drawW(cv, w, H, [fl + Rl.reduce((a, r) => a + r.m.fl, 0) + Rl[u].m.v[0] * 0.9 + y.x / 40, 2, w / 2 - 150, 56, 0.9, 1, w / 2 - ww.x / 2, 0, ww.x, H, 0]);
      rows.forEach((r, i) => {
        const d = i * H - y.x, a = 1 - Math.min(1, Math.abs(d) / H);
        r.style.transform = `translateY(${d}px)`;
        r.style.opacity = ease(a);
        r.style.visibility = a > 0 ? "visible" : "hidden";
      });
    };
    const go = motor((dt) => {
      const a = spring(y, u * H, 110, 21, dt), b = spring(ww, U[u].W, 110, 21, dt);
      return a || b;
    }, lay), sync = () => Rl.forEach((r, k) => {
      if (k !== u && r.cur !== U[k].at()) r.jump(U[k].at());
    });
    Rl = U.map((q, k) => {
      rows[k].style.setProperty("--z", q.k);
      return reel(rows[k], { n: q.n, P: q.P, at: q.at(), vis: 11, label: ["Day", "Month", "Year"][k], on: (i) => {
        if (q.at() !== i) q.put(i);
        say();
        sync();
        h(iso());
        o.onChange?.(iso());
      }, item: q.item, paint: (m) => {
        if (!Rl) return;
        lay();
        if (k === u) {
          const i = clamp(Math.round(m.v[0]), 0, q.n - 1);
          if (i !== q.at()) {
            q.put(i);
            say();
          }
        }
      } });
    });
    const mark = () => {
      B3.forEach((b, i) => {
        at(b, "aria-selected", i === u);
        b.tabIndex = i === u ? 0 : -1;
      });
      rows.forEach((r, i) => {
        r.tabIndex = i === u ? 0 : -1;
        r.style.pointerEvents = i === u ? "" : "none";
      });
    }, swap = (k) => {
      if (k === u) return;
      Rl[k].jump(U[k].at());
      u = k;
      mark();
      say();
      go();
    };
    B3.forEach((b, i) => {
      b.onclick = () => swap(i);
      b.onkeydown = (v) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[v.key];
        if (d) {
          v.preventDefault();
          const j = clamp(i + d, 0, 2);
          B3[j].focus();
          swap(j);
        }
      };
    });
    mark();
    say();
    wide(rl, (A) => {
      w = A.w;
      lay();
    });
    return (v) => {
      if (!v || v === iso()) return;
      t = read(v);
      want = day(t).getUTCDate();
      h(v);
      say();
      Rl[u].set(U[u].at(), 1);
      sync();
    };
  }
};
var num = (v, d) => v == null || v === "" || isNaN(v) ? d : +v;
var span = (o) => [num(o.min, 0), num(o.max, 100), num(o.step, 1)];
var TICKS = `<svg viewBox="0 0 100 11" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true"><path vector-effect="non-scaling-stroke" stroke-width="1.2" d="${Array.from({ length: 21 }, (_, k) => `M${k * 5} 0V${k % 5 ? 6 : 11}`).join("")}"/></svg>`;
var Fader = {
  value: "value",
  cls: () => "n-fader",
  attrs: () => ({}),
  html: (o) => {
    const [a, b, s] = span(o), v = num(o.value, a);
    return `<div class="n-ends"><label for="${o.id}">${x(o.label)}</label><output for="${o.id}">${x(v + (o.unit || ""))}</output></div><div class="n-rc">${cvh}${TICKS}<input id="${o.id}" type="range" min="${a}" max="${b}" step="${s}" value="${v}"${o.name ? ` name="${x(o.name)}"` : ""}${o.disabled ? " disabled" : ""}></div>`;
  },
  boot(e, o) {
    const [a, b] = span(o), c = e.querySelector(".n-rc"), n = c.querySelector("input"), out = e.querySelector("output"), f = () => b === a ? 0 : (n.value - a) / (b - a);
    let v = f(), fl = 0.25, sp = 0;
    let w = 0;
    const draw = () => {
      const cx2 = 14 + v * (w - 28);
      bar(c.firstChild, w, 44, fl, [0, 0, cx2, 44, 0, cx2 - 14, 0, 28, 44, 1, cx2 - 2, 0, 4, 44, 4]);
    };
    wide(c, (A) => {
      w = A.w;
      draw();
    });
    const say = () => {
      out.textContent = n.value + (o.unit || "");
      at(n, "aria-valuetext", out.textContent);
    }, go = motor((dt) => {
      const g = f(), p = v;
      v += (g - v) * (1 - Math.exp(-dt * 26));
      if (Math.abs(g - v) < 5e-4) v = g;
      sp = Math.max(sp * Math.exp(-dt * 1.8), Math.min(10, Math.abs(v - p) / dt * 5));
      fl += sp * dt;
      return v !== g || sp > 0.05;
    }, draw);
    say();
    n.oninput = () => {
      say();
      go();
      o.onChange?.(+n.value);
    };
    return (q) => {
      if (+n.value !== +q) {
        n.value = q;
        say();
        go();
      }
    };
  }
};
var steps = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 };
var FaderSet = {
  value: "value",
  cls: () => "n-fset",
  attrs: (o) => group(o),
  html: (o) => {
    const L = o.items || [], w = L.length * 92 - 6;
    return `<div class="n-vc" style="width:${w}px">${cvh}${L.map((q, k) => `<div class="n-vs" role="slider" tabindex="0" aria-label="${x(q)}" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${num(o.value?.[k], 50)}" style="left:${k * 92}px"></div>`).join("")}</div><div class="n-vl">${L.map((q, k) => `<div><span>${x(q)}</span><output>${num(o.value?.[k], 50)}</output></div>`).join("")}</div>`;
  },
  boot(e, o) {
    const N = o.items.length, c = e.firstChild, H = 172, w = N * 92 - 6, T = o.items.map((_, k) => clamp(num(o.value?.[k], 50) / 100)), v = [...T], O = all(e, "output"), E = all(c, ".n-vs");
    let fl = 0.25, sp = 0;
    const draw = () => {
      const a = [];
      v.forEach((q, k) => {
        const X = k * 92, cy = 12 + (1 - q) * (H - 24);
        a.push(X, 0, 86, H, 2, X, cy, 86, H - cy, 0, X, cy - 12, 86, 24, 1, X, cy - 2, 86, 4, 4);
      });
      const z = [fl, -1, w / 2, H / 2, 0.8, a.length / 5, ...a];
      drawW(c.firstChild, w, H, z);
    }, go = motor((dt) => {
      let m = 0;
      for (let k = 0; k < N; k++) {
        const p = v[k];
        v[k] += (T[k] - p) * (1 - Math.exp(-dt * 26));
        if (Math.abs(T[k] - v[k]) < 5e-4) v[k] = T[k];
        else m = 1;
        sp = Math.max(sp, Math.min(10, Math.abs(v[k] - p) / dt * 5));
      }
      sp *= Math.exp(-dt * 1.8);
      fl += sp * dt;
      return m || sp > 0.05;
    }, draw);
    const set = (k, q) => {
      q = clamp(Math.round(q * 100) / 100);
      if (q === T[k]) return 0;
      T[k] = q;
      at(E[k], "aria-valuenow", Math.round(q * 100));
      O[k].textContent = Math.round(q * 100);
      go();
      return 1;
    }, tell = () => o.onChange?.(T.map((q) => Math.round(q * 100)));
    E.forEach((n, k) => {
      let d = 0;
      const to = (q) => set(k, 1 - (q.clientY - c.getBoundingClientRect().top - 12) / (H - 24)) && tell();
      n.onpointerdown = (q) => {
        d = 1;
        n.setPointerCapture(q.pointerId);
        to(q);
      };
      n.onpointermove = (q) => d && to(q);
      n.onpointerup = n.onpointercancel = () => d = 0;
      n.onkeydown = (q) => {
        const s = q.key === "Home" ? -100 : q.key === "End" ? 100 : steps[q.key];
        if (s) {
          q.preventDefault();
          set(k, T[k] + s / 100) && tell();
        }
      };
    });
    draw();
    return (a) => (a || []).forEach((q, k) => k < N && set(k, q / 100));
  }
};
var Dial = {
  value: "value",
  cls: () => "n-dial",
  attrs: () => ({}),
  html: (o) => {
    const [a, b] = span(o), v = num(o.value, a);
    return `<div class="n-kc" role="slider" tabindex="0" aria-label="${x(o.label)}" aria-valuemin="${a}" aria-valuemax="${b}" aria-valuenow="${v}" aria-valuetext="${x(v + (o.unit || ""))}">${cvh}<b aria-hidden="true">${x(v + (o.unit || ""))}</b></div><div class="n-dl">${x(o.label)}</div>${hid(o, v)}`;
  },
  boot(e, o) {
    const [lo, hi, st] = span(o), c = e.firstChild, b = c.querySelector("b"), h = keep(e), pl = (String(st).split(".")[1] || "").length;
    let val = num(o.value, lo), to = (val - lo) / (hi - lo || 1), v = to, fl = 0.25, sp = 0, d = null;
    const draw = () => drawN(c.firstChild, 156, 156, [v, fl]);
    const go = motor((dt) => {
      const p = v;
      v += (to - v) * (1 - Math.exp(-dt * 22));
      if (Math.abs(to - v) < 5e-4) v = to;
      sp = Math.max(sp * Math.exp(-dt * 1.8), Math.min(10, Math.abs(v - p) / dt * 5));
      fl += sp * dt;
      return v !== to || sp > 0.05;
    }, draw), set = (q) => {
      q = +clamp(lo + Math.round((q - lo) / st) * st, lo, hi).toFixed(pl);
      if (q === val) return 0;
      val = q;
      to = (q - lo) / (hi - lo || 1);
      at(c, "aria-valuenow", q);
      at(c, "aria-valuetext", q + (o.unit || ""));
      b.textContent = q + (o.unit || "");
      h(q);
      go();
      return 1;
    }, user = (q) => set(q) && o.onChange?.(val);
    c.onpointerdown = (k) => {
      d = [k.clientY - k.clientX, val];
      c.setPointerCapture(k.pointerId);
    };
    c.onpointermove = (k) => {
      if (d) user(d[1] + (d[0] - (k.clientY - k.clientX)) / 200 * (hi - lo));
    };
    c.onpointerup = c.onpointercancel = () => d = null;
    c.onkeydown = (k) => {
      const s = steps[k.key];
      if (s || k.key === "Home" || k.key === "End") {
        k.preventDefault();
        user(k.key === "Home" ? lo : k.key === "End" ? hi : val + s * st);
      }
    };
    draw();
    return (q) => {
      set(num(q, lo));
    };
  }
};
var Message = {
  value: "open",
  cls: (o) => `n-msg${o.corner ? " n-corner" : ""}`,
  attrs: () => ({}),
  html: (o) => `${cvh}<div role="status"><b>${x(o.title)}</b><span>${x(o.text)}</span></div><button type="button" aria-label="Close">×</button>`,
  boot(e, o) {
    const tx = e.children[1], btn = e.lastChild, words = tx.innerHTML, keepFor = num(o.seconds, 6);
    let v = 0, q = 0, t = 99, age = 0, hold = 0, run2 = 0, box = [0, 0, 0, 0], A = {};
    const draw = () => {
      if (!A.w) return;
      if (q > 0) drawM(e.firstChild, A.w, A.h, [ease(q) * (A.w + 10), t, ...box]);
      tx.style.opacity = btn.style.opacity = clamp(q * 3 - 1.7);
      e.style.visibility = q > 0 ? "visible" : "hidden";
    };
    wide(e, (a) => {
      A = a;
      const k = [...tx.children].map((z) => {
        const r = document.createRange();
        r.selectNodeContents(z);
        return r.getBoundingClientRect();
      }), b = e.getBoundingClientRect();
      box = [66, Math.max(...k.map((r) => r.right)) - b.left + 10, k[0].top - b.top - 3, k[1].bottom - b.top + 3];
      draw();
    });
    const gone = () => {
      v = 0;
      run2 = 0;
      go();
      o.onClose?.();
    }, go = motor((dt) => {
      q = toward(q, v, v ? 1.5 : 2.4, dt);
      t += dt;
      if (v && !hold && run2) age += dt;
      if (run2 && age >= keepFor) {
        gone();
        return true;
      }
      return q !== v || t < 1.8;
    }, draw);
    let clock = 0;
    off(() => clearInterval(clock));
    const set = (z) => {
      if (!!z === !!v) return;
      v = z ? 1 : 0;
      clearInterval(clock);
      if (v) {
        tx.innerHTML = words;
        q = 0;
        t = 0;
        age = 0;
        run2 = still || !keepFor ? 0 : 1;
        if (run2) clock = setInterval(() => {
          if (t >= 1.8 && !hold) age += 0.1;
          if (age >= keepFor) {
            clearInterval(clock);
            if (v) gone();
          }
        }, 100);
      }
      go();
    };
    btn.onclick = () => gone();
    e.onpointerenter = () => hold = 1;
    e.onpointerleave = () => hold = 0;
    btn.onfocus = () => hold = 1;
    btn.onblur = () => hold = 0;
    draw();
    e.style.visibility = "hidden";
    if (o.open) set(1);
    return set;
  }
};
var Dialog = {
  value: "open",
  tag: () => "dialog",
  cls: () => "n-dialog",
  attrs: (o) => ({ "aria-labelledby": o.id }),
  html: (o) => `${cvh}<div class="n-dc"><h2 id="${o.id}">${x(o.title)}</h2><p>${x(o.text)}</p><div class="n-db">${o.hold === false ? "" : `<button type="button" class="n n-press n-hold n-set-a n-room-K1">${face({ label: o.action })}</button>`}${o.hold === false ? `<button type="button" class="n n-press n-set-a n-room-R5">${face({ label: o.action })}</button>` : ""}<button type="button" class="n n-press n-set-c n-room-R5">${face({ label: o.cancel || "Keep it" })}</button></div></div>`,
  boot(e, o) {
    const cv = e.firstChild, dc = e.lastChild, [a, b] = all(e, "button");
    let v = 0, q = 0, t = 0, ready2 = 0;
    const s = S;
    let Q2 = { w: 0 };
    const draw = () => {
      const { w, h } = Q2;
      if (!w) return;
      drawD(cv, w, h, [ease(q) * (Math.hypot(w, h) + 110), q, 0.25 + 5 * (1 - Math.exp(-t * 1.5))]);
      dc.style.opacity = clamp(q * 4 - 2.8);
      e.style.setProperty("--s", q);
    }, go = motor((dt) => {
      q = toward(q, v, v ? 1.5 : 2.6, dt);
      t += dt;
      if (!v && q === 0) {
        if (e.open) e.close();
        return false;
      }
      return q !== v || v && t < 4;
    }, draw), shut = () => {
      if (!v) return;
      v = 0;
      go();
      o.onClose?.();
    };
    const prep = () => {
      if (ready2) return;
      ready2 = 1;
      within(s, () => {
        press(a, o.hold === false ? "R5" : "K1", "a", { label: o.done || "Done", f: () => {
          o.onAction?.();
          later(shut, 1100);
        } });
        press(b, "R5", "c");
        if (o.hold === false) on(a, "click", () => {
          o.onAction?.();
          later(shut, still ? 0 : 260);
        });
        on(b, "click", () => later(shut, still ? 0 : 260));
      });
    };
    const size = () => {
      Q2 = { w: e.offsetWidth, h: e.offsetHeight };
      draw();
    };
    const open = () => {
      if (v) return;
      v = 1;
      if (!e.open) e.showModal();
      prep();
      q = 0;
      t = 0;
      size();
      b.focus();
      go();
    };
    on(e, "cancel", (k) => {
      k.preventDefault();
      shut();
    });
    on(e, "click", (k) => {
      if (k.target === e) {
        const r = e.getBoundingClientRect();
        if (k.clientX < r.left || k.clientX > r.right || k.clientY < r.top || k.clientY > r.bottom) shut();
      }
    });
    seen(e, size);
    off(() => {
      if (e.open) e.close();
    });
    if (o.open) open();
    return (z) => {
      if (z) open();
      else if (v) {
        v = 0;
        go();
      }
    };
  }
};
var Z = [24, 16, 12, 8, 6, 4, 2, 0, 0, 0, 0, 0, 2, 4, 6, 8, 12, 16];
var Loader = {
  cls: (o) => `n-loader n-l-${o.look || "curve"}`,
  attrs: (o) => ({ role: "img", "aria-label": o.label || "Loading" }),
  html: (o) => o.look === "ripple" || o.look === "focus" ? cvh : `<svg width="${num(o.size, 32)}" height="${num(o.size, 32)}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="5" aria-hidden="true"><path pathLength="1" d="M2 38C25 38 23 10 46 10"/></svg>`,
  boot(e, o) {
    if (o.look === "ripple") loop(e, (t) => drawP(e.firstChild, 96, 96, [3, t]));
    if (o.look === "focus") {
      let was = -1;
      loop(e, (t) => {
        const z = still ? 0 : Z[Math.floor(t * 9) % Z.length];
        if (z !== was) drawP(e.firstChild, 96, 96, [4, was = z]);
      });
    }
  }
};
var Progress = {
  value: "value",
  cls: (o) => `n-prog n-p-${o.look || "window"}`,
  attrs: () => ({}),
  html: (o) => {
    const v = Math.round(clamp(num(o.value, 0), 0, 100));
    return `<div class="n-ends"><span>${x(o.label)}</span><output>${v}%</output></div><div class="n-pc" role="progressbar" aria-label="${x(o.label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}">${cvh}</div>`;
  },
  boot(e, o) {
    const c = e.lastChild, cv = c.firstChild, out = e.querySelector("output"), k = o.look || "window", sq = k === "lines";
    let to = clamp(num(o.value, 0) / 100), v = to, fl = 0, last = 0, was = -1, w = 0;
    const paint = () => {
      if (!w) return;
      if (sq) drawP(cv, 132, 132, [2, v]);
      else if (k === "gauge") drawP(cv, w, 28, [1, v]);
      else bar(cv, w, 44, fl, v >= 1 ? [0, 0, w, 44, 0] : [0, 0, v * w, 44, 0, v * w - 4, 0, 4, 44, 1]);
    };
    wide(c, (A) => {
      w = A.w;
      paint();
    });
    const step = (t) => {
      const dt = clamp(t - last, 0, 0.05), p = v;
      last = t;
      v += (to - v) * (1 - Math.exp(-dt * 7));
      if (Math.abs(to - v) < 1e-3) v = to;
      fl += dt * (1 + Math.min(9, Math.abs(v - p) / (dt || 1) * 30));
      if (v !== was || k === "window" && v < 1 && v > 0) {
        was = v;
        paint();
      }
    };
    loop(c, step);
    return (q) => {
      to = clamp(num(q, 0) / 100);
      const n = Math.round(to * 100);
      out.textContent = n + "%";
      at(c, "aria-valuenow", n);
      if (still) {
        v = to;
        paint();
      }
    };
  }
};
var Status = {
  value: "value",
  tag: () => "button",
  cls: () => "n-status",
  attrs: (o) => ({ type: "button", "data-s": String(num(o.value, 0)), ...o.onChange && !o.disabled ? {} : { disabled: "" } }),
  html: (o) => `${cvh}<u>${x(names(o)[num(o.value, 0)])}</u>${hid(o, num(o.value, 0))}`,
  boot(e, o) {
    const cv = e.firstChild, u = e.children[1], h = keep(e), N = names(o);
    let w = 0, n = num(o.value, 0);
    const draw = (m2) => {
      if (w) drawW(cv, w, 36, [m2.fl, 1, 20, 18, 0.5, 2, 0, 0, w * clamp(m2.v[0], 0, 1), 36, 0, 0, 0, w * clamp(m2.v[0] - 1, 0, 1), 36, 1]);
    }, m = glide([n], draw, 6), say = () => {
      u.textContent = N[n];
      e.dataset.s = n;
      h(n);
      if (!e.disabled) at(e, "aria-label", `${o.label ? o.label + ": " : ""}${N[n]}. Click to change`);
    }, set = (q) => {
      n = clamp(num(q, 0), 0, 2);
      say();
      m.to(n);
    };
    e.onclick = () => {
      set((n + 1) % 3);
      o.onChange?.(n);
    };
    e.onpointerenter = () => {
      if (n === 1) {
        m.hold = 1;
        m.go();
      }
    };
    e.onpointerleave = () => {
      m.hold = 0;
    };
    say();
    wide(e, (A) => {
      w = A.w;
      draw(m);
    });
    return set;
  }
};
var names = (o) => o.names || ["Not started", "In progress", "Finished"];
var Tags = {
  cls: () => "n-tg",
  attrs: (o) => group(o),
  html: (o) => opts(o).map((q) => `<button type="button" aria-label="Remove ${x(q.label)}">${cvh}<u>${x(q.label)}</u><i>×</i></button>`).join(""),
  boot(e, o) {
    opts(o).forEach((z, j) => {
      const b = e.children[j], cv = b.firstChild, w = Math.ceil(b.getBoundingClientRect().width);
      let h = 0, g = 0, q = 0, s = 0, fl = 0.25, hv = 0, out = 0;
      const draw = () => {
        const a = Math.max(ease(h) * 34, ease(q) * w);
        if (w) drawW(cv, w, 40, [fl, 1, w - 18, 20, 0.3, 1, w - a, 0, a, 40, 0]);
        b.dataset.s = q > 0.4 ? 2 : h > 0.5 ? 1 : 0;
        if (g > 0) {
          b.style.width = w * (1 - ease(g)) + "px";
          b.style.marginRight = -8 * ease(g) + "px";
        }
      };
      const go = motor((dt) => {
        const k0 = h + q + g;
        h = toward(h, hv, 6, dt);
        q = toward(q, out, 3, dt);
        if (q === 1) g = toward(g, 1, 4, dt);
        const k = k0 !== h + q + g;
        s = k ? 8 : s * Math.exp(-dt * 3);
        fl += s * dt;
        if (g === 1) {
          b.style.display = "none";
          if (out === 1) {
            out = 2;
            q = 1;
            o.onRemove?.(z.value);
          }
          return 0;
        }
        return k || s > 0.05;
      }, draw);
      const hov = (v) => () => {
        hv = v;
        go();
      };
      b.onpointerenter = (v) => {
        if (v.pointerType !== "touch") hov(1)();
      };
      b.onpointerleave = hov(0);
      b.onfocus = () => b.matches(":focus-visible") && hov(1)();
      b.onblur = hov(0);
      b.onclick = () => {
        if (out) return;
        out = 1;
        go();
      };
      draw();
    });
  }
};
var TipButton = {
  tag: () => "span",
  cls: () => "n-tip",
  attrs: () => ({}),
  html: (o) => `<b aria-hidden="true">${x(o.label)}</b><b aria-hidden="true">${x(o.tip)}</b><button type="button" aria-describedby="${o.id}"${o.disabled ? " disabled" : ""}>${cvh}<span id="${o.id}" role="tooltip">${x(o.tip)}</span><u>${x(o.label)}</u></button>`,
  boot(e, o) {
    let w = 0;
    const b = e.lastChild, cv = b.firstChild, sp = b.querySelector("span"), draw = (m2) => {
      const u = m2.v[0];
      if (!w) return;
      b.style.height = 44 + u * 48 + "px";
      drawW(cv, w, 92, [m2.fl, 2, w / 2, 48, 0.5, 1, 0, 40, w, 12 * u, 0]);
      sp.style.visibility = u > 0.7 ? "visible" : "hidden";
    }, m = glide([0], draw, 12), f = (k) => () => m.to(k);
    b.onpointerenter = (v) => {
      if (v.pointerType !== "touch") m.to(1);
    };
    b.onpointerleave = (v) => {
      if (v.pointerType !== "touch") m.to(0);
    };
    b.onfocus = f(1);
    b.onblur = f(0);
    b.onkeydown = (v) => {
      if (v.key === "Escape") m.to(0);
    };
    b.onclick = () => o.onClick?.();
    wide(e, (A) => {
      w = A.w;
      draw(m);
    });
  }
};
var SiteNav = {
  value: "current",
  tag: () => "nav",
  cls: () => "n-nav",
  attrs: (o) => ({ "aria-label": o.label || "Main" }),
  html: (o) => `${cvh}<a href="${href(o.home || "/")}" class="n-lg" aria-label="${x(o.name || "Nihilum")}, home"><i></i><b>${x(o.name || "Nihilum")}</b></a><div class="n-lk">${(o.links || []).slice(0, 4).map((l) => link(l)).join("")}</div>`,
  boot(e, o) {
    const isLight = () => e.classList.contains("n-light") ? 1 : 0, cv = e.firstChild, HOME = 4, A = all(e, ".n-lk a"), N = A.length, lg = e.querySelector(".n-lg"), word = lg.lastChild;
    A[HOME] = lg;
    const n0 = () => ({ x: 0, v: 0 }), red = n0(), grey = n0(), sw = n0(), hf = [0, 0, 0, 0], sf = [0, 0, 0, 0], find = (u) => {
      const k = A.findIndex((a) => a && a.getAttribute("href") === u);
      return k < 0 ? HOME : k;
    };
    let cur = find(o.current), hov = -1, ring = 0, amp = 0, lit = 0, waves = [], more = 0, light = isLight(), B3, w0 = 0, H, x0, y0, g, far, rest2, mid;
    const m = () => {
      const r = e.getBoundingClientRect();
      if (!r.width || Math.abs(r.width - w0) < 1 && Math.abs(r.height - H) < 1) return;
      w0 = r.width;
      H = r.height;
      const q = (z) => {
        const b = z.getBoundingClientRect();
        return { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height };
      }, s = q(lg.firstChild), t = q(word);
      B3 = A.slice(0, N).map(q);
      g = [s.x + s.w / 2, s.y + s.h / 2];
      const low = N && B3[0].y > s.y + 30;
      x0 = low ? 0 : t.x + t.w + 16;
      y0 = low ? B3[0].y : 0;
      far = B3.map((b) => dm(b.x + b.w - g[0], b.y + b.h / 2 - g[1], 0.3) + (low ? 6 : 0));
      mid = B3.map((b) => dm(b.x + b.w / 2 - g[0], b.y + b.h / 2 - g[1], 0.3));
      rest2 = low ? -9 : dm(x0 - g[0], 0, 0.3) - 14;
      red.x = cur === HOME ? rest2 : far[cur];
      grey.x = rest2;
      sw.x = cur === HOME ? rest2 : mid[cur];
      amp = cur === HOME ? 0 : 1;
      if (cur !== HOME) sf[cur] = 1;
      draw();
    };
    const draw = () => {
      const gap = w0 < 560 ? 1 : 8; // small menus have less room around their words
      const P2 = B3.flatMap((b) => [b.x + 24 + gap, b.y + b.h / 2 + 9, b.w - 2 * gap, 30]);
      while (P2.length < 16) P2.push(0);
      drawNav(cv, w0 + 48, H + 48, [5, g[0] + 24, g[1] + 24, x0 + 24, y0 + 24, red.x, grey.x, sw.x, amp, 0, 0, 0, 0, light, ring, lit, ...P2, ...hf, ...sf, ...waves.flatMap((t) => [380 * (1 - (1 - t) ** 2), Math.min(1, t * 12) * (1 - t) ** 1.5 * 1.3])]);
      for (let k = 0; k < N; k++) A[k].style.color = sf[k] > 0.5 ? (light > 0.5 ? "#fff" : "#0B0A0B") : "";
    };
    const go = motor((dt) => {
      let k = 0;
      const to = cur === HOME ? rest2 : far[cur], h = hov >= 0 && hov < 4 ? far[hov] : hov === HOME ? rest2 + 42 : rest2;
      /* every wave runs to its end; fast clicks follow one behind the other */
      waves = waves.map((t) => t + dt / 1.5).filter((t) => t < 1);
      if (more && !(waves.at(-1) < 0.2)) {
        waves.push(0.01);
        more = 0;
      }
      if (waves.length) k = 1;
      k |= spring(red, to, cur === HOME ? 70 : 90, cur === HOME ? 17 : 19, dt);
      k |= spring(grey, Math.max(h, rest2), 130, 23, dt);
      k |= spring(sw, cur === HOME ? rest2 : mid[cur], 60, 15.5, dt);
      const a = cur === HOME ? 0 : 1;
      if (amp !== a) k = 1;
      amp = toward(amp, a, 3, dt);
      for (let i = 0; i < N; i++) {
        const a2 = hov === i ? 1 : 0, b = cur === i && red.x > far[i] - B3[i].w * 0.8 ? 1 : 0;
        if (hf[i] !== a2 || sf[i] !== b) k = 1;
        hf[i] = toward(hf[i], a2, 7, dt);
        sf[i] = toward(sf[i], b, 8, dt);
      }
      if (ring > 0) {
        ring += dt * 1.7;
        if (ring >= 1) ring = 0;
        k = 1;
      }
      const g2 = isLight();
      if (light !== g2) k = 1;
      light = toward(light, g2, 3, dt);
      const l = hov === HOME ? 1 : 0;
      if (lit !== l) k = 1;
      lit = toward(lit, l, 7, dt);
      return k;
    }, () => B3 && draw()), run2 = () => B3 && go();
    const point = (n) => {
      hov = n;
      run2();
    }, mark = () => A.forEach((a, k) => k === cur ? at(a, "aria-current", "page") : a.removeAttribute("aria-current")), pick = (n) => {
      cur = n;
      if (still) ;
      else if (n === HOME) more = 1;
      else if (!ring) ring = 0.01;
      mark();
      run2();
    };
    A.forEach((a, n) => {
      const f = go2(a, o);
      a.onclick = (v) => {
        const plain = !(v.metaKey || v.ctrlKey || v.shiftKey || v.altKey);
        f(v);
        if (plain) pick(n);
      };
      a.onpointerenter = (v) => v.pointerType !== "touch" && point(n);
      a.onpointerleave = () => point(-1);
      a.onfocus = () => a.matches(":focus-visible") && point(n);
      a.onblur = () => point(-1);
    });
    mark();
    const tint = new MutationObserver(() => light !== isLight() && run2());
    tint.observe(e, { attributes: true, attributeFilter: ["class"] });
    off(() => tint.disconnect());
    seen(e, m);
    return (u) => {
      const n = find(u);
      if (n !== cur) pick(n);
    };
  }
};
var Steps = {
  value: "value",
  cls: (o) => `n-steps n-${o.look === "logo" ? "j3" : "j1"}`,
  attrs: (o) => group({ label: o.label || "Steps" }),
  html: (o) => {
    const L = o.items || [], n = num(o.value, 0);
    return (o.look === "logo" ? `<div class="n-jr">${cvh}<div aria-live="polite"><b>${x(L[n])}</b><span>Step ${n + 1} of ${L.length}</span></div></div>` : `<div class="n-jb" style="grid-template-columns:repeat(${L.length},1fr)">${cvh}${L.map((q, i) => `<span data-s="${i === n ? 2 : i < n ? 1 : 0}"${i === n ? ' aria-current="step"' : ""}>${x(q)}</span>`).join("")}</div>`) + (o.buttons === false ? "" : `<div class="n-jn"><button type="button">Back</button><button type="button">Next</button></div>`);
  },
  boot(e, o) {
    const IT = o.items || [], N = IT.length, cv = e.querySelector("canvas"), bx = cv.parentNode, big = o.look === "logo", L = big ? [] : all(bx, "span"), [bk, nx] = all(e, ".n-jn button");
    let n = clamp(num(o.value, 0), 0, N - 1);
    let w = 0;
    const draw = (m2) => {
      const u = m2.v[0];
      if (!w) return;
      if (big) drawC(cv, 132, 132, [m2.fl, 0, Math.max(0, u * 60 / Math.max(1, N - 1)), 66, 66, 0.55, 2, 1, 9]);
      else drawW(cv, w, 56, [m2.fl, 1, w * 0.1, 28, 0.5, 1, 0, 0, w * (u + 1) / N, 56, 0]);
    }, m = glide([n], draw, 5);
    const set = (k) => {
      n = clamp(num(k, 0), 0, N - 1);
      if (bk) {
        bk.disabled = n === 0;
        nx.disabled = n === N - 1;
      }
      L.forEach((q, i) => {
        q.dataset.s = i === n ? 2 : i < n ? 1 : 0;
        i === n ? at(q, "aria-current", "step") : q.removeAttribute("aria-current");
      });
      if (big) {
        bx.querySelector("b").textContent = IT[n];
        bx.querySelector("span").textContent = `Step ${n + 1} of ${N}`;
      }
      m.to(n);
    }, user = (k) => {
      set(k);
      o.onChange?.(n);
    };
    if (bk) {
      bk.onclick = () => user(n - 1);
      nx.onclick = () => user(n + 1);
    }
    set(n);
    wide(bx, (A) => {
      w = A.w;
      draw(m);
    });
    return set;
  }
};
var Pages = {
  value: "value",
  tag: () => "nav",
  cls: () => "n-pages",
  attrs: (o) => ({ "aria-label": o.label || "Pages" }),
  html: (o) => {
    const d = "0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9";
    return `<div><b role="status" aria-label="Page ${num(o.value, 1)} of ${o.total}"><s><i>${d}</i></s><s><i>${d}</i></s><small>/${o.total}</small></b><button type="button" aria-label="Previous page">←</button><button type="button" aria-label="Next page">→</button></div>${cvh}`;
  },
  boot(e, o) {
    const N = Math.max(1, num(o.total, 1)), b = e.querySelector("b"), cv = e.lastChild, ro = all(e, "s i"), [p, q] = all(e, "button"), D2 = [0, 0];
    let n = clamp(num(o.value, 1), 1, N) - 1, X = n, fl = 0.25, s = 0;
    D2[0] = (n + 1) / 10 | 0;
    D2[1] = (n + 1) % 10;
    let w = 0;
    const draw = () => {
      if (!w) return;
      const c = w / N;
      ro.forEach((y, i) => y.style.transform = `translateY(${-D2[i] * 56}px)`);
      drawL(cv, w, 40, [fl, (X + 0.5) * c, Math.max(18, c * 0.9) + Math.abs(X - n) * c * 0.5]);
    }, go = motor((dt) => {
      const f = (a, t, k2) => Math.abs(t - a) < 4e-3 ? t : a + (t - a) * (1 - Math.exp(-dt * k2)), was = [X, ...D2].join(), v = n + 1;
      X = f(X, n, 7);
      D2[0] = f(D2[0], v / 10 | 0, 9);
      D2[1] = f(D2[1], v % 10, 9);
      const k = was !== [X, ...D2].join();
      s = k ? Math.min(5, s + dt * 20) : s * Math.exp(-dt * 2.6);
      fl += s * dt;
      return k || s > 0.05;
    }, draw);
    const set = (k) => {
      n = clamp(num(k, 1), 1, N) - 1;
      at(b, "aria-label", `Page ${n + 1} of ${N}`);
      p.disabled = n === 0;
      q.disabled = n === N - 1;
      go();
    }, user = (k) => {
      const was = n;
      set(k);
      if (n !== was) o.onChange?.(n + 1);
    };
    p.onclick = () => user(n);
    q.onclick = () => user(n + 2);
    cv.onclick = (v) => user(Math.floor(v.offsetX / cv.offsetWidth * N) + 1);
    set(n + 1);
    wide(e, (A) => {
      w = A.w;
      draw();
    });
    return set;
  }
};
var Accordion = {
  cls: () => "n-acc",
  attrs: () => ({}),
  html: (o) => (o.items || []).map((q, n) => `<div><h3><button type="button" aria-expanded="false" aria-controls="${o.id}-${n}" id="${o.id}-${n}b">${cvh}<span>${x(q.title)}</span></button></h3><div class="n-ap" id="${o.id}-${n}" role="region" aria-labelledby="${o.id}-${n}b"><div><p>${x(q.text)}</p></div></div></div>`).join(""),
  boot(e, o) {
    all(e, "button").forEach((b, n) => {
      const cv = b.firstChild, sp = b.lastChild, pn = b.parentNode.nextSibling;
      let v = (o.open || []).includes(n) ? 1 : 0, qq = v, fl = 0.25, s = 0, hv = 0;
      at(b, "aria-expanded", !!v);
      let A = { w: 0 }, sw = 0, sh = 0, ph = 0, pu = -1;
      const draw = () => {
        const { w, h } = A;
        if (!w) return;
        drawQ(cv, w, h, [1, qq, fl, sw, hv, h / 2, sh / 2 + 4]);
        sp.style.color = qq > 0.45 ? "#fff" : "";
        const u = ease(qq);
        if (u !== pu) {
          if (pu <= 0 || pu === 1) ph = pn.firstChild.offsetHeight;
          pu = u;
          pn.style.height = u === 1 ? "auto" : ph * u + "px";
          pn.style.visibility = u ? "visible" : "hidden";
        }
      }, go = motor((dt) => {
        const k = qq !== v;
        qq = toward(qq, v, v ? 2.6 : 3.4, dt);
        s = k ? v ? 9 : -9 : s * Math.exp(-dt * 3);
        fl += s * dt;
        return k || Math.abs(s) > 0.05;
      }, draw);
      b.onclick = () => {
        v ^= 1;
        at(b, "aria-expanded", !!v);
        go();
      };
      b.onpointerenter = () => {
        hv = 1;
        go();
      };
      b.onpointerleave = () => {
        hv = 0;
        go();
      };
      wide(b, (a) => {
        A = a;
        sw = sp.offsetWidth;
        sh = sp.offsetHeight;
        draw();
      });
    });
  }
};
var Table = {
  value: "value",
  cls: () => "n-table",
  attrs: (o) => ({ role: "grid", "aria-label": o.label || "", style: o.widths ? { "--cols": o.widths } : void 0 }),
  html: (o) => {
    const t = (q) => `<span role="gridcell">${x(q)}</span>`;
    return `<div class="n-th" role="row">${(o.columns || []).map((q) => `<span role="columnheader">${x(q)}</span>`).join("")}</div><div class="n-sb" role="rowgroup">${cvh}${(o.rows || []).map((r, i) => `<div class="n-tr" role="row" tabindex="0" aria-selected="${i === o.value}">${r.map(t).join("")}</div>`).join("")}</div>`;
  },
  boot(e, o) {
    const sb = e.lastChild, cv = sb.firstChild, rows = all(sb, ".n-tr");
    let hov = -1, cur = num(o.value, -1), A = { w: 0 };
    const aim = () => rows.map((_, i) => (hov < 0 ? 0 : Math.sign(i - hov) * 8) + (cur < 0 ? 0 : Math.sign(i - cur) * 10)), draw = (m2) => {
      const { w, h } = A;
      if (!w) return;
      drawW(cv, w, h, [m2.fl, 2, w / 2, h / 2, 1.5, 1, 0, 0, w, h, 0]);
      rows.forEach((r, i) => r.style.transform = `translateY(${m2.v[i]}px)`);
    }, m = glide(aim(), draw, 10), say = () => {
      rows.forEach((r, i) => at(r, "aria-selected", i === cur));
      m.to(...aim());
    };
    rows.forEach((r, i) => {
      r.onpointerenter = (v) => {
        if (v.pointerType !== "touch") {
          hov = i;
          say();
        }
      };
      r.onpointerleave = () => {
        hov = -1;
        say();
      };
      r.onfocus = () => {
        if (r.matches(":focus-visible")) {
          hov = i;
          say();
        }
      };
      r.onblur = () => {
        hov = -1;
        say();
      };
      r.onclick = () => {
        cur = cur === i ? -1 : i;
        say();
        o.onChange?.(cur);
      };
      r.onkeydown = (v) => {
        const d = { ArrowDown: 1, ArrowUp: -1 }[v.key];
        if (d) {
          v.preventDefault();
          rows[clamp(i + d, 0, rows.length - 1)].focus();
        } else if (v.key === "Enter" || v.key === " ") {
          v.preventDefault();
          r.onclick();
        }
      };
    });
    wide(sb, (a) => {
      A = a;
      draw(m);
    });
    return (v) => {
      cur = num(v, -1);
      say();
    };
  }
};
var CROP = [[0.62, 0.5, 1.5], [0.3, 0.72, 1.9]];
var Z0 = [32, 24, 16, 12, 8, 4, 0];
var pics = {
  quiet(cv, A, k) {
    const [a, b, s] = CROP[k];
    let v = 0, r = 0, fl = 0.25, sp = 0, X = 0, Y = 0;
    const draw = () => drawG(cv, A.w, A.h, [0, fl, A.w * a, A.h * b, s, 11, r, X, Y]), go = motor((dt) => {
      r = toward(r, v * (Math.hypot(A.w, A.h) + 90), v ? 900 : 1300, dt);
      sp = v ? Math.min(1.6, sp + dt * 4) : sp * Math.exp(-dt * 2);
      fl += sp * dt;
      return v || r > 0;
    }, draw);
    return { draw, to(z, x1, y1) {
      v = z;
      X = x1;
      Y = y1;
      go();
    } };
  },
  logo(cv, A, k) {
    let v = 0, hd = 0, fl = 0.25;
    const draw = () => drawG(cv, A.w, A.h, [1, fl, A.w / 2, A.h / 2, 0.7, 10, hd, 0, 0, 0, ...k ? [1, 0, 2] : [0, 1, 2]]), go = motor((dt) => {
      hd = toward(hd, v ? A.w * 0.8 : 0, v ? 420 : 700, dt);
      fl += dt * (v ? 2.2 : -3);
      return v || hd > 0;
    }, draw);
    return { draw, to(z) {
      v = z;
      go();
    } };
  },
  focus(cv, A, k) {
    const [a, b, s] = CROP[k];
    let v = 0, q = 0, fl = 0.25, was = "";
    const draw = (f) => {
      const z = Z0[Math.round(q * 6)], n = z + "|" + fl;
      if (n !== was || f === 1) {
        was = n;
        drawG(cv, A.w, A.h, [2, fl, A.w * a, A.h * b, s, 16, 0, 0, 0, z, ...k ? [1, 2, 0] : [0, 1, 1]]);
      }
    }, go = motor((dt) => {
      q = toward(q, v, v ? 2.2 : 3, dt);
      if (q === 1) fl += dt * 1.2;
      return v || q > 0;
    }, () => draw());
    return { draw, to(z) {
      v = z;
      go();
    } };
  }
};
var Card = {
  tag: () => "a",
  cls: () => "n-card",
  attrs: (o) => ({ href: href(o.href) }),
  html: (o) => `<div class="n-pic">${cvh}</div><div class="n-ct"><b>${x(o.title)}</b><span>${x(o.text)}</span></div>`,
  boot(e, o) {
    const P2 = e.firstChild, A = { w: 0, h: 0 }, pic = (pics[o.look] || pics.quiet)(P2.firstChild, A, o.second ? 1 : 0), I2 = (z, X, Y) => pic.to(z, X, Y);
    wide(P2, (a) => {
      A.w = a.w;
      A.h = a.h;
      pic.draw(1);
    });
    const p = (v) => {
      const r = P2.getBoundingClientRect();
      return [v.clientX - r.left, v.clientY - r.top];
    };
    e.onpointerenter = (v) => v.pointerType !== "touch" && I2(1, ...p(v));
    e.onpointerleave = (v) => I2(0, ...p(v));
    e.onfocus = () => e.matches(":focus-visible") && I2(1, A.w / 2, A.h / 2);
    e.onblur = () => I2(0, A.w / 2, A.h / 2);
    on(e, "click", go2(e, o));
  }
};
var SiteFooter = {
  tag: () => "footer",
  cls: () => "n-foot",
  attrs: () => ({}),
  html: (o) => `${cvh}<div class="n-fi"><p class="n-fs">${x(o.line || "Made from nothing.")}</p><nav class="n-fl" aria-label="${x(o.label || "Footer")}">${(o.groups || []).map((c) => "<div>" + c.map((l) => l.icon ? `<a href="${href(l.href)}" aria-label="${x(l.label)}" title="${x(l.label)}" target="_blank" rel="me noopener noreferrer"><svg viewBox="${x(l.box || "0 0 48 48")}" fill="currentColor" aria-hidden="true"><path d="${x(l.icon)}"/></svg></a>` : link(l)).join("") + "</div>").join("")}</nav><div class="n-nm" role="button" tabindex="0" aria-pressed="false" aria-label="${x(o.name || "Nihilum")}, switch the colours"></div></div>`,
  boot(e, o) {
    const cv = e.firstChild, nm = e.querySelector(".n-nm"), word = o.name || "Nihilum";
    let r = 0, v = 0, fl = 0.25, s = 0, set = 0, far = 0, turns = [], want = 0;
    let w = 0, h = 0, D2 = 1, ry = 0, ny, nh, nx, nw, px, py, sc, tryAgain = 0;
    off(() => cancelAnimationFrame(tryAgain));
    const draw = () => {
      if (!w || !paint) return;
      const Q2 = [r * (w + 300), fl, px, py, sc], P2 = [set, ...turns.map((t) => far * (1 - (1 - t) ** 1.5))], ph = w < 700, x2 = ph ? 0 : w * 0.46;
      if (paint.draw(w, h, D2, [
        [x2, 0, w - x2, ph ? 200 : ry, [...Q2, 0, 0, 0, ...P2]],
        [nx - 4, ny - 4, nw + 8, nh + 8, [...Q2, 1, Math.round((nx - 4) * D2), Math.round((ny - 4) * D2), ...P2]]
      ]) === 0) {
        cancelAnimationFrame(tryAgain);
        tryAgain = requestAnimationFrame(draw);
      }
    };
    const paint = footPaint(cv, draw);
    const write = (g, x2, y) => {
      g.font = "400 100px Nihilum";
      let u = g.measureText(word);
      g.font = `400 ${100 * nw / (u.actualBoundingBoxLeft + u.actualBoundingBoxRight)}px Nihilum`;
      u = g.measureText(word);
      g.fillStyle = "#fff";
      g.fillText(word, x2 + u.actualBoundingBoxLeft, y + nh);
    };
    const letter = () => {
      if (!w) return;
      const c = paint ? document.createElement("canvas") : cv, g = c.getContext("2d");
      c.width = Math.round((paint ? nw + 8 : w) * D2);
      c.height = Math.round((paint ? nh + 8 : h) * D2);
      g.scale(D2, D2);
      write(g, paint ? 4 : nx, paint ? 4 : ny);
      if (paint) paint.word(c);
      draw();
    };
    /* a click sends a front from the logo. The next one follows at a distance, and an even number of clicks in between comes to nothing */
    const press = () => {
      want = 1 - want;
      if (still) set = want;
      at(nm, "aria-pressed", want === 1);
      s = 8;
      go();
    };
    const click = (q) => {
      if (!q.target.closest("a, button, input, select, textarea, label, summary")) press();
    };
    e.addEventListener("click", click);
    off(() => e.removeEventListener("click", click));
    nm.onkeydown = (q) => {
      if (q.key !== "Enter" && q.key !== " ") return;
      q.preventDefault();
      press();
    };
    const go = motor((dt) => {
      const k = r !== v;
      r = toward(r, v, 0.7, dt);
      turns = turns.map((t) => t + dt / 1.5);
      while (turns[0] >= 1) {
        turns.shift();
        set = 1 - set;
      }
      if ((set + turns.length) % 2 !== want && turns.length < 5 && !(turns.at(-1) < 0.16)) turns.push(1e-3);
      s = k && v ? 3 : s * Math.exp(-dt * 1.4);
      fl += s * dt;
      return k || turns.length > 0 || s > 0.04;
    }, draw);
    all(e, "a").forEach((a) => {
      if (a.getAttribute("href")[0] === "/") a.onclick = go2(a, o); // other sites open as usual
      a.onpointerenter = a.onfocus = () => {
        s = 6;
        go();
      };
    });
    let lx = 0;
    e.onpointermove = (q) => {
      s = Math.min(8, s + Math.abs(q.clientX - lx) * 0.02);
      lx = q.clientX;
      go();
    };
    wide(e, (A) => {
      w = A.w;
      h = A.h;
      ny = nm.offsetTop;
      ry = ny - 24;
      nh = nm.offsetHeight;
      nx = nm.offsetLeft;
      nw = nm.offsetWidth;
      [px, py, sc] = w < 700 ? [w * 0.5, 100, 0.55] : [w * 0.73, ry * 0.5, 0.85];
      D2 = Math.min(2, devicePixelRatio || 1, Math.max(1, 3600 / w));
      far = 24 + Math.max(...[[0, 0], [w, 0], [0, h], [w, h]].map(([a, b]) => dm(a - px, b - py, sc)));
      letter();
    });
    document.fonts.load("100px Nihilum").then(letter, () => {});
    /* the ring runs once, when a third of the footer first shows, and then stays until the page is loaded again */
    const io2 = new IntersectionObserver((a) => {
      if (!a[a.length - 1].isIntersecting) return;
      io2.disconnect();
      v = 1;
      go();
    }, { threshold: 0.35 });
    io2.observe(e);
    off(() => io2.disconnect());
  }
};
var hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
var tones = { paper: ["#eceaeb", "#0b0a0b", "#e5301f"], ink: ["#0b0a0b", "#eceaeb", "#e5301f"], red: ["#e5301f", "#ffffff", "#ffffff"], blue: ["#8fb8de", "#0b0a0b", "#e5301f"], quiet: ["#0b0a0b", "#3a373b", "#0b0a0b"] };
var Ripple = {
  cls: () => "n-rings",
  attrs: () => ({ "aria-hidden": "true" }),
  html: () => cvh,
  boot(e, o) {
    let t = 0, A = {};
    const C3 = (tones[o.tone] || tones.paper).flatMap(hex), draw = () => {
      if (!A.w) return;
      const s = Math.max(A.w, A.h) * num(o.zoom, 1) / 420;
      drawRip(e.firstChild, A.w, A.h, [t * num(o.speed, 0.25), A.w / 2 + (102 - num(o.x, 102)) * s, A.h / 2 + (102 - num(o.y, 102)) * s, s, ...C3]);
    };
    wide(e, (a) => {
      A = a;
      draw();
    });
    if (o.moving && !still) loop(e, (z) => {
      t = z;
      draw();
    });
  }
};
var parts = { Ripple, Button, HoldButton, Switch, Check, CheckList, CheckBar, TagPicker, ChoiceBar, Radio, Menu, Field, FileUpload, DatePicker, Fader, FaderSet, Dial, Message, Dialog, Loader, Progress, Status, Tags, TipButton, SiteNav, Steps, Pages, Accordion, Table, Card, SiteFooter };
var ready = null;
var fonts = () => ready || (ready = Promise.race([Promise.all([document.fonts.load("600 16px Geist"), document.fonts.load("400 28px Nihilum")]), new Promise((r) => setTimeout(r, 2e3))]).catch(() => {
}));
var io = null;
var waiting = /* @__PURE__ */ new Map();
var queue = [];
var busy = 0;
var run = () => {
  const t = performance.now();
  while (queue.length && performance.now() - t < 6) queue.shift()();
  if (queue.length) requestAnimationFrame(run);
  else busy = 0;
};
var put = (f) => {
  queue.push(f);
  if (!busy) {
    busy = 1;
    run();
  }
};
var near = (e, f, s) => Promise.all([fonts(), begin()]).then(() => {
  if (s.dead) return;
  if (!e) {
    put(f);
    return;
  }
  io = io || new IntersectionObserver((L) => L.forEach((q) => {
    if (!q.isIntersecting) return;
    const g = waiting.get(q.target);
    io.unobserve(q.target);
    waiting.delete(q.target);
    if (g) put(g);
  }), { rootMargin: "400px" });
  waiting.set(e, f);
  io.observe(e);
  s.off.push(() => {
    if (waiting.get(e) === f) {
      waiting.delete(e);
      io.unobserve(e);
    }
  });
});
function start(P2, e, o) {
  const s = { dead: false, off: [] };
  let set = null, wait;
  const go = () => {
    if (s.dead) return;
    if (e.nUsed) e.innerHTML = P2.html(o);
    e.nUsed = 1;
    set = within(s, () => P2.boot(e, o));
    if (wait && set) within(s, () => set(wait.v));
    wait = null;
  };
  near(P2 === Dialog ? null : e, go, s);
  return { set(v) {
    if (set) within(s, () => set(v));
    else wait = { v };
  }, stop() {
    s.dead = true;
    s.off.splice(0).forEach((f) => f());
  } };
}
var uid = 0;
var fill = (P2, o) => ({ id: "n" + ++uid, ...o });
function mount(host, name, o = {}) {
  const P2 = parts[name];
  if (!P2) throw new Error("Nihilum has no part called " + name);
  o = fill(P2, o);
  const e = document.createElement(P2.tag ? P2.tag(o) : "div");
  e.className = "n " + P2.cls(o);
  for (const [k, v] of Object.entries(P2.attrs(o))) if (k === "style") {
    for (const [a, b] of Object.entries(v || {})) e.style.setProperty(a, b);
  } else e.setAttribute(k, v);
  e.innerHTML = P2.html(o);
  host.append(e);
  const c = start(P2, e, o);
  return { element: e, set: c.set, stop() {
    c.stop();
    e.remove();
  } };
}

// src/brand.jsx
import React, { useEffect, useRef } from "react";

// src/geo.json
var geo_default = { split: "M-28.98 152.09L-29.30 153.65L-29.52 155.21L-29.64 156.76L-29.65 157.47L-28.88 157.25L-28.87 157.24L-27.75 156.91L-27.73 156.90L-26.61 156.56L-26.60 156.56L-25.48 156.20L-25.47 156.20L-24.35 155.84L-24.33 155.83L-23.21 155.46L-23.20 155.45L-22.08 155.07L-22.06 155.06L-20.94 154.67L-20.93 154.66L-19.80 154.26L-19.79 154.25L-18.66 153.84L-18.65 153.83L-17.52 153.40L-17.50 153.40L-16.37 152.96L-16.35 152.95L-15.21 152.50L-15.20 152.50L-14.06 152.03L-14.04 152.03L-12.89 151.55L-12.88 151.55L-11.72 151.06L-11.71 151.05L-10.55 150.55L-10.54 150.55L-9.29 150.00L-9.23 149.97L-7.98 149.51L-7.97 149.51L-6.81 149.07L-6.80 149.07L-5.66 148.63L-5.64 148.62L-4.51 148.17L-4.49 148.16L-3.36 147.71L-3.35 147.70L-2.23 147.23L-2.21 147.22L-1.10 146.75L-1.09 146.74L0.01 146.25L0.03 146.24L1.12 145.75L1.14 145.74L2.23 145.23L2.25 145.22L3.32 144.71L3.34 144.70L4.41 144.17L4.43 144.16L5.50 143.62L5.52 143.61L6.57 143.06L6.59 143.05L7.64 142.49L7.66 142.47L8.71 141.90L8.73 141.89L9.77 141.30L9.79 141.29L10.01 141.16L10.09 141.11L10.35 140.94L10.41 140.90L13.10 139.03L13.15 138.98L15.74 137.04L15.79 137.00L18.28 134.99L18.33 134.95L20.73 132.88L20.78 132.84L23.09 130.71L23.14 130.67L25.37 128.48L25.41 128.44L27.57 126.20L27.60 126.16L29.69 123.87L29.72 123.83L31.74 121.50L31.77 121.46L33.72 119.08L33.75 119.04L35.64 116.62L35.67 116.59L37.50 114.13L37.53 114.10L39.31 111.60L39.33 111.57L41.07 109.05L41.09 109.02L42.78 106.47L42.80 106.44L44.45 103.87L44.47 103.84L46.09 101.24L46.10 101.22L47.69 98.60L47.70 98.59L49.27 95.95L49.28 95.94L50.82 93.30L50.83 93.28L52.35 90.63L52.36 90.62L53.87 87.96L53.87 87.96L55.38 85.30L56.87 82.64L58.37 79.99L59.87 77.35L59.89 77.33L61.20 75.12L61.21 75.10L62.52 72.97L62.54 72.95L63.85 70.91L63.87 70.89L65.18 68.93L65.18 68.92L65.19 68.91L65.20 68.90L66.51 67.02L66.52 67.01L66.53 67.00L66.54 66.99L67.86 65.19L67.86 65.18L67.87 65.16L67.88 65.15L69.21 63.43L69.21 63.42L69.23 63.41L69.23 63.40L70.56 61.75L70.57 61.74L70.58 61.72L70.59 61.71L71.93 60.15L71.94 60.14L71.95 60.12L71.96 60.11L73.31 58.62L73.32 58.60L73.33 58.59L73.34 58.58L74.69 57.16L74.71 57.15L74.72 57.13L74.73 57.12L76.09 55.78L76.11 55.76L76.12 55.75L76.14 55.74L77.51 54.47L77.52 54.45L77.54 54.44L77.55 54.43L78.94 53.23L78.95 53.22L78.97 53.20L78.98 53.19L80.38 52.06L80.39 52.05L80.42 52.03L80.43 52.02L81.84 50.97L81.85 50.95L81.88 50.94L81.89 50.93L83.31 49.94L83.33 49.93L83.36 49.91L83.37 49.90L84.81 48.99L84.82 48.98L84.85 48.96L84.87 48.95L86.32 48.10L86.34 48.09L86.37 48.08L86.38 48.07L87.85 47.29L87.87 47.28L87.90 47.26L87.92 47.25L89.40 46.54L89.42 46.53L89.45 46.52L89.47 46.51L90.98 45.86L91.00 45.85L91.03 45.84L91.05 45.83L92.57 45.25L92.59 45.24L92.62 45.23L92.64 45.23L94.19 44.71L94.21 44.70L94.24 44.69L94.26 44.69L95.82 44.23L95.84 44.23L95.88 44.22L95.90 44.21L97.49 43.82L97.51 43.82L97.54 43.81L97.56 43.81L99.17 43.48L99.19 43.47L99.22 43.47L99.24 43.46L100.88 43.20L100.90 43.19L100.93 43.19L100.95 43.19L102.61 42.98L102.63 42.98L102.66 42.97L102.68 42.97L104.37 42.82L104.39 42.82L104.42 42.82L104.44 42.82L106.16 42.73L106.18 42.73L106.20 42.73L106.22 42.73L107.98 42.70L108.01 42.70L122.01 42.70L122.03 42.70L123.58 42.73L123.60 42.73L123.63 42.73L123.65 42.73L125.13 42.82L125.15 42.82L125.19 42.82L125.21 42.82L126.63 42.96L126.66 42.97L126.69 42.97L126.71 42.97L128.08 43.17L128.10 43.17L128.14 43.18L128.16 43.18L129.46 43.43L129.49 43.43L129.53 43.44L129.55 43.45L130.79 43.75L130.82 43.75L130.86 43.77L130.88 43.77L132.07 44.12L132.09 44.13L132.13 44.14L132.16 44.15L133.28 44.55L133.31 44.56L133.35 44.58L133.38 44.59L134.44 45.04L134.47 45.05L134.51 45.07L134.54 45.08L135.54 45.57L135.57 45.59L135.61 45.61L135.64 45.63L136.58 46.17L136.61 46.18L136.65 46.21L136.68 46.23L137.56 46.81L137.58 46.83L137.63 46.86L137.66 46.88L138.48 47.51L138.50 47.53L138.55 47.56L138.57 47.58L139.33 48.25L139.36 48.28L139.40 48.31L139.42 48.34L140.12 49.05L140.15 49.07L140.19 49.12L140.21 49.14L140.85 49.89L140.87 49.92L140.91 49.96L140.93 49.99L141.51 50.78L141.53 50.81L141.57 50.86L141.59 50.89L142.11 51.72L142.13 51.75L142.16 51.80L142.17 51.83L142.63 52.69L142.65 52.72L142.68 52.77L142.69 52.81L143.09 53.71L143.11 53.74L143.13 53.79L143.14 53.82L143.48 54.76L143.49 54.79L143.51 54.85L143.52 54.88L143.80 55.85L143.81 55.88L143.82 55.93L143.83 55.97L144.05 56.98L144.06 57.01L144.07 57.06L144.07 57.09L144.24 58.13L144.24 58.16L144.25 58.21L144.25 58.24L144.35 59.31L144.35 59.34L144.35 59.39L144.36 59.42L144.40 60.53L144.40 60.55L144.40 60.60L144.40 60.63L144.37 61.77L144.37 61.79L144.37 61.83L144.37 61.86L144.28 63.03L144.28 63.06L144.28 63.10L144.28 63.12L144.13 64.32L144.12 64.34L144.12 64.38L144.12 64.40L143.90 65.63L143.90 65.65L143.89 65.69L143.89 65.71L143.62 66.97L143.61 66.99L143.60 67.02L143.60 67.04L143.26 68.32L143.25 68.34L143.25 68.37L143.24 68.38L142.68 70.25L142.12 72.09L141.55 73.91L140.99 75.71L140.43 77.49L139.87 79.25L139.31 81.00L138.75 82.72L138.19 84.42L137.64 86.11L137.09 87.78L136.54 89.44L135.99 91.08L135.44 92.70L134.90 94.32L134.36 95.92L133.82 97.51L133.28 99.08L132.75 100.65L132.23 102.21L131.70 103.75L131.18 105.29L130.67 106.82L130.67 106.83L130.16 108.35L130.15 108.35L129.65 109.87L129.65 109.87L129.15 111.38L129.14 111.38L128.65 112.89L128.65 112.89L128.16 114.39L128.16 114.40L127.67 115.89L127.67 115.90L127.19 117.39L127.19 117.40L126.71 118.89L126.71 118.89L126.26 120.34L126.24 120.40L126.01 121.21L125.99 121.28L125.81 122.04L125.79 122.11L125.65 122.81L125.64 122.90L125.53 123.54L125.52 123.63L125.46 124.22L125.45 124.32L125.42 124.85L125.42 124.96L125.42 125.42L125.42 125.55L125.45 125.94L125.46 126.08L125.50 126.40L125.53 126.56L125.59 126.81L125.63 126.98L125.66 127.08L125.73 127.27L125.82 127.45L125.93 127.62L126.05 127.78L126.19 127.93L126.34 128.06L126.51 128.18L126.69 128.27L126.87 128.35L127.06 128.42L127.26 128.46L127.46 128.48L127.66 128.48L127.86 128.46L128.06 128.42L128.25 128.37L128.41 128.32L128.68 128.23L128.82 128.18L129.14 128.04L129.26 127.98L129.63 127.79L129.73 127.73L130.15 127.49L130.24 127.43L130.69 127.13L130.77 127.07L131.25 126.71L131.32 126.65L131.83 126.23L131.90 126.18L132.44 125.70L132.49 125.65L132.98 125.17L133.12 125.03L134.94 122.90L134.97 122.87L136.85 120.57L136.87 120.54L138.74 118.17L138.76 118.15L140.61 115.73L140.63 115.71L142.48 113.23L142.49 113.22L144.34 110.70L144.35 110.69L146.21 108.12L146.21 108.12L148.09 105.52L149.98 102.89L151.89 100.25L152.51 99.40L152.62 99.24L153.39 97.93L153.39 97.93L154.26 96.49L154.27 96.48L155.14 95.07L155.14 95.06L156.03 93.67L156.91 92.30L157.79 90.97L157.80 90.96L158.68 89.65L158.69 89.64L159.58 88.35L159.59 88.34L160.48 87.07L160.49 87.06L161.38 85.82L161.39 85.81L162.29 84.59L162.30 84.58L163.20 83.38L163.21 83.37L164.12 82.19L164.12 82.18L165.04 81.02L165.04 81.01L165.96 79.87L165.97 79.86L166.89 78.74L166.90 78.74L167.82 77.64L167.83 77.63L168.76 76.55L168.77 76.54L169.70 75.48L169.71 75.47L170.65 74.43L170.66 74.42L171.60 73.40L171.61 73.39L172.56 72.39L172.57 72.38L173.52 71.39L173.53 71.38L174.49 70.41L174.50 70.41L175.47 69.46L175.47 69.45L176.45 68.51L176.45 68.50L177.43 67.59L177.44 67.58L178.42 66.68L178.43 66.67L179.42 65.79L179.43 65.78L180.41 64.93L180.46 64.89L181.48 64.10L181.49 64.10L182.53 63.31L182.54 63.30L183.59 62.53L183.60 62.52L184.65 61.77L184.66 61.76L185.72 61.02L185.73 61.01L186.79 60.29L186.80 60.28L187.88 59.57L187.89 59.56L188.96 58.87L188.97 58.86L190.05 58.18L190.06 58.17L191.15 57.51L191.16 57.50L192.26 56.85L192.27 56.84L193.37 56.20L193.38 56.20L194.49 55.57L194.49 55.56L195.61 54.95L195.62 54.94L196.74 54.34L196.75 54.34L197.88 53.75L197.89 53.74L199.02 53.17L199.03 53.16L200.17 52.60L200.18 52.59L201.33 52.04L201.34 52.03L202.49 51.49L202.50 51.48L203.68 50.95L204.86 50.42L206.04 49.90L207.23 49.40L208.44 48.90L209.64 48.42L210.68 48.01L210.80 47.96L211.86 47.46L213.06 46.91L214.26 46.37L215.46 45.84L216.65 45.32L217.84 44.82L219.03 44.33L220.21 43.85L221.39 43.38L222.57 42.92L223.75 42.48L224.93 42.04L226.11 41.62L227.29 41.21L228.46 40.81L229.64 40.41L230.82 40.03L232.01 39.66L232.81 39.41L232.51 38.32L232.03 36.92L231.47 35.55L230.84 34.22L230.13 32.93L229.36 31.68L228.51 30.48L227.60 29.33L226.63 28.23L225.60 27.18L224.51 26.19L223.36 25.27L222.16 24.40L220.90 23.61L219.60 22.88L218.25 22.23L216.85 21.66L215.41 21.17L213.93 20.75L212.42 20.43L210.86 20.19L209.28 20.05L207.66 20.00L73.10 20.00L69.64 20.07L66.20 20.28L62.80 20.63L59.43 21.11L56.10 21.73L52.81 22.48L49.57 23.36L46.38 24.36L43.23 25.48L40.15 26.73L37.12 28.09L34.15 29.57L31.25 31.17L28.41 32.87L25.65 34.69L22.95 36.61L20.34 38.63L17.81 40.76L15.36 42.98L13.00 45.31L10.73 47.72L8.55 50.23L6.47 52.83L4.49 55.52L2.61 58.29L0.84 61.14L-0.82 64.08L-2.36 67.09L-3.80 70.17L-5.11 73.33L-6.30 76.56L-7.36 79.86L-28.56 150.53ZM-28.03 167.08L-27.47 168.45L-26.84 169.78L-26.13 171.07L-25.36 172.32L-24.51 173.52L-23.60 174.67L-22.63 175.77L-21.60 176.82L-20.51 177.81L-19.36 178.73L-18.16 179.60L-16.90 180.39L-15.60 181.12L-14.25 181.77L-12.85 182.34L-11.41 182.83L-9.93 183.25L-8.42 183.57L-6.86 183.81L-5.28 183.95L-3.66 184.00L130.90 184.00L134.36 183.93L137.80 183.72L141.20 183.37L144.57 182.89L147.90 182.27L151.19 181.52L154.43 180.64L157.62 179.64L160.77 178.52L163.85 177.27L166.88 175.91L169.85 174.43L172.75 172.83L175.59 171.13L178.35 169.31L181.05 167.39L183.66 165.37L186.19 163.24L188.64 161.02L191.00 158.69L193.27 156.28L195.45 153.77L197.53 151.17L199.51 148.48L201.39 145.71L203.16 142.86L204.82 139.92L206.36 136.91L207.80 133.83L209.11 130.67L210.30 127.44L211.36 124.14L232.56 53.47L232.98 51.91L233.30 50.35L233.52 48.79L233.64 47.24L233.65 46.53L232.88 46.75L232.87 46.76L231.75 47.09L231.73 47.10L230.61 47.44L230.60 47.44L229.48 47.80L229.47 47.80L228.35 48.16L228.33 48.17L227.21 48.54L227.20 48.55L226.08 48.93L226.06 48.94L224.94 49.33L224.93 49.34L223.80 49.74L223.79 49.75L222.66 50.16L222.65 50.17L221.52 50.60L221.50 50.60L220.37 51.04L220.35 51.05L219.21 51.50L219.20 51.50L218.06 51.97L218.04 51.97L216.89 52.45L216.88 52.45L215.72 52.94L215.71 52.95L214.55 53.45L214.54 53.45L213.29 54.00L213.23 54.03L211.98 54.49L211.97 54.49L210.81 54.93L210.80 54.93L209.66 55.37L209.64 55.38L208.51 55.83L208.49 55.84L207.36 56.29L207.35 56.30L206.23 56.77L206.21 56.78L205.10 57.25L205.09 57.26L203.99 57.75L203.97 57.76L202.88 58.25L202.86 58.26L201.77 58.77L201.75 58.78L200.68 59.29L200.66 59.30L199.59 59.83L199.57 59.84L198.50 60.38L198.48 60.39L197.43 60.94L197.41 60.95L196.36 61.51L196.34 61.53L195.29 62.10L195.27 62.11L194.23 62.70L194.21 62.71L193.99 62.84L193.91 62.89L193.65 63.06L193.59 63.10L190.90 64.97L190.85 65.02L188.26 66.96L188.21 67.00L185.72 69.01L185.67 69.05L183.27 71.12L183.22 71.16L180.91 73.29L180.86 73.33L178.63 75.52L178.59 75.56L176.43 77.80L176.40 77.84L174.31 80.13L174.28 80.17L172.26 82.50L172.23 82.54L170.28 84.92L170.25 84.96L168.36 87.38L168.33 87.41L166.50 89.87L166.47 89.90L164.69 92.40L164.67 92.43L162.93 94.95L162.91 94.98L161.22 97.53L161.20 97.56L159.55 100.13L159.53 100.16L157.91 102.76L157.90 102.78L156.31 105.40L156.30 105.41L154.73 108.05L154.72 108.06L153.18 110.70L153.17 110.72L151.65 113.37L151.64 113.38L150.13 116.04L150.13 116.04L148.62 118.70L147.13 121.36L145.63 124.01L144.13 126.65L144.11 126.67L142.80 128.88L142.79 128.90L141.48 131.03L141.46 131.05L140.15 133.09L140.13 133.11L138.82 135.07L138.82 135.08L138.81 135.09L138.80 135.10L137.49 136.98L137.48 136.99L137.47 137.00L137.46 137.01L136.14 138.81L136.14 138.82L136.13 138.84L136.12 138.85L134.79 140.57L134.79 140.58L134.77 140.59L134.77 140.60L133.44 142.25L133.43 142.26L133.42 142.28L133.41 142.29L132.07 143.85L132.06 143.86L132.05 143.88L132.04 143.89L130.69 145.38L130.68 145.40L130.67 145.41L130.66 145.42L129.31 146.84L129.29 146.85L129.28 146.87L129.27 146.88L127.91 148.22L127.89 148.24L127.88 148.25L127.86 148.26L126.49 149.53L126.48 149.55L126.46 149.56L126.45 149.57L125.06 150.77L125.05 150.78L125.03 150.80L125.02 150.81L123.62 151.94L123.61 151.95L123.58 151.97L123.57 151.98L122.16 153.03L122.15 153.05L122.12 153.06L122.11 153.07L120.69 154.06L120.67 154.07L120.64 154.09L120.63 154.10L119.19 155.01L119.18 155.02L119.15 155.04L119.13 155.05L117.68 155.90L117.66 155.91L117.63 155.92L117.62 155.93L116.15 156.71L116.13 156.72L116.10 156.74L116.08 156.75L114.60 157.46L114.58 157.47L114.55 157.48L114.53 157.49L113.02 158.14L113.00 158.15L112.97 158.16L112.95 158.17L111.43 158.75L111.41 158.76L111.38 158.77L111.36 158.77L109.81 159.29L109.79 159.30L109.76 159.31L109.74 159.31L108.18 159.77L108.16 159.77L108.12 159.78L108.10 159.79L106.51 160.18L106.49 160.18L106.46 160.19L106.44 160.19L104.83 160.52L104.81 160.53L104.78 160.53L104.76 160.54L103.12 160.80L103.10 160.81L103.07 160.81L103.05 160.81L101.39 161.02L101.37 161.02L101.34 161.03L101.32 161.03L99.63 161.18L99.61 161.18L99.58 161.18L99.56 161.18L97.84 161.27L97.82 161.27L97.80 161.27L97.78 161.27L96.02 161.30L95.99 161.30L81.99 161.30L81.97 161.30L80.42 161.27L80.40 161.27L80.37 161.27L80.35 161.27L78.87 161.18L78.85 161.18L78.81 161.18L78.79 161.18L77.37 161.04L77.34 161.03L77.31 161.03L77.29 161.03L75.92 160.83L75.90 160.83L75.86 160.82L75.84 160.82L74.54 160.57L74.51 160.57L74.47 160.56L74.45 160.55L73.21 160.25L73.18 160.25L73.14 160.23L73.12 160.23L71.93 159.88L71.91 159.87L71.87 159.86L71.84 159.85L70.72 159.45L70.69 159.44L70.65 159.42L70.62 159.41L69.56 158.96L69.53 158.95L69.49 158.93L69.46 158.92L68.46 158.43L68.43 158.41L68.39 158.39L68.36 158.37L67.42 157.83L67.39 157.82L67.35 157.79L67.32 157.77L66.44 157.19L66.42 157.17L66.37 157.14L66.34 157.12L65.52 156.49L65.50 156.47L65.45 156.44L65.43 156.42L64.67 155.75L64.64 155.72L64.60 155.69L64.58 155.66L63.88 154.95L63.85 154.93L63.81 154.88L63.79 154.86L63.15 154.11L63.13 154.08L63.09 154.04L63.07 154.01L62.49 153.22L62.47 153.19L62.43 153.14L62.41 153.11L61.89 152.28L61.87 152.25L61.84 152.20L61.83 152.17L61.37 151.31L61.35 151.28L61.32 151.23L61.31 151.19L60.91 150.29L60.89 150.26L60.87 150.21L60.86 150.18L60.52 149.24L60.51 149.21L60.49 149.15L60.48 149.12L60.20 148.15L60.19 148.12L60.18 148.07L60.17 148.03L59.95 147.02L59.94 146.99L59.93 146.94L59.93 146.91L59.76 145.87L59.76 145.84L59.75 145.79L59.75 145.76L59.65 144.69L59.65 144.66L59.65 144.61L59.64 144.58L59.60 143.47L59.60 143.45L59.60 143.40L59.60 143.37L59.63 142.23L59.63 142.21L59.63 142.17L59.63 142.14L59.72 140.97L59.72 140.94L59.72 140.90L59.72 140.88L59.87 139.68L59.88 139.66L59.88 139.62L59.88 139.60L60.10 138.37L60.10 138.35L60.11 138.31L60.11 138.29L60.38 137.03L60.39 137.01L60.40 136.98L60.40 136.96L60.74 135.68L60.75 135.66L60.75 135.63L60.76 135.62L61.32 133.75L61.88 131.91L62.45 130.09L63.01 128.29L63.57 126.51L64.13 124.75L64.69 123.00L65.25 121.28L65.81 119.58L66.36 117.89L66.91 116.22L67.46 114.56L68.01 112.92L68.56 111.30L69.10 109.68L69.64 108.08L70.18 106.49L70.72 104.92L71.25 103.35L71.77 101.79L72.30 100.25L72.82 98.71L73.33 97.18L73.33 97.17L73.84 95.65L73.85 95.65L74.35 94.13L74.35 94.13L74.85 92.62L74.86 92.62L75.35 91.11L75.35 91.11L75.84 89.61L75.84 89.60L76.33 88.11L76.33 88.10L76.81 86.61L76.81 86.60L77.29 85.11L77.29 85.11L77.74 83.66L77.76 83.60L77.99 82.79L78.01 82.72L78.19 81.96L78.21 81.89L78.35 81.19L78.36 81.10L78.47 80.46L78.48 80.37L78.54 79.78L78.55 79.68L78.58 79.15L78.58 79.04L78.58 78.58L78.58 78.45L78.55 78.06L78.54 77.92L78.50 77.60L78.47 77.44L78.41 77.19L78.37 77.02L78.34 76.92L78.27 76.73L78.18 76.55L78.07 76.38L77.95 76.22L77.81 76.07L77.66 75.94L77.49 75.82L77.31 75.73L77.13 75.65L76.94 75.58L76.74 75.54L76.54 75.52L76.34 75.52L76.14 75.54L75.94 75.58L75.75 75.63L75.59 75.68L75.32 75.77L75.18 75.82L74.86 75.96L74.74 76.02L74.37 76.21L74.27 76.27L73.85 76.51L73.76 76.57L73.31 76.87L73.23 76.93L72.75 77.29L72.68 77.35L72.17 77.77L72.10 77.82L71.56 78.30L71.51 78.35L71.02 78.83L70.88 78.97L69.06 81.10L69.03 81.13L67.15 83.43L67.13 83.46L65.26 85.83L65.24 85.85L63.39 88.27L63.37 88.29L61.52 90.77L61.51 90.78L59.66 93.30L59.65 93.31L57.79 95.88L57.79 95.88L55.91 98.48L54.02 101.11L52.11 103.75L51.49 104.60L51.38 104.76L50.61 106.07L50.61 106.07L49.74 107.51L49.73 107.52L48.86 108.93L48.86 108.94L47.97 110.33L47.09 111.70L46.21 113.03L46.20 113.04L45.32 114.35L45.31 114.36L44.42 115.65L44.41 115.66L43.52 116.93L43.51 116.94L42.62 118.18L42.61 118.19L41.71 119.41L41.70 119.42L40.80 120.62L40.79 120.63L39.88 121.81L39.88 121.82L38.96 122.98L38.96 122.99L38.04 124.13L38.03 124.14L37.11 125.26L37.10 125.26L36.18 126.36L36.17 126.37L35.24 127.45L35.23 127.46L34.30 128.52L34.29 128.53L33.35 129.57L33.34 129.58L32.40 130.60L32.39 130.61L31.44 131.61L31.43 131.62L30.48 132.61L30.47 132.62L29.51 133.59L29.50 133.59L28.53 134.54L28.53 134.55L27.55 135.49L27.55 135.50L26.57 136.41L26.56 136.42L25.58 137.32L25.57 137.33L24.58 138.21L24.57 138.22L23.59 139.07L23.54 139.11L22.52 139.90L22.51 139.90L21.47 140.69L21.46 140.70L20.41 141.47L20.40 141.48L19.35 142.23L19.34 142.24L18.28 142.98L18.27 142.99L17.21 143.71L17.20 143.72L16.12 144.43L16.11 144.44L15.04 145.13L15.03 145.14L13.95 145.82L13.94 145.83L12.85 146.49L12.84 146.50L11.74 147.15L11.73 147.16L10.63 147.80L10.62 147.80L9.51 148.43L9.51 148.44L8.39 149.05L8.38 149.06L7.26 149.66L7.25 149.66L6.12 150.25L6.11 150.26L4.98 150.83L4.97 150.84L3.83 151.40L3.82 151.41L2.67 151.96L2.66 151.97L1.51 152.51L1.50 152.52L0.32 153.05L-0.86 153.58L-2.04 154.10L-3.23 154.60L-4.44 155.10L-5.64 155.58L-6.68 155.99L-6.80 156.04L-7.86 156.54L-9.06 157.09L-10.26 157.63L-11.46 158.16L-12.65 158.68L-13.84 159.18L-15.03 159.67L-16.21 160.15L-17.39 160.62L-18.57 161.08L-19.75 161.52L-20.93 161.96L-22.11 162.38L-23.29 162.79L-24.46 163.19L-25.64 163.59L-26.82 163.97L-28.01 164.34L-28.81 164.59L-28.51 165.68Z", word: ["M297.61 140.94V74.56H308.67V83.38Q311.15 80.04 314.80 77.79Q318.46 75.54 324.60 74.42Q330.74 73.30 340.70 73.30Q353.72 73.30 361.24 75.83Q368.76 78.37 371.93 84.88Q375.10 91.39 375.10 103.32V140.94H363.98V103.32Q363.98 96.52 362.83 92.37Q361.68 88.22 358.88 86.09Q356.09 83.96 351.19 83.24Q346.29 82.52 338.74 82.52Q327.22 82.52 320.65 84.42Q314.08 86.32 311.38 90.38Q308.67 94.44 308.67 100.95V140.94Z", "M389.62 140.94V78.25H400.68V140.94ZM389.62 63.50V52.44H400.68V63.50Z", "M415.66 140.94V52.44H426.73V83.38Q429.20 80.04 432.86 77.79Q436.52 75.54 442.66 74.42Q448.79 73.30 458.76 73.30Q471.78 73.30 479.30 75.83Q486.82 78.37 489.99 84.88Q493.16 91.39 493.16 103.32V140.94H482.04V103.32Q482.04 96.52 480.89 92.37Q479.73 88.22 476.94 86.09Q474.14 83.96 469.25 83.24Q464.35 82.52 456.80 82.52Q445.28 82.52 438.71 84.42Q432.14 86.32 429.43 90.38Q426.73 94.44 426.73 100.95V140.94Z", "M507.79 140.94V78.25H518.86V140.94ZM507.79 63.50V52.44H518.86V63.50Z", "M537.29 140.94V52.44H548.36V140.94Z", "M600.90 142.21Q587.88 142.21 580.39 139.36Q572.90 136.50 569.73 129.79Q566.56 123.08 566.56 111.44V74.56H577.68V111.44Q577.68 118.01 578.75 122.24Q579.81 126.48 582.52 128.81Q585.23 131.15 590.16 132.07Q595.08 132.99 602.86 132.99Q614.38 132.99 620.95 131.09Q627.52 129.19 630.26 125.12Q633.00 121.06 633.00 114.55V74.56H644.06V140.94H633.00V132.12Q630.58 135.47 626.89 137.71Q623.20 139.96 617.04 141.08Q610.87 142.21 600.90 142.21Z", "M659.27 140.94V74.56H670.33V82.80Q672.81 79.46 676.27 77.22Q679.72 74.97 685.11 73.84Q690.50 72.72 698.91 72.72Q709.34 72.72 715.91 75.54Q722.47 78.37 725.59 85.28Q728.41 80.90 732.38 78.11Q736.36 75.31 742.38 74.02Q748.40 72.72 757.22 72.72Q767.70 72.72 774.27 75.57Q780.84 78.43 783.92 85.28Q787.01 92.14 787.01 104.06V140.94H775.94V104.06Q775.94 94.96 774.04 90.21Q772.14 85.45 767.73 83.70Q763.33 81.94 755.83 81.94Q741.14 81.94 734.89 86.26Q728.64 90.58 728.64 100.38V100.32Q728.70 102.11 728.70 104.06V140.94H717.63V104.06Q717.63 94.96 715.73 90.21Q713.83 85.45 709.42 83.70Q705.02 81.94 697.53 81.94Q682.83 81.94 676.58 86.26Q670.33 90.58 670.33 100.38V140.94Z"], box: [-29.7, 20, 816.8280078125, 164] };

// src/icons.json
var icons_default = { Design: "M4 4H44V10.46Q37.09 10.9 31.77 14.41Q28.19 16.78 22.8 22.95Q17.69 28.78 14.46 30.91Q9.93 33.91 4 34.33ZM44 13.67V44H4V37.54Q10.91 37.1 16.23 33.59Q19.81 31.22 25.2 25.05Q30.31 19.22 33.54 17.09Q38.07 14.09 44 13.67Z", Web: "M44 18.6V41H4V18.6H44ZM4 7H44V15.4H4Z", App: "M12 4H36V44H12ZM20 34.9V38.1H28V34.9Z", AI: "M4 24C4 12.95 12.95 4 24 4C35.05 4 44 12.95 44 24C44 35.05 35.05 44 24 44C12.95 44 4 35.05 4 24ZM9 24C9 32.28 15.72 39 24 39C32.28 39 39 32.28 39 24C39 15.72 32.28 9 24 9C15.72 9 9 15.72 9 24ZM12.2 24C12.2 17.48 17.48 12.2 24 12.2C30.52 12.2 35.8 17.48 35.8 24C35.8 30.52 30.52 35.8 24 35.8C17.48 35.8 12.2 30.52 12.2 24ZM18.8 24C18.8 26.87 21.13 29.2 24 29.2C26.87 29.2 29.2 26.87 29.2 24C29.2 21.13 26.87 18.8 24 18.8C21.13 18.8 18.8 21.13 18.8 24Z", Code: "M4 7H44V41H4ZM13.13 14.37 10.87 16.63 18.24 24 10.87 31.37 13.13 33.63 22.76 24ZM25 30.4V33.6H36V30.4Z", Data: "M42 32.3V44H6V32.3H42ZM6 4H42V15.7H6ZM42 18.9V29.1H6V18.9H42Z", Mail: "M44 14.43V40H4V14.43L24 28.98L44 14.43ZM4 8H44V10.48L24 25.02L4 10.48Z", Chat: "M4 5H44V36H20.83L10 46V36H4ZM14 18.9V22.1H34V18.9Z", Time: "M4 24C4 12.95 12.95 4 24 4C35.05 4 44 12.95 44 24C44 35.05 35.05 44 24 44C12.95 44 4 35.05 4 24ZM25.6 12H22.4V27.1H34V23.9H25.6Z", Play: "M9 4V44L43 24L9 4Z", Open: "M5.23 39.23 33.46 11H13V6H42V35H37V14.54L8.77 42.77Z", Search: "M4 20C4 11.16 11.16 4 20 4C28.84 4 36 11.16 36 20C36 23.52 34.87 26.77 32.94 29.41L44.77 41.23L41.23 44.77L29.41 32.94C26.77 34.87 23.52 36 20 36C11.16 36 4 28.84 4 20ZM9 20C9 26.08 13.92 31 20 31C26.08 31 31 26.08 31 20C31 13.92 26.08 9 20 9C13.92 9 9 13.92 9 20Z", Download: "M26.5 3V23.96L33.73 16.73L37.27 20.27L24 33.54L10.73 20.27L14.27 16.73L21.5 23.96V3ZM4 39.5H44V44.5H4Z", Menu: "M5 9.5H43V14.5H5ZM5 21.5H43V26.5H5ZM5 33.5H43V38.5H5Z", Close: "M9.77 6.23 24 20.46 38.23 6.23 41.77 9.77 27.54 24 41.77 38.23 38.23 41.77 24 27.54 9.77 41.77 6.23 38.23 20.46 24 6.23 9.77Z", Add: "M26.5 5V21.5H43V26.5H26.5V43H21.5V26.5H5V21.5H21.5V5Z", Home: "M24 3 45 20V44H25.6V29H22.4V44H3V20Z", File: "M8 4H25.4V18.6H40V44H8ZM40 15.4H28.6V4H29L40 15V15.4Z", Folder: "M44 22.1V41H4V22.1H44ZM4 8H20L24 13H44V18.9H4Z", Image: "M4 7H44V29L35.92 22.94L28.02 29.85L16.06 18.89L4 28.69ZM44 33V41H4V32.81L15.94 23.11L27.98 34.15L36.08 27.06L44 33Z", Video: "M3 11H31V37H3ZM34.5 21 45 12V36L34.5 27Z", Calendar: "M43 20.6V44H5V20.6ZM5 8H11.5V3H16.5V8H31.5V3H36.5V8H43V17.4H5Z", Lock: "M7 20H12V5H36V20H41V45H7ZM17 20H31V10H17V20ZM25.6 28H22.4V37H25.6Z", Key: "M3 24C3 17.92 7.92 13 14 13C19.22 13 23.58 16.63 24.71 21.5H46V26.5H40.5V34H35.5V26.5H24.71C23.58 31.37 19.22 35 14 35C7.92 35 3 30.08 3 24ZM9 24C9 26.76 11.24 29 14 29C16.76 29 19 26.76 19 24C19 21.24 16.76 19 14 19C11.24 19 9 21.24 9 24Z", Shield: "M24 3 43 9V25C43 36 34 42 24 46C14 42 5 36 5 25V9ZM15.13 22.87 12.87 25.13 22.08 34.35 36.21 18.05 33.79 15.95 21.92 29.65Z", Bell: "M9 36V22C9 12 15 5 24 5C33 5 39 12 39 22V36ZM19 39.5H29V44H19Z", Eye: "M2 24C9 13 16 9 24 9C32 9 39 13 46 24C39 35 32 39 24 39C16 39 9 35 2 24ZM14.6 24C14.6 29.19 18.81 33.4 24 33.4C29.19 33.4 33.4 29.19 33.4 24C33.4 18.81 29.19 14.6 24 14.6C18.81 14.6 14.6 18.81 14.6 24ZM18.4 24C18.4 20.91 20.91 18.4 24 18.4C27.09 18.4 29.6 20.91 29.6 24C29.6 27.09 27.09 29.6 24 29.6C20.91 29.6 18.4 27.09 18.4 24Z", Account: "M4 45C4 34 12 28.5 24 28.5C36 28.5 44 34 44 45ZM13.5 14C13.5 8.2 18.2 3.5 24 3.5C29.8 3.5 34.5 8.2 34.5 14C34.5 19.8 29.8 24.5 24 24.5C18.2 24.5 13.5 19.8 13.5 14Z", Card: "M45 20.1V39H3V20.1H45ZM3 9H45V16.9H3Z", Cart: "M2 3.5H11.05L12.55 11H45L40 31H14L11.55 31.49L6.95 8.5H2ZM32 40C32 37.79 33.79 36 36 36C38.21 36 40 37.79 40 40C40 42.21 38.21 44 36 44C33.79 44 32 42.21 32 40ZM14 40C14 37.79 15.79 36 18 36C20.21 36 22 37.79 22 40C22 42.21 20.21 44 18 44C15.79 44 14 42.21 14 40Z", Tag: "M4 4H25L45 24L24 45L4 25ZM10.9 14.5C10.9 16.49 12.51 18.1 14.5 18.1C16.49 18.1 18.1 16.49 18.1 14.5C18.1 12.51 16.49 10.9 14.5 10.9C12.51 10.9 10.9 12.51 10.9 14.5Z", Globe: "M30.62 25.6Q30.18 35.98 24 43.56Q17.82 35.98 17.38 25.6ZM24 4.44Q30.18 12.02 30.62 22.4H17.38Q17.82 12.02 24 4.44ZM44.44 22.4H33.82Q33.41 11.79 27.55 3.81C36.67 5.4 43.71 13.01 44.44 22.4ZM3.56 25.6H14.18Q14.59 36.21 20.45 44.19C11.33 42.6 4.29 34.99 3.56 25.6ZM20.45 3.81Q14.59 11.79 14.18 22.4H3.56C4.29 13.01 11.33 5.4 20.45 3.81ZM27.55 44.19Q33.41 36.21 33.82 25.6H44.44C43.71 34.99 36.67 42.6 27.55 44.19Z", Cloud: "M13 39C6 39 2 34.5 2 29C2 23.5 6 19.5 11 19.2C12.5 12.5 18 9 24 9C31.5 9 36.5 14 37.2 20.5C42.5 21 46 25 46 30C46 35 42 39 37 39H13Z", Server: "M4 5H44V22.4H4ZM4 25.6H44V43H4ZM11 12.1V15.3H17V12.1ZM11 32.7V35.9H17V32.7Z", Chart: "M34 4H43V44H34ZM19.5 15H28.5V44H19.5ZM5 26H14V44H5Z", Layers: "M24 3 45 14 24 25 3 14ZM5.02 22.05 24 32.02 42.98 22.05 45.02 25.95 24 36.98 2.98 25.95ZM5.02 31.55 24 41.52 42.98 31.55 45.02 35.45 24 46.48 2.98 35.45Z", Terminal: "M4 7H44V41H4ZM13.13 14.87 10.87 17.13 17.74 24 10.87 30.87 13.13 33.13 22.26 24Z", Rocket: "M24 2C33 9 35 18 34 33H14C13 18 15 9 24 2ZM20 36H28V46H20ZM11.5 24 12 38H4ZM36.5 24 44 38H36ZM20 18C20 20.21 21.79 22 24 22C26.21 22 28 20.21 28 18C28 15.79 26.21 14 24 14C21.79 14 20 15.79 20 18Z", Phone: "M13 3H35V45H13ZM20 35.9V39.1H28V35.9Z", Pin: "M24 46C14 34 8 27 8 18.5C8 9.5 15 3 24 3C33 3 40 9.5 40 18.5C40 27 34 34 24 46ZM18 18.5C18 21.81 20.69 24.5 24 24.5C27.31 24.5 30 21.81 30 18.5C30 15.19 27.31 12.5 24 12.5C20.69 12.5 18 15.19 18 18.5Z", Settings: "M4 11.5H27V6H37V11.5H44V16.5H37V22H27V16.5H4ZM4 31.5H11V26H21V31.5H44V36.5H21V42H11V36.5H4Z", Edit: "M6 42V32.5L30 8.5L39.5 18L15.5 42ZM32.8 5.7 36.5 2 46 11.5 42.3 15.2Z", Copy: "M16 16H44V44H16ZM4 4H32V11.5H11.5V32H4Z", Link: "M17.5 13V5.5H45V32.5H35V27.5H40V10.5H22.5V13ZM30.5 35V42.5H3V15.5H13V20.5H8V37.5H25.5V35ZM14.23 30.23 30.23 14.23 33.77 17.77 17.77 33.77Z", Upload: "M21.5 32V11.04L14.27 18.27L10.73 14.73L24 1.46L37.27 14.73L33.73 18.27L26.5 11.04V32ZM4 39.5H44V44.5H4Z", Refresh: "M42.5 24Q42.5 31.79 37.14 37.14Q31.79 42.5 24 42.5Q16.21 42.5 10.86 37.14Q5.5 31.79 5.5 24Q5.5 16.21 10.86 10.86Q16.21 5.5 24 5.5H33V0L44 8.2L33 16.5V10.5H24Q18.29 10.5 14.39 14.39Q10.5 18.29 10.5 24Q10.5 29.71 14.39 33.61Q18.29 37.5 24 37.5Q29.71 37.5 33.61 33.61Q37.5 29.71 37.5 24Z", Check: "M6.77 23.23 17.93 34.4 41.17 9.3 44.83 12.7 18.07 41.6 3.23 26.77Z", Left: "M44 26.5H13.04L23.77 37.23L20.23 40.77L3.46 24L20.23 7.23L23.77 10.77L13.04 21.5H44Z", Right: "M4 21.5H34.96L24.23 10.77L27.77 7.23L44.54 24L27.77 40.77L24.23 37.23L34.96 26.5H4Z", Up: "M21.5 44V13.04L10.77 23.77L7.23 20.23L24 3.46L40.77 20.23L37.23 23.77L26.5 13.04V44Z", Down: "M26.5 4V34.96L37.23 24.23L40.77 27.77L24 44.54L7.23 27.77L10.77 24.23L21.5 34.96V4Z", Filter: "M4 9.5H44V14.5H4ZM11 21.5H37V26.5H11ZM19 33.5H29V38.5H19Z", Grid: "M4.5 4.5H22V22H4.5ZM26 4.5H43.5V22H26ZM4.5 26H22V43.5H4.5ZM26 26H43.5V43.5H26Z", Delete: "M9 15H39V45H9ZM4 7H18V2H30V7H44V12H4ZM21.1 22H17.9V38H21.1ZM30.1 22H26.9V38H30.1Z", Pause: "M9 5H20V43H9ZM28 5H39V43H28Z", Sound: "M4 16H14L26 5V43L14 32H4ZM34.92 12.4Q39.25 17.59 39.25 24Q39.25 30.41 34.92 35.6L31.08 32.4Q34.25 28.59 34.25 24Q34.25 19.41 31.08 15.6Z", Alert: "M24 3 46 44H2ZM25.6 17H22.4V29H25.6ZM25.6 34H22.4V38H25.6Z", Zero: "M8.34 37.23Q13.2 36.38 17.1 33.54Q20.37 31.17 25.25 24.99Q29.87 19.17 32.78 17.04Q36.67 14.22 41.73 13.71C43.49 16.73 44.5 20.25 44.5 24C44.5 35.32 35.32 44.5 24 44.5C17.72 44.5 12.1 41.68 8.34 37.23ZM3.5 24C3.5 12.68 12.68 3.5 24 3.5C30.28 3.5 35.9 6.32 39.66 10.77Q34.8 11.62 30.9 14.46Q27.63 16.83 22.75 23.01Q18.13 28.83 15.22 30.96Q11.33 33.78 6.27 34.29C4.51 31.27 3.5 27.75 3.5 24Z" };

// src/brand.jsx
var cx = (...a) => a.filter(Boolean).join(" ");
function useLoop(ref, draw, on2, deps) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let id = 0, seen2 = false, t = 0, last = 0;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const step = (now) => {
      t += last ? Math.min(now - last, 60) / 1e3 : 0;
      last = now;
      draw(t);
      id = requestAnimationFrame(step);
    };
    const sync = () => {
      cancelAnimationFrame(id);
      id = 0;
      last = 0;
      if (on2 && seen2 && !mq.matches) id = requestAnimationFrame(step);
      else draw(t);
    };
    const io2 = new IntersectionObserver((e) => {
      seen2 = e[e.length - 1].isIntersecting;
      sync();
    });
    io2.observe(el);
    mq.addEventListener("change", sync);
    draw(0);
    return () => {
      cancelAnimationFrame(id);
      io2.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, deps);
}
function Mark({ size = 64, tone = "accent", title = "Nihilum", className, ...p }) {
  return /* @__PURE__ */ React.createElement(
    "svg",
    {
      className: cx("n-mark", "n-tone-" + tone, className),
      width: size,
      height: size * 164 / 263.4,
      viewBox: "-29.7 20 263.4 164",
      role: title ? "img" : void 0,
      "aria-label": title || void 0,
      "aria-hidden": title ? void 0 : true,
      ...p
    },
    /* @__PURE__ */ React.createElement("path", { d: geo_default.split, fill: "currentColor", fillRule: "evenodd" })
  );
}
function Lockup({ size = 168, tone = "accent", title = "Nihilum", className, ...p }) {
  return /* @__PURE__ */ React.createElement("svg", { className: cx("n-lockup", className), width: size, height: size * geo_default.box[3] / geo_default.box[2], viewBox: geo_default.box.join(" "), role: "img", "aria-label": title, ...p }, /* @__PURE__ */ React.createElement("path", { className: "n-tone-" + tone, d: geo_default.split, fill: "currentColor", fillRule: "evenodd" }), /* @__PURE__ */ React.createElement("g", { className: tone === "accent" ? "n-tone-text" : "n-tone-" + tone, fill: "currentColor" }, geo_default.word.map((d, i) => /* @__PURE__ */ React.createElement("path", { key: i, d }))));
}
var iconNames = Object.keys(icons_default);
function Icon({ name, size = 24, title, className, ...p }) {
  const d = icons_default[name];
  if (!d) return null;
  return /* @__PURE__ */ React.createElement(
    "svg",
    {
      className: cx("n-icon", className),
      width: size,
      height: size,
      viewBox: "0 0 48 48",
      role: title ? "img" : void 0,
      "aria-label": title,
      "aria-hidden": title ? void 0 : true,
      ...p
    },
    /* @__PURE__ */ React.createElement("path", { d, fill: "currentColor" })
  );
}
var R2 = [229, 48, 31];
var I = [11, 10, 11];
var P = [236, 234, 235];
var W2 = [255, 255, 255];
var B2 = [143, 184, 222];
var D = [31, 92, 150];
var MIX = {
  light: [0.4, [[0.1, 0.05, 0.42, P, 1], [0.85, 0.2, 0.3, R2, 1.05], [0.5, 0.45, 0.26, W2, 1], [0.1, 0.62, 0.26, B2, 0.95], [0.95, 0.72, 0.3, P, 1], [0.35, 0.98, 0.3, R2, 1], [0, 1, 0.16, I, 0.8]]],
  dark: [2.2, [[0.1, 0.05, 0.42, I, 1], [0.9, 0.22, 0.27, R2, 1.1], [0.55, 0.42, 0.24, I, 1], [0.05, 0.55, 0.26, D, 1], [0.38, 0.72, 0.17, B2, 0.9], [0.95, 0.8, 0.28, I, 1], [0.55, 1, 0.24, R2, 1]]],
  red: [1.1, [[0.1, 0.1, 0.4, R2, 1], [0.8, 0.15, 0.3, [244, 88, 63], 1], [0.35, 0.5, 0.24, [168, 26, 14], 1], [0.95, 0.6, 0.3, R2, 1], [0.15, 0.9, 0.28, [247, 160, 142], 0.9], [0.75, 1, 0.3, I, 0.95], [0, 0, 0.01, R2, 0]]],
  blue: [3, [[0.1, 0.1, 0.4, B2, 1], [0.85, 0.2, 0.3, P, 1], [0.4, 0.5, 0.25, D, 1], [0.95, 0.7, 0.3, B2, 1], [0.1, 0.9, 0.3, I, 0.95], [0.65, 1, 0.25, D, 1], [0, 0, 0.01, B2, 0]]]
};
var FRAG = `precision highp float;uniform vec2 s;uniform float t,ph;uniform vec4 a[7];uniform vec3 c[7];
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){return (h(p)+h(p+17.3)+h(p+41.7)+h(p+73.1)-2.)*1.73;}
vec3 lin(vec3 v){return mix(v/12.92,pow((v+.055)/1.055,vec3(2.4)),step(.04045,v));}
vec3 lab(vec3 v){v=lin(v);vec3 m=vec3(dot(v,vec3(.4122214708,.5363325363,.0514459929)),dot(v,vec3(.2119034982,.6806995451,.1073969566)),dot(v,vec3(.0883024619,.2817188376,.6299787005)));m=pow(m,vec3(1./3.));
return vec3(dot(m,vec3(.2104542553,.7936177850,-.0040720468)),dot(m,vec3(1.9779984951,-2.4285922050,.4505937099)),dot(m,vec3(.0259040371,.7827717662,-.8086757660)));}
vec3 rgb(vec3 o){vec3 m=vec3(o.x+.3963377774*o.y+.2158037573*o.z,o.x-.1055613458*o.y-.0638541728*o.z,o.x-.0894841775*o.y-1.2914855480*o.z);m=m*m*m;
vec3 v=vec3(dot(m,vec3(4.0767416621,-3.3077115913,.2309699292)),dot(m,vec3(-1.2684380046,2.6097574011,-.3413193965)),dot(m,vec3(-.0041960863,-.7034186147,1.7076147010)));v=clamp(v,0.,1.);return mix(v*12.92,1.055*pow(v,vec3(1./2.4))-.055,step(.0031308,v));}
void main(){vec2 f=vec2(gl_FragCoord.x,s.y-gl_FragCoord.y);float m=max(s.x,s.y);vec2 g=vec2(n(f),n(f+211.))*.0065;vec2 p=(f-s*.5)/m+g;float A=.11,F=2.2,q=ph+t*.12;
float u=p.x+A*sin(F*2.1*p.y*3.+q)+A*.45*sin(F*5.*p.x+q*1.7+p.y*4.);float v=p.y+A*sin(F*1.7*p.x*3.+q*.6+1.)+A*.45*cos(F*4.3*p.y+u*5.+q);
float w[7];float k=0.;for(int i=0;i<7;i++){vec2 d=vec2(u,v)-(a[i].xy-.5)*s/m;w[i]=a[i].w*exp(-dot(d,d)/(a[i].z*a[i].z))+1e-9;k=max(k,w[i]);}
vec3 o=vec3(0.);float z=0.;for(int i=0;i<7;i++){float e=pow(w[i]/k,2.1);o+=e*lab(c[i]);z+=e;}o/=z;o.x+=n(f+509.)*.013;gl_FragColor=vec4(rgb(o),1.);}`;
function Frost({ mix = "light", moving = false, className, children, ...p }) {
  const ref = useRef(null), gl = useRef(null);
  const paint = (t) => {
    const s = gl.current, el = ref.current;
    if (!s || !el) return;
    const r = Math.min(devicePixelRatio || 1, moving ? 1 : 2), w = Math.max(1, Math.round(el.clientWidth * r)), h = Math.max(1, Math.round(el.clientHeight * r));
    if (el.width !== w || el.height !== h) {
      el.width = w;
      el.height = h;
      s.g.viewport(0, 0, w, h);
    }
    s.g.uniform2f(s.u("s"), w, h);
    s.g.uniform1f(s.u("t"), t);
    s.g.drawArrays(s.g.TRIANGLES, 0, 3);
  };
  useEffect(() => {
    const g = ref.current.getContext("webgl", { antialias: false, preserveDrawingBuffer: true });
    if (!g) return;
    const pr = g.createProgram();
    [[g.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"], [g.FRAGMENT_SHADER, FRAG]].forEach(([k, src]) => {
      const o = g.createShader(k);
      g.shaderSource(o, src);
      g.compileShader(o);
      g.attachShader(pr, o);
    });
    g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;
    g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    g.enableVertexAttribArray(0);
    g.vertexAttribPointer(g.getAttribLocation(pr, "p"), 2, g.FLOAT, false, 0, 0);
    const u = (n) => g.getUniformLocation(pr, n), [ph, pts] = MIX[mix] || MIX.light;
    g.uniform1f(u("ph"), ph);
    g.uniform4fv(u("a"), pts.flatMap((q) => [q[0], q[1], q[2], q[4]]));
    g.uniform3fv(u("c"), pts.flatMap((q) => q[3].map((v) => v / 255)));
    gl.current = { g, u };
    paint(0);
    const ro = new ResizeObserver(() => paint(0));
    ro.observe(ref.current);
    return () => {
      ro.disconnect();
      gl.current = null;
    };
  }, [mix]);
  useLoop(ref, paint, moving, [mix, moving]);
  return /* @__PURE__ */ React.createElement("div", { className: cx("n-frost", "n-frost-" + mix, className), ...p }, /* @__PURE__ */ React.createElement("canvas", { ref, "aria-hidden": "true" }), children && /* @__PURE__ */ React.createElement("div", { className: "n-over" }, children));
}

// src/index.jsx
var make = (P2, name, own) => {
  const mine = /* @__PURE__ */ new Set([...own, "id", "disabled"]);
  const Part = React2.forwardRef(function Part2({ className, style, children, ...props }, outer) {
    const ref = useRef2(null), live = useRef2(null), now = useRef2(null), uid2 = useId().replace(/[^\w-]/g, "_");
    const o = {}, rest2 = {};
    for (const k in props) (mine.has(k) || k === "default" + P2.value?.[0].toUpperCase() + P2.value?.slice(1) ? o : rest2)[k] = props[k];
    if (o.label === void 0 && (typeof children === "string" || typeof children === "number")) o.label = String(children);
    o.id = o.id || "n" + uid2;
    if (P2.value) {
      const d = "default" + P2.value[0].toUpperCase() + P2.value.slice(1);
      if (o[P2.value] === void 0) o[P2.value] = o[d];
      delete o[d];
    }
    now.current = o;
    const key = JSON.stringify(o, (k, v) => typeof v === "function" ? "f" : k === P2.value && v !== o ? void 0 : v);
    const html = useMemo(() => P2.html(o), [key]);
    const val = P2.value ? o[P2.value] : void 0, vkey = JSON.stringify(val);
    useEffect2(() => {
      const q = { ...now.current };
      for (const k in q) if (typeof q[k] === "function") q[k] = (...a) => now.current[k]?.(...a);
      live.current = start(P2, ref.current, q);
      return () => live.current.stop();
    }, [key]);
    const first = useRef2(true);
    useEffect2(() => {
      if (first.current) first.current = false;
      else if (props[P2.value] !== void 0) live.current.set(val);
    }, [vkey]);
    const { style: st, ...attrs } = P2.attrs({ ...o });
    const fixed = useMemo(() => attrs, [key]);
    const set = (n) => {
      ref.current = n;
      if (typeof outer === "function") outer(n);
      else if (outer) outer.current = n;
    };
    return React2.createElement(P2.tag ? P2.tag(o) : "div", {
      key,
      ...rest2,
      ...Object.fromEntries(Object.entries(fixed).map(([k, v]) => [k, k === "disabled" ? true : v])),
      className: ["n", P2.cls(o), className].filter(Boolean).join(" "),
      style: { ...st, ...style },
      ref: set,
      dangerouslySetInnerHTML: { __html: html },
      suppressHydrationWarning: true
    });
  });
  Part.displayName = name;
  return Part;
};
var Button2 = /* @__PURE__ */ make(Button, "Button", ["label", "tone", "accent", "href", "type", "onNavigate"]);
var HoldButton2 = /* @__PURE__ */ make(HoldButton, "HoldButton", ["label", "tone", "spread", "done", "onHold"]);
var Switch2 = /* @__PURE__ */ make(Switch, "Switch", ["label", "checked", "name", "onChange"]);
var Check2 = /* @__PURE__ */ make(Check, "Check", ["label", "checked", "shape", "name", "onChange"]);
var CheckList2 = /* @__PURE__ */ make(CheckList, "CheckList", ["label", "options", "value", "all", "name", "onChange"]);
var CheckBar2 = /* @__PURE__ */ make(CheckBar, "CheckBar", ["label", "options", "value", "name", "onChange"]);
var TagPicker2 = /* @__PURE__ */ make(TagPicker, "TagPicker", ["label", "options", "value", "name", "onChange"]);
var ChoiceBar2 = /* @__PURE__ */ make(ChoiceBar, "ChoiceBar", ["label", "options", "value", "name", "onChange"]);
var Radio2 = /* @__PURE__ */ make(Radio, "Radio", ["label", "options", "value", "look", "name", "onChange"]);
var Menu2 = /* @__PURE__ */ make(Menu, "Menu", ["label", "options", "value", "placeholder", "name", "onChange"]);
var Field2 = /* @__PURE__ */ make(Field, "Field", ["label", "value", "type", "rows", "hint", "error", "placeholder", "validate", "required", "autoComplete", "name", "onChange"]);
var FileUpload2 = /* @__PURE__ */ make(FileUpload, "FileUpload", ["label", "accept", "multiple", "progress", "name", "onFiles"]);
var DatePicker2 = /* @__PURE__ */ make(DatePicker, "DatePicker", ["label", "value", "from", "to", "name", "onChange"]);
var Fader2 = /* @__PURE__ */ make(Fader, "Fader", ["label", "value", "min", "max", "step", "unit", "name", "onChange"]);
var FaderSet2 = /* @__PURE__ */ make(FaderSet, "FaderSet", ["label", "items", "value", "onChange"]);
var Dial2 = /* @__PURE__ */ make(Dial, "Dial", ["label", "value", "min", "max", "step", "unit", "name", "onChange"]);
var Message2 = /* @__PURE__ */ make(Message, "Message", ["open", "title", "text", "seconds", "corner", "onClose"]);
var Dialog2 = /* @__PURE__ */ make(Dialog, "Dialog", ["open", "title", "text", "action", "cancel", "done", "hold", "onAction", "onClose"]);
var Loader2 = /* @__PURE__ */ make(Loader, "Loader", ["look", "size", "label"]);
var Progress2 = /* @__PURE__ */ make(Progress, "Progress", ["look", "value", "label"]);
var Status2 = /* @__PURE__ */ make(Status, "Status", ["label", "value", "names", "name", "onChange"]);
var Tags2 = /* @__PURE__ */ make(Tags, "Tags", ["label", "options", "onRemove"]);
var TipButton2 = /* @__PURE__ */ make(TipButton, "TipButton", ["label", "tip", "onClick"]);
var SiteNav2 = /* @__PURE__ */ make(SiteNav, "SiteNav", ["label", "name", "home", "links", "current", "onNavigate"]);
var Steps2 = /* @__PURE__ */ make(Steps, "Steps", ["label", "items", "value", "look", "buttons", "onChange"]);
var Pages2 = /* @__PURE__ */ make(Pages, "Pages", ["label", "total", "value", "onChange"]);
var Accordion2 = /* @__PURE__ */ make(Accordion, "Accordion", ["items", "open"]);
var Table2 = /* @__PURE__ */ make(Table, "Table", ["label", "columns", "rows", "value", "widths", "onChange"]);
var Card2 = /* @__PURE__ */ make(Card, "Card", ["title", "text", "href", "look", "second", "onNavigate"]);
var SiteFooter2 = /* @__PURE__ */ make(SiteFooter, "SiteFooter", ["label", "name", "line", "groups", "onNavigate"]);
var Rings = /* @__PURE__ */ make(Ripple, "Rings", ["tone", "zoom", "x", "y", "moving", "speed"]);
function Ripple2({ tone = "paper", zoom, x: x2, y, moving, speed, className, children, ...p }) {
  return /* @__PURE__ */ React2.createElement("div", { className: "n-ripple n-ripple-" + tone + (className ? " " + className : ""), ...p }, /* @__PURE__ */ React2.createElement(Rings, { ...{ tone, zoom, x: x2, y, moving, speed } }), children && /* @__PURE__ */ React2.createElement("div", { className: "n-over" }, children));
}
export {
  Accordion2 as Accordion,
  Button2 as Button,
  Card2 as Card,
  Check2 as Check,
  CheckBar2 as CheckBar,
  CheckList2 as CheckList,
  ChoiceBar2 as ChoiceBar,
  DatePicker2 as DatePicker,
  Dial2 as Dial,
  Dialog2 as Dialog,
  Fader2 as Fader,
  FaderSet2 as FaderSet,
  Field2 as Field,
  FileUpload2 as FileUpload,
  Frost,
  HoldButton2 as HoldButton,
  Icon,
  Loader2 as Loader,
  Lockup,
  Mark,
  Menu2 as Menu,
  Message2 as Message,
  Pages2 as Pages,
  Progress2 as Progress,
  Radio2 as Radio,
  Ripple2 as Ripple,
  SiteFooter2 as SiteFooter,
  SiteNav2 as SiteNav,
  Status2 as Status,
  Steps2 as Steps,
  Switch2 as Switch,
  Table2 as Table,
  TagPicker2 as TagPicker,
  Tags2 as Tags,
  TipButton2 as TipButton,
  iconNames,
  mount
};
