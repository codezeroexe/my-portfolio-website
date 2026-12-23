/**
 * Square doorways, one inside the next, leading to a red light. The way bends
 * slowly, and every few seconds a quarter turn runs down it, door by door. A
 * click rushes forward through them.
 */
import { glide } from "../glide.js";

export default {
  title: "Passage",
  threshold: 0.9,
  glow: 0.7,
  base: 0.5,
  enter: 1000,
  make() {
    const rush = glide(0, 4);
    let gone = 5, held = 0;
    return {
      press: () => (held = 0.7),
      step(dt, t, F) {
        held -= F.real;
        rush.to = held > 0 ? 1 : 0;
        rush.step(F.real);
        gone += F.real * (0.16 + 5.5 * rush.v);
      },
      uniforms: () => ({ GO: gone, RUSH: rush.v }),
    };
  },
  frag: `
uniform float GO,RUSH;
vec4 scene(vec2 p){
 vec2 q=vec2(p.x-FX,FY-p.y)/R.y*2.;float asp=max(1.,length(vec2(R.x,R.y))/R.y);
 float f=fract(GO),e=PX/R.y*2.;vec3 c=ACC*1.5;float grow=eo(0.,1.);
 vec2 bend=vec2(.62*asp*sin(T*.23),.3*sin(T*.31+1.))*(1.-.6*RUSH);float beat=fract(T*.17)*2.6;
 for(int i=0;i<24;i++){float d=float(i)+1.-f;float z=pow(.815,d),h=asp*1.75*z;
  // a square looks the same after a quarter turn, so each one starts the next as if new
  float k=sat(beat-d*.055);float an=PI*.5*k*k*k*(k*(k*6.-15.)+10.)+.05*d;
  vec2 u=rot(an)*(q-bend*(1.-z)*(1.-z));vec2 a=abs(u);float m=max(a.x,a.y);
  if(m>h){ // this is the doorway the eye stops at
   float far=d/24.,x=(m-h)/h;vec2 nn=a.x>a.y?vec2(sign(u.x),0.):vec2(0.,sign(u.y));vec2 w=transpose(rot(an))*nn;
   float side=.5+.5*dot(w,normalize(vec2(-.5,.85)));float mov=4.*k*(1.-k);
   float l=(.04+.5*side*side)*exp(-x*3.2)*(.25+1.3*far)+(.8+1.2*mov)*exp(-(m-h)/(e*1.2))*(.35+.9*far);
   float red=step(.54-.3*RUSH,far);c=mix(INK,ACC*1.3,red)*l*step(1.-far,grow*1.05);break;}}
 return vec4(c*seg(0.,.15),0.);
}`,
};
