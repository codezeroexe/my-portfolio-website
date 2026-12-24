/**
 * Slot 4: a cube of twenty-seven blocks round a red light. A click opens it,
 * turns its layers a quarter and closes it again, on another axis each time.
 */
const LAST = 1.5; // seconds a move takes

export default {
  title: "Cube",
  threshold: 0.9,
  glow: 0.65,
  base: 0.5,
  enter: 1000,
  make() {
    let turn = 0.6, axis = 1, at = 0, waiting = 0;
    return {
      // blocks are all alike, so after a quarter turn the cube is as it was and the next move starts clean
      press: () => (waiting = Math.min(2, waiting + 1)),
      step(dt, t, F) {
        turn += dt * 0.16;
        if (!waiting) return;
        at += F.real / LAST;
        if (at < 1) return;
        at = 0;
        waiting--;
        axis = (axis + 1) % 3;
      },
      uniforms: () => ({ TURN: turn, MOVE: at, AXIS: axis }),
    };
  },
  frag: `
uniform float TURN,MOVE,AXIS;
float ST,QU; // from block to block, and how far the layers have turned
vec3 to(vec3 p){return AXIS<.5?p.yxz:AXIS<1.5?p:p.xzy;} // the turning axis as y
float block(vec3 p){vec3 e=abs(p)-.262;return length(max(e,0.))+min(max(e.x,max(e.y,e.z)),0.)-.022;}
vec2 body(vec3 p){
 vec3 a=to(p);vec2 d=vec2(length(p)-.2,1.);
 for(int k=-1;k<=1;k++){vec3 z=a;z.y-=ST*float(k);z.xz=rot(QU*float(k))*z.xz;
  vec2 id=clamp(floor(z.xz/ST+.5),-1.,1.);
  if(k==0&&id==vec2(0.)){vec2 w=z.xz/ST;id=abs(w.x)>abs(w.y)?vec2(w.x<0.?-1.:1.,0.):vec2(0.,w.y<0.?-1.:1.);} // the middle is the light
  z.xz-=ST*id;float b=block(z);if(b<d.x)d=vec2(b,0.);}
 return d;}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float open=ss(0.,.38,MOVE)*(1.-ss(.6,1.,MOVE));
 ST=.618+.022*sin(T*.5)+.3*open+.9*(1.-eo(0.,.85));QU=ss(.16,.84,MOVE)*PI*.5;
 float s=min(R.x*(mid?1.05:.6),R.y)*(mid?.33:.285)*(1.-.17*open);vec2 q=vec2(p.x-FX,FY-p.y)/s;vec3 c=stars(p,58.,.12,.3)*.4;
 if(dot(q,q)<6.){const float D=7.;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q,0.)-ro);mat2 A=rot(.56+.06*sin(T*.3)),B=rot(TURN);ro.yz=A*ro.yz;rd.yz=A*rd.yz;ro.xz=B*ro.xz;rd.xz=B*rd.xz;
  float far=1.75*(ST+.3),t=D-far,near=1e3;vec2 d=vec2(0.);bool hit=false;
  for(int i=0;i<90;i++){vec3 x=ro+rd*t;d=body(x);near=min(near,length(x));if(d.x<.0015){hit=true;break;}t+=d.x*.95;if(t>D+far)break;}
  c+=ACC*.5*exp(-near*near*5.)*open;
  if(hit){vec3 x=ro+rd*t;
   if(d.y>.5)c=ACC*(1.5+.9*open);
   else{vec2 e=vec2(.002,-.002);vec3 n=normalize(e.xyy*body(x+e.xyy).x+e.yyx*body(x+e.yyx).x+e.yxy*body(x+e.yxy).x+e.xxx*body(x+e.xxx).x);
    vec3 L=vec3(-.55,.7,.95);L.yz=A*L.yz;L.xz=B*L.xz;L=normalize(L);
    float di=max(0.,dot(n,L)),sh=1.;for(float k=.05;k<2.2;k*=1.5)sh=min(sh,sat(body(x+n*.01+L*k).x/k*7.));
    float rim=pw(1.-max(0.,-dot(n,rd)),3.);float l=.06+.8*di*sh+.2*rim+.6*pw(max(0.,dot(n,normalize(L-rd))),40.)*sh;
    // faces turned to the middle catch its light, and are red instead of ink
    float m=length(x);float r=max(0.,dot(n,-x/m))*(1.5+1.2*open)/(1.+m*m*1.4);
    c=mix(INK*l,ACC*(r*2.2+l*.4),ss(.1,.22,r));}}
 }
 return vec4(c*seg(0.,.2),0.);
}`,
};
