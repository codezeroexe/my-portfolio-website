/**
 * A closed block, and the structure inside it through one square opening. A
 * click takes the shell off, and the next one puts it back.
 */
import { glide } from "../glide.js";

export default {
  title: "Core",
  threshold: 0.9,
  glow: 0.7,
  base: 0.5,
  enter: 1000,
  make() {
    const open = glide(0, 3);
    return {
      press: () => (open.to = 1 - open.to),
      step: (dt, t, F) => open.step(F.real),
      uniforms: () => ({ OPEN: open.v }),
    };
  },
  frag: `
uniform float OPEN;float WIN;vec2 AT;
float skin(vec3 p){vec3 q=abs(p)-vec3(.82);return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.03;}
// beams on a lattice, with a joint wherever they meet
vec2 frameOf(vec3 p){vec3 q=mod(p+.2,.4)-.2;
 float b=min(length(q.xy),min(length(q.yz),length(q.zx)))-.014; 
 float x=min(length(q)-.043,1e3);float dg=length(vec2(q.x-q.y,q.z))*.7-.006;return x<b?vec2(x,1.):vec2(min(b,dg),0.);}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.15:.62),R.y*.98)*.4;vec2 q=vec2(p.x-FX,FY-p.y)/s;
 vec2 au=vec2(.5*sin(T*.37),.42*sin(T*.53+1.));AT=au;
 float open=mix(.5,2.3,OPEN)*eo(.35,1.);
 vec2 z=q-AT;WIN=max(abs(z.x),abs(z.y))-open;
 const float D=4.6;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q*1.08,0.)-ro);
 float a1=.35+T*.14,a2=.42+.12*sin(T*.23);mat2 A=rot(a2),B=rot(a1);ro.yz=A*ro.yz;rd.yz=A*rd.yz;ro.xz=B*ro.xz;rd.xz=B*rd.xz;
 vec3 c=stars(p,58.,.12,.3)*.4;float gr=mix(.55,1.,bk(0.,.6));ro/=gr;
 if(length(q)<1.65){
  float t=D/gr-1.75,d=0.;bool hit=false;for(int i=0;i<44;i++){d=skin(ro+rd*t);if(d<.002){hit=true;break;}t+=d*.85;if(t>D/gr+1.7)break;}
  if(hit){vec3 x=ro+rd*t;vec2 e=vec2(.004,-.004);vec3 n=normalize(e.xyy*skin(x+e.xyy)+e.yyx*skin(x+e.yyx)+e.yxy*skin(x+e.yxy)+e.xxx*skin(x+e.xxx));
   c=vec3(0.);
   if(WIN>0.){
    // each face takes the light on its own, falling off along it
    vec3 vn=n;vn.xz=transpose(B)*vn.xz;vn.yz=transpose(A)*vn.yz;vec3 vx=x;vx.xz=transpose(B)*vx.xz;vx.yz=transpose(A)*vx.yz;
    float l=max(0.,dot(vn,normalize(vec3(-.55,.75,.5))));float k=max(abs(x.x),max(abs(x.y),abs(x.z)));vec3 y=abs(x);float ed=k-max(min(y.x,y.y),max(min(y.x,y.y),min(max(y.x,y.y),y.z)));
    c=INK*(.03+.75*l*l*(.55+.5*sat(.5-.45*vx.x+.35*vx.y))+.5*exp(-ed*70.));
    c+=ACC*exp(-WIN*60.)*.8;
   }else{
    float edge=exp(WIN*24.);c=ACC*edge*.12;float u=t+.02;float gl=0.;vec2 m=vec2(0.);bool got=false;
    for(int i=0;i<60;i++){vec3 y=ro+rd*u;float o=skin(y);if(o>.02&&i>3)break;m=frameOf(y);if(m.x<.0025){got=true;break;}gl+=.0009/(.004+m.x*m.x*3.);u+=max(.004,m.x*.8);}
    vec3 y=ro+rd*u;float dp=u-t;vec3 h=ACC;
    c+=h*gl*.02;
    if(got){vec2 k=vec2(.003,-.003);vec3 n2=normalize(k.xyy*frameOf(y+k.xyy).x+k.yyx*frameOf(y+k.yyx).x+k.yxy*frameOf(y+k.yxy).x+k.xxx*frameOf(y+k.xxx).x);
     float li=.35+.9*max(0.,-dot(n2,rd));float pulse=pw(.5+.5*sin((y.x+y.y+y.z)*5.-T*3.2),8.);
     c+=h*li*exp(-dp*.42)*(m.y>.5?1.1:.5)+ACC*pulse*.9*exp(-dp*.5);}
   }}
 }
 return vec4(c*seg(0.,.2),0.);
}`,
};
