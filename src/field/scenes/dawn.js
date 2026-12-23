/**
 * The first light over the edge of a planet, seen from orbit. Nothing in it
 * travels or turns: clouds drift slowly and the light breathes. A click lets
 * the sun come up for a moment, and it sinks back.
 */
import { glide } from "../glide.js";

export default {
  title: "Dawn",
  threshold: 0.85,
  glow: 0.75,
  base: 0.5,
  enter: 1200,
  make() {
    const up = glide(0, 1.6);
    let held = 0;
    return {
      press: () => (held = 1.6),
      step(dt, t, F) {
        held -= F.real;
        up.to = held > 0 ? 1 : 0;
        up.step(F.real);
      },
      uniforms: () => ({ UP: up.v }),
    };
  },
  frag: `
uniform float UP;
vec4 scene(vec2 p){
 float rad=max(R.x*.8,R.y*1.05),u=min(R.y,R.x*1.5);vec2 q=vec2(p.x-FX,p.y-FY-rad);
 float r=length(q),d=(r-rad)/u,an=atan(q.x,-q.y)*rad/u; // height over the edge, and the way along it
 float come=eo(0.,1.),lift=UP*.085-.05*(1.-come),br=1.+.05*sin(T*.5);
 vec2 s=vec2(an,d-lift);float sd=length(s);
 float white=0.,red=0.,hue=0.;
 if(d>0.){
  float side=exp(-sq(an/(.62+.3*UP)));
  white=.95*exp(-d/.006)*(.18+side)+.1*exp(-d/.05)*side;
  red=(1.25*exp(-pw(sd/.135,1.))+.62*exp(-d/.045)*exp(-sq(an/(.5+.35*UP))))*br*(1.+.35*UP);
  hue=step(white,red);float sun=ss(.062,.056,sd);white=mix(white,1.6,sun);hue*=1.-step(.5,sun);
 }else{
  // the ground: seen at a slant near the edge, so clouds draw out along it
  float k=r/rad,z=sqrt(max(0.,1.-k*k));vec3 n=vec3(q/rad,z);
  float cl=.5+.5*fb(vec3(n.x*7.+T*.012,n.y*7.,z*7.),4)*1.5;cl=ss(.42,.85,cl);
  float near=exp(d/.16),side=exp(-sq(an/(.75+.35*UP)));
  white=(.05+.75*cl)*near*side*.8+.5*exp(d/.006)*side;
  // red under the sun, grain by grain into white further off
  float f=exp(-sq(an/(.36+.3*UP)))*exp(d/.13);hue=step(h1(ivec2(gl_FragCoord.xy)),1.25*f-.1);
  red=white*(1.5+.6*UP)*br+.18*f;
 }
 vec3 c=mix(INK*white,ACC*1.5*red,hue);
 if(d>0.)c+=stars(p,54.,.14,.25)*.7*(1.-sat(max(white,red)));
 return vec4(c*come*seg(0.,.2),0.);
}`,
};
