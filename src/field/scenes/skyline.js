/** Slot 4: a field of blocks that rise and fall in waves, and lift under the pointer. */
export default {
  title: "Skyline",
  threshold: 0.9,
  glow: 0.7,
  base: 0.5,
  enter: 1000,
  frag: `
vec2 HM;
float tall(vec2 id){
 float l=length(id);if(l>11.6)return 0.;float r=h1(ivec2(id)+50);
 float h=.35+.85*(.5+.5*sin(l*.62-T*1.25))*(.45+.55*r)+1.5*pw(.5+.5*sin(id.x*.42+T*.5+r)*cos(id.y*.38-T*.37),3.);
 h*=ss(11.8,7.,l);h+=2.1*M.z*exp(-dot(id+.5-HM,id+.5-HM)*.14);
 for(int i=0;i<6;i++)if(PR[i].z>=0.&&PR[i].z<4.){float d=l-PR[i].z*6.;h+=1.9*exp(-d*d*.35)*exp(-PR[i].z*.7);}
 return h*bk(.03*l,.45+.045*l)+.04;}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.12:.64),R.y)*.052;vec2 q=vec2(p.x-FX,FY+R.y*.06-p.y)/s;
 float yaw=.785+.12*sin(T*.12)+M.z*(M.x/R.x-.5)*.4;const float PIT=.62;float cp=cos(PIT),sp=sin(PIT);
 vec3 f=vec3(-sin(yaw)*cp,-sp,-cos(yaw)*cp),rt=vec3(cos(yaw),0.,-sin(yaw)),up=cross(rt,f);
 vec2 mm=vec2(M.x-FX,FY+R.y*.06-M.y)/s;{vec3 o=rt*mm.x+up*mm.y;HM=(o+f*(o.y/-f.y)).xz;}
 vec3 ro=rt*q.x+up*q.y-f*30.,c=stars(p,58.,.12,.3)*.4;
 // from the highest a block can be down to the floor, cell by cell
 float t=(ro.y-4.6)/-f.y;vec3 x=ro+f*t;vec2 id=floor(x.xz),st=sign(f.xz),inv=1./f.xz;vec2 nx=(id+max(st,0.)-x.xz)*inv,dl=abs(inv);float tt=0.;int ax=0;
 for(int i=0;i<48;i++){float h=tall(id);float te=min(nx.x,nx.y);float yi=x.y+f.y*tt,yo=x.y+f.y*te;
  if(h>.045){vec3 w;float k=0.;bool hit=false;int fc=0;
   if(yi<=h){hit=true;fc=ax;w=x+f*tt;}else if(yo<=h){hit=true;fc=2;w=x+f*((h-x.y)/f.y);}
   if(hit){vec2 u=w.xz-id;float g=sat(h/3.);vec3 lo=vec3(.08,.2,1.),md=vec3(.62,.12,1.),hi=vec3(1.,.2,.42),tp=vec3(1.,.72,.2);
    float v=sat(w.y/3.);vec3 a=v<.33?mix(lo,md,v/.33):v<.66?mix(md,hi,(v-.33)/.33):mix(hi,tp,(v-.66)/.34);vec3 b=g<.33?mix(lo,md,g/.33):g<.66?mix(md,hi,(g-.33)/.33):mix(hi,tp,(g-.66)/.34);
    if(fc==2){float ed=min(min(u.x,1.-u.x),min(u.y,1.-u.y));c=b*(.75+.65*g)+mix(b,vec3(1.),.5)*ss(.1,.03,ed)*.8;if(ed<.03)c*=.3;}
    else{float e2=fc==0?u.y:u.x;float win=step(.2,fract(w.y*4.))*step(.18,fract(e2*3.));c=a*(fc==0?.2:.42)*(.35+.65*ss(0.,1.2,w.y))+a*win*.28*step(.62,h1(ivec2(id*7.)+ivec2(floor(w.y*4.),floor(e2*3.))));c+=mix(b,vec3(1.),.3)*ss(.09,.0,h-w.y)*.9;if(min(e2,1.-e2)<.05)c*=.35;}
    c*=ss(12.5,8.,length(id))*.9+.1;break;}}
  if(yo<0.)break;if(nx.x<nx.y){tt=nx.x;nx.x+=dl.x;id.x+=st.x;ax=0;}else{tt=nx.y;nx.y+=dl.y;id.y+=st.y;ax=1;}}
 return vec4(c*seg(0.,.1),0.);
}`,
};
