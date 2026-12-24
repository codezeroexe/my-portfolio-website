/**
 * Dithergrain: a world inside a sphere that keeps redrawing itself, one
 * folded surface with light at the centre. A click opens it up.
 */
import { solid } from "../solid.js";

export default {
  title: "Maze",
  threshold: 0.9,
  glow: 0.65,
  base: 0.45,
  enter: 1200,
  make() {
    let open = 0, push = 0, flow = 0;
    return {
      press: () => (push = 1),
      step(dt, t, F) {
        push = Math.max(0, push - F.real * 0.55);
        open += (Math.sin(Math.PI * push) - open) * Math.min(1, F.real * 6);
        flow += F.real * (0.45 + 1.8 * open);
      },
      uniforms: () => ({ OPEN: open, FLOW: flow }),
    };
  },
  frag: solid({
    head: `uniform float OPEN,FLOW;`,
    map: `float r=length(p),ball=r-1.12*mix(.3,1.,eo(0.,.8));if(ball>.12)return ball;float k=5.4-1.3*OPEN;vec3 w=p*k+vec3(FLOW,FLOW*.6,-FLOW*.4);
 float g=abs(dot(sin(w),cos(w.yzx)))/k*.72-.045*(1.-.45*OPEN);return max(max(ball,g),.3-r);`,
    paint: `float r=length(x),in1=ss(1.02,.45,r),rim=ss(1.09,1.115,r);return mix(INK*(.03+.95*l+.6*g),ACC*(.45+1.3*l+.4*g)*(.4+in1),ss(.1,.75,in1))+INK*rim*(.12+.45*l);`,
    back: `c+=ACC*.25*exp(-dot(q,q)*2.);`,
    size: 0.3,
    far: 1.3,
    turn: "T*.13",
    steps: 96,
  }),
};
