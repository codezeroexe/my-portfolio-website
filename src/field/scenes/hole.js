/**
 * The site's own black hole: a measured grid, bent. Behind it hangs a flat
 * lattice of dots, and the hole pulls its light out of line. Around it runs a
 * thin disc of separate orbits. A click turns the disc, from its edge
 * to its face and on to its underside.
 */
import { glide } from "../glide.js";

export default {
  title: "Hole",
  threshold: 0.8,
  glow: 0.5,
  base: 0.35,
  enter: 1100,
  make() {
    const tilts = [0.2, 1.02, -0.42];
    const tilt = glide(tilts[0], 2.4);
    let at = 0;
    return {
      press: () => (tilt.to = tilts[++at % tilts.length]),
      step: (dt, t, F) => tilt.step(F.real),
      uniforms: () => ({ TILT: tilt.v }),
    };
  },
  frag: `
uniform float TILT;
const float RI=2.75,RO=7.4,GAP=.31;
// each orbit is one line, bright along part of its length, turning at its own speed
vec4 orbits(vec3 h,vec3 v,float r){
 float k=(r-RI)/GAP,i=floor(k),f=k-i;float ro=RI+(i+.5)*GAP,s=(ro-RI)/(RO-RI);if(r<RI||s>1.)return vec4(0.);
 float a=atan(h.z,h.x)-T*2.6*pw(ro,-1.5)-h1(int(i),5)*6.28;
 float body=.5+.5*n3(vec3(cos(a)*1.5,sin(a)*1.5,i*7.3));float in1=ss(0.,.25,eo(0.,1.)*1.3-s);
 float line=ss(.5,.2,abs(f-.5));float be=sqrt(.5/(ro-1.));vec3 tv=normalize(vec3(h.z,0.,-h.x));float g=sqrt(1.-1./ro)/(1.-be*dot(tv,v)*.75);
 float l=line*(.12+1.5*pw(body,2.2))*pw(1.-s*.82,1.7)*pw(g,2.4)*2.3*in1;
 return vec4(mix(INK,ACC,i<2.?1.:0.)*l*(i<2.?1.35:1.),line*.85*in1);}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.12:.62),R.y)*.074;vec2 q=vec2(p.x-FX,FY-p.y)/s;
 q=rot(-.16)*q;
 const float D=22.;vec3 x=vec3(0.,0.,D),v=normalize(vec3(q,-D));
 mat2 A=rot(-TILT);x.yz=A*x.yz;v.yz=A*v.yz;
 vec3 L=cross(x,v);float h2=dot(L,L);vec3 c=vec3(0.);float a=1.,mn=1e3;
 float b=dot(x,v),ds=b*b-dot(x,x)+196.;if(ds>0.)x+=v*max(0.,-b-sqrt(ds));
 float r=length(x);bool gone=false;
 for(int i=0;i<110;i++){
  float d=clamp((r-.9)*.14,.03,.75);vec3 y=x;
  v+=-1.5*h2*x/(r*r*r*r*r)*d;x+=v*d;r=length(x);mn=min(mn,r);
  if(r<1.01){gone=true;break;}
  if(x.y*y.y<0.){vec3 h=mix(y,x,y.y/(y.y-x.y));vec4 g=orbits(h,normalize(v),length(h));c+=a*g.rgb;a*=1.-g.a;}
  if(r>13.&&dot(x,v)>0.)break;}
 // where this ray meets the lattice behind the hole, if it ever does
 A=transpose(A);x.yz=A*x.yz;v.yz=A*v.yz;v=normalize(v);
 vec2 w=x.xy+v.xy*((-16.-x.z)/min(-.02,v.z));vec2 u=w/1.02+vec2(T*.045,T*.02);vec2 fw=max(fwidth(u),vec2(1e-4));
 if(!gone&&v.z<-.05){vec2 f=abs(fract(u)-.5);float thin=max(fw.x,fw.y);float o=ss(.1,.05,max(f.x,f.y)-thin*.35);
  float far=length(w)/1.02;c+=a*INK*o*ss(.7,.25,thin)*(.2+.75*exp(-far*.13))*ss(0.,.2,eo(.1,1.)*1.2-far*.035);}
 c+=ACC*1.5*exp(-sq((mn-1.52)*11.))*(gone?0.:1.)*seg(.15,.6);
 return vec4(c*seg(0.,.15),0.);
}`,
};
