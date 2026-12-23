/** A fall through cards, each one opening on the next. Press to go deeper. */
export default {
  title: "Burrow",
  threshold: 0.8,
  glow: 0.8,
  body: 0.35,
  edge: 9,
  enter: 2600,
  palettes: { Ember: [[1, 0.95, 0.88], [1, 0.56, 0.26], [0.42, 0.42, 0.46], [0.16, 0.16, 0.18]] },
  make() {
    let z = 0, boost = 0;
    return {
      prep: () => (boost = 3.4),
      press: () => (boost = 3.2),
      step(dt, t, F) {
        boost *= Math.exp(-F.real * 1.5);
        z += dt * 0.42 + F.real * boost;
      },
      uniforms: () => ({ DEEP: z, FAST: boost }),
    };
  },
  frag: `
uniform float DEEP,FAST;
vec2 way(float n){return vec2(n3(vec3(n*.16,1.5,2.5)),n3(vec3(n*.16+40.,5.5,2.5)))*vec2(2.6,1.7);}
float rbox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
vec4 scene(vec2 p){
 float s=min(R.x,R.y);vec2 q=vec2(p.x-FX,p.y-FY)/s;vec3 c=vec3(0.);
 float f=fract(DEEP),b0=floor(DEEP);vec2 w0=way(DEEP);float px=PX/s;
 vec2 last=vec2(0.);bool had=false;
 for(int i=17;i>=0;i--){ // far to near
  float n=b0+float(i),z=float(i)+1.-f;float k=.62/(z*.34+.03);
  float near=ss(.0,.7,z),fog=exp(-z*.15);
  vec2 o=(way(n)-w0)*.17*k*min(1.,z*.4);float a=.16*sin(n*.7)+.05*n3(vec3(n,T*.1,3.));
  vec2 u=rot(a)*(q-o)/k;vec2 hb=vec2(.74,.5);
  float h=h1(int(n),3);bool open=h1(int(n),8)<.2;
  float d=rbox(u,hb,.09)*k;
  float fly=E<1.?ss(0.,.5,E*2.2-float(i)*.07):1.;
  float ln=exp(-sq(d/(px*(.7+.35/(z+.4)))));
  c+=mix(P2,P0,sat(fog*1.2))*ln*(.25+2.6*fog)*near*fly;
  if(d>0.&&d<.05*k)c*=1.-.35*near;
  // the cards standing on the rim of each opening
  for(int j=0;j<3;j++){float hj=h1(int(n)*3+j,21);if(j>0&&hj<.35)continue;
   float t=hj*6.28+float(j)*2.1;vec2 at=vec2(cos(t),sin(t));at*=min(hb.x/max(abs(at.x),.001),hb.y/max(abs(at.y),.001));
   vec2 e=u-at;float dd=rbox(e,vec2(.15,.082),.022)*k;bool on=j==0&&open;
   if(dd<0.){float g=(.5+.5*sin(e.y*88.))*step(abs(e.x),.11)*step(abs(e.y),.055)*step(e.x,.11-.12*h1(int(floor(e.y*14.)),int(n)));
    vec3 k3=on?P1*(1.35+.5*g):mix(P3,P2,.35+1.1*g)*1.1;c=mix(c,k3*(.2+1.5*fog),near*fly);}
   c+=(on?P1*1.6:mix(P2,P0,.7))*exp(-sq(dd/(px*.8)))*(.2+1.9*fog)*near*fly;
   if(j==0){vec2 me=o+(at*rot(a))*k;if(had){vec2 v=last-me,g=q-me;float uu=sat(dot(g,v)/dot(v,v));float ds=length(g-v*uu);
     float mv=exp(-sq((uu-1.+fract(T*.35+h))*7.));
     c+=mix(P2,P1,.35)*exp(-sq(ds/(px*.7)))*(.2+1.6*fog)*(.6+2.4*mv)*near*fly;}
    last=me;had=true;}}
 }
 // where it goes: a point of light that never gets closer
 vec2 e=q-(way(DEEP+16.)-w0)*.17*.11;c+=(P1*.9*exp(-dot(e,e)*60.)+P0*2.6*exp(-dot(e,e)*1400.))*seg(.2,.8);
 float sp=atan(q.y,q.x);c+=P0*FAST*.06*pw(.5+.5*n3(vec3(sp*14.,DEEP*.5,4.)),6.)*ss(.1,.7,length(q));
 return vec4(c,0.);
}`,
};
