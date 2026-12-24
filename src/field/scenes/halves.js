/**
 * Ostra: two halves cut to fit only each other. They part a little, turn and
 * close without a gap, as an account does. A click pulls them wide.
 */
import { solid } from "../solid.js";

export default {
  title: "Halves",
  threshold: 0.9,
  glow: 0.6,
  base: 0.45,
  enter: 1200,
  make() {
    let pull = 0, gap = 0;
    return {
      press: () => (pull = 1.1),
      step(dt, t, F) {
        pull = Math.max(0, pull - F.real);
        const to = pull > 0 ? 0.75 : 0.3 * (0.5 + 0.5 * Math.sin(t * 0.6 + 0.6));
        gap += (to - gap) * Math.min(1, F.real * 4.5);
      },
      uniforms: () => ({ GAP: gap }),
    };
  },
  frag: solid({
    head: `uniform float GAP;
float bx(vec3 p,vec3 b){vec3 e=abs(p)-b;return length(max(e,0.))+min(max(e.x,max(e.y,e.z)),0.);}
// the cut: a wave, as high on one side as it is low on the other
float cut(vec2 u){return .36*sin(u.x*3.1+u.y*1.2)*cos(u.y*1.5)+.1*sin(u.y*4.-u.x);}
float one(vec3 p,float s){p.y-=s*(GAP*.5+(1.-eo(0.,.9))*1.2);float b=bx(p,vec3(.84));if(b>.3)return b;return max(b,s*(cut(p.xz)-p.y)*.6);}`,
    map: `return min(one(p,1.),one(p,-1.));`,
    paint: `float s=one(x,1.)<one(x,-1.)?1.:-1.;vec3 y=x;y.y-=s*(GAP*.5+(1.-eo(0.,.9))*1.2);float edge=.84-max(abs(y.x),max(abs(y.y),abs(y.z)));
 float in1=ss(.004,.012,edge)*ss(.0,.05,GAP);float seam=ss(.03,.012,abs(y.y-cut(y.xz)));return mix(INK*(.05+(s>0.?1.05:.5)*l+.25*g),ACC*(.45+1.4*l),max(in1,seam*.9));`,
    tilt: ".48",
    turn: "T*.16+.6",
    size: 0.28,
    far: 1.85,
    pace: 0.8,
    steps: 110,
  }),
};
