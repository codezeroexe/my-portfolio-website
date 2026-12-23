/**
 * Slot 2: rings inside rings, each turning on its own axis round a red core. A
 * click brings them all into one plane, and the next one lets them go.
 */
import { glide } from "../glide.js";

export default {
  title: "Gimbal",
  threshold: 0.9,
  glow: 0.65,
  base: 0.5,
  enter: 1000,
  make() {
    const flat = glide(0, 3);
    let turn = 2;
    return {
      press: () => (flat.to = 1 - flat.to),
      step(dt, t, F) {
        turn += dt * 0.42;
        flat.step(F.real);
      },
      uniforms: () => ({ TURN: turn, FLAT: flat.v }),
    };
  },
  frag: `
uniform float TURN,FLAT;
mat3 G[4];
mat3 turn(vec3 a,float t){float c=cos(t),s=sin(t);a=normalize(a);return mat3(c+a.x*a.x*(1.-c),a.y*a.x*(1.-c)+a.z*s,a.z*a.x*(1.-c)-a.y*s,a.x*a.y*(1.-c)-a.z*s,c+a.y*a.y*(1.-c),a.z*a.y*(1.-c)+a.x*s,a.x*a.z*(1.-c)+a.y*s,a.y*a.z*(1.-c)-a.x*s,c+a.z*a.z*(1.-c));}
float band(vec3 p,float r){vec2 e=abs(vec2(length(p.xy)-r,p.z))-vec2(.055,.1);return length(max(e,0.))+min(max(e.x,e.y),0.)-.008;}
vec2 body(vec3 p){vec2 d=vec2(length(p)-.235,1.);for(int i=0;i<4;i++){float b=band(G[i]*p,1.18-.235*float(i));if(b<d.x)d=vec2(b,0.);}return d;}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.05:.6),R.y)*.36;vec2 q=vec2(p.x-FX,FY-p.y)/s;vec3 c=stars(p,58.,.12,.3)*.4;
 float loose=1.-FLAT;
 for(int i=0;i<4;i++){float f=float(i);float w=(TURN*(1.-.17*f)*(i%2==0?1.:-1.)+f*1.3);w-=floor(w/(2.*PI)+.5)*2.*PI;
  G[i]=turn(vec3(sin(f*2.1+.4),cos(f*2.1+.4),.25),w*loose*bk(.05*f,.6+.1*f))*turn(vec3(.75,-.5,.1),.95);}
 if(length(q)<1.6){const float D=5.4;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q,0.)-ro);float t=D-1.7;vec2 d=vec2(0.);bool hit=false;
  for(int i=0;i<70;i++){d=body(ro+rd*t);if(d.x<.0015){hit=true;break;}t+=d.x*.95;if(t>D+1.7)break;}
  if(hit){vec3 x=ro+rd*t;vec2 e=vec2(.002,-.002);vec3 n=normalize(e.xyy*body(x+e.xyy).x+e.yyx*body(x+e.yyx).x+e.yxy*body(x+e.yxy).x+e.xxx*body(x+e.xxx).x);
   vec3 L=normalize(vec3(-.5,.75,.6));float di=max(0.,dot(n,L));
   if(d.y>.5)c=ACC*(.35+1.5*pw(max(0.,dot(n,-rd)),1.5));
   else{ // brushed metal, with the core's light on whatever faces it
    float sh=1.;for(float k=.06;k<1.6;k*=1.45)sh=min(sh,sat(body(x+n*.01+L*k).x/k*7.));
    vec3 hv=normalize(L-rd);c=INK*(.035+.62*di*sh+1.3*pw(max(0.,dot(n,hv)),24.)*sh+.35*pw(1.-max(0.,-dot(n,rd)),3.));
    float in1=max(0.,dot(n,-normalize(x)));c=mix(c,ACC*1.1*in1/(dot(x,x)*1.6+.25),step(.35,in1)*step(di*sh,.45));}}
 }
 return vec4(c*seg(0.,.15),0.);
}`,
};
