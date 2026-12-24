/**
 * Interlude: straight lines between two circles. As one circle turns, the
 * lines draw in to a waist and open again, slowly, like breath. A click turns
 * it through and out the other side.
 */
import { glide } from "../glide.js";
import { solid } from "../solid.js";

export default {
  title: "Strands",
  threshold: 0.9,
  glow: 0.6,
  base: 0.5,
  enter: 1200,
  make() {
    const side = glide(1, 1.6);
    return {
      press: () => (side.to = -side.to),
      step: (dt, t, F) => side.step(F.real),
      uniforms: () => ({ SIDEWAYS: side.v }),
    };
  },
  frag: solid({
    head: `uniform float SIDEWAYS;const float N=40.;
float twist(){return SIDEWAYS*(2.25+.4*sin(T*.4))*eo(.2,1.1);}
// where the line that starts at angle 0 is at height h, 0 to 1
vec2 at(float h){float w=twist();return mix(vec2(1.,0.),vec2(cos(w),sin(w)),h)*.98;}`,
    map: `float h=clamp(p.y/2.3+.5,0.,1.);vec2 o=at(h);float a0=atan(o.y,o.x),r=length(o),a=atan(p.z,p.x)-a0;a=(a-2.*PI/N*round(a/(2.*PI/N)));
 float l=length(p.xz);vec2 v=vec2(l*cos(a)-r,l*sin(a));float tn=2.*sin(twist()*.5)*.98/2.3;
 float z=.024*eo(.0,.6),d=length(v)/sqrt(1.+tn*tn)-z;return max(d,abs(p.y)-1.15*eo(0.,.9));`,
    paint: `float r=length(x.xz),hot=ss(.62,.2,r),run=exp(-sq((x.y-1.3+mod(T*.5,3.4))/.16));return mix(INK*(.22+.95*l+.4*g),ACC*(.8+1.1*l),clamp(hot+run,0.,1.));`,
    tilt: ".3+.06*sin(T*.23)",
    turn: "T*.14",
    size: 0.268,
    far: 1.75,
    pace: 0.7,
    steps: 96,
  }),
};
