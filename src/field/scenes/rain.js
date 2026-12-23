import { G, MX } from "../glyphs.js";
import { TOOLS } from "../../lib/site";

const WORDS = TOOLS.map((t) => t.toUpperCase());

/** the words as flat arrays the shader can index: characters, offsets, lengths */
function words() {
  const at = [], len = [], text = [];
  for (const w of WORDS) {
    at.push(text.length);
    len.push(w.length);
    for (const c of w) text.push((G[c] ?? G["."]) + ".");
  }
  return `const int WN=${WORDS.length};const int WO[${at.length}]=int[${at.length}](${at});const int WL[${len.length}]=int[${len.length}](${len});const float WT[${text.length}]=float[${text.length}](${text});`;
}

export default {
  title: "Matrix rain",
  threshold: 0.8,
  glow: 1.15,
  body: 0.1,
  edge: 9,
  mode: "code",
  ss: 1,
  lift: 1.15,
  knob: { name: "Depth", def: 0.6 },
  palettes: {
    Ink: [[1, 0.98, 0.95], [0.72, 0.72, 0.74], [0.24, 0.24, 0.26], [0, 0, 0]],
    Green: [[0.8, 1, 0.85], [0.12, 0.95, 0.32], [0.02, 0.38, 0.16], [0, 0, 0]],
    Amber: [[1, 0.95, 0.75], [1, 0.62, 0.1], [0.42, 0.18, 0.02], [0, 0, 0]],
    Ice: [[0.92, 0.98, 1], [0.3, 0.72, 1], [0.06, 0.2, 0.5], [0, 0, 0]],
    Red: [[1, 0.85, 0.8], [1, 0.2, 0.16], [0.4, 0.03, 0.05], [0, 0, 0]],
    Violet: [[0.97, 0.88, 1], [0.7, 0.4, 1], [0.24, 0.08, 0.48], [0, 0, 0]]
  },
  make: () => ({ uniforms: (F) => ({ PINF: F.pin }) }),
  get frag() { return `
uniform float PINF;
#define PIN int(PINF)
${words()}
const int MXN=${MX.length};const float MXG[${MX.length}]=float[${MX.length}](${MX.map((v) => v + ".").join(",")});
// one column's light at row y: x light, y how close to the head
vec2 fall(int col,float y,float rows,int sd,float sp,float dens){vec2 b=vec2(0.);float fr=1e6;
 if(E<1.){ // the first drops: the middle column lands first, the rest follow it down
float r=h1(col,sd+70);fr=floor(rows*(E*2.9-.85*r-.7*abs(float(col)*(sd==1?C:C*.5)-FX)/R.x));if(y>fr)return b;
float k=fr-y;if(k<14.&&h1(col,sd+71)<.75)b=vec2(k<1.?1.25:pw(1.-k/14.,1.3),k<1.?1.:exp(-k*.5)*.7);}
 for(int i=0;i<2;i++){float r=h1(col,sd+i*17),r2=h1(col+900,sd+i*17);
float len=(9.+24.*r2),L=rows+len+14.*r,h=T*sp*(.55+.9*r)+r2*L*3.;
float n=floor(h/L);if(h1(ivec2(col+int(n)*131,sd+i))>dens)continue;
float k=floor(mod(h,L))-y;if(k<0.||k>=len)continue;
float u=k/len;float l=k<1.?1.:pw(1.-u,1.5)*.72;if(l>b.x)b=vec2(l,k<1.?1.:exp(-k*.55)*.6);}
 for(int i=0;i<6;i++)if(PR[i].z>=0.){float cx=PR[i].x/(sd==1?C:C*.5);float r=h1(col,int(PR[i].w*999.));if(abs(float(col)-cx)<4.&&r>.25){
float k=floor(PR[i].z*(24.+26.*r)+PR[i].y/(sd==1?C:C*.5)-3.)-y;if(k>=0.&&k<16.){float l=k<1.?1.3:pw(1.-k/16.,1.4);if(l>b.x)b=vec2(l,k<1.?1.:0.);}}}
 return b;}
// most columns spell one of the words, top to bottom; a few characters slip as they pass
float glyph(ivec2 c,int sd){
 if(h1(c+sd+5)<.06||h1(c.x+sd,40)<.18){int n=int(floor(T*(.5+h1(c+sd)*2.6)+h1(c)*9.));return MXG[int(h1(ivec2(c.x*71+n,c.y*13+sd))*float(MXN))%MXN];}
 int w=PIN>=0?PIN:int(h1(c.x*7+sd,91)*float(WN))%WN;int len=WL[w];int k=(c.y+int(h1(c.x,sd+17)*float(len+1)))%(len+1);
 return k==len?6.:WT[WO[w]+k];}
vec4 scene(vec2 p){
 ivec2 f=ivec2(p/PX),c=f/2;
 vec2 b=fall(c.x,float(c.y),R.y/(PX*2.),1,15.,.25+.6*A);
 if(b.x>.03){
float fl=.86+.2*h1(c+int(T*7.));
vec3 l=mix(mix(P2,P1,sat(b.x*1.5)),P0,b.y*.8)*(b.x*1.3+b.y*1.9)*fl;
return vec4(l,glyph(c,1)+128.);}
 b=fall(f.x,float(f.y),R.y/PX,2,17.,(.12+.75*K)*(.5+.6*A));
 if(b.x>.03)return vec4(mix(P2,P1,.35*b.x+.4*b.y)*(b.x*.62+b.y*.5),glyph(f,2));
 return vec4(0.);
}`; }
};

