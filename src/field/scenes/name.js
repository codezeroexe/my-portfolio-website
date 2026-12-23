/**
 * Any project, from nothing but its name: rings of it, turning against each
 * other. Press to spin them, drag to tip the stack.
 */
export default {
  title: "Name",
  mode: "grain",
  threshold: 0.8,
  glow: 0.7,
  enter: 2200,
  knob: { name: "Tilt", def: 0.42 },
  picture(F) {
    const word = F.word.toUpperCase();
    return F.picture("name:" + word, 2048, 256, (g, w, h) => {
      const font = (k) => (g.font = `900 ${k}px "Geist Mono", ui-monospace, monospace`);
      font(300);
      const wide = g.measureText(word).width + 110;
      F.nameAspect = wide / 256;
      g.fillStyle = "#fff";
      g.textBaseline = "alphabetic";
      g.scale(w / wide, 1);
      g.fillText(word, 55, h * 0.92);
    });
  },
  make() {
    let turn = 0, push = 0;
    return {
      prep: () => (push = 5),
      press: () => (push = 7),
      step(dt, t, F) {
        push *= Math.exp(-F.real * 1.5);
        turn += dt * 0.26 + F.real * push * 0.32;
      },
      uniforms: (F) => ({ TURN: turn, ASP: F.nameAspect || 3, PUSH: push }),
    };
  },
  frag: `
uniform float TURN,ASP,PUSH;uniform sampler2D PIC;
vec4 scene(vec2 p){
 float s=min(R.x*(abs(SIDE)<.5?1.25:.9),R.y);vec2 q=vec2(p.x-FX,FY-p.y)/(s*.42);
 vec2 m=M.z*(M.xy/R-.5);q=rot(.16+.03*sin(T*.3)+m.x*.12)*q;
 float a=.12+.75*K+.05*sin(T*.4)-m.y*.35,ca=cos(a),sa=sin(a);
 const float D=5.;vec3 ro=vec3(0.,D*sa,D*ca),rd=normalize(vec3(q.x,q.y*ca,-q.y*sa)-ro);
 vec3 c=stars(p,56.,.12,.25)*.45;
 // far halves first, then the near ones over them
 for(int f=0;f<2;f++)for(int k=0;k<5;k++){
  int i=k;float fi=float(i)-2.;                    // seen from above, the lower rings are behind
  float open=bk(.05+.07*float(i),.55+.08*float(i));if(open<=0.)continue;
  float r=(.74+.17*sin(T*.55+fi*1.05)+.05*n3(vec3(T*.4,fi*3.,1.)))*open,y0=fi*.335,h=.142;
  float A2=dot(rd.xz,rd.xz),B=dot(ro.xz,rd.xz),C2=dot(ro.xz,ro.xz)-r*r,d=B*B-A2*C2;if(d<0.)continue;
  float t=(-B+(f==0?1.:-1.)*sqrt(d))/A2;vec3 h3=ro+rd*t;float v=(h3.y-y0)/h;if(abs(v)>1.)continue;
  float dir=i%2==0?1.:-1.,th=atan(h3.x,h3.z)/(2.*PI);
  float n=max(1.,floor(2.*PI*r/(ASP*h*2.)/max(open,.2)+.5));
  float u=th*n+dir*TURN*n*(.5+.12*float(i))*.5;if(f==0)u=th*n+dir*TURN*n*(.5+.12*float(i))*.5;
  float ink=smoothstep(.35,.65,textureLod(PIC,vec2(fract(u),.5-v*.5),0.).a);
  bool plate=i==2;                                  // one ring is a solid strip with the letters cut out
  float face=.5+.5*h3.z/r;                          // how far round it has gone
  float sh=mix(.07,1.35,pw(face,1.7))*(.8+.35*sin(th*6.28-.9));
  if(plate){float e=ss(1.,.9,abs(v));ink=(1.-ink)*e;c=mix(c,vec3(0.),f==1?e:.6*e);c+=mix(vec3(1.,.9,.82),vec3(1.,.5,.2),.75)*ink*sh*1.05;}
  else{c=mix(c,vec3(0.),ink);c+=vec3(1.)*ink*sh;}
 }
 // the spin throws off a few sparks
 float l=length(q),an=atan(q.y,q.x);c+=vec3(1.,.7,.45)*PUSH*.05*pw(.5+.5*n3(vec3(an*9.,l*3.-T*3.,2.)),7.)*ss(.7,1.1,l)*ss(2.,1.1,l);
 return vec4(c,0.);
}`,
};
