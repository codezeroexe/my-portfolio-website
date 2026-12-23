/** One thread for each skill. Pointing at a skill pulls its thread tight and lights it; a click does the same to the nearest one. */
export default {
  title: "Loom",
  threshold: 0.85,
  glow: 0.8,
  base: 0.5,
  enter: 1000,
  make() {
    const v4 = new Float32Array(24);
    let near = -1, held = 0;
    return {
      press(x, y, F) {
        const mid = F.opt.align === "center", n = F.threads || 24;
        const u = x / F.H - F.W / F.H / 2, v = y / F.H - 0.5;
        const across = mid ? v / 0.86 : (u * Math.sin(-0.42) + v * Math.cos(0.42)) / 1.5;
        near = Math.max(0, Math.min(n - 1, Math.round((across + 0.5) * (n - 1))));
        held = 2.2;
      },
      step(dt, t, F) {
        held -= F.real;
        const lit = held > 0 ? near : F.pin;
        for (let i = 0; i < 24; i++) v4[i] += ((lit === i ? 1 : 0) - v4[i]) * Math.min(1, F.real * 7);
      },
      uniforms: (F) => ({ TI: { v4 }, PINNED: Math.max(...v4), COUNT: F.threads || 24 }),
    };
  },
  frag: `
uniform vec4 TI[6];uniform float PINNED,COUNT;
float tight(int i){return TI[i/4][i%4];}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;vec2 q=vec2(p.x/R.y,p.y/R.y);float asp=R.x/R.y;
 q-=vec2(asp*.5,.5);if(!mid){q=rot(-.42)*q;}
 float e=PX/R.y;vec3 c=vec3(0.);float zb=-9.;int n=int(COUNT);
 // the threads lie over and under each other, so the one in front wins
 vec3 lit=vec3(0.);
 for(int i=0;i<n;i++){float fi=float(i),f=fi/max(1.,COUNT-1.);float h=h1(i,3),g=h1(i,7),t=tight(i);
  float pull=1.-t;float x=q.x;float y0=(f-.5)*(mid?.86:1.5);
  float draw=ss(0.,.16,eo(.02+.25*h,.6+.4*h)*(asp+1.)-(x+asp*.5+.5));if(draw<=0.)continue;
  float ph=x*(2.2+1.9*h)+T*(.22+.3*g)*(i%2==0?1.:-1.)+h*6.28;
  float y=y0+pull*(.1*sin(ph)+.055*sin(ph*2.3+g*5.)+.02*sin(ph*5.1));
  if(mid)y=mix(y,-.27,t); // above the words, where a phone has room for it
  float sl=pull*(.1*(2.2+1.9*h)*cos(ph)+.055*2.3*(2.2+1.9*h)*cos(ph*2.3+g*5.));
  float d=(q.y-y)/sqrt(1.+sl*sl);float w=(.0125+.009*g)*(1.+.7*t);
  float z=sin(x*7.+fi*2.4+T*.1)+t*4.;
  vec3 h3=mix(INK*.62,ACC,ss(.05,.6,t));float mute=mix(1.,.3,PINNED*(1.-t));
  if(abs(d)<w){float v=d/w,r=sqrt(1.-v*v);if(z>zb){zb=z;
    float ply=.62+.38*sin((x*190./(1.+g))+v*2.6);float shd=(.42+1.1*pw(max(0.,r*.72-v*.6),1.5))*ply;
    float run=pw(.5+.5*sin(x*5.-T*(1.6+h)+h*9.),14.);
    c=(h3*shd*(1.05+1.2*t)+h3*(run*.5+t*.5)*r)*mute*draw;}}
  else lit+=h3*mute*draw*(exp(-abs(abs(d)-w)*(70.-34.*t))*(.03+.35*t));}
 c+=zb<-8.?lit:lit*.25;
 return vec4(c,0.);
}`,
};
