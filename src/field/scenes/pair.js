/**
 * Ostra: two strands of the same weight wound round each other in a closed
 * loop. Wherever one goes the other is opposite. A click winds them on.
 */
import { glide } from "../glide.js";
import { solid } from "../solid.js";

export default {
  title: "Pair",
  threshold: 0.9,
  glow: 0.6,
  base: 0.45,
  enter: 1200,
  make() {
    const wind = glide(0, 2.2);
    return {
      press: () => (wind.to += 1),
      step: (dt, t, F) => wind.step(F.real),
      uniforms: () => ({ WIND: wind.v }),
    };
  },
  frag: solid({
    head: `uniform float WIND;float which;`,
    map: `float a=atan(p.z,p.x);vec2 u=rot(a*4.+T*.35+WIND*2.*PI)*vec2(length(p.xz)-.9,p.y);which=u.x;if(u.x<0.)u=-u;u.x-=.2;
 float k=eo(.0,.9);vec2 e=abs(u)-vec2(.1,.15)*k;return length(max(e,0.))+min(max(e.x,e.y),0.)-.03*k;`,
    paint: `map(x);return which>0.?INK*(.04+1.05*l+.5*g):ACC*(.22+1.25*l)+INK*.35*g;`,
    tilt: ".72+.08*sin(T*.27)",
    turn: "T*.12",
    size: 0.31,
    pace: 0.55,
    steps: 110,
  }),
};
