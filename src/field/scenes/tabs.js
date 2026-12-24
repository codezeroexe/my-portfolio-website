/**
 * Dithergrain: new tabs, one behind the other, each with its own living
 * picture. A click lifts the front one away and the next comes forward.
 */
const LAST = 0.95; // seconds a tab takes to go

export default {
  title: "Tabs",
  threshold: 0.9,
  glow: 0.6,
  base: 0.4,
  enter: 1200,
  make() {
    let first = 0, at = 0, waiting = 0;
    return {
      press: () => (waiting = Math.min(2, waiting + 1)),
      step(dt, t, F) {
        if (!waiting) return;
        at += F.real / LAST;
        if (at < 1) return;
        at = 0;
        waiting--;
        first = (first + 1) % 4;
      },
      uniforms: () => ({ FIRST: first, GO: at * at * (3 - 2 * at) }),
    };
  },
  frag: `
uniform float FIRST,GO;
const vec2 HALF=vec2(1.28,.86);
vec3 hole(vec2 u){float r=length(u*vec2(1.,1.25)),a=atan(u.y*1.25,u.x);float sw=.5+.5*sin(a*3.+log(r+.02)*9.+T*.9);
 vec3 c=INK*(.12+1.05*sw)*exp(-sq((r-.62)/.26));c*=ss(.3,.38,r);return c+ACC*1.7*exp(-sq((r-.345)/.03));}
vec3 rain(vec2 u){vec2 g=u*vec2(15.,15.);float k=floor(g.x),sp=.35+.7*h1(int(k)+40,3),y=fract((u.y*.5+.5)*.9+T*sp*.32+h1(int(k)+40,7));
 float l=pw(1.-y,3.5);vec2 f=abs(fract(g)-.5);float on=step(max(f.x,f.y),.36);return mix(INK*l*1.3,ACC*1.8,step(.955,1.-y))*on;}
vec3 light(vec2 u){float y=.18*sin(u.x*2.3+T*.4)+.1*sin(u.x*5.1-T*.6)-.25;float h=u.y-y;float ray=.55+.45*n3(vec3(u.x*9.,T*.5,2.));
 vec3 c=INK*ss(0.,.03,h)*exp(-h*2.6)*ray*1.25;return c+ACC*1.5*exp(-sq(h/.028));}
vec3 ball(vec2 u){float r=length(u)/.62;vec3 c=stars(u*260.+400.,30.,.16,.3)*.5;if(r<1.){vec3 n=vec3(u/.62,sqrt(1.-r*r));float a=T*.5;float l=max(0.,dot(n,normalize(vec3(cos(a),.35,sin(a)*.6+.35))));
  c=INK*(.03+1.15*l);c=mix(c,ACC*1.4,ss(.12,0.,abs(l-.1))*.8);}return c;}
vec3 art(int k,vec2 u){return k==0?hole(u):k==1?ball(u):k==2?light(u):rain(u);}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.:.58),R.y)*(mid?.29:.245);vec2 q=vec2(p.x-FX,FY-p.y)/s;vec3 c=stars(p,58.,.12,.3)*.4;
 const float D=6.;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q,0.)-ro);mat2 A=rot(-.24+.04*sin(T*.31)),B=rot(.56+.07*sin(T*.23));ro.yz=A*ro.yz;rd.yz=A*rd.yz;ro.xz=B*ro.xz;rd.xz=B*rd.xz;
 float in1=eo(0.,.9);
 for(int i=4;i>=0;i--){ // the last one is behind them all, on its way in
  float o=float(i)-GO,away=i==0?GO:0.;vec3 at=vec3(-.16+.2*o,-.12+.17*o,.75-.62*o);if(i==0)at=vec3(-.16-.1*away,-.12+1.5*away*away,.75+.5*away);
  at.y-=(1.-eo(.08*float(4-i),.6+.1*float(4-i)))*2.2;
  float t=(at.z-ro.z)/rd.z;vec2 u=(ro+rd*t).xy-at.xy,d=abs(u)-HALF;float e=max(d.x,d.y);
  float w=PX/s*.9;if(e>w)continue;
  float show=i==0?1.-ss(.25,.95,away):i==4?GO:1.;float r=h1(ivec2(floor(u*26.))+77*i);if(r>show)continue; // it goes, and comes, in grain
  float k=i==0?1.:clamp(1.-.27*o,.12,1.);
  vec3 a=art((int(FIRST)+i)%4,u);a=a/(1.+.25*a)*k+INK*.018;
  float bar=HALF.y-.13;if(u.y>bar){a=INK*.05*k;vec2 b=vec2(u.x+HALF.x-.1,u.y-HALF.y+.065);for(int j=0;j<3;j++)a+=(j==0?ACC*1.2:INK*.5)*k*step(max(abs(b.x-float(j)*.1),abs(b.y)),.025);}
  a=max(a,INK*(.25+.75*k)*ss(-w*1.6,-w*.4,e));if(u.y<bar)a=max(a,INK*.4*k*ss(w,0.,abs(u.y-bar)));
  c=a*in1;}
 return vec4(c*seg(0.,.15),0.);
}`,
};
