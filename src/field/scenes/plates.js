/**
 * Interlude: a stack of square plates, each turning a little slower than the
 * one above. They drift out of line and, in time, back into it. A click sends
 * a turn down through the stack.
 */
import { solid } from "../solid.js";

export default {
  title: "Plates",
  threshold: 0.9,
  glow: 0.55,
  base: 0.5,
  enter: 1200,
  make() {
    let go = 9;
    return {
      press: () => (go = 0),
      step: (dt, t, F) => void (go = Math.min(9, go + F.real)),
      uniforms: () => ({ GO: go }),
    };
  },
  frag: solid({
    head: `uniform float GO;const float H=.125;
float slot(float y){return clamp(round(y/H),-9.,9.);}
float angle(float i){return T*.1+i*.16*sin(T*.21)+PI*.5*ss(0.,1.,(GO-(9.-i)*.07)/1.3);}
float plate(vec3 p,float i){float k=eo(.03*(i+9.),.6),w=.66+.2*cos(i*.33+T*.35);p.y-=i*H*k;p.xz=rot(angle(i))*p.xz;vec3 e=abs(p)-vec3(w*k,.034,w*k);return length(max(e,0.))+min(max(e.x,max(e.y,e.z)),0.);}`,
    map: `float i=slot(p.y);return min(plate(p,i),min(plate(p,clamp(i+1.,-9.,9.)),plate(p,clamp(i-1.,-9.,9.))));`,
    paint: `float i=slot(x.y),at=9.-mod(T*1.6,26.);float hot=exp(-sq((i-at)/.9));return mix(INK*(.04+1.*l+.25*g),ACC*(.5+1.3*l),hot);`,
    tilt: ".5",
    turn: ".6",
    size: 0.268,
    far: 1.75,
    pace: 0.7,
    steps: 96,
  }),
};
