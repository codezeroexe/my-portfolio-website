/** The edge of a boiling star. Arcs rise towards the pointer; press for a flare. */
export default {
  title: "Sun",
  mode: "grain",
  threshold: 0.9,
  glow: 1,
  base: 0.45,
  enter: 1000,
  frag: `
vec3 burn(float h){return h<.35?mix(vec3(.16,.0,.12),vec3(.95,.07,.16),h/.35):h<.7?mix(vec3(.95,.07,.16),vec3(1.,.44,.05),(h-.35)/.35):mix(vec3(1.,.44,.05),vec3(1.,.93,.62),(h-.7)/.3);}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=mid?R.x*.8:R.y;vec2 ce=mid?vec2(R.x*.5,-s*.32):vec2(R.x*.5+s*.93,R.y*.62);
 float open=eo(0.,1.);float RR=(mid?.72:.86)*mix(.86,1.,open);vec2 q=vec2(p.x-ce.x,ce.y-p.y)/s;float l=length(q),an=atan(q.y,q.x);vec2 d=q/l;
 vec2 mq=vec2(M.x-ce.x,ce.y-M.y)/s;float man=atan(mq.y,mq.x);float pull=M.z*ss(1.2,.0,abs(length(mq)-RR));
 vec3 c=vec3(0.);
 float px=PX/s;
 if(l<RR){float z=sqrt(max(0.,1.-l*l/(RR*RR)));vec3 n=vec3(q/RR,z);n.xz=rot(T*.02)*n.xz;
  vec3 w=vec3(fb(n*3.+T*.06,3),fb(n*3.+7.-T*.05,3),fb(n*3.+13.,2));
  float g=fb(n*6.5+w*1.5+vec3(0.,0.,T*.1),4);float cell=1.-abs(n3(n*24.+w*4.+T*.25));cell*=cell;
  float spots=ss(.28,.5,fb(n*2.1+3.7,3)+.2*w.x);
  float h=.5+.75*g+.22*cell-.42*spots;h*=.42+.62*pw(z,.55);
  float veins=pw(1.-abs(fb(n*4.+w*2.1-T*.04,3))*1.7,9.);h+=.38*max(0.,veins);
  c=burn(sat(h))*(.22+1.5*sat(h));
  c+=vec3(1.,.25,.12)*exp(-(RR-l)*22.)*.9;
 }else{
  float o=l-RR;
  // corona: thin streamers in rose and violet
  float st=.5+.5*fb(vec3(d*5.,T*.05-o*1.4),4);st*=.6+.7*pw(.5+.5*n3(vec3(d*26.,o*2.-T*.1)),2.);
  c+=mix(vec3(1.,.22,.2),vec3(.42,.12,1.),ss(0.,.42,o))*st*(1.15*exp(-o*6.5)+.35*exp(-o*2.2))*open;
  c+=vec3(1.,.5,.2)*exp(-o*46.)*1.6;
  c+=stars(p,60.,.12,.3)*.5*ss(.1,.6,o);
 }
 // arcs: loops of plasma standing on the edge
 for(int i=0;i<7;i++){float fi=float(i),k=T*.05+fi*.143,u=fract(k),n=floor(k);float h=h1(int(n)*11+i,3);
  float a0=(mid?-PI*.5:PI)+(h-.5)*1.7+.06*sin(T*.2+fi);float life=ss(0.,.18,u)*ss(1.,.72,u)*open;float sz=(.05+.13*h1(int(n)*11+i,8))*life;
  if(i<2){a0=mix(a0,man+(i==0?-.05:.07),pull);sz=mix(sz,.17+.05*fi,pull)*open;}
  if(sz<.01)continue;float w=sz*(.75+.3*h);
  vec2 b=vec2(cos(a0),sin(a0)),tg=vec2(-b.y,b.x);vec2 e=q-b*(RR-.012);float x=dot(e,tg)/w,y=dot(e,b)/(sz*1.55);
  x+=.12*n3(vec3(y*2.,T*.5,fi*7.));float rr=length(vec2(x,y));if(y<-.05||rr>1.7)continue;
  for(int j=0;j<3;j++){float fj=float(j);float rad=.96-.2*fj+.07*n3(vec3(atan(y,x)*2.,T*.4+fj*4.,fi));float dl=abs(rr-rad)*w/px;
   float run=.55+.6*n3(vec3(atan(y,x)*5.-T*1.6,fj*9.,fi*3.));c+=mix(vec3(1.,.62,.25),vec3(1.,.16,.34),fj*.4)*exp(-dl*dl*.22)*(1.7-.45*fj)*(.35+run)*life;}
  c+=vec3(1.,.2,.3)*.14*ss(1.05,.4,rr)*life;}
 // a flare from where it was pressed
 for(int i=0;i<6;i++)if(PR[i].z>=0.&&PR[i].z<3.){float g=PR[i].z;vec2 z=vec2(PR[i].x-ce.x,ce.y-PR[i].y)/s;vec2 b=normalize(z);vec2 e=q-b*RR*.98;
  float y=dot(e,b),x=abs(dot(e,vec2(-b.y,b.x)));float rise=(1.-exp(-g*1.5))*.62;float wd=.02+.2*y*(.5+rise);
  float pl=exp(-sq(x/wd)*1.5)*ss(rise+.04,rise-.16,y)*step(0.,y)*exp(-g*1.1);pl*=.6+.9*fb(vec3(e*16.,g*2.),3);
  c+=burn(sat(1.1-y*1.1))*max(0.,pl)*4.;c+=vec3(1.,.9,.75)*exp(-dot(e,e)*90.)*exp(-g*3.)*5.;
  float w=length(e)-g*.55;c+=vec3(1.,.4,.35)*exp(-sq(w*30.))*.7*exp(-g*1.8);}
 if(E<1.)c+=vec3(1.,.7,.45)*exp(-sq((l-RR-E*1.2)*(9.)))*1.2*(1.-E);
 return vec4(c,0.);
}`,
};
