import { signedDistance } from "../distance.js";

/**
 * A word in liquid metal. The pointer pulls it, a press splashes it apart, and
 * it finds its shape again. With `drip` it cannot hold that shape for long.
 */
export default {
  title: "Metal",
  threshold: 0.95,
  glow: 0.55,
  base: 0.55,
  enter: 1000,
  picture(F) {
    // distance to the outline of the word, so that it can swell, thin and run together
    return F.picture("metal:" + F.word, 768, 288, (g, w, h) => {
      let size = 320;
      const font = () => (g.font = `800 ${size}px "Geist", system-ui, sans-serif`);
      font();
      const wide = g.measureText(F.word).width;
      size = Math.min(250, (size * w * 0.9) / wide);
      font();
      g.fillStyle = "#fff";
      g.textAlign = "center";
      g.textBaseline = "alphabetic";
      const m = g.measureText(F.word);
      g.fillText(F.word, w / 2, h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
      F.wordWide = m.width / w;
      F.wordTall = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / w;
      const far = signedDistance(g, w, h, Math.round(size * 0.035));
      // the lowest metal in a few places along the word: that is where it drips from
      const v4 = (F.drips = new Float32Array(28));
      for (let i = 0, n = 0; i < 40 && n < 7; i++) {
        const x = Math.round(w * (0.5 + F.wordWide * (((i * 0.618) % 1) - 0.5) * 0.94));
        let y = h - 1;
        while (y > 0 && far[y * w + x] < 0.004) y--;
        const at = [x / w - 0.5, (y - h / 2) / w];
        let near = y < h * 0.5 + F.wordTall * w * 0.42;
        for (let j = 0; j < n; j++) near ||= Math.abs(v4[j * 4] - at[0]) < 0.055;
        if (!near) v4.set([...at, 0.13 + 0.09 * ((i * 0.37) % 1), (i * 0.29) % 1], n++ * 4);
      }
      return far;
    });
  },
  make() {
    let loose = 0, wet = 0;
    return {
      prep() { loose = 1; wet = 0; },
      press() { loose = 1; wet = 0; },
      step(dt, t, F) {
        loose *= Math.exp(-F.real * 2.6);
        wet = Math.min(1, wet + F.real * 0.16);
      },
      uniforms: (F) => ({ LOOSE: loose, WET: F.drip ? wet : 0, WIDE: F.wordWide || 0.9, TALL: F.wordTall || 0.3, FULL: F.full || 0, DR: { v4: F.drips || new Float32Array(28) } }),
    };
  },
  frag: `
uniform sampler2D PIC;uniform float LOOSE,WET,WIDE,TALL,FULL;uniform vec4 DR[7];
float SCL;vec2 MQ;
// in word widths; positive is inside
float raw(vec2 q){vec2 u=vec2(q.x+.5,.5+q.y/.375);vec2 k=clamp(u,.004,.996);float o=length((u-k)*vec2(1.,.375));return textureLod(PIC,k,0.).r-o;}
float drop(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
float body(vec2 q){
 vec2 z=q-MQ;float l2=dot(z,z);vec2 w=q-z*M.z*.42*exp(-l2*46.);
 w+=.0045*vec2(n3(vec3(q*7.,T*.45)),n3(vec3(q*7.+9.,T*.45)));
 float sp=LOOSE*LOOSE;w+=sp*.16*vec2(n3(vec3(q*4.5,3.+LOOSE*2.)),n3(vec3(q*4.5+5.,LOOSE*2.)));
 float d=raw(w)-sp*.03+sp*.075*n3(vec3(q*15.,LOOSE*5.));
 d=drop(d,(.03+.008*sin(T*1.7)-sqrt(l2))*M.z-.03*(1.-M.z),.055);
 if(WET>.01)for(int i=0;i<7;i++){vec4 g=DR[i];if(g.z==0.)continue;float k=fract(T*g.z+g.w),gr=ss(0.,.62,k),ba=ss(.6,.8,k);
  float ln=WET*(.02+.13*gr*(1.-ba));vec2 z=q-g.xy;float y=clamp(z.y,-.02,ln);float r=mix(.013,.0055,sat(y/max(ln,.01)))*(.4+.6*WET);
  d=drop(d,r-length(vec2(z.x,z.y-y)),.03);
  float fall=k>.6?sq((k-.6)/g.z)*.05:0.;float en=WET*(.02+.13*gr);d=drop(d,(.011+.006*gr)*WET*ss(0.,.2,k)-length((z-vec2(0.,en+fall))*vec2(1.,1.-.25*sat(fall*6.))),.016);}
 // a few drops that never settle
 for(int i=0;i<5;i++){float f=float(i),a=T*(.22+.05*f)+f*1.3;vec2 o=vec2(cos(a)*(WIDE*.42+.03*f),sin(a*1.6+f)*.15);d=drop(d,.011+.004*sin(f*3.)-length(q-o),.035);}
 return d;}
vec4 scene(vec2 p){
 SCL=min(R.x*(FULL>.5||abs(SIDE)<.5?(R.x<760.?.88:.94):.62)/max(WIDE,.3),R.y*.5/TALL);vec2 ce=vec2(FULL>.5?R.x*.5:FX,FY);
 vec2 q=(p-ce)/SCL;MQ=(M.xy-ce)/SCL;float e=PX/SCL;
 vec3 c=vec3(0.);float d=body(q);
 if(d>-e){
  vec2 k=vec2(e*1.2,0.);vec2 g=vec2(body(q+k.xy)-body(q-k.xy),body(q+k.yx)-body(q-k.yx))/(2.*k.x);
  float b=sat(d/.03);float sl=pw(1.-b,1.35);vec3 n=normalize(vec3(-g*sl*1.7,.32+b));
  n.xy+=.16*vec2(n3(vec3(q*9.,T*.3)),n3(vec3(q*9.+4.,T*.3)))*b;n=normalize(n);
  vec3 r=reflect(vec3(0.,0.,-1.),n);
  // the room it reflects: dark, with lit panels, and colour sliding over all of it
  float v=r.y*1.2+.35*r.x+.25*n3(vec3(q*3.2,T*.22));float t=v*.5+q.x*.8+T*.07;
  vec3 hue=.5+.5*cos(6.2832*(t+vec3(.0,.33,.62)));hue=pow(hue,vec3(1.25))*vec3(1.1,.85,1.2);
  float panel=ss(-.72,-.5,r.y)*ss(-.02,-.24,r.y)+.7*ss(.38,.5,r.y)*ss(.86,.62,r.y)+.5*ss(.55,.8,r.x);
  c=hue*(.1+1.05*panel)+vec3(.8,.88,1.)*pw(panel,2.)*.55+vec3(1.)*pw(max(0.,dot(r,normalize(vec3(-.4,-.7,.6)))),22.)*1.9;
  c+=hue*pw(1.-n.z,3.)*.9;c*=ss(-e,e*.6,d);
 }
 // what it throws on the dark around it
 vec3 h2=.5+.5*cos(6.2832*(q.x*.95+T*.07+.2+vec3(.0,.33,.62)));if(d<0.)c+=h2*.15*sq(ss(-.058,0.,d));
 return vec4(c*seg(0.,.12),0.);
}`,
};
