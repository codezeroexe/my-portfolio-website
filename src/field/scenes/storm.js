/** A storm of coloured cloud from above, lit from the inside. Press to bring down a strike. */
export default {
  title: "Storm",
  mode: "grain",
  threshold: 0.75,
  glow: 0.9,
  base: 0.42,
  enter: 1000,
  frag: `
// cloud: height above the floor of the storm, tallest at the wall of the eye, torn into arms further out
float cloud(vec3 p,float spin,out float r){
 r=length(p.xz);vec2 u=rot(spin*.55)*p.xz;float a=atan(u.y,u.x),lr=log(r+.05);
 float w=a+lr*2.7;float arm=.5+.5*sin(w*2.+.6*n3(vec3(u*2.,1.)));float band=.5+.5*sin(w*5.-lr*3.+1.5*n3(vec3(u*3.,4.)));
 // two sizes of cloud: long ones drawn out along the arms, and round heads boiling on top
 float n=fb(vec3(cos(w+spin*.25)*2.2,sin(w+spin*.25)*2.2,lr*4.5+p.y*2.),3);
 vec3 h=vec3(u*(5.2-1.6*r),p.y*5.+T*.12);float puff=1.-abs(n3(h))*1.5+.5*(1.-abs(n3(h*2.3+3.))*1.6);
 float top=(.05+.2*exp(-sq((r-.3)*3.2))+.1*ss(1.7,.5,r))*(.35+.8*arm+.3*band);
 float eye=ss(.19,.25,r+.035*n3(vec3(cos(a)*1.6,sin(a)*1.6,T*.3+p.y*3.))-p.y*.16);
 return (top-abs(p.y)+n*.12*(.5+r)+(puff-.6)*.075)*eye*ss(2.,1.2,r+.25*n);
}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.3:.78),R.y*1.08);vec2 q=vec2(p.x-FX,FY-p.y)/s*2.;
 vec2 m=M.z*(M.xy/R-.5);
 float open=eo(.0,.9);
 float pit=.8+.1*sin(T*.13)-m.y*.5,yw=m.x*.5;
 vec3 ro=vec3(0.,sin(pit),cos(pit))*4.2;ro.xz=rot(yw)*ro.xz;vec3 f=normalize(-ro),rt=normalize(cross(f,vec3(0.,1.,0.))),up=cross(rt,f);
 vec3 rd=normalize(f*3.7+rt*q.x+up*q.y);
 float spin=T*.55+(1.-open)*5.;
 // lightning: a few places at a time, each flickering for a moment
 vec3 bp[5];float bl[5];
 for(int i=0;i<4;i++){float fi=float(i),k=T*.42+fi*.27,n=floor(k),u=fract(k);float h=h1(int(n)*7+i,3),h2_=h1(int(n)*7+i,9);
  float an=h*6.283+T*.2,rr=.28+1.*h2_*h2_;bp[i]=vec3(cos(an)*rr,.02,sin(an)*rr);
  bl[i]=(h1(int(n)*7+i,5)<.8?1.:0.)*exp(-u*3.4)*(.55+.45*sin(u*70.))*2.6;}
 bp[4]=vec3(0.);bl[4]=E<1.?6.*exp(-E*5.):0.;
 vec3 hp=vec3(0.);float hl=0.;
 for(int i=0;i<6;i++)if(PR[i].z>=0.&&PR[i].z<1.6){vec2 z=vec2(PR[i].x-FX,FY-PR[i].y)/s*2.;vec3 d=normalize(f*3.7+rt*z.x+up*z.y);hp=ro+d*(-ro.y/d.y);float g=PR[i].z;hl=max(hl,5.*exp(-g*3.2)*(.6+.4*sin(g*60.)));}
 vec3 c=vec3(0.);float tr=1.;
 float t0=(.55-ro.y)/rd.y,t1=(-.45-ro.y)/rd.y;if(rd.y>=-.01)t1=t0=0.;
 float dt=(t1-t0)/26.,t=t0+dt*h1(ivec2(p/PX));
 for(int i=0;i<26;i++){if(tr<.03)break;vec3 x=ro+rd*t;t+=dt;float r;if(dot(x.xz,x.xz)>4.8)continue;
  float d=cloud(x,spin,r)*open;if(d<=0.)continue;
  float r2;float up1=cloud(x+vec3(-.075,.075,-.03),spin,r2);
  float sh=ss(.15,-.06,up1);
  // colour runs outwards: white gold at the wall, then rose, violet and deep blue
  vec3 h=mix(vec3(1.,.78,.42),vec3(1.,.2,.42),ss(.12,.46,r));h=mix(h,vec3(.52,.16,1.),ss(.4,.85,r));h=mix(h,vec3(.05,.36,1.),ss(.8,1.35,r));h=mix(h,vec3(.0,.8,.85),ss(1.3,1.9,r));
  vec3 l=h*(.055+1.5*sh*sh)*(1.6-.35*r);
  l+=vec3(1.,.5,.2)*1.5*exp(-sq((r-.23)*15.));
  for(int k=0;k<5;k++){vec3 e=x-bp[k];l+=mix(vec3(.75,.85,1.),h,.35)*bl[k]*exp(-dot(e,e)*13.)*2.4;}
  if(hl>.01){vec3 e=x-hp;l+=mix(vec3(.7,.85,1.),h,.45)*hl*exp(-dot(e,e)*9.)*.8;}
  float a=1.-exp(-d*dt*42.);c+=l*a*tr;tr*=1.-a;}
 // the bolt itself
 if(hl>.02){vec2 z=vec2(dot(hp-ro,rt),dot(hp-ro,up))/dot(hp-ro,f)*3.7;vec2 g=q-z;if(g.y>0.){float x=.09*n3(vec3(g.y*3.5,floor(T*14.),1.))+.03*n3(vec3(g.y*15.,floor(T*14.),5.));x*=ss(0.,.3,g.y);c+=vec3(.8,.88,1.)*hl*exp(-abs(g.x-x)/(PX/s*1.6));}}
 // far below, through the eye
 c+=tr*vec3(1.,.36,.12)*.3*exp(-dot(q,q)*60.)*open;
 c+=stars(p,60.,.12,.3)*.4*tr*ss(.9,1.5,length(q));
 return vec4(c,0.);
}`,
};
