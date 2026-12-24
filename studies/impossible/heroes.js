import { glide } from "../../src/field/glide.js";

// what the hand is doing, written by the page: pointer (-1..1), drag turn, and the click count
export const hand = { x: 0, y: 0, yaw: 0, pitch: 0, step: 0 };

const hero = (frag, { speed = 2.2, cyclic = 0, glow = 0.75 } = {}) => ({
  threshold: 0.75, glow, base: 0.55,
  make() {
    const open = glide(0, speed);
    return {
      press() {},
      step(dt, t, F) { open.to = cyclic ? hand.step : hand.step % 2; open.step(F.real); },
      uniforms: () => ({ OPEN: open.v, MX: [hand.x, hand.y], ROT: [hand.yaw, hand.pitch] }),
    };
  },
  frag: `uniform float OPEN;uniform vec2 MX,ROT;
vec2 uvAt(vec2 p){return vec2(p.x-FX,FY-p.y)/min(R.x*.62,R.y)*2.;}
void orbit(vec2 q,float dist,float yaw,float pitch,out vec3 ro,out vec3 rd){ro=vec3(0.,0.,dist);rd=normalize(vec3(q,-2.4));
 mat2 A=rot(pitch),B=rot(yaw);ro.yz=A*ro.yz;rd.yz=A*rd.yz;ro.xz=B*ro.xz;rd.xz=B*rd.xz;}
` + frag,
});

// the electron of a hydrogen atom: where it may be, for four of its states. Red and white are the two signs of the wave
export const orbital = hero(`
float psi(vec3 p,int s){float l=length(p);vec3 n=p/max(l,1e-4);float r=l*(s==0?10.:s==1?12.5:s==2?9.5:6.5);
 if(s==0)return r*r*exp(-r/2.4)*(3.*n.y*n.y-1.)*.09;
 if(s==1)return r*r*r*exp(-r/2.3)*n.y*(5.*n.y*n.y-3.)*.042;
 if(s==2)return r*r*exp(-r/2.4)*n.x*n.z*.6;
 return r*exp(-r*.5)*n.y*1.05;}
vec4 scene(vec2 p){
 vec2 q=uvAt(p);vec3 c=stars(p,52.,.14,.4)*.45;vec3 ro,rd;orbit(q*1.25,4.2,T*.12+ROT.x+MX.x*.5,.35+ROT.y-MX.y*.4,ro,rd);
 float k=mod(OPEN,4.);int a=int(k)%4,b=(a+1)%4;float f=ss(0.,1.,fract(k));
 float tc=-dot(ro,rd),h=1.9*1.9-dot(ro,ro)+tc*tc;
 if(h>0.){h=sqrt(h);float t=tc-h,dt=2.*h/72.;t+=dt*h1(ivec2(p));vec3 sum=vec3(0.);float thru=1.;
  for(int i=0;i<72;i++){vec3 x=ro+rd*t;float v=mix(psi(x,a),psi(x,b),f);
   float d=v*v;d*=.75+.5*n3(x*9.+vec3(0.,T*.6,0.));
   // shells of equal chance, drawn as fine bright contours
   float iso=pow(.5+.5*cos(log(d+1e-4)*7.-T*1.6),14.)*ss(.015,.09,d);
   vec3 col=v>0.?INK:ACC*1.35;float al=1.-exp(-d*dt*9.);
   sum+=thru*col*(al*1.05+iso*dt*1.9);thru*=1.-al*.8;t+=dt;}
  c=c*thru+sum;}
 return vec4(c,0.);
}`, { cyclic: 1, speed: 2 });

// two masses bend the sheet of space and circle each other; click and they fall together
export const spacetime = hero(`
vec2 A0,B0;float M;
float height(vec2 x){float a=length(x-A0),b=length(x-B0);float h=-.34/sqrt(a*a+.09)-.34/sqrt(b*b+.09);
 float r=length(x);h+=(.035+.12*M*(1.-M)*3.)*sin(r*7.-T*5.)*exp(-r*.35)*ss(.5,1.4,r);return h*.7;}
vec4 scene(vec2 p){
 vec2 q=uvAt(p);M=sat(OPEN);float sep=mix(.95,.0,M),w=T*(.8+2.2*M);A0=sep*vec2(cos(w),sin(w));B0=-A0;
 vec3 c=stars(p,46.,.16,.4)*.6;vec3 ro,rd;orbit(q+vec2(0.,.1),6.2,ROT.x+MX.x*.35+.25*sin(T*.09),.52+ROT.y*.5-MX.y*.2,ro,rd);
 float t=2.5,last=1.;bool hit=false;float tl=t;
 for(int i=0;i<110;i++){vec3 x=ro+rd*t;float d=x.y-height(x.xz)+.25;if(d<0.){hit=true;t=mix(tl,t,last/(last-d));break;}last=d;tl=t;t+=max(.025,d*.4);if(t>12.)break;}
 if(hit){vec3 x=ro+rd*t;vec2 g=x.xz*4.2;float px=t*.012;vec2 l=abs(fract(g)-.5);float ln=max(ss(.5-px*4.2,.5,l.x),ss(.5-px*4.2,.5,l.y));
  float deep=sat(-height(x.xz)*1.1-.15);float fade=exp(-sq(length(x.xz)/2.5));
  c*=.25;c+=mix(INK*.6,ACC*1.5,sat(deep*1.6))*ln*fade*(1.+deep);c+=ACC*deep*deep*.35*fade;}
 // the two bodies, sunk in their own wells
 for(int i=0;i<2;i++){vec2 o=i==0?A0:B0;vec3 s=vec3(o.x,height(o)-.02,o.y);float b=dot(s-ro,rd);vec3 d=ro+rd*b-s;float l=length(d);float rad=.17+.09*M;
  float disc=ss(rad,rad*.9,l);if(disc>0.&&(!hit||b<t+.4)){float z=sqrt(max(0.,1.-sq(l/rad)));c=mix(c,(i==0?INK:ACC*1.2)*(.25+1.3*pw(z,.6)),disc);}
  c+=(i==0?INK:ACC)*.012/(l*l+.03)*(1.+M);}
 c+=INK*exp(-sq((length(q)-(M-.8)*9.)*5.))*step(.8,M)*(1.-M)*4.;
 return vec4(c,0.);
}`, { speed: 0.9 });

// one side, one edge, drawn as lanes of light; click to cut it down the middle
export const mobius = hero(`
float CUT;
float strip(vec3 p,out vec2 g){float a=atan(p.z,p.x);vec2 q=vec2(length(p.xz)-1.15,p.y);float h=a*.5+T*.22;q=rot(h)*q;g=vec2(a,q.x);
 vec2 e=vec2(abs(q.x)-.52,abs(q.y)-.025);float d=length(max(e,0.))+min(max(e.x,e.y),0.)-.008;d=max(d,CUT*.14-abs(q.x));return d*.6;}
vec4 scene(vec2 p){
 CUT=sat(OPEN);vec2 q=uvAt(p);vec3 c=stars(p,52.,.14,.4)*.45;vec3 ro,rd;orbit(q,4.7,ROT.x+MX.x*.6+T*.07,.82+ROT.y-MX.y*.45,ro,rd);
 float t=2.4,gl=0.;vec2 g;bool hit=false;
 for(int i=0;i<140;i++){float d=strip(ro+rd*t,g);gl+=.0007/(.012+d*d*30.);if(d<.0012){hit=true;break;}t+=d;if(t>7.5)break;}
 if(hit){vec3 x=ro+rd*t;vec2 e=vec2(.003,-.003),u;vec3 n=normalize(e.xyy*strip(x+e.xyy,u)+e.yyx*strip(x+e.yyx,u)+e.yxy*strip(x+e.yxy,u)+e.xxx*strip(x+e.xxx,u));
  float fr=pw(1.-abs(dot(n,rd)),3.),di=abs(dot(n,normalize(vec3(-.5,.8,.3))));
  // the angle round both laps: the only way to name a point on a surface with one side
  float s=g.x+(g.y<0.?2.*PI:0.);float v=abs(g.y)/.52;
  float lane=floor(v*7.),in1=pw(sin(fract(v*7.)*PI),3.);float run=fract(s/(4.*PI)*(2.+mod(lane,3.))-T*(.12+.04*lane)+h1(lane));
  c=INK*(.02+.16*di*di+fr*.35)+mix(INK,ACC*1.6,step(.5,h1(lane+9.)))*in1*pw(run,5.)*1.5+INK*ss(.93,1.,v)*.8;}
 c+=ACC*gl*.035;
 return vec4(c,0.);
}`);

// the impossible triangle as a monument. It only holds from one corner: drag to catch it out
export const penrose = hero(`
vec2 box(vec3 ro,vec3 rd,vec3 c,vec3 h,out vec3 n){vec3 m=1./rd,k=m*(ro-c),a=abs(m)*h,t1=-k-a,t2=-k+a;float tn=max(t1.x,max(t1.y,t1.z)),tf=min(t2.x,min(t2.y,t2.z));
 n=-sign(rd)*step(t1.yzx,t1.xyz)*step(t1.zxy,t1.xyz);return vec2(tn,tn<tf?1.:0.);}
vec4 scene(vec2 p){
 vec2 q=uvAt(p)*5.6;const float L=6.;vec3 o=vec3(L*.66,L*.33,0.);
 vec3 f=normalize(vec3(-1.)),r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f);vec3 ro=r*q.x+u*(q.y+.1)-f*30.,rd=f;
 float yaw=ROT.x+MX.x*.035+OPEN*1.2,pit=ROT.y*.6;mat2 Y=rot(yaw);ro.xz=Y*ro.xz;rd.xz=Y*rd.xz;mat2 P=rot(pit);ro.xy=P*ro.xy;rd.xy=P*rd.xy;rd+=vec3(1.3e-4,1.7e-4,1.1e-4);
 bool truth=abs(yaw)+abs(pit)<.06;
 vec3 C[3]=vec3[3](vec3(L*.5,0.,0.),vec3(L,L*.5,0.),vec3(L,L,L*.5));vec3 H[3]=vec3[3](vec3(L*.5+.6,.6,.6),vec3(.6,L*.5+.6,.6),vec3(.6,.6,L*.5+.6));
 float best=1e9;int id=-1;vec3 nn=vec3(0.);float t[3];vec3 N[3];
 for(int i=0;i<3;i++){vec2 h=box(ro,rd,C[i]-o,H[i],N[i]);t[i]=h.y>0.?h.x:1e9;if(t[i]<best){best=t[i];id=i;}}
 if(truth&&id==2&&t[0]<1e8&&(ro+rd*t[2]+o).z>L*.5)id=0;
 vec3 c=stars(p,50.,.14,.4)*.5;
 if(id>=0){vec3 x=ro+rd*t[id]+o;nn=N[id];float s=id==0?x.x:id==1?L+x.y:2.*L+x.z;
  vec3 v=x-C[id];v[id]=0.;vec3 an=abs(nn);vec3 w=v*(1.-an);float across=abs(w.x+w.y+w.z)/.6;
  float shade=nn.y>.5?.62:abs(nn.x)>.5?.2:.045;
  float stone=.82+.36*fb(x*2.3,3);
  float groove=ss(.2,.14,across),rim=ss(.86,.95,across);
  float run=pw(fract(s/(3.*L)*2.-T*.22),6.);
  c=INK*(shade*stone+rim*.55)*(1.-groove)+ACC*groove*(.16+1.9*run)+INK*groove*pw(run,4.)*.5;}
 // its light on the air around it
 vec2 z=uvAt(p);c+=ACC*.05*exp(-sq(length(z)-.55)*7.)*(id<0?1.:0.);
 return vec4(c,0.);
}`, { speed: 2 });

// a cube of four dimensions in glowing wire; click to turn it through the other planes
export const tesseract = hero(`
vec4 scene(vec2 p){
 vec2 q=uvAt(p);vec3 c=stars(p,52.,.14,.4)*.45;vec3 ro,rd;orbit(q,6.4,.55+ROT.x+MX.x*.5+T*.05,.4+ROT.y-MX.y*.35,ro,rd);
 vec4 V[16];vec3 P[16];
 for(int i=0;i<16;i++){vec4 v=vec4((i&1)*2-1,(i&2)-1,(i&4)/2-1,(i&8)/4-1);
  v.xw=rot(T*.34)*v.xw;v.yw=rot(OPEN*PI*.25)*v.yw;v.zw=rot(OPEN*PI*.5+MX.y*.4)*v.zw;float w=3.1/(3.1-v.w);P[i]=v.xyz*w*.78;V[i]=v;}
 for(int i=0;i<16;i++)for(int b=0;b<4;b++){int j=i|(1<<b);if(j==i)continue;
  vec3 a=P[i],e=P[j]-a,w=ro-a;float B=dot(rd,e),C2=dot(e,e),D=dot(rd,w),E2=dot(e,w);
  float s=sat((E2-B*D)/(C2-B*B+1e-5));float tt=B*s-D;float d=length(ro+rd*tt-a-e*s);
  float near=sat(1.5-tt*.16);vec3 col=b==3?ACC*1.3:INK;
  float run=pw(fract(s*1.-T*.5+float(i)*.13),8.);
  c+=col*(ss(.028,.012,d)*(.3+near*.8)+.0011/(d*d+.006)*(.2+run*2.4));}
 for(int i=0;i<16;i++){float tt=dot(P[i]-ro,rd);float d=length(ro+rd*tt-P[i]);c+=INK*ss(.075,.04,d)*sat(1.6-tt*.17);}
 return vec4(c,0.);
}`);
