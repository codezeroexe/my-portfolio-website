/**
 * Square doorways, one inside the next, each turned a little further, leading
 * to a red light. A click winds the whole passage the other way.
 */
import { glide } from "../glide.js";

export default {
  title: "Passage",
  threshold: 0.9,
  glow: 0.7,
  base: 0.5,
  enter: 1000,
  make() {
    const wind = glide(1, 2.6);
    return {
      press: () => (wind.to = -wind.to),
      step: (dt, t, F) => wind.step(F.real),
      uniforms: () => ({ WIND: wind.v }),
    };
  },
  frag: `
uniform float WIND;
vec4 scene(vec2 p){
 vec2 q=vec2(p.x-FX,FY-p.y)/R.y*2.;float asp=max(1.,length(vec2(R.x,R.y))/R.y);
 float go=T*.11,f=fract(go);int n=int(floor(go));float ph=asp*1.55,e=PX/R.y*2.;vec3 c=ACC*1.5;float grow=eo(0.,1.);
 for(int i=0;i<22;i++){float d=float(i)+1.-f;float h=asp*1.45*pow(.815,d);vec2 u=rot(WIND*.115*d+.1*sin(T*.13))*q;vec2 a=abs(u);float m=max(a.x,a.y);
  if(m>h){ // this is the doorway the eye stops at
   float far=d/22.,x=(m-h)/h;vec2 nn=a.x>a.y?vec2(sign(u.x),0.):vec2(0.,sign(u.y));vec2 w=transpose(rot(WIND*.115*d+.1*sin(T*.13)))*nn;
   float side=.5+.5*dot(w,normalize(vec2(-.5,.85)));
   float lit=(.05+.5*side*side)*exp(-x*3.2)*(.25+1.3*far)+.8*exp(-(m-h)/(e*1.2))*(.35+.9*far);
   float red=step(.5,far);c=mix(INK,ACC*1.3,red)*lit*step(1.-far,grow*1.05);break;}}
 return vec4(c*seg(0.,.15),0.);
}`,
};
