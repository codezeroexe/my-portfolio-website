/** One lit core inside a shell of points, with its units out on their orbits. */
export default {
  title: "Legion",
  threshold: 0.7,
  glow: 1.1,
  body: 0.55,
  enter: 2800,
  palettes: { Ember: [[1, 0.9, 0.82], [1, 0.42, 0.24], [0.5, 0.09, 0.05], [0.4, 0.4, 0.46]] },
  frag: `
float box(vec3 p,float b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
// the edges of a cube, seen straight on
float wire(vec2 q,float b,float a){float d=1e9;vec3 v[8];
 for(int i=0;i<8;i++){vec3 c=(vec3(i&1,(i>>1)&1,(i>>2)&1)*2.-1.)*b;c.xz=rot(a)*c.xz;c.yz=rot(a*.7+.6)*c.yz;v[i]=c*(1.+c.z*.25);}
 for(int i=0;i<8;i++)for(int k=0;k<3;k++){int j=i^(1<<k);if(j<i)continue;vec2 s=v[j].xy-v[i].xy,e=q-v[i].xy;e-=s*sat(dot(e,s)/dot(s,s));d=min(d,length(e));}
 return d;}
vec4 scene(vec2 p){
 float s=min(R.x,R.y)*(R.x<R.y?.3:.27);vec2 q=vec2(p.x-FX,FY-p.y)/s;float l=length(q);
 // it is talking: bursts of syllables with pauses between them
 float talk=ss(-.1,.5,n3(vec3(T*.35,3.,1.)))*(.35+.65*abs(n3(vec3(T*3.1,7.,2.))));
 vec3 c=stars(p,44.,.1,.2)*.5*seg(0.,.2);
 // sound leaving it
 float an=atan(q.y,q.x);
 for(int i=0;i<4;i++){float u=fract(T*.16+float(i)*.25);float r=1.06+u*1.7+.05*n3(vec3(q/l*2.4,T*.6+float(i)*5.));
  c+=mix(P1,P3,u)*exp(-sq((l-r)*(26.-14.*u)))*sq(1.-u)*(.25+.9*talk)*seg(.5,.9);}
 float R0=1.+.035*talk*sin(an*3.+T*2.)+.02*sin(T*.8);
 // the shell: points laid evenly round a turning ball
 float grow=bk(.12,.6);
 if(l<R0*grow){vec2 m=q/(R0*max(.05,grow));float z=sqrt(max(0.,1.-dot(m,m)));
  for(int f=0;f<2;f++){vec3 n=vec3(m,f==0?z:-z);n.yz=rot(-.35)*n.yz;n.xz=rot(T*.16)*n.xz;
   float la=asin(clamp(n.y,-1.,1.)),row=floor((la/PI+.5)*24.),cl=cos((row+.5)/24.*PI-PI*.5),cnt=max(3.,floor(46.*cl)),lo=atan(n.z,n.x)/(2.*PI)+.5;
   vec2 g=vec2(fract(lo*cnt)-.5,fract((la/PI+.5)*24.)-.5)*vec2(cl*6.28/cnt,PI/24.);float h=h1(ivec2(int(lo*cnt),int(row)));
   float dt=exp(-dot(g,g)*900.);float puls=.5+.5*sin(T*1.6+h*6.28-la*4.);
   c+=mix(P1,P0,f==0?h*.7:.0)*dt*(f==0?1.25:.4)*(.45+.55*puls+talk*.8);}
  float rim=pw(1.-z,2.6);c+=mix(P2,P1,rim)*(rim*1.15+.06)*seg(.2,.6);
  c+=P0*.35*exp(-dot(m-vec2(-.42,.5),m-vec2(-.42,.5))*26.)*seg(.5,.8);
 }else c+=P1*.28*exp(-(l-R0)*3.2)*seg(.3,.7);
 // the core
 float on=fk(.02),b=.23+.05*talk;
 c+=(P0*3.4*exp(-l*l*60.)+P1*1.2*exp(-l*l*(9.-4.*talk)))*on;
 float w=PX/s*.8;c+=mix(P1,P0,.35)*1.5*exp(-sq(wire(q,b,T*.45)/w)*.8)*seg(.08,.3);
 c+=P1*.9*exp(-sq(wire(q,b*.55,-T*.8)/w)*.8)*seg(.08,.3);
 // the units: each on its own tilted ring, bright at the head
 for(int i=0;i<7;i++){float fi=float(i),h=h1(i,5),h2_=h1(i,9);
  float rr=(1.3+.13*fi)*eo(.42+.05*fi,.8+.028*fi);if(rr<.2)continue;
  vec3 nn=normalize(vec3(sin(h*6.28)*.75,.85,.5+.35*cos(h*6.28)));
  vec3 U=normalize(cross(nn,vec3(0.,0.,1.))),V=cross(nn,U);
  float z=-(nn.x*q.x+nn.y*q.y)/nn.z;vec3 P=vec3(q,z);float r=length(P);
  float a=T*(.75-.055*fi)*(i%2==0?1.:-1.)+h2_*6.28;float dir=i%2==0?1.:-1.;
  float th=atan(dot(P,V),dot(P,U));float lag=mod((a-th)*dir,6.2832);
  float gr=max(1.,length(q+nn.xy*(-z/nn.z))/max(r,.01));float dl=abs(r-rr)/gr/(PX/s);
  bool hid=l<R0&&z<0.;float k=hid?.16:1.;
  c+=mix(P3*.6,P1,exp(-lag*1.6))*exp(-dl*dl*1.3)*(.13+1.1*exp(-lag*2.4))*k*seg(.55,.9);
  vec3 H=(U*cos(a)+V*sin(a))*rr;float dh=length(q-H.xy)/(PX/s);bool hh=length(H.xy)<R0&&H.z<0.;
  c+=mix(P1,P0,.75)*exp(-dh*dh*.16)*(hh?.25:3.2)*seg(.45,.6);
  if(l<R0&&H.z>0.){float tz=sqrt(max(0.,1.-l*l));c+=P1*.8*pw(max(0.,dot(vec3(q,tz),normalize(H))),26.)*seg(.6,.9);}
 }
 // send one: it goes to where you pressed and comes back
 for(int i=0;i<6;i++)if(PR[i].z>=0.&&PR[i].z<4.){vec2 t=vec2(PR[i].x-FX,FY-PR[i].y)/s;float g=PR[i].z/4.;
  vec2 sd=vec2(-t.y,t.x)*.35;for(int j=0;j<7;j++){float u=g-float(j)*.012;if(u<0.)continue;vec2 at=t*sin(PI*u)+sd*sin(2.*PI*u);float d=length(q-at)/(PX/s);c+=mix(P1,P0,.6)*exp(-d*d*.2)*(3.-.42*float(j));}
  c+=P1*exp(-sq((length(q-t)-g*.9)*16.))*sq(1.-g)*step(.45,g);}
 return vec4(c,0.);
}`,
};
