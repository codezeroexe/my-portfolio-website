/**
 * One node for each skill, joined to the ones around it. Choosing a skill turns
 * its node to the front and lights it with everything it is tied to; a click on
 * the field does the same for the nearest node.
 */
import { glide } from "../glide.js";

const N = 27, LINKS = 48;
const nodes = Array.from({ length: N }, (_, i) => {
  // spread evenly over a ball, a few of them pulled inward
  const y = 1 - (2 * i + 1) / N, a = i * 2.39996, r = Math.sqrt(1 - y * y), k = i % 4 === 1 ? 0.62 : 1;
  return [Math.cos(a) * r * k, y * k, Math.sin(a) * r * k];
});
const links = [];
{
  const all = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < i; j++) all.push([Math.hypot(...nodes[i].map((v, k) => v - nodes[j][k])), i, j]);
  all.sort((a, b) => a[0] - b[0]);
  const count = new Array(N).fill(0);
  for (const [, i, j] of all) {
    if (links.length === LINKS) break;
    if (count[i] > 3 || count[j] > 3) continue;
    count[i]++;
    count[j]++;
    links.push([i, j]);
  }
}

export default {
  title: "Web",
  threshold: 0.9,
  glow: 0.65,
  base: 0.45,
  enter: 1000,
  make() {
    const yaw = glide(0.4, 3.2), pitch = glide(0.35, 3.2);
    const lit = new Float32Array(N), at = nodes.map(() => [0, 0, 0, 1]);
    const v4 = new Float32Array(N * 4), l4 = new Float32Array(LINKS * 4), h4 = new Float32Array(LINKS);
    let was = -1, near = -1, held = 0;
    const scale = (F) => Math.min(F.W * (F.opt.align === "center" ? 1 : 0.6), F.H) * (F.opt.align === "center" ? 0.33 : 0.42);
    return {
      press(x, y) {
        let best = 1e9;
        at.forEach((p, i) => {
          const d = Math.hypot(p[0] - x, p[1] - y);
          if (d < best) [best, near] = [d, i];
        });
        held = 3;
      },
      step(dt, t, F) {
        held -= F.real;
        const on = held > 0 ? near : F.pin;
        if (on !== was && on >= 0 && on < N) {
          const [x, y, z] = nodes[on];
          const to = Math.atan2(-x, z), full = 2 * Math.PI;
          yaw.to = to + Math.round((yaw.v - to) / full) * full;
          pitch.to = Math.atan2(y, Math.hypot(x, z)) * 0.85;
        }
        if (on < 0) {
          yaw.to += F.real * 0.16;
          pitch.to = 0.35;
        }
        was = on;
        yaw.step(F.real);
        pitch.step(F.real);
        const s = scale(F), cx = F.focusX() * F.W, cy = F.focusY() * F.H;
        const [cy1, sy1, cp, sp] = [Math.cos(yaw.v), Math.sin(yaw.v), Math.cos(pitch.v), Math.sin(pitch.v)];
        nodes.forEach(([x, y, z], i) => {
          lit[i] += ((on === i ? 1 : 0) - lit[i]) * Math.min(1, F.real * 7);
          const x1 = x * cy1 + z * sy1, z1 = z * cy1 - x * sy1, y1 = y * cp - z1 * sp, z2 = z1 * cp + y * sp;
          const k = 4 / (4 - z2);
          at[i] = [cx + x1 * k * s, cy - y1 * k * s, z2, k];
        });
        // furthest first, so that nearer ones are drawn over them
        [...at.keys()].sort((a, b) => at[a][2] - at[b][2]).forEach((i, o) => v4.set([at[i][0], at[i][1], at[i][2], lit[i]], o * 4));
        links.forEach(([i, j], o) => {
          l4.set([at[i][0], at[i][1], at[j][0], at[j][1]], o * 4);
          h4[o] = Math.round((at[i][2] + at[j][2]) * 50 + 200) + Math.min(0.99, Math.max(lit[i], lit[j]));
        });
      },
      uniforms: (F) => ({ NODE: { v4 }, LINK: { v4: l4 }, HOT: { v4: h4 }, SC: scale(F) }),
    };
  },
  frag: `
uniform vec4 NODE[${N}],LINK[${LINKS}],HOT[${LINKS / 4}];uniform float SC;
vec4 scene(vec2 p){
 vec3 c=stars(p,58.,.12,.3)*.4;float grow=eo(.15,1.);
 for(int i=0;i<${LINKS};i++){vec4 l=LINK[i];float h=HOT[i/4][i%4],hot=fract(h),z=(floor(h)-200.)/100.;vec2 f=l.zw-l.xy,e=p-l.xy;float o=clamp(dot(e,f)/dot(f,f),0.,1.);
  float d=length(e-f*o)/PX,n=.5+.5*z;float w=mix(.55+.35*n,1.5,hot);float in1=step(abs(o-.5),.5*grow);
  // now and then something passes along a link
  float run=exp(-sq((o-fract(T*.22+h1(i,3)))*14.))*step(.55,h1(i,8));
  c=max(c,mix(INK*(.12+.5*n*n+.9*run*n),ACC*1.5,step(.5,hot))*exp(-sq(d/w))*in1);}
 for(int i=0;i<${N};i++){vec4 n=NODE[i];float k=4./(4.-n.z),f=.5+.5*n.z;float r=SC*k*(.075+.065*n.w)*bk(.02*float(i),.45+.02*float(i));
  vec2 d=(p-n.xy)/r;float l=length(d);if(l<1.){vec3 m=vec3(d.x,-d.y,sqrt(1.-l*l));float li=max(0.,dot(m,normalize(vec3(-.5,.7,.55))));
    c=n.w>.5?ACC*(.4+1.5*li):INK*(.06+(.25+.95*f)*li+.5*pw(li,20.)*f);}
  else if(n.w>.01){float o=abs(l-1.7)*r/PX;c=max(c,ACC*1.4*n.w*exp(-o*o));c+=ACC*.35*n.w*exp(-(l-1.)*1.8);}}
 return vec4(c*seg(0.,.15),0.);
}`,
};
