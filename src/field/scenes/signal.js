/** Bands of coloured waves, louder near the pointer. A press sends a pulse down all of them. */
export default {
  title: "Signal",
  threshold: 0.85,
  glow: 0.8,
  base: 0.5,
  enter: 1000,
  frag: `
vec4 scene(vec2 p){
 float s=min(R.x,R.y*1.5);vec2 q=vec2(p.x-R.x*.5,p.y-FY)/R.y;float asp=R.x/R.y;vec2 mq=vec2(M.x-R.x*.5,M.y-FY)/R.y;
 float near=M.z*exp(-sq((q.x-mq.x)*2.6));vec3 c=vec3(0.);float e=PX/R.y;
 float amp=.055+.1*(.5+.5*sin(q.x*1.7-T*.5))*(.5+.5*sin(T*.31+q.x*.8));amp*=.45+.55*ss(-.5*asp,.35*asp,q.x);
 float loud=amp*(1.+1.5*near),hot=0.;
 for(int i=0;i<6;i++)if(PR[i].z>=0.&&PR[i].z<4.){float x=(PR[i].x-R.x*.5)/R.y;float d=abs(abs(q.x-x)-PR[i].z*.85);float g=exp(-sq(d*6.5))*exp(-PR[i].z*.55);loud+=.17*g;hot+=g;}
 float grow=eo(0.,.9);float reach=ss(-.02,.12,grow*1.15*asp-(q.x+.5*asp));
 const int N=13;
 for(int i=0;i<N;i++){float f=float(i)/float(N-1),k=f*2.-1.;
  float ph=q.x*(5.2+1.3*sin(f*5.))-T*(1.1+.5*f)+f*2.6;
  float y=k*(.13+.2*ss(-.4*asp,.5*asp,q.x))+loud*(sin(ph)+.5*sin(ph*2.17+T*.7+f*4.)+.35*near*sin(ph*5.3-T*4.));
  y+=(mq.y-y)*near*.3;
  float d=q.y-y;float w=.008+.02*(.5+.5*sin(ph*.5+f*9.))+.012*hot;
  vec3 h=f<.25?mix(vec3(.0,.85,1.),vec3(.15,.3,1.),f*4.):f<.5?mix(vec3(.15,.3,1.),vec3(.75,.12,1.),f*4.-1.):f<.75?mix(vec3(.75,.12,1.),vec3(1.,.15,.4),f*4.-2.):mix(vec3(1.,.15,.4),vec3(1.,.66,.15),f*4.-3.);
  // a bright edge, with colour falling away behind it like a lit sheet
  float sd=cos(ph)>0.?1.:-1.;float x=d*sign(k+.001);float sheet=x>0.?exp(-x/(w*3.2)):exp(x/(w*.5));
  float ln=exp(-sq(d/(e*1.1)));
  c+=(h*sheet*(.42+.5*near+1.1*hot)+mix(h,vec3(1.),.45+.3*hot)*ln*(.7+.8*near+1.2*hot))*(.55+.45*abs(cos(ph*.5)));}
 c*=reach;
 c+=stars(p,60.,.1,.3)*.35;
 return vec4(c,0.);
}`,
};
