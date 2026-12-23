/**
 * The same lattice at rest, spelling a word: small cells where nothing is, full
 * ones where the letters are. A press runs through it as one wave. With `drip`
 * the letters lose cells from the bottom.
 */
export default {
  title: "Cells",
  threshold: 2,
  glow: 0,
  base: 0.6,
  enter: 900,
  picture(F) {
    return F.picture("cells:" + F.word, 1024, 384, (g, w, h) => {
      let size = 400;
      const font = () => (g.font = `650 ${size}px "Geist", system-ui, sans-serif`);
      font();
      g.letterSpacing = "-0.05em";
      size = Math.min(430, (size * w * 0.98) / g.measureText(F.word).width);
      font();
      const m = g.measureText(F.word);
      const tall = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      g.fillStyle = "#fff";
      g.textAlign = "center";
      g.fillText(F.word, w / 2, (h + m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
      F.wordWide = m.width / w;
      F.wordTall = tall / w;
    });
  },
  make: () => ({ uniforms: (F) => ({ WIDE: F.wordWide || 0.9, TALL: F.wordTall || 0.3, DRIP: F.drip ? 1 : 0 }) }),
  frag: `
uniform sampler2D PIC;uniform float WIDE,TALL,DRIP;
float word(vec2 q){vec2 u=vec2(q.x+.5,.5+q.y/.375);if(u!=clamp(u,0.,1.))return 0.;return textureLod(PIC,u,0.).a;}
vec4 scene(vec2 p){
 float n=R.x<760.?3.:4.;ivec2 s=ivec2(floor(p/PX)),id=ivec2(floor(vec2(s)/n));vec2 at=(vec2(s)-vec2(id)*n);
 vec2 o=(vec2(id)+.5)*n*PX;float W=min(R.x*.92/WIDE,R.y*.5/TALL);vec2 q=(o-vec2(R.x*.5,FY))/W;float e=n*PX/W;
 float on=0.;for(int j=0;j<2;j++)for(int i=0;i<2;i++)on+=.25*word(q+(vec2(i,j)-.5)*e*.5);
 float r=h1(id);float hot=0.;
 if(DRIP>.5){ // a column lets go of a cell now and then, and it falls straight down
  float cr=h1(id.x,9),sp=.1+.13*cr,ph=fract(T*sp+h1(id.x,4)),y0=TALL*.5;float y=-y0*.2+ph*ph*(R.y*.36/W);
  float src=0.;for(int i=0;i<6;i++)src=max(src,word(vec2(q.x,y0-.012-float(i)*.016)));
  if(cr>.45&&ph<.96&&q.y>y0*.9&&abs(q.y-y)<e*(1.+2.*ph)&&src>.4)on=1.,hot=1.;
  on*=ss(-.1,.35,(y0-q.y)/TALL+.35*n3(vec3(q*7.,T*.12))+.12+step(.5,hot));}
 float in1=ss(0.,.12,eo(0.,1.)*1.15-(float(id.x)*n*PX/R.x*.7+.3*r));
 // light drifting over it, slow and wide
 float li=.72+.28*n3(vec3(q*2.6+vec2(-T*.09,0.),T*.07));
 for(int i=0;i<6;i++)if(PR[i].z>=0.&&PR[i].z<3.){float d=length(o-PR[i].xy)-PR[i].z*R.x*.62;float w=exp(-sq(d/90.))*ss(3.,1.6,PR[i].z);hot=max(hot,w*step(.4,on));on*=1.-.55*exp(-sq((d+110.)/60.));}
 float size=on>.5?n-1.:1.;float in2=step(max(at.x,at.y),size-1.);
 vec3 c=on>.5?mix(INK*li*1.5,ACC*1.5,sat(hot*1.4)):INK*.15;
 return vec4(c*in2*in1,0.);
}`,
};
