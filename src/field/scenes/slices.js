/**
 * Slot 4: a sphere cut into plates that slide over one another. A click lifts
 * them apart and shows the red one in the middle; the next closes it.
 */
import { glide } from "../glide.js";

export default {
  title: "Slices",
  threshold: 0.9,
  glow: 0.65,
  base: 0.5,
  enter: 1000,
  make() {
    const lift = glide(0, 3.2);
    return {
      press: () => (lift.to = 1 - lift.to),
      step: (dt, t, F) => lift.step(F.real),
      uniforms: () => ({ LIFT: lift.v }),
    };
  },
  frag: `
uniform float LIFT;
const int N=11;
vec2 body(vec3 p){
 vec2 d=vec2(1e3,0.);float open=mix(1.,1.62,LIFT),st=.182*open*mix(1.5,1.,bk(0.,.8));
 float at=p.y/st+5.;int m=int(floor(at+.5));
 for(int j=-1;j<=1;j++){int i=m+j;if(i<0||i>=N)continue;float f=float(i)-5.,y=f*.182;float r=sqrt(max(.02,1.02-y*y));
  vec2 o=.11*(1.-.5*LIFT)*vec2(sin(T*.55+f*.62),cos(T*.43+f*.5));vec3 z=p-vec3(o.x,f*st,o.y);
  vec2 e=vec2(length(z.xz)-r,abs(z.y)-.066);float b=length(max(e,0.))+min(max(e.x,e.y),0.)-.012;if(b<d.x)d=vec2(b,i==5?1.:0.);}
 return d;}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.05:.6),R.y)*mix(.4,.3,LIFT);vec2 q=rot(.3)*(vec2(p.x-FX,FY-p.y)/s);vec3 c=stars(p,58.,.12,.3)*.4;
 if(abs(q.x)<1.5&&abs(q.y)<2.1){const float D=6.;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q,0.)-ro);mat2 A=rot(.5+.08*sin(T*.3));ro.yz=A*ro.yz;rd.yz=A*rd.yz;
  float t=D-2.2;vec2 d=vec2(0.);bool hit=false;
  for(int i=0;i<90;i++){d=body(ro+rd*t);if(d.x<.0015){hit=true;break;}t+=min(d.x,.12)*.9;if(t>D+2.2)break;}
  if(hit){vec3 x=ro+rd*t;vec2 e=vec2(.002,-.002);vec3 n=normalize(e.xyy*body(x+e.xyy).x+e.yyx*body(x+e.yyx).x+e.yxy*body(x+e.yxy).x+e.xxx*body(x+e.xxx).x);
   vec3 L=normalize(vec3(-.65,.7,.55));float di=max(0.,dot(n,L)),sh=1.;for(float k=.04;k<1.4;k*=1.5)sh=min(sh,sat(body(x+n*.01+L*k).x/k*6.));
   float rim=pw(1.-max(0.,-dot(n,rd)),3.);float l=.03+.85*di*sh+.3*rim+.7*pw(max(0.,dot(n,normalize(L-rd))),30.)*sh;
   c=(d.y>.5?ACC*1.8*(l+.22):INK*l);}
 }
 return vec4(c*seg(0.,.15),0.);
}`,
};
