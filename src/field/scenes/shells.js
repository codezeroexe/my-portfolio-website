/**
 * Ultron: shells round a lit core, each turning its own way, so the core is
 * sometimes hidden and sometimes heard. A click swings them all open.
 */
import { solid } from "../solid.js";

export default {
  title: "Shells",
  threshold: 0.9,
  glow: 0.7,
  base: 0.45,
  enter: 1200,
  make() {
    let hold = 0, open = 0, voice = 0;
    return {
      press: () => (hold = 1.5),
      step(dt, t, F) {
        const s = F.real;
        hold = Math.max(0, hold - s);
        open += ((hold > 0 ? 1 : 0) - open) * Math.min(1, s * 3.2);
        voice += (Math.max(open, 0.35 + 0.35 * Math.sin(t * 3.1) * Math.sin(t * 1.3)) - voice) * Math.min(1, s * 7);
      },
      uniforms: () => ({ OPEN: open, VOICE: voice }),
    };
  },
  frag: solid({
    head: `uniform float OPEN,VOICE;int part;
vec3 way(int i){float k=float(i),a=T*(.34-.07*k)*(i%2==0?1.:-1.)+k*2.1,b=.7*sin(T*.19+k*1.3);vec3 d=vec3(cos(a)*cos(b),sin(b),sin(a)*cos(b));return normalize(mix(d,vec3(.5,.62,.6),.86*OPEN));}`,
    map: `float r=length(p),d=r-.25*(1.+.22*VOICE)*bk(0.,.6);part=9;
 for(int i=0;i<4;i++){float k=float(i),R0=(.5+.2*k+.05*OPEN*k)*eo(.1*k,.6+.12*k);float s=max(abs(r-R0)-.028,dot(p,way(i))-R0*(-.02-.05*k));if(s<d){d=s;part=i;}}return d;`,
    paint: `map(x);if(part==9)return ACC*(.8+.9*l+.7*VOICE)+INK*.5*g;float r=length(x);bool in1=dot(n,x)<0.;
 return INK*(.04+(in1?.4:1.05)*l+.5*g)+(in1?ACC*(.12+.5*VOICE)*(.5/r):vec3(0.));`,
    back: `c+=ACC*.18*VOICE*exp(-dot(q,q)*1.2);`,
    tilt: ".25",
    turn: ".2*sin(T*.2)",
    size: 0.3,
    far: 1.45,
    steps: 96,
  }),
};
