/**
 * What the sculpted scenes share: a camera, a march to the surface, and light
 * on it. A scene gives `map(p)`, the distance to its form, and
 * `paint(x,n,l,g)`, its colour at x with normal n, light l and gloss g.
 */
export const solid = ({ head, map, paint, back = "", tilt = ".32", turn = "T*.12", size = 0.3, far = 1.6, pace = 0.8, steps = 80 }) => `
${head}
float map(vec3 p){${map}}
vec3 paint(vec3 x,vec3 n,float l,float g){${paint}}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.05:.6),R.y)*${size.toFixed(3)};vec2 q=vec2(p.x-FX,FY-p.y)/s;vec3 c=stars(p,58.,.12,.3)*.4;
 ${back}
 if(dot(q,q)<${(far * far * 1.15).toFixed(2)}){const float D=6.;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q,0.)-ro);mat2 A=rot(${tilt}),B=rot(${turn});
  ro.yz=A*ro.yz;rd.yz=A*rd.yz;ro.xz=B*ro.xz;rd.xz=B*rd.xz;
  float t=D-${far.toFixed(2)},d=1.;for(int i=0;i<${steps};i++){d=map(ro+rd*t);if(d<.003||t>D+${far.toFixed(2)})break;t+=d*${pace.toFixed(2)};}
  if(d<.012){vec3 x=ro+rd*t;vec2 e=vec2(.004,-.004);
   vec3 n=normalize(e.xyy*map(x+e.xyy)+e.yyx*map(x+e.yyx)+e.yxy*map(x+e.yxy)+e.xxx*map(x+e.xxx));
   vec3 L=vec3(-.5,.75,.6);L.yz=A*L.yz;L.xz=B*L.xz;L=normalize(L);float l=max(0.,dot(n,L)),g=pw(max(0.,dot(reflect(rd,n),L)),18.)+.35*pw(1.-max(0.,-dot(n,rd)),3.);
   c=paint(x,n,l,g);}
 }
 return vec4(c*seg(0.,.2),0.);
}`;
