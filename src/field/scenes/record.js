/** A record going round, and the sound coming off it. Press or drag to scratch. */
export default {
  title: "Record",
  mode: "grain",
  threshold: 0.8,
  glow: 0.8,
  enter: 2400,
  knob: { name: "Scratch", def: 0.5 },
  picture(F) {
    return F.picture("label:" + F.word, 512, 512, (g, w, h) => {
      g.fillStyle = "#fff";
      g.textAlign = "center";
      g.font = '400 210px "Geist Serif", Georgia, serif';
      g.fillText(F.word, w / 2, h * 0.36);
      g.font = '600 38px "Geist Mono", monospace';
      g.fillText("SIDE A", w / 2, h * 0.7);
      g.fillText("33 RPM", w / 2, h * 0.79);
    });
  },
  make() {
    let turn = 0, push = 0;
    return {
      prep: () => (push = 0),
      press: () => (push = -9),
      step(dt, t, F) {
        push *= Math.exp(-F.real * 4.5);
        turn += dt * 1.15 + F.real * push;
      },
      uniforms: () => ({ TURN: turn, PUSH: push }),
    };
  },
  frag: `
uniform float TURN,PUSH;uniform sampler2D PIC;
const vec3 EM=vec3(1.,.55,.26);
// loudness round the edge: a beat, with something over it
float loud(float a,float t){float b=exp(-fract(t*.95)*3.6);return .06+.42*b*pw(.5+.5*n3(vec3(cos(a)*2.4,sin(a)*2.4,floor(t*.95)*3.1)),1.4)+.34*pw(abs(n3(vec3(cos(a)*5.,sin(a)*5.,t*1.9))),1.3);}
vec4 scene(vec2 p){
 float s=min(R.x*(abs(SIDE)<.5?1.1:.72),R.y)*(abs(SIDE)<.5?.32:.35);vec2 q=vec2(p.x-FX,FY-p.y)/s;vec2 m=M.z*(M.xy/R-.5);
 q=rot(-.2+m.x*.1)*q;float a=.82-.5*m.y+.4*(1.-eo(0.,.6)),ca=cos(a),sa=sin(a);
 const float D=5.2;vec3 ro=vec3(0.,D*sa,D*ca),rd=normalize(vec3(q.x,q.y*ca,-q.y*sa)-ro);
 vec3 c=stars(p,56.,.1,.25)*.4;
 float t=-ro.y/rd.y;vec3 h=ro+rd*t;float r=length(h.xz)/max(.05,bk(.0,.45)),an=atan(h.z,h.x);float px=PX/s;
 float spin=TURN+(K-.5)*7.;
 // sound: short bars standing off the rim, thrown outward
 {float n=132.,b=(floor((an/(2.*PI)+.5)*n)+.5)/n*2.*PI-PI;float w=abs(fract((an/(2.*PI)+.5)*n)-.5)*2.;
  float l=loud(b,T)*seg(.45,.95);float k=(r-1.07)/l;
  if(k>0.&&k<1.&&w<.6)c+=mix(vec3(1.),EM,ss(.35,1.,k))*(1.05-.55*k)*step(.22,fract(r*26.));
  float w2=fract(T*.475),wr=1.1+w2*1.5;c+=vec3(.55)*exp(-sq((r-wr)*(34.-20.*w2)))*sq(1.-w2)*seg(.6,1.);}
 float th=.035;if(r>=1.&&r<1.05&&h.z>0.)c=vec3(.16);
 if(r<1.){
  c=vec3(0.);
  if(r>.36){
   // light catches the grooves in two long wedges that stay put while the record turns under them
   float g=n3(vec3(r*95.,3.,1.))*.5+n3(vec3(r*41.,9.,2.))*.5;float gap=ss(.012,.0,abs(fract((r-.36)*5.2)-.5)*.19);
   float x=abs(cos(an-1.05-.05*sin(T*.5))),x2=abs(cos(an+.45));
   float sheen=pw(x,26.)*1.05+pw(x2,60.)*.5;float wob=n3(vec3(cos(an+spin)*3.,sin(an+spin)*3.,r*22.));
   float v=(.07+sheen*(.95+.6*g))*(1.-.55*gap)+.09*max(0.,g)+.08*max(0.,wob);
   v+=.5*ss(.985,1.,r)*pw(x,3.);
   c=vec3(v)+EM*.35*pw(x2,60.)*r;
  }else{
   float b=an+spin;vec2 u=vec2(cos(b),sin(b))*r/.36*.5;float k=smoothstep(.4,.6,textureLod(PIC,vec2(.5)+u,0.).a);
   c=EM*mix(1.,.0,k)*(.82+.25*cos(an-1.05))*ss(.36,.35,r);if(r>.332&&r<.342)c*=.2;if(r<.03)c=vec3(0.);
  }
 }
 // the arm, let down onto it
 float dn=eo(.55,1.);vec3 P=vec3(1.12,.2,-.86),E1=mix(vec3(1.3,.26,.35),vec3(.66,.04,.42),dn);E1.xz+=.006*sin(T*3.1);
 for(int i=0;i<2;i++){vec3 A3=i==0?P:mix(P,E1,.82),B3=i==0?mix(P,E1,.84):E1+vec3(-.05,0.,.03);
  // to the screen and back: the arm is thin, so its distance there will do
  vec3 X=vec3(1.,0.,0.),Y=vec3(0.,ca,-sa),Z=vec3(0.,sa,ca);
  vec2 a2=vec2(dot(A3,X),dot(A3,Y))*D/(D-dot(A3,Z)),b2=vec2(dot(B3,X),dot(B3,Y))*D/(D-dot(B3,Z));
  vec2 e=q-a2,f=b2-a2;float k=sat(dot(e,f)/dot(f,f));float d=length(e-f*k),w=i==0?.024:.05;
  c=mix(c,vec3(0.),ss(w+.035,w+.02,d));if(d<w)c=vec3(i==0?.95:.8)*(1.-.75*sq(d/w));
  if(i==0){float o=length(e);c=mix(c,vec3(0.),ss(.17,.16,o));if(o<.14)c=vec3(.25+.6*ss(.14,.0,length(e+vec2(.03,-.04))));}}
 return vec4(c*seg(0.,.15),0.);
}`,
};
