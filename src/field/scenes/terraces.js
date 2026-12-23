/** Five steps, lit one after another as something climbs them. */
export default {
  mode: "grain",
  title: "Terraces",
  threshold: 0.85,
  glow: 0.7,
  enter: 2600,
  palettes: { Ember: [[1, 1, 1], [1, 0.62, 0.32], [0.3, 0.3, 0.3], [0.1, 0.1, 0.1]] },
  frag: `
const float SH=.46;
// step i is a drum; its top is at (i+1)*SH once it has risen
float wide(int i){return 2.25-.43*float(i);}
float top_(int i){return SH*(float(i)+1.)+(-3.8-SH*float(i))*(1.-bk(.05+.1*float(i),.5+.1*float(i)));}
// nearest hit on the five drums; the outside only
float hit(vec3 ro,vec3 rd,out vec3 n,out int id){float t=1e9;id=-1;n=vec3(0.);
 for(int i=0;i<5;i++){float r=wide(i),y=top_(i);
  float tc=(y-ro.y)/rd.y;vec2 h=ro.xz+rd.xz*tc;if(tc>0.&&rd.y<0.&&dot(h,h)<r*r&&tc<t){t=tc;n=vec3(0.,1.,0.);id=i;}
  float A2=dot(rd.xz,rd.xz),B=dot(ro.xz,rd.xz),C2=dot(ro.xz,ro.xz)-r*r,D=B*B-A2*C2;if(D<0.)continue;
  float ts=(-B-sqrt(D))/A2;float hy=ro.y+rd.y*ts;if(ts>0.&&hy<y&&hy>y-SH*(float(i)+1.)&&ts<t){t=ts;n=normalize(vec3(ro.x+rd.x*ts,0.,ro.z+rd.z*ts));id=i;}}
 return id<0?-1.:t;}
vec4 scene(vec2 p){
 float s=min(R.x,R.y*1.05);vec2 q=vec2(p.x-FX,FY-p.y)/(s*.175);
 float a=T*.11+.5;float el=.5;vec3 f=-normalize(vec3(sin(a)*cos(el),sin(el),cos(a)*cos(el)));
 vec3 r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f);
 vec3 ro=vec3(0.,1.05,0.)-f*14.+r*q.x+u*q.y;vec3 L=normalize(-r*.9+u*.55-f*.35+r*.5*sin(T*.16));
 float beat=T*.55;int now=int(mod(floor(beat),7.));float fr=fract(beat); // 1 2 3 4 5, and a rest
 vec3 n;int id;float t=hit(ro,f,n,id);float v=0.,amb=0.;
 if(t>0.){vec3 h=ro+f*t;vec3 m;int k;float sh=hit(h+n*.004,L,m,k)>0.?0.:1.;
  float lev=float(id)/4.;float df=max(0.,dot(n,L))*sh;
  v=n.y>.5?(.16+1.05*df*(.55+.45*lev)):.02+1.35*pw(df,1.2);
  // courses in the risers, and a crisp lip on every step
  if(n.y<.5){float y=(h.y-top_(id))/SH+1.;v+=.35*ss(.9,.99,y)*(.3+df);v*=.4+.6*ss(-.1,.7,y);}
  else{float e=wide(id)-length(h.xz);v+=.5*ss(.05,.0,e);float in_=id<4?length(h.xz)-wide(id+1):9.;v*=.35+.65*ss(0.,.22,in_);
   for(int i=0;i<6;i++)if(PR[i].z>=0.){vec2 w=vec2(PR[i].x-FX,FY-PR[i].y)/(s*.175);v+=.8*exp(-sq((length(q-w)-PR[i].z*2.2)*3.))*exp(-PR[i].z);}}
  float g=id==now?ss(0.,.18,fr)*(1.-.35*fr):id<now&&now<6?.32:0.;g*=seg(.85,1.);
  amb=g*(n.y>.5?1.:.55);v+=amb*.42;
  v*=1.+.08*n3(h*7.);
 }else{ // ground: dots in perspective, with the building's shadow on them
  float tg=-ro.y/f.y;vec3 h=ro+f*tg;vec3 m;int k;float sh=hit(h+vec3(0.,.003,0.),L,m,k)>0.?0.:1.;
  float d=length(h.xz);vec2 g=abs(fract(h.xz*3.2)-.5);float on=step(length(g*vec2(1.,1.)),.13);
  v=on*(.1+.9*sh)*exp(-d*.22)*ss(0.,1.,E*11.-d);
  v+=.13*sh*exp(-sq(max(0.,d-2.))*.35)*seg(.3,.9);
 }
 return vec4(mix(vec3(1.),P1,sat(amb*1.5))*v,0.);
}`,
};
