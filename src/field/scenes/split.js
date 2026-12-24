/**
 * Ultron: one body that parts. Pieces pull away, work on their own and are
 * taken back in, and the join glows. A click parts it further.
 */
import { solid } from "../solid.js";
const N = 6;

export default {
  title: "Split",
  threshold: 0.9,
  glow: 0.6,
  base: 0.45,
  enter: 1100,
  make() {
    const ball = new Float32Array(N * 4), kick = new Float32Array(N);
    let next = 0, hush = 0;
    return {
      press() {
        for (let k = 0; k < 3; k++) kick[next++ % N] = 1;
        hush = 1;
      },
      step(dt, t, F) {
        hush = Math.max(0, hush - F.real * 0.7);
        for (let i = 0; i < N; i++) {
          kick[i] = Math.max(0, kick[i] - F.real * 0.42);
          const k = kick[i], thrown = Math.sin(Math.PI * Math.min(1, (1 - k) * 1.05)) * (k > 0 ? 1 : 0);
          const own = Math.max(0, Math.sin(t * 0.42 + i * 2.1)) ** 1.5;
          const r = 0.35 + 0.8 * Math.max(own, thrown), a = i * 2.4 + t * (0.3 + 0.05 * i), b = Math.sin(i * 1.7 + t * 0.23) * 0.9;
          ball.set([Math.cos(a) * Math.cos(b) * r, Math.sin(b) * r, Math.sin(a) * Math.cos(b) * r, 0.2 + 0.035 * (i % 3)], i * 4);
        }
      },
      uniforms: () => ({ BALL: { v4: ball }, HUSH: hush }),
    };
  },
  frag: solid({
    head: `uniform vec4 BALL[${N}];uniform float HUSH;float join;`,
    map: `join=0.;float d=length(p)-.56*(1.-.12*HUSH)*mix(.2,1.,eo(0.,.7))-.02*sin(p.y*7.+T*1.7)*sin(p.x*6.-T);
 for(int i=0;i<${N};i++){float b=length(p-BALL[i].xyz)-BALL[i].w*eo(.1,.7),k=.34,h=max(k-abs(d-b),0.)/k;join=max(join,h);d=min(d,b)-h*h*k*.25;}return d;`,
    paint: `map(x);float j=ss(.45,1.,join)*(1.-.35*l);float band=.5+.5*sin(n.y*9.+n.x*3.+T*.3);
 return mix(INK*(.03+.75*l*l+.16*band*(1.-l)+1.1*g),ACC*(.35+1.2*l+.5*g),j);`,
    size: 0.31,
    turn: "T*.08",
  }),
};
