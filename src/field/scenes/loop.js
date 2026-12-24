/**
 * Dithergrain: a surface of grain that never stops arriving. Squares stream
 * over a ring and down through its middle, without an end. A click winds it.
 */
import { glide } from "../glide.js";
import { solid } from "../solid.js";

export default {
  title: "Loop",
  threshold: 0.9,
  glow: 0.6,
  base: 0.45,
  enter: 1200,
  make() {
    const wind = glide(0, 2);
    let flow = 0;
    return {
      press: () => (wind.to += 1),
      step(dt, t, F) {
        wind.step(F.real);
        flow += F.real * (0.32 + 1.6 * Math.min(1, Math.abs(wind.to - wind.v)));
      },
      uniforms: () => ({ WIND: wind.v, FLOW: flow % 1000 }),
    };
  },
  frag: solid({
    head: `uniform float WIND,FLOW;`,
    map: `float a=atan(p.z,p.x),w=.4*(1.+.16*sin(a*3.+T*.5+WIND*2.*PI))*eo(.1,.8);return length(vec2(length(p.xz)-.86,p.y))-w;`,
    paint: `float a=atan(x.z,x.x),r=length(x.xz)-.86,b=atan(x.y,r);
 vec2 u=vec2(a*24./(2.*PI)+b*3./(2.*PI)*4.,b*14./(2.*PI)+FLOW*2.);float in1=ss(0.,1.,.5-.5*cos(b)); // 1 on the inside
 vec2 f=abs(fract(u)-.5);float z=mix(.47,.2,ss(0.,1.,.5+.5*sin(a*2.-T*.6+b)));float on=step(max(f.x,f.y),z);
 return mix(INK*(.05+1.15*l+.6*g),ACC*(.45+1.2*l+.4*g),ss(.55,.9,in1))*mix(.05,1.,on);`,
    tilt: ".78+.08*sin(T*.3)",
    turn: "T*.1",
    size: 0.32,
  }),
};
