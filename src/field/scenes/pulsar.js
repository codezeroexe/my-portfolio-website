/**
 * A pulsar: a small dead star that signals. Red light leaves both poles and
 * sweeps round, inside the cage of its magnetic field. A click spins it up.
 */
import { glide } from "../glide.js";

export default {
  title: "Pulsar",
  threshold: 0.9,
  glow: 0.8,
  base: 0.45,
  enter: 1000,
  make() {
    const fast = glide(0, 3);
    let turn = 0.6, held = 0;
    return {
      press: () => (held = 1.3),
      step(dt, t, F) {
        held -= F.real;
        fast.to = held > 0 ? 1 : 0;
        fast.step(F.real);
        turn += F.real * (0.42 + 5.5 * fast.v);
      },
      uniforms: () => ({ TURN: turn, FAST: fast.v }),
    };
  },
  frag: `
uniform float TURN,FAST;
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.1:.62),R.y)*.4;vec2 q=vec2(p.x-FX,FY-p.y)/s;vec3 c=stars(p,56.,.14,.3)*.5;
 const float D=7.;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q,0.)-ro);
 // the star turns upright and its poles lean, so the light goes round like a lamp
 mat2 Z=rot(.22),X=rot(-.32),Y=rot(TURN),M=rot(.62);
 ro.xy=Z*ro.xy;rd.xy=Z*rd.xy;ro.yz=X*ro.yz;rd.yz=X*rd.yz;ro.xz=Y*ro.xz;rd.xz=Y*rd.xz;ro.xy=M*ro.xy;rd.xy=M*rd.xy;
 float b=dot(ro,rd),near=max(0.,dot(ro,ro)-b*b),far=1e3;const float RS=.3;bool star=near<RS*RS;if(star)far=-b-sqrt(RS*RS-near);
 float grow=eo(.1,1.);vec3 add=vec3(0.);float beam=0.;
 float t0=-b-2.6,st=5.2/64.;vec3 f0=vec3(0.);
 for(int i=0;i<=64;i++){float t=t0+st*float(i);if(t>far)break;vec3 x=ro+rd*t;float r=length(x),rh=length(x.xz);float sn=rh*rh/(r*r+1e-4);
  // each shell of the field is where r = L sin2; a line shows wherever the ray goes through one
  vec3 f=vec3(r)-vec3(.8,1.4,2.15)*grow*sn;
  if(i>0)for(int k=0;k<3;k++)if(f0[k]*f[k]<0.){vec3 y=x-rd*st*(f[k]/(f[k]-f0[k]));float ry=length(y.xz);if(length(y)<RS)continue;
   float an=atan(y.z,y.x)/(2.*PI)*14.;float d=abs(fract(an+.5*float(k))-.5)/14.*2.*PI*ry*s/PX;
   add+=INK*exp(-d*d*.9)*(.6-.13*float(k))*(.45+.55*ss(1.8,-1.8,dot(y,rd)))*ss(.05,.3,ry);}
  f0=f;
  float h=abs(x.y),w=.028+h*(.085+.03*FAST);beam+=exp(-sq(rh/w))*ss(RS*.8,RS*1.3,h)*exp(-h*.5)/(w*9.);}
 // out past the cage the light goes on
 for(int i=0;i<18;i++){float t=t0+(i<9?-.35*float(9-i):5.2+.35*float(i-8));if(t>far)break;vec3 x=ro+rd*t;float h=abs(x.y),w=.028+h*(.085+.03*FAST);beam+=4.*exp(-sq(length(x.xz)/w))*exp(-h*.5)/(w*9.);}
 c=add+c;c+=ACC*beam*st*(6.5+5.*FAST)*grow;
 if(star){vec3 n=(ro+rd*far)/RS;float pole=ss(.8,.95,abs(n.y));float l=pw(max(0.,-dot(n,rd)),.8);c=mix(INK*(.3+1.3*l),ACC*2.6,step(.5,pole))+add*.4;}
 c+=ACC*.5*exp(-max(0.,sqrt(near)-RS)*9.)*float(!star);
 return vec4(c*seg(0.,.15),0.);
}`,
};
