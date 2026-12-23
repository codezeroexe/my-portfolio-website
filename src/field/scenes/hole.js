/**
 * The site's own black hole. Dust runs down long spiral arms onto it, white
 * all the way in, and an even red glow burns around the rim, thinning outward into
 * single grains. The light is bent on its way to the eye. A click drops a star, which is drawn out into a thread and eaten.
 */
const FALL = 1.7;

export default {
  title: "Hole",
  threshold: 0.8,
  glow: 0.7,
  base: 0.45,
  enter: 1100,
  make() {
    const trail = new Float32Array(48).fill(0);
    let age = 9, x = 0, y = 0;
    return {
      press(px, py) {
        if (age > FALL) [x, y, age] = [px, py, 0];
      },
      step(dt, t, F) {
        age += F.real;
        const cx = F.focusX() * F.W, cy = F.focusY() * F.H;
        const r0 = Math.hypot(x - cx, y - cy), a0 = Math.atan2(y - cy, x - cx);
        // twelve places along the way in, the last ones a little behind the first
        for (let i = 0; i < 12; i++) {
          const p = Math.min(1, Math.max(0, age - i * 0.022 * (0.5 + age)) / FALL);
          const r = r0 * (1 - p ** 2.2), a = a0 - 5.2 * p ** 2.4;
          trail.set([cx + r * Math.cos(a), cy + r * Math.sin(a), age < FALL + 0.3 && p < 1 ? 1 - i / 12 : 0, 0], i * 4);
        }
      },
      uniforms: () => ({ STAR: { v4: trail }, FED: Math.max(0, age - FALL * 0.9) }),
    };
  },
  frag: `
uniform vec4 STAR[12];uniform float FED;
const float RI=1.6,RO=11.5;
// dust on the disc: filaments along spiral arms, all of them running inward
// one is 1 where nothing lies in front; light seen a second time is left out
vec4 dust(vec3 h,vec3 v,float r,float one){
 if(r<RI||r>RO)return vec4(0.);float s=(r-RI)/(RO-RI),lr=log(r),a=atan(h.z,h.x);
 float u=a+2.5*lr+T*.34;vec2 d=vec2(cos(u),sin(u));
 float arm=.5+.5*n3(vec3(d*1.15,lr*.9+T*.05));float fine=.5+.5*n3(vec3(d*5.5,lr*2.2+T*.12)),hair=.5+.5*n3(vec3(d*17.,lr*3.+3.));
 float l=pw(arm,1.4)*(.25+1.1*fine*fine)*(.45+.9*hair);
 float be=sqrt(.5/(r-1.));vec3 tv=normalize(vec3(h.z,0.,-h.x));float g=sqrt(1.-1./r)/(1.-be*dot(tv,v)*.6);
 float in1=ss(0.,.3,eo(0.,1.)*1.35-s);
 float hot=exp(-FED*1.8)*ss(0.,.12,FED);
 l*=3.1*pw(1.-s,1.5)*ss(.055,.22,s)*g*g*in1*one;
 float rim=1.5*exp(-pw(s/(.036+.06*hot),1.6))*one*in1*(1.+hot),red=step(l,rim);
 return vec4(mix(INK,ACC*1.7,red)*max(l,rim*.83),sat(l*.8+.25*(1.-s))*in1);}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.15:.64),R.y)*.071;vec2 q=rot(.3)*(vec2(p.x-FX,FY-p.y)/s);
 const float D=26.;vec3 x=vec3(0.,0.,D),v=normalize(vec3(q,-D));
 float t=.72+.05*sin(T*.16);mat2 A=rot(-t);x.yz=A*x.yz;v.yz=A*v.yz;
 vec3 L=cross(x,v);float h2=dot(L,L);vec3 c=vec3(0.);float a=1.;
 float b=dot(x,v),ds=b*b-dot(x,x)+225.;if(ds>0.)x+=v*max(0.,-b-sqrt(ds));
 float r=length(x);bool gone=false;
 for(int i=0;i<110;i++){
  float d=clamp((r-.9)*.15,.03,.8);vec3 y=x;
  v+=-1.5*h2*x/(r*r*r*r*r)*d;x+=v*d;r=length(x);
  if(r<1.01){gone=true;break;}
  if(x.y*y.y<0.){vec3 h=mix(y,x,y.y/(y.y-x.y));vec4 g=dust(h,normalize(v),length(h),step(.999,a));c+=a*g.rgb;a*=1.-g.a;}
  if(r>14.5&&dot(x,v)>0.)break;}
 if(!gone)c+=a*(stars(p,46.,.16,.3)*.7);
 c*=seg(0.,.15);
 float k=1e3,m=0.;for(int i=0;i<11;i++){vec2 e=STAR[i].xy,f=STAR[i+1].xy-e,z=p-e;if(STAR[i].z<=0.)continue;float o=sat(dot(z,f)/max(dot(f,f),1e-3)),w=mix(5.5,.8,(float(i)+o)/11.);float g=STAR[i].z*exp(-sq(length(z-f*o)/w));m=max(m,g);}
 c=mix(c,INK*3.,sat(m*1.4));
 return vec4(c,0.);
}`,
};
