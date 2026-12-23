var mono = { mode: "grain", mono: true, threshold: 0.75, glow: 0.45 };
export default {
  ...mono,
  title: "Lantern",
  threshold: 0.9,
  glow: 1,
  knob: { name: "Beams", def: 0.5 },
  picture(F) {
    return F.picture("lantern:" + F.word, 1024, 256, (g, w, h) => {
      g.fillStyle = "#fff";
      let fs = 230;
      const set = () => g.font = `400 ${fs}px "Geist Serif", Georgia, serif`;
      set();
      while (g.measureText(F.word).width > w * 0.96) {
        fs -= 4;
        set();
      }
      g.textAlign = "center";
      g.fillText(F.word, w / 2, h * 0.7);
    });
  },
  frag: `uniform sampler2D PIC;
float word(vec2 u){return u.x<0.||u.x>1.||u.y<0.||u.y>1.?0.:textureLod(PIC,u,0.).a;}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float w=min(R.x*(mid?.92:.44),R.y*1.15),h=w*.25;vec2 o=vec2(clamp(FX-w*.5,R.x*.03,R.x*.97-w),FY-h*.5);
 vec2 u=(p-o)/vec2(w,h);float base=o.y+h*.7;
 float a=T*.33-7.*(1.-eo(.1,1.));float dep=sin(a);vec2 lp=vec2(o.x+w*(.5+.6*cos(a)),base-h*(.5-.42*dep));float rl=h*(.13+.045*dep);bool front=dep>0.;
 float on=E<1.?fk(.04):1.;vec2 d=lp-p;float dl=length(d);float v=p.y<base?stars(p,60.,.2+.25*A,.3).g*.6:0.;
 // light on its way here, cut by the letters it has to pass
 float jit=bayer(ivec2(p/PX)+3);float tr=1.;float acc=0.;const int N=30;
 for(int i=0;i<N;i++){float t=(float(i)+jit)/float(N);vec2 q=mix(p,lp,t);acc+=word((q-o)/vec2(w,h));}
 float vis=exp(-acc*(front?.32:.62));
 float beam=(.05/(sq(dl/w)*2.6+.035))*vis*(.6+1.9*K)*(front?.62:1.);
 float ink=word(u);
 if(p.y<base+1.){v+=beam*.55;
// letters: lit on their faces when the lantern is in front, edged with light when it is behind
if(ink>.03){vec2 e=vec2(3./w,3./h);vec2 g=vec2(word(u+vec2(e.x,0.))-word(u-vec2(e.x,0.)),word(u+vec2(0.,e.y))-word(u-vec2(0.,e.y)));
 float fc=front?1.15/(1.+sq(dl/w*2.6)):.09;float rim=max(0.,-dot(g,d/(dl+1.)))*(front?.5:1.5)/(1.+dl/w*2.);v=mix(v,.74+fc+rim,ink);}
 }else{
// the floor: the word's shadow thrown away from the light, on boards
float y=(p.y-base)/(R.y-base);float dy=p.y-base;float k=1.+dy/h*(front?-.18:.55);
float sx=lp.x+(p.x-lp.x)/max(.3,k);float hh=dy/(h*(front?2.8:1.5));float sh=0.;
for(int i=-2;i<=2;i++)sh+=word(vec2((sx+float(i)*dy*.022-o.x)/w,.7-hh*.62));sh/=5.;
float fall=1./(1.+sq(length(vec2(p.x-lp.x,dy*2.1))/w*1.9)*1.5);
float bd=.72+.28*ss(.0,.12,fract(pw(y,.55)*9.));
v+=(.62*fall*(1.-sh*.93)*bd+.02)*exp(-y*1.1)*(.7+.3*n3(vec3(p.x*.02,p.y*.25,1.)));
float my=2.*base-p.y;float wb=n3(vec3(p.x*.03,dy*.22,T*.6))*3.;v+=word((vec2(p.x+wb,my)-o)/vec2(w,h))*.22*exp(-y*4.);
float rd=length(vec2(p.x-lp.x+wb*2.,(my-lp.y)*.8))/rl;v+=.5*exp(-rd*rd*.35);}
 // the lantern itself: a ball of light
 float b=dl/rl;if(b<1.&&!( !front&&ink>.4)){float z=sqrt(1.-b*b);v=1.1+3.4*z;}else if(front||ink<.4)v+=.42*exp(-(b-1.)*2.2)*(front?1.:.8);
 vec3 warm=mix(vec3(1.),vec3(1.,.72,.42),exp(-dl/w*2.6));return vec4(warm*(v*on),0.);
}`
};

