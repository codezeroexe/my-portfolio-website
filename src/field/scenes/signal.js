/** Bands of waves, only one of them in colour. A click draws them straight, then lets go. */
import { glide } from "../glide.js";

export default {
  title: "Signal",
  threshold: 0.85,
  glow: 0.8,
  base: 0.5,
  enter: 1000,
  make() {
    const hush = glide(0, 7);
    let held = 0;
    return {
      press: () => (held = 1.1),
      step(dt, t, F) {
        held -= F.real;
        hush.to = held > 0 ? 1 : 0;
        hush.step(F.real);
      },
      uniforms: () => ({ HUSH: hush.v }),
    };
  },
  frag: `
uniform float HUSH;
vec4 scene(vec2 p){
 float s=min(R.x,R.y*1.5);vec2 q=vec2(p.x-R.x*.5,p.y-FY)/R.y;float asp=R.x/R.y;
vec3 c=vec3(0.);float e=PX/R.y;
 float amp=.055+.1*(.5+.5*sin(q.x*1.7-T*.5))*(.5+.5*sin(T*.31+q.x*.8));amp*=.45+.55*ss(-.5*asp,.35*asp,q.x);
 float loud=amp*(1.-HUSH);
 float grow=eo(0.,.9);float reach=ss(-.02,.12,grow*1.15*asp-(q.x+.5*asp));
 const int N=11;
 for(int i=0;i<N;i++){float f=float(i)/float(N-1),k=f*2.-1.;
  float ph=q.x*(5.2+1.3*sin(f*5.))-T*(1.1+.5*f)+f*2.6;
  float y=k*(.13+.2*ss(-.4*asp,.5*asp,q.x))+loud*(sin(ph)+.5*sin(ph*2.17+T*.7+f*4.));
  float d=q.y-y;float w=.008+.02*(.5+.5*sin(ph*.5+f*9.))-.006*HUSH;
  bool one=i==8;vec3 h=one?ACC:INK*.8;
  // a bright edge, with colour falling away behind it like a lit sheet
  float sd=cos(ph)>0.?1.:-1.;float x=d*sign(k+.001);float sheet=x>0.?exp(-x/(w*3.2)):exp(x/(w*.5));
  float ln=exp(-sq(d/(e*1.1)));
  c+=(h*sheet*(one?.55:.13)*(1.-.7*HUSH)+h*ln*(one?1.5:.75))*(.55+.45*abs(cos(ph*.5)));}
 c*=reach;
 c+=stars(p,60.,.1,.3)*.35;
 return vec4(c,0.);
}`,
};
