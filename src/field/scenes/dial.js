/**
 * Interlude: a clock on a square of dark glass, to glance at. The hands tell
 * the visitor's own time, the marks brighten as if music were playing, and the
 * red one is the second. A click sends the hands once round.
 */
import { glide } from "../glide.js";

export default {
  title: "Dial",
  threshold: 0.9,
  glow: 0.6,
  base: 0.5,
  enter: 1100,
  make() {
    const round = glide(-1, 2.2); // it comes in winding itself to the hour
    round.to = 0;
    let beat = 0, push = 0;
    return {
      prep() {
        round.v = -0.6;
        round.to = 0;
      },
      press() {
        round.to += 1;
        push = 1;
      },
      step(dt, t, F) {
        round.step(F.real);
        push = Math.max(0, push - F.real * 0.8);
        beat += F.real;
      },
      uniforms() {
        const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
        return { MIN: m / 60 + round.v, HOUR: h / 12 + round.v, SEC: Math.floor(s), BEAT: beat % 1000, PUSH: push };
      },
    };
  },
  frag: `
uniform float MIN,HOUR,SEC,BEAT,PUSH;
float bx(vec3 p,vec3 b){vec3 e=abs(p)-b;return length(max(e,0.))+min(max(e.x,max(e.y,e.z)),0.);}
float level(float i){float a=i/60.*2.*PI;return sq(.5+.5*sin(a*3.+BEAT*1.1))*(.55+.45*sin(a*7.-BEAT*2.3))+.35*sq(.5+.5*sin(a*2.-BEAT*.7));}
// what is near, and what it is: 0 a mark, 1 the red one, 2 a hand, 3 the hub, 4 the pane
vec2 body(vec3 p){
 vec2 d=vec2(bx(p-vec3(0.,0.,-.2),vec3(1.32*eo(0.,.5),1.32*eo(.1,.6),.07)),4.);
 float r=length(p.xy);
 if(r>.6){float a=atan(p.x,p.y),i=mod(floor(a/(2.*PI)*60.+.5),60.);vec3 z=p;z.xy=rot(-i/60.*2.*PI)*z.xy;
  bool hr=mod(i,5.)<.5;float g=eo(.25+.006*i,.5+.008*i);
  float h=bx(z-vec3(0.,hr?1.03:1.11,-.1),hr?vec3(.03,.12*g,.05):vec3(.014,.022*g,.03));if(i==SEC)h=bx(z-vec3(0.,1.03,-.08),vec3(.04,.14,.07));if(h<d.x)d=vec2(h,i==SEC?1.:0.);}
 vec3 z=p;z.xy=rot(-HOUR*2.*PI)*z.xy;float k=eo(.35,.9),h=bx(z-vec3(0.,.24,.06),vec3(.055,.32*k,.03));if(h<d.x)d=vec2(h,2.);
 z=p;z.xy=rot(-MIN*2.*PI)*z.xy;h=bx(z-vec3(0.,.37,.16),vec3(.036,.47*k,.03));if(h<d.x)d=vec2(h,2.);
 h=bx(p-vec3(0.,0.,.1),vec3(.08,.08,.16));if(h<d.x)d=vec2(h,3.);return d;}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.05:.6),R.y)*(mid?.27:.26);vec2 q=vec2(p.x-FX,FY-p.y)/s;vec3 c=stars(p,58.,.12,.3)*.4;
 if(dot(q,q)<4.6){const float D=6.;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q,0.)-ro);mat2 A=rot(.3+.05*sin(T*.21)),B=rot(-.46+.12*sin(T*.17));ro.yz=A*ro.yz;rd.yz=A*rd.yz;ro.xz=B*ro.xz;rd.xz=B*rd.xz;
  float t=D-1.9;vec2 d;bool hit=false;for(int i=0;i<90;i++){d=body(ro+rd*t);if(d.x<.002){hit=true;break;}t+=d.x*.8;if(t>D+1.9)break;}
  if(hit){vec3 x=ro+rd*t;vec2 e=vec2(.002,-.002);vec3 n=normalize(e.xyy*body(x+e.xyy).x+e.yyx*body(x+e.yyx).x+e.yxy*body(x+e.yxy).x+e.xxx*body(x+e.xxx).x);
   vec3 L=normalize(vec3(-.5,.7,.75));float l=.1+.95*max(0.,dot(n,L))+.25*pw(1.-max(0.,-dot(n,rd)),3.);
   if(d.y>3.5){vec2 y=abs(x.xy);float ed=1.32-max(y.x,y.y);bool face=n.z>.5;
    // dark glass: an edge that catches the light, and what stands on it shows faintly
    c=face?INK*(.035+.9*ss(.03,.01,ed)+.05*ss(-1.2,1.6,x.y-x.x)):INK*(.1+.7*l*l);
    if(face)c+=ACC*.5*exp(-pw(length(x.xy-1.02*vec2(sin(SEC/60.*2.*PI),cos(SEC/60.*2.*PI)))*5.5,2.));}
   else c=d.y>2.5||(d.y>.5&&d.y<1.5)?ACC*(.5+1.3*l):INK*l*(d.y>1.5?1.5:.5+1.1*clamp(level(mod(floor(atan(x.x,x.y)/(2.*PI)*60.+.5),60.))+PUSH*.8,0.,1.2));}
 }
 return vec4(c*seg(0.,.15),0.);
}`,
};
