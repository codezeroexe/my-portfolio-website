/**
 * Slot 3: an endless loop of silk, ink on one side and the accent on the other.
 * A click combs it into strands, and the next one closes it.
 */
import { glide } from "../glide.js";

export default {
  title: "Ribbon",
  threshold: 0.9,
  glow: 0.65,
  base: 0.55,
  enter: 1000,
  make() {
    const comb = glide(0, 3.4);
    let turn = 0;
    return {
      press: () => (comb.to = 1 - comb.to),
      step(dt, t, F) {
        turn += dt * 0.34;
        comb.step(F.real);
      },
      uniforms: () => ({ TURN: turn, COMB: comb.v }),
    };
  },
  frag: `
uniform float TURN,COMB;
float SD;
// a strip carried round a bent circle, turning over itself as it goes; g is where on the strip
float strip(vec3 p,out vec2 g){
 float a=atan(p.z,p.x);float Rr=.86+.13*sin(a*2.+T*.31);float yy=.24*sin(a*3.-T*.27)+.1*sin(a+T*.4);
 vec2 q=vec2(length(p.xz)-Rr,p.y-yy);float tw=a+TURN+.32*sin(a*2.-T*.5);q=rot(tw)*q;
 float w=.46+.07*sin(a*3.+T*.6);float fo=.055*sin(q.x*13.)*cos(a*4.+T*1.1)+.018*sin(q.x*29.)*cos(a*7.-T*.6);
 SD=q.y+fo;float cw=w*.4,lo=mod(q.x+w,cw)-cw*.5;
 vec2 e=vec2(max(abs(q.x)-w,COMB>.01?abs(lo)-cw*.5*(1.-.62*COMB):-1.),abs(q.y+fo)-.01);g=vec2(a,q.x/w);return (length(max(e,0.))+min(max(e.x,e.y),0.)-.004)*.34;}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.:.62),R.y)*(mid?.3:.35);vec2 q=vec2(p.x-FX,FY-p.y)/s;vec2 m=vec2(0.);
 vec3 c=stars(p,58.,.12,.3)*.4;
 if(length(q)<1.62){const float D=5.2;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q,0.)-ro);
  mat2 A=rot(1.02+.2*sin(T*.21)+m.y*1.2),B=rot(T*.16+m.x*1.8),Z=rot(-.35);ro.xy=Z*ro.xy;rd.xy=Z*rd.xy;ro.yz=A*ro.yz;rd.yz=A*rd.yz;ro.xz=B*ro.xz;rd.xz=B*rd.xz;
  float gr=bk(0.,.7);ro/=max(.2,gr);float t=length(ro)-1.6;vec2 g;bool hit=false;float mn=1e3;
  for(int i=0;i<150;i++){float d=strip(ro+rd*t,g);mn=min(mn,d);if(d<.0016){hit=true;break;}t+=max(d,.003);if(t>length(ro)+1.6)break;}
  if(hit){float side=SD;vec3 x=ro+rd*t;vec2 e=vec2(.004,-.004),u;vec3 n=normalize(e.xyy*strip(x+e.xyy,u)+e.yyx*strip(x+e.yyx,u)+e.yxy*strip(x+e.yxy,u)+e.xxx*strip(x+e.xxx,u));
   float back=dot(n,rd)>0.?-1.:1.;n*=back;vec3 L=normalize(vec3(-.4,.8,.5)),L2=normalize(vec3(.8,-.2,.55));L.xz=B*L.xz;L2.xz=B*L2.xz;
   vec3 tg=normalize(cross(n,vec3(0.,1.,.001)));vec3 hv=normalize(L-rd),h2v=normalize(L2-rd);
   float sa=pw(sqrt(max(0.,1.-sq(dot(tg,hv)))),26.),sb=pw(sqrt(max(0.,1.-sq(dot(tg,h2v)))),34.);
   float di=.5+.5*dot(n,L);
   // ink on one side, the accent on the other
   vec3 h=side>0.?INK*.8:ACC;
   c=h*(.05+.8*di*di)+h*(sa*.8*di+sb*.5);
   c*=.72+.28*ss(1.,.93,abs(g.y));c+=h*exp(-sq((abs(g.y)-1.)*34.))*.8;c*=.55+.45*ss(length(ro)+1.1,length(ro)-1.,t);
  }
 }
 return vec4(c*seg(0.,.15),0.);
}`,
};
