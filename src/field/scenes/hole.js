/**
 * The site's own black hole. What circles it is not gas on a flat plate but
 * thousands of coloured strands on a disc that twists as it nears the edge, with
 * light bent the way a real one bends it. The pointer is a second, small mass.
 * A press drops something in: the disc ripples and the thing spirals down.
 */
export default {
  title: "Hole",
  threshold: 0.75,
  glow: 0.95,
  base: 0.55,
  enter: 1100,
  frag: `
const float RI=2.35,RO=9.6;
// which way the disc faces at a distance r: level far out, tipped over and turned round close in
vec3 face(float r){float k=ss(8.6,2.2,r);float a=.72*k+.05*sin(T*.23),b=T*.13+2.3*k;float s=sin(a);return vec3(s*cos(b),cos(a),s*sin(b));}
float lift(vec3 p,float r){float h=dot(p,face(r));
 for(int i=0;i<6;i++)if(PR[i].z>=0.&&PR[i].z<5.){float x=r-RI-PR[i].z*3.1;h+=.55*sin(x*2.6)*exp(-x*x*.5)*exp(-PR[i].z*.8);}
 return h;}
vec3 dye(float u){u=fract(u)*5.;vec3 a=vec3(1.,.62,.16),b=vec3(1.,.17,.34),c=vec3(.72,.14,1.),d=vec3(.16,.3,1.),e=vec3(.0,.86,.92);
 return u<1.?mix(a,b,u):u<2.?mix(b,c,u-1.):u<3.?mix(c,d,u-2.):u<4.?mix(d,e,u-3.):mix(e,a,u-4.);}
// colour, and how much it hides of what is behind it
vec4 strands(vec3 h,vec3 v,float r){
 float s=(r-RI)/(RO-RI);float a=atan(h.z,h.x),w=2.3*pw(r,-1.5);
 float edge=ss(0.,.05,s)*ss(1.,.5,s+.12*n3(vec3(a*2.,r,T*.1)))*ss(0.,.3,eo(.05,1.)*1.35-s);if(edge<.004)return vec4(0.);
 float wind=7.*(1.-eo(.0,1.)),n=0.,m=0.;
 // turning at different speeds would wind the strands up for ever: two copies take turns
 for(int i=0;i<2;i++){float f=fract(T/22.+float(i)*.5),b=a-w*(f*22.+2.)-wind;vec2 c=vec2(cos(b),sin(b));float k=1.-abs(f*2.-1.);
  float body=.5+.5*n3(vec3(c*1.5,r*.9+float(i)*13.));
  float fine=.5+.5*n3(vec3(c*1.1,r*13.+float(i)*7.)),hair=.5+.5*n3(vec3(c*1.7,r*34.));
  n+=k*pw(fine,2.1)*(.35+1.25*body)*(.55+.9*hair);m+=k*body;}
 for(int i=0;i<6;i++){if(PR[i].z<0.||PR[i].z>7.)continue;float g=PR[i].z,rr=mix(8.6,RI,pw(sat(g/6.),1.3)),pa=a+PR[i].w*6.28+g*(1.1+g*.24);
  float da=atan(sin(pa),cos(pa));da=da<0.?da*.35:da*2.6;n+=5.*exp(-sq((r-rr)*3.2)-da*da*4.)*ss(6.8,5.8,g);}
 float be=sqrt(.5/(r-1.));vec3 tv=normalize(cross(face(r),h));float g=sqrt(max(.03,1.-1.2/r))/(1.-be*dot(tv,v)*.62);
 vec3 c=dye(s*.78+a/(2.*PI)*1.+T*.012+.12*m);c=mix(c,vec3(1.,.93,.84),ss(.2,.0,s)*.8);
 float l=n*edge*(.62+2.3*pw(1.-s,3.2))*pw(g,1.9)*2.1;
 return vec4(c*l+vec3(1.)*sq(max(0.,l-1.7))*.09,sat(n*1.5)*edge*.86);}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.15:.66),R.y)*.083;vec2 q=vec2(p.x-FX,FY-p.y)/s;
 // the pointer's own pull on the light
 vec2 z=q-vec2(M.x-FX,FY-M.y)/s;float z2=dot(z,z);q-=z*M.z*1.5/(z2+.35)*exp(-z2*.07);
 q=rot(-.3)*q;
 const float D=22.;vec3 x=vec3(0.,0.,D),v=normalize(vec3(q,-D));
 float t=.36+.05*sin(T*.17);mat2 A=rot(-t);x.yz=A*x.yz;v.yz=A*v.yz;
 vec3 L=cross(x,v);float h2=dot(L,L);
 vec3 c=vec3(0.);float a=1.,mn=1e3;
 // straight to where it starts to matter
 float b=dot(x,v),ds=b*b-dot(x,x)+144.;if(ds>0.)x+=v*max(0.,-b-sqrt(ds));
 float r=length(x),o=lift(x,r);bool in1=false;
 for(int i=0;i<110;i++){
  float d=clamp((r-.9)*.13,.03,.62);vec3 y=x;float ro=r;
  v+=-1.5*h2*x/(r*r*r*r*r)*d;x+=v*d;r=length(x);mn=min(mn,r);
  if(r<1.01){in1=true;break;}
  float n=lift(x,r);if(n*o<0.&&min(r,ro)<RO){float k=o/(o-n);vec3 h=mix(y,x,k);vec4 g=strands(h,normalize(v),length(h));c+=a*g.rgb;a*=1.-g.a;}
  o=n;if((r>12.&&dot(x,v)>0.)||a<.03)break;}
 if(!in1){vec3 d=normalize(v);d.yz=transpose(A)*d.yz;vec2 u=d.xy/max(.12,abs(d.z));
  c+=a*(stars(u*R.y*.9+R*.5,46.,.22,.3)*.6+vec3(.1,.04,.32)*.3*max(0.,fb(vec3(u*2.2,3.),3)+.12));}
 // light that went round once more before it got out
 c+=vec3(1.,.88,.8)*.75*exp(-sq((mn-1.52)*9.))*(in1?0.:1.)*seg(.2,.7);
 return vec4(c*seg(0.,.18),0.);
}`,
};
