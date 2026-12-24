/**
 * Slot 1: a turning crystal, and one ray through it. A click
 * sends a pulse down the ray: it lights the crystal as it passes through, and
 * leaves the other side as a fan of red.
 */
import { glide } from "../glide.js";

export default {
  title: "Prism",
  threshold: 0.9,
  glow: 0.8,
  base: 0.5,
  enter: 1000,
  make() {
    // two pulses can be under way, so a quick second click does not cut the first one short
    const hits = [9, 9];
    const spin = glide(0, 2.4);
    let turn = 0, at = 0;
    return {
      press() {
        spin.to += Math.PI * 0.75;
        if (hits[at] < 0.3) return;
        at = 1 - at;
        hits[at] = 0;
      },
      step(dt, t, F) {
        turn += dt * 0.2;
        spin.step(F.real);
        hits.forEach((h, i) => (hits[i] = Math.min(9, h + F.real)));
      },
      uniforms: () => ({ TURN: turn + spin.v, HIT: hits }),
    };
  },
  frag: `
uniform float TURN;uniform vec2 HIT;
const vec3 CUT=vec3(.62,.86,.84); // how far out the sides, the crown and the base are cut
const int NP=14;
vec4 plane(int i){float f=float(i);if(i<6){float a=f*PI/3.;return vec4(cos(a),0.,sin(a),CUT.x);}
 if(i<10){float a=(f-6.)*PI/2.+.4;return vec4(normalize(vec3(cos(a),1.05,sin(a))),CUT.y);}
 float a=(f-10.)*PI/2.+1.1;return vec4(normalize(vec3(cos(a),-.8,sin(a))),CUT.z);}
// lit panels in a dark room, seen through the glass
vec3 room(vec3 d){float a=atan(d.z,d.x);float v=pw(max(0.,sin(a*3.+T*.12)),9.)*ss(-.9,.1,d.y)*2.1;v+=2.6*ss(.86,.96,dot(d,normalize(vec3(-.5,.75,.45))));v+=1.5*ss(.9,.985,dot(d,normalize(vec3(.8,-.25,.5))));
 v+=.5*pw(.5+.5*sin(d.y*9.+a),12.);return vec3(v);}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.1:.6),R.y)*.4;vec2 q=vec2(p.x-FX,FY-p.y)/s;vec2 m=vec2(0.);
 const float D=5.;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q,0.)-ro);
 mat2 A=rot(.3+m.y*1.1+.12*sin(T*.3)),B=rot(TURN+m.x*1.6),Z=rot(.32);
 ro.xy=Z*ro.xy;rd.xy=Z*rd.xy;ro.yz=A*ro.yz;rd.yz=A*rd.yz;ro.xz=B*ro.xz;rd.xz=B*rd.xz;ro/=mix(.4,1.,bk(0.,.65));
 vec3 c=vec3(0.);
 // the pulse, by its age: along the ray, through the crystal, and out
 vec2 z=rot(-.42)*q;float in_=0.,wave=0.,fan=0.,out_=0.;
 for(int i=0;i<2;i++){float h=HIT[i];if(h>4.)continue;
  in_+=ss(0.,.06,h)*step(h,.42)*exp(-sq((z.x-mix(-4.2,-.6,sat(h/.38)))/.42));
  wave+=exp(-sq((z.x-mix(-1.3,1.3,sat((h-.3)/.42)))/.34))*ss(.28,.36,h)*(1.-ss(.66,.8,h));
  float f=ss(.55,.8,h)*exp(-max(0.,h-.8)*1.5);fan=max(fan,f);out_+=f*exp(-sq((z.x-.6-(h-.6)*4.6)/.55));}
 // one ray goes in as ink and leaves in the accent
 {float w=(.035+.17*sat(z.x))*(1.+1.5*fan);float v=exp(-sq(z.y/(z.x<0.?.03+.03*in_:w)));
  v*=z.x<0.?1.+5.*in_:mix(1.,1.7*sq(cos(z.y/w*4.4)),fan*.85)*(1.+1.1*fan+2.*out_);
  c+=(z.x<0.?INK*.8:ACC*1.25)*v*exp(-max(0.,z.x)*.45*(1.-.6*fan))*ss(.55,.95,abs(z.x))*seg(.3,.9);}
 c+=stars(p,58.,.1,.3)*.4;
 float t0=-1e3,t1=1e3;vec3 n0=vec3(0.);
 for(int i=0;i<NP;i++){vec4 P=plane(i);float k=dot(rd,P.xyz),h=P.w-dot(ro,P.xyz);if(abs(k)<1e-5){if(h<0.)t1=-1e4;continue;}float t=h/k;if(k<0.){if(t>t0){t0=t;n0=P.xyz;}}else t1=min(t1,t);}
 if(t0<t1&&t0>0.){vec3 x0=ro+rd*t0;float fr=.04+.96*pw(1.-max(0.,-dot(rd,n0)),5.);vec3 g=room(reflect(rd,n0))*fr*1.6;float red=0.,all=0.;
  float ed=1e3;for(int i=0;i<NP;i++){vec4 P=plane(i);if(dot(P.xyz,n0)>.999)continue;ed=min(ed,P.w-dot(x0,P.xyz));}
  for(int w=0;w<6;w++){float f=float(w)/5.;float ior=1.32+.36*f;vec3 d=refract(rd,n0,1./ior),x=x0-n0*.001;vec3 l=vec3(0.);float path=0.;
   for(int b=0;b<4;b++){float t=1e3;vec3 n=vec3(0.);for(int i=0;i<NP;i++){vec4 P=plane(i);float k=dot(d,P.xyz);if(k<=1e-4)continue;float h=(P.w-dot(x,P.xyz))/k;if(h>1e-4&&h<t){t=h;n=P.xyz;}}
    x+=d*t;path+=t;vec3 o=refract(d,-n,ior);if(dot(o,o)>.01){l+=room(o)*(b==0?.75:.95);break;}d=reflect(d,-n);l+=.035;}
   all+=l.x;if(w==4||w==1)red+=l.x;}
  // a facet is either ink or the accent, never a mix of the two
  g+=mix(INK,ACC*1.5,ss(.33,.4,red/(all+.001)))*all*.27;
  g+=INK*.02;g*=1.+2.2*wave;g+=INK*exp(-sq(ed*s/PX*.75))*(.85+2.*wave)+INK*wave*.12;
  c=mix(c*.12,g,1.);}
 return vec4(c*seg(0.,.15),0.);
}`,
};
