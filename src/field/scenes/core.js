/** Polished metal, and the structure inside it wherever the pointer opens it up. */
export default {
  title: "Core",
  threshold: 0.9,
  glow: 0.7,
  base: 0.5,
  enter: 1000,
  frag: `
float WIN;vec2 AT;
float skin(vec3 p){float w=.13*sin(p.x*2.3+T*.35)*sin(p.y*2.7-T*.28)*sin(p.z*2.1+T*.31);
 vec3 q=p;q.xz=rot(p.y*.95+.2*sin(T*.2))*q.xz;q=abs(q)-vec3(.3,.5,.3);return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.44+w;}
// beams on a lattice, with a joint wherever they meet
vec2 frameOf(vec3 p){p.xz=rot(p.y*.95+.2*sin(T*.2))*p.xz;vec3 q=mod(p+.19,.38)-.19;
 float b=min(length(q.xy),min(length(q.yz),length(q.zx)))-.014;vec3 g=mod(p,.38)-.19;vec3 a=abs(g);
 float x=min(length(q)-.043,1e3);float dg=length(vec2(q.x-q.y,q.z))*.7-.006;return x<b?vec2(x,1.):vec2(min(b,dg),0.);}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.15:.62),R.y*.98)*.49;vec2 q=vec2(p.x-FX,FY-p.y)/s;
 vec2 au=vec2(.5*sin(T*.37),.42*sin(T*.53+1.));AT=mix(au,vec2(M.x-FX,FY-M.y)/s,M.z);
 float open=mix(.44,.56,M.z)*eo(.35,1.)+PR[0].z*0.;
 for(int i=0;i<6;i++)if(PR[i].z>=0.)open+=.9*exp(-PR[i].z*1.4)*(1.-exp(-PR[i].z*9.));
 vec2 z=q-AT;float an=atan(z.y,z.x);WIN=length(z)-open*(1.+.1*sin(an*3.+T*.9)+.06*sin(an*5.-T*1.3));
 const float D=4.6;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q*1.08,0.)-ro);
 float a1=.35+T*.14,a2=.42+.12*sin(T*.23);mat2 A=rot(a2),B=rot(a1);ro.yz=A*ro.yz;rd.yz=A*rd.yz;ro.xz=B*ro.xz;rd.xz=B*rd.xz;
 vec3 c=stars(p,58.,.12,.3)*.4;float gr=mix(.55,1.,bk(0.,.6));ro/=gr;
 if(length(q)<1.65){
  float t=D/gr-1.75,d=0.;bool hit=false;for(int i=0;i<44;i++){d=skin(ro+rd*t);if(d<.002){hit=true;break;}t+=d*.85;if(t>D/gr+1.7)break;}
  if(hit){vec3 x=ro+rd*t;vec2 e=vec2(.004,-.004);vec3 n=normalize(e.xyy*skin(x+e.xyy)+e.yyx*skin(x+e.yyx)+e.yxy*skin(x+e.yxy)+e.xxx*skin(x+e.xxx));
   c=vec3(0.);
   if(WIN>0.){
    vec3 r=reflect(rd,n);r.xz=transpose(B)*r.xz;r.yz=transpose(A)*r.yz;vec3 vn=n;vn.xz=transpose(B)*vn.xz;vn.yz=transpose(A)*vn.yz;
    float fr=pw(1.-max(0.,-dot(rd,n)),3.);
    float pan=ss(.2,.45,r.y)*ss(1.,.7,r.y)+.55*ss(-.35,-.6,r.x)+.8*ss(.75,.93,r.x)*ss(-.6,.2,r.y);
    vec3 cool=mix(vec3(.12,.2,1.),vec3(.0,.85,1.),sat(.5+r.y*.7)),warm=mix(vec3(.7,.1,1.),vec3(1.,.3,.45),sat(.5-r.x*.6));
    vec3 h=mix(cool,warm,ss(-.5,.6,vn.x-.5*vn.y));c=h*(.07+1.05*pan)+vec3(.85,.9,1.)*pan*pan*.35+h*fr*1.3;
    c+=vec3(1.,.5,.15)*exp(-WIN*26.)*1.5+vec3(1.,.9,.7)*exp(-WIN*90.)*1.4;
   }else{
    float edge=exp(WIN*24.);c=vec3(1.,.42,.1)*edge*.35;float u=t+.02;float gl=0.;vec2 m=vec2(0.);bool got=false;
    for(int i=0;i<60;i++){vec3 y=ro+rd*u;float o=skin(y);if(o>.02&&i>3)break;m=frameOf(y);if(m.x<.0025){got=true;break;}gl+=.0009/(.004+m.x*m.x*3.);u+=max(.004,m.x*.8);}
    vec3 y=ro+rd*u;float dp=u-t;vec3 h=mix(vec3(1.,.72,.2),vec3(1.,.16,.42),ss(0.,1.1,dp));h=mix(h,vec3(.35,.12,1.),ss(.9,2.3,dp));
    c+=h*gl*.05;
    if(got){vec2 k=vec2(.003,-.003);vec3 n2=normalize(k.xyy*frameOf(y+k.xyy).x+k.yyx*frameOf(y+k.yyx).x+k.yxy*frameOf(y+k.yxy).x+k.xxx*frameOf(y+k.xxx).x);
     float li=.35+.9*max(0.,-dot(n2,rd));float pulse=pw(.5+.5*sin((y.x+y.y+y.z)*5.-T*3.2),8.);
     c+=h*li*exp(-dp*.42)*(m.y>.5?1.9:.95)+mix(h,vec3(1.),.5)*pulse*1.3*exp(-dp*.5);}
   }}
 }
 return vec4(c*seg(0.,.2),0.);
}`,
};
