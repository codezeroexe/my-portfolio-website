/** Slot 2: filings that swing round to face whatever pulls them. */
export default {
  title: "Magnet",
  threshold: 0.9,
  glow: 0.65,
  base: 0.4,
  enter: 1000,
  frag: `
vec2 pull(vec2 p,float s){
 vec2 f=vec2(0.);vec2 c=vec2(FX,FY);
 vec2 a=c+s*vec2(.33*cos(T*.23),.27*sin(T*.31)),b=c-s*vec2(.35*cos(T*.19+.4),.25*sin(T*.27+.7));
 vec2 z=p-a;f+=z/(dot(z,z)+s*s*.006);z=p-b;f-=z/(dot(z,z)+s*s*.006);
 z=p-M.xy;f-=2.4*M.z*z/(dot(z,z)+s*s*.004);
 for(int i=0;i<6;i++)if(PR[i].z>=0.&&PR[i].z<3.){z=p-PR[i].xy;float l=length(z);f+=6.*z/(l*l+s*s*.004)*exp(-PR[i].z*1.5)*sin(PR[i].z*9.-l/s*9.);}
 return f*s;}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.1:.72),R.y);float G=max(13.,s*.0195);vec2 b=floor(p/G);vec3 c=vec3(0.);
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ivec2 id=ivec2(b)+ivec2(i,j);vec2 r=h2(id);vec2 o=(vec2(id)+.5+(r-.5)*.5)*G;
  vec2 d=o-vec2(FX,FY);float l=length(d*vec2(1.,1.04))/s;float in1=ss(.64,.44,l+.07*n3(vec3(o/s*3.,T*.1)));if(in1<=0.)continue;
  float en=eo(.45*l,.4+.6*l);vec2 f=pull(o,s);float m=length(f);vec2 u=f/m;u=rot((1.-en)*4.*(r.x-.5)+.25*n3(vec3(o/s*5.,T*.4)))*u;
  float st=sat(m*.13);float len=G*(.3+.36*st)*en;vec2 e=p-o;float k=clamp(dot(e,u),-len,len);float dl=length(e-u*k);
  float w=PX*(.62+.75*st);float v=exp(-sq(dl/w));
  float a=atan(u.y,u.x)/PI;float t=fract(a*.5+.5*l+T*.02+.1*r.y);
  vec3 h=.5+.5*cos(6.2832*(t+vec3(.0,.35,.62)));h=pow(h,vec3(1.35))*vec3(1.15,.9,1.25);
  float tip=.55+.75*sat(k/len*.5+.5);c+=h*v*(.4+1.5*st)*tip*in1+vec3(1.)*v*pw(st,5.)*.45*in1;}
 c+=stars(p,60.,.1,.3)*.3;
 return vec4(c*seg(0.,.15),0.);
}`,
};
