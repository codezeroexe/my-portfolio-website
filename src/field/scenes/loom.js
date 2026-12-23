/** One thread for each skill. Pointing at a skill pulls its thread tight; the pointer plucks the others. */
export default {
  title: "Loom",
  threshold: 0.85,
  glow: 0.8,
  base: 0.5,
  enter: 1000,
  make() {
    const v4 = new Float32Array(24);
    return {
      step(dt, t, F) {
        for (let i = 0; i < 24; i++) v4[i] += ((F.pin === i ? 1 : 0) - v4[i]) * Math.min(1, F.real * 9);
      },
      uniforms: (F) => ({ TI: { v4 }, PINNED: Math.max(...v4), COUNT: F.threads || 24 }),
    };
  },
  frag: `
uniform vec4 TI[6];uniform float PINNED,COUNT;
float tight(int i){return TI[i/4][i%4];}
vec3 dye(float f){vec3 a=vec3(.0,.9,.75),b=vec3(.1,.4,1.),c=vec3(.62,.15,1.),d=vec3(1.,.16,.45),e=vec3(1.,.7,.12);
 f*=4.;return f<1.?mix(a,b,f):f<2.?mix(b,c,f-1.):f<3.?mix(c,d,f-2.):mix(d,e,f-3.);}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;vec2 q=vec2(p.x/R.y,p.y/R.y);float asp=R.x/R.y;vec2 mq=M.xy/R.y;
 q-=vec2(asp*.5,.5);mq-=vec2(asp*.5,.5);if(!mid){q=rot(-.42)*q;mq=rot(-.42)*mq;}
 float e=PX/R.y;vec3 c=vec3(0.);float zb=-9.;int n=int(COUNT);
 // the threads lie over and under each other, so the one in front wins
 vec3 lit=vec3(0.);
 for(int i=0;i<n;i++){float fi=float(i),f=fi/max(1.,COUNT-1.);float h=h1(i,3),g=h1(i,7),t=tight(i);
  float pull=1.-t;float x=q.x;float y0=(f-.5)*(mid?.86:1.5);
  float draw=ss(0.,.16,eo(.02+.25*h,.6+.4*h)*(asp+1.)-(x+asp*.5+.5));if(draw<=0.)continue;
  float ph=x*(2.2+1.9*h)+T*(.22+.3*g)*(i%2==0?1.:-1.)+h*6.28;
  float y=y0+pull*(.1*sin(ph)+.055*sin(ph*2.3+g*5.)+.02*sin(ph*5.1));
  float pl=M.z*exp(-sq((x-mq.x)*4.5))*exp(-sq((y-mq.y)*7.));y+=pl*pull*(.045*sin(T*17.+h*6.)+.4*(y-mq.y));
  for(int j=0;j<6;j++)if(PR[j].z>=0.&&PR[j].z<3.){vec2 z=PR[j].xy/R.y-vec2(asp*.5,.5);if(!mid)z=rot(-.42)*z;y+=.05*pull*exp(-PR[j].z*1.7)*sin(PR[j].z*24.)*exp(-sq((x-z.x)*2.2));}
  if(mid)y=mix(y,-.27,t); // above the words, where a phone has room for it
  y+=t*.0035*sin(T*60.)*sin(x*9.);
  float sl=pull*(.1*(2.2+1.9*h)*cos(ph)+.055*2.3*(2.2+1.9*h)*cos(ph*2.3+g*5.));
  float d=(q.y-y)/sqrt(1.+sl*sl);float w=(.0125+.009*g)*(1.+.7*t);
  float z=sin(x*7.+fi*2.4+T*.1)+t*4.;
  vec3 h3=dye(f);float mute=mix(1.,.3,PINNED*(1.-t));
  if(abs(d)<w){float v=d/w,r=sqrt(1.-v*v);if(z>zb){zb=z;
    float ply=.62+.38*sin((x*190./(1.+g))+v*2.6);float shd=(.42+1.1*pw(max(0.,r*.72-v*.6),1.5))*ply;
    float run=pw(.5+.5*sin(x*5.-T*(1.6+h)+h*9.),14.);
    c=(h3*shd*(1.05+1.2*t)+mix(h3,vec3(1.),.55)*(run*.9+t*.55)*r)*mute*draw;}}
  else lit+=h3*mute*draw*(exp(-abs(abs(d)-w)*(70.-34.*t))*(.1+.35*t));}
 c+=zb<-8.?lit:lit*.25;
 return vec4(c,0.);
}`,
};
