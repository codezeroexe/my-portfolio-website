var mono = { mode: "grain", mono: true, threshold: 0.75, glow: 0.45 };
export default {
  ...mono,
  title: "Horizon",
  glow: 0.9,
  threshold: 0.8,
  knob: { name: "Swell", def: 0.35 },
  frag: `
float disc(vec2 q,float hq){float l=length(q);if(l>1.)return -1.;float z=sqrt(1.-l*l);
 float v=.32+.75*sat(.5+q.y*.62)+.12*fb(vec3(q*vec2(2.2,5.),T*.05),3);
 float y=(q.y+1.)*.5;float bw=.05,k=(1.-y);float b=fract(y/ .082+T*.02);float gap=mix(.62,.02,sat((y-.12)/.55));v*=step(gap,b)+(1.-step(gap,b))*.05;return v*(.55+.45*z)*1.15;}
vec4 scene(vec2 p){
 float s=min(R.x,R.y),r=s*.33,hz=FY+r*.45;float rise=.5+.5*sin(T*.05);float cy=mix(hz+r*1.25,hz-r*(.28+.36*rise),eo(.08,.95));
 float v=0.;vec2 c=vec2(FX,cy);
 if(p.y<hz){vec2 q=vec2(p.x-c.x,c.y-p.y)/r;float d=disc(q,0.);float l=length(q);
if(d>=0.)v=d;else{v=stars(p,40.,.25+.3*A,.3).g*.8*ss(1.1,2.,l);
 v+=.2*exp(-(l-1.)*6.5);v+=.24*exp(-(hz-p.y)/s*16.);
 float cl=fb(vec3(p.x/s*1.3+T*.01,p.y/s*13.,2.),4);v+=.4*ss(.1,.42,cl)*exp(-(hz-p.y)/s*5.)*(.25+.75/(1.+l*l*.3));}
// a far shore
float sh=.012+.018*(.5+.5*n3(vec3(p.x/s*5.,1.,1.)))+.006*n3(vec3(p.x/s*21.,1.,3.));if((hz-p.y)/s<sh*ss(.5,.9,abs(p.x-FX)/s))v=.03;
 }else{float d=(p.y-hz)/(R.y-hz);float z=1./(d+.04);
float w=(n3(vec3((p.x-FX)/s*z*1.4,z*5.-T*.0,T*.5))+.6*n3(vec3((p.x-FX)/s*z*3.4,z*11.,T*.8)))*(.25+1.6*K);
float my=hz-(p.y-hz)*1.15*(1.+w*.35)-w*7.;vec2 q=vec2(p.x+w*(5.+26.*d)-c.x,c.y-my)/r;
float g=disc(q,1.);float l=length(q);
v=g>=0.?g*(.85-.45*d):.24*exp(-max(0.,l-1.)*5.)+.035;v*=.72+.6*w;
float gl=exp(-sq((p.x-FX)/(r*(.5+1.1*d))));v+=gl*ss(.35,.9,w+.35)*.75*(1.-d*.4);
v+=exp(-d*75.)*.5;}
 vec3 ink=mix(vec3(1.),vec3(1.,.66,.36),ss(2.4,.6,length(vec2(p.x-FX,(p.y-cy)*(p.y<hz?1.:.55)))/r));
 return vec4(ink*(max(0.,v)*(E<1.?p.y<hz?seg(0.,.1):ss(0.,.15,E*5.-abs(p.x-FX)/R.x*.9-(p.y-hz)/(R.y-hz)*1.6):1.)),0.);
}`
};
