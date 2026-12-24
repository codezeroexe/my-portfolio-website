import { glide } from "../../src/field/glide.js";

// one click flips a value between 0 and 1; TURN is the scene's own clock
const flip = (speed, extra) => () => {
  const g = glide(0, speed);
  let turn = 0;
  return {
    press: () => (g.to = 1 - g.to),
    step(dt, t, F) { turn += dt * 0.3; g.step(F.real); },
    uniforms: () => ({ TURN: turn, OPEN: g.v, ...extra }),
  };
};
const scene = (frag, make = flip(3)) => ({ make, frag: "uniform float TURN,OPEN;\n" + frag, threshold: 0.9, glow: 0.6, base: 0.5 });

// an isometric camera that can swing away from the one angle where the illusion holds
const ISO = `
vec2 box(vec3 ro,vec3 rd,vec3 c,vec3 h,out vec3 n){vec3 m=1./rd,k=m*(ro-c),a=abs(m)*h,t1=-k-a,t2=-k+a;
 float tn=max(t1.x,max(t1.y,t1.z)),tf=min(t2.x,min(t2.y,t2.z));n=-sign(rd)*step(t1.yzx,t1.xyz)*step(t1.zxy,t1.xyz);return vec2(tn,tn<tf?1.:0.);}
void cam(vec2 q,float sw,out vec3 ro,out vec3 rd){vec3 f=normalize(vec3(-1.));vec3 r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f);
 ro=r*q.x+u*q.y-f*30.;rd=f;mat2 Y=rot(sw*1.05);ro.xz=Y*ro.xz;rd.xz=Y*rd.xz;rd+=vec3(1.3e-4,1.7e-4,1.1e-4);}
vec3 face(vec3 n){return n.y>.5?INK*.95:abs(n.x)>.5?ACC:INK*.16;}
`;

export const triangle = scene(ISO + `
vec4 scene(vec2 p){
 vec2 q=vec2(p.x-FX,FY-p.y)/(min(R.x,R.y)*.11);
 vec3 ro,rd;cam(q+vec2(0.,.05),OPEN,ro,rd);
 const float L=5.;vec3 o=vec3(L*.66,L*.33,0.);
 // three square beams, each at right angles to the last
 vec3 C[3]=vec3[3](vec3(L*.5,0.,0.),vec3(L,L*.5,0.),vec3(L,L,L*.5));
 vec3 H[3]=vec3[3](vec3(L*.5+.5,.5,.5),vec3(.5,L*.5+.5,.5),vec3(.5,.5,L*.5+.5));
 float best=1e9;int id=-1;vec3 nn=vec3(0.),at=vec3(0.);float t[3];vec3 N[3];
 for(int i=0;i<3;i++){vec2 h=box(ro,rd,C[i]-o,H[i],N[i]);t[i]=h.y>0.?h.x:1e9;if(t[i]<best){best=t[i];id=i;}}
 // the lie: at the true angle the far end of the third beam is drawn over the first
 if(OPEN<.02&&id==2&&t[0]<1e8&&(ro+rd*t[2]+o).z>L*.5)id=0;
 vec3 c=stars(p,58.,.1,.3)*.35;
 if(id>=0){vec3 x=ro+rd*t[id]+o;nn=N[id];float s=id==0?x.x:id==1?L+x.y:2.*L+x.z;
  c=face(nn)*(.55+.3*sin(s/(3.*L)*2.*PI-TURN*7.));}
 return vec4(c,0.);
}`);

export const stairs = scene(ISO + `
vec4 scene(vec2 p){
 vec2 q=vec2(p.x-FX,FY-p.y)/(min(R.x,R.y)*.13);q+=vec2(.95,-.4)*(1.-OPEN*.6);
 vec3 ro,rd;cam(q,OPEN,ro,rd);
 const float N=14.,h=3./14.;const vec3 o=vec3(2.6,1.1,2.6);
 float best=1e9;int id=-1;vec3 nn=vec3(0.);
 for(int i=0;i<14;i++){
  vec2 b=i<5?vec2(i,0):i<10?vec2(5,i-5):i<12?vec2(5-(i-10),5):vec2(3,5-(i-12));
  float top=float(i)*h;vec3 n;vec2 r=box(ro,rd,vec3(b.x,top-.6,b.y)-o,vec3(.5,.6,.5),n);
  if(r.y<1.)continue;
  // the lie: half a loop apart, the later step counts as one whole flight further back
  float k=r.x+((OPEN<.02&&id>=0)?(i-id>7?3.*sqrt(3.):id-i>7?-3.*sqrt(3.):0.):0.);
  if(id<0||k<best){best=k;id=i;nn=n;}}
 vec3 c=stars(p,58.,.1,.3)*.35;
 if(id>=0){
  // a light that climbs for ever
  float at=fract(TURN*.55)*N;float d=mod(float(id)-floor(at)+N,N);
  c=face(nn)*.62*(nn.y>.5?(id%2==0?1.2:.55):1.);if(nn.y>.5)c=mix(c,ACC*1.6,d<.5?1.:0.)+ACC*(d>N-3.5?(d-N+3.5)*.12:0.);
 }
 return vec4(c,0.);
}`);

export const cube = scene(ISO + `
vec4 scene(vec2 p){
 vec2 q=vec2(p.x-FX,FY-p.y)/(min(R.x,R.y)*.122);
 vec3 ro,rd;cam(q,OPEN,ro,rd);
 // tip the camera off the diagonal so all twelve edges show
 mat2 T2=rot(-.2);ro.xz=T2*ro.xz;rd.xz=T2*rd.xz;
 const float a=2.,w=.22;float best=1e9;int id=-1;vec3 nn=vec3(0.);float t[12];vec3 NN[12];
 for(int i=0;i<12;i++){int ax=i/4,j=i%4;vec2 s=vec2((j&1)*2-1,(j&2)-1)*a;
  vec3 c=ax==0?vec3(0.,s):ax==1?vec3(s.x,0.,s.y):vec3(s,0.);vec3 hh=vec3(w);hh[ax]=a+w;
  vec3 n;vec2 r=box(ro,rd,c,hh,n);t[i]=r.y>0.?r.x:1e9;NN[i]=n;if(t[i]<best){best=t[i];id=i;}}
 // the lie: two far edges are drawn in front of the near ones they cross
 if(OPEN<.02&&id>=0){ if(t[4]<1e8&&(id==1||id==3||id==9||id==11))id=4; else if(t[0]<1e8&&(id==5||id==7))id=0; }
 vec3 c=stars(p,58.,.1,.3)*.35;
 if(id>=0){nn=NN[id];vec3 x=ro+rd*t[id];c=face(nn)*(.6+.25*sin((x.x+x.y+x.z)*.9-TURN*7.));}
 return vec4(c,0.);
}`);

export const trident = scene(`
float ln(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;return length(pa-ba*sat(dot(pa,ba)/dot(ba,ba)));}
vec4 scene(vec2 p){
 vec2 q=vec2(p.x-FX,FY-p.y)/(min(R.x,R.y*1.3)*.34);q=rot(-.06*sin(T*.3))*q;
 // three round prongs on the right become two square arms on the left
 const float x0=-1.25,x1=1.05;float d=1e3,fill=0.;
 float Y[6]=float[6](.62,.38,.12,-.12,-.38,-.62);
 for(int i=0;i<6;i++){float a=(i==0||i==5)?x0:(i==1||i==4)?x0+.34:x0+.34;
  float b=x1; float y=Y[i];float yl=y; d=min(d,ln(q,vec2(a,yl),vec2(b,y)));}
 for(int k=0;k<3;k++){float y=.5-.5*float(k);vec2 e=(q-vec2(x1,y))/vec2(.07,.12);d=min(d,abs(length(e)-1.)*.08+step(0.,x1-q.x)*9.);
  float in1=step(abs(q.y-y),.12)*step(x0+.4,q.x)*step(q.x,x1);
  fill=max(fill,in1*(1.-sat((x1-q.x)/1.9))*(.35+.65*sat((q.y-y)/.24+.5)));}
 d=min(d,ln(q,vec2(x0,.62),vec2(x0,.38)));d=min(d,ln(q,vec2(x0,-.38),vec2(x0,-.62)));
 d=min(d,ln(q,vec2(x0,.38),vec2(x0+.34,.12)));d=min(d,ln(q,vec2(x0,-.38),vec2(x0+.34,-.12)));
 d=min(d,ln(q,vec2(x0+.34,.12),vec2(x0+.34,-.12)));
 float run=.5+.5*sin(q.x*4.-TURN*9.);
 vec3 c=stars(p,58.,.1,.3)*.35+INK*fill*.55+mix(INK,ACC,pw(run,6.))*ss(.022,.008,d);
 // click: a cover slides over one end, and each half is an ordinary object
 float side=sin(TURN*.9)>0.?1.:-1.;float cover=ss(0.,.02,side*q.x-(1.05-OPEN*1.1));c*=1.-cover*step(.001,OPEN);
 return vec4(c,0.);
}`);

export const mobius = scene(`
float SIDEV;
float strip(vec3 p,out vec2 g){
 float a=atan(p.z,p.x);vec2 q=vec2(length(p.xz)-1.,p.y);q=rot(a*.5+TURN*.6)*q;g=vec2(a,q.x);
 float w=.42;vec2 e=vec2(abs(q.x)-w,abs(q.y)-.018);float d=length(max(e,0.))+min(max(e.x,e.y),0.);
 // click: cut it down the middle and it stays one loop
 d=max(d,OPEN*.13-abs(q.x));return d*.6;}
vec4 scene(vec2 p){
 vec2 q=vec2(p.x-FX,FY-p.y)/(min(R.x,R.y)*.33);vec3 c=stars(p,58.,.1,.3)*.35;
 if(length(q)<1.6){vec3 ro=vec3(0.,0.,5.),rd=normalize(vec3(q,0.)-ro);mat2 A=rot(.95);ro.yz=A*ro.yz;rd.yz=A*rd.yz;mat2 B=rot(.25*sin(T*.2));ro.xz=B*ro.xz;rd.xz=B*rd.xz;
  float t=3.2;vec2 g;bool hit=false;for(int i=0;i<130;i++){float d=strip(ro+rd*t,g);if(d<.0015){hit=true;break;}t+=d;if(t>7.)break;}
  if(hit){vec3 x=ro+rd*t;vec2 e=vec2(.003,-.003),u;vec3 n=normalize(e.xyy*strip(x+e.xyy,u)+e.yyx*strip(x+e.yyx,u)+e.yxy*strip(x+e.yxy,u)+e.xxx*strip(x+e.xxx,u));
   float di=abs(dot(n,normalize(vec3(-.4,.8,.5))));c=INK*(.06+.6*di*di);
   c+=INK*step(.37,abs(g.y))*.35;
   // a walker on the one surface: two laps to get home
   float lap=fract(TURN*.22)*4.*PI;float s=mod(g.x+PI,4.*PI);
   float ph=(g.y>0.?0.:1.);float ang=mod(g.x+PI+ph*2.*PI,4.*PI);float back=mod(lap-ang,4.*PI);
   float tail=exp(-back*.8)*step(back,5.)*ss(.3,.12,abs(abs(g.y)-.22));c=mix(c,ACC*1.7,sat(tail));}
 }
 return vec4(c,0.);
}`);

// the last three are drawn as lines and points, then turned into the same dots
const drawn = (draw, speed = 2.5) => ({
  threshold: 0.9, glow: 0.6, base: 0.5,
  make() {
    const g = glide(0, speed);
    let turn = 0;
    return { press: () => (g.to = 1 - g.to), step(dt, t, F) { turn += dt * 0.3; g.step(F.real); F.turn = turn; F.open = g.v; }, uniforms: () => ({}) };
  },
  picture(F) {
    const k = Math.min(F.W, F.H);
    return F.picture(F.turn + ":" + F.open + ":" + k, F.pw, F.ph, (x) => {
      x.scale(F.dpr, F.dpr);
      x.fillStyle = "#000"; x.fillRect(0, 0, F.W, F.H);
      x.translate(F.W / 2, F.H / 2);
      x.globalCompositeOperation = "lighter"; x.lineCap = "round";
      draw(x, k, F.turn || 0, F.open || 0);
    });
  },
  frag: `uniform sampler2D PIC;
vec4 scene(vec2 p){return vec4(texture(PIC,p/R).rgb+stars(p,58.,.1,.3)*.3,0.);}`,
});
const rot = (a, b, t) => [a * Math.cos(t) - b * Math.sin(t), a * Math.sin(t) + b * Math.cos(t)];
const ink = (v) => `rgba(237,237,237,${v})`, red = (v) => `rgba(255,20,30,${v})`;

export const klein = drawn((x, k, T, open) => {
  // the figure-eight form of the bottle; click to pull the two Mobius halves apart
  const at = (u, v) => {
    const r = 2.2 + Math.cos(u / 2) * Math.sin(v) - Math.sin(u / 2) * Math.sin(2 * v);
    let p = [r * Math.cos(u), Math.sin(u / 2) * Math.sin(v) + Math.cos(u / 2) * Math.sin(2 * v), r * Math.sin(u)];
    p[1] += (v < Math.PI ? 1 : -1) * open * 1.1;
    [p[0], p[2]] = rot(p[0], p[2], T * 0.7);
    [p[1], p[2]] = rot(p[1], p[2], 0.6);
    const s = (k * 0.12 * 9) / (9 - p[2]);
    return [p[0] * s, -p[1] * s, p[2]];
  };
  const line = (n, f, col, w) => {
    let a = f(0);
    for (let i = 1; i <= n; i++) {
      const b = f(i / n), near = Math.max(0.12, Math.min(1, 0.5 + b[2] * 0.2));
      x.strokeStyle = col(near); x.lineWidth = w * 1.8;
      x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); a = b;
    }
  };
  const U = Math.PI * 2;
  for (let j = 0; j < 14; j++) line(90, (s) => at(s * U, (j / 14) * U), (n) => (j < 7 ? ink(n * 0.8) : red(n)), 1.6);
  for (let i = 0; i < 30; i++) line(40, (s) => at((i / 30) * U, s * U), (n) => ink(n * 0.4), 1.2);
});

export const tesseract = drawn((x, k, T, open) => {
  const P = [];
  for (let i = 0; i < 16; i++) {
    let p = [0, 1, 2, 3].map((b) => (i >> b) & 1 ? 1 : -1);
    [p[0], p[3]] = rot(p[0], p[3], T * 1.1);
    [p[1], p[2]] = rot(p[1], p[2], open * T * 1.1);
    const w = 3 / (3 - p[3]);
    let q = [p[0] * w, p[1] * w, p[2] * w];
    [q[0], q[2]] = rot(q[0], q[2], 0.55);
    [q[1], q[2]] = rot(q[1], q[2], 0.42);
    const s = (k * 0.17 * 7) / (7 - q[2]);
    P.push([q[0] * s, -q[1] * s, w]);
  }
  for (let i = 0; i < 16; i++) for (let b = 0; b < 4; b++) {
    const j = i | (1 << b);
    if (j === i) continue;
    x.strokeStyle = b === 3 ? red(0.95) : ink(Math.min(0.9, 0.2 + (P[i][2] + P[j][2]) * 0.2));
    x.lineWidth = 1 + (P[i][2] + P[j][2]) * 1.1;
    x.beginPath(); x.moveTo(P[i][0], P[i][1]); x.lineTo(P[j][0], P[j][1]); x.stroke();
  }
});

// two paths that start a hair apart (the butterfly effect); click to start them again
const orbit = (e) => {
  let p = [1 + e, 1, 20];
  const out = [];
  for (let i = 0; i < 5200; i++) {
    const [a, b, c] = p, h = 0.006;
    p = [a + 10 * (b - a) * h, b + (a * (28 - c) - b) * h, c + (a * b - (8 / 3) * c) * h];
    out.push(p);
  }
  return out;
};
const PATHS = [orbit(0), orbit(0.001)];
export const lorenz = drawn((x, k, T, open) => {
  const at = ([a, b, c]) => {
    const [u, v] = rot(a, b, -0.6 + 0.3 * Math.sin(T * 0.5));
    return [u * k * 0.02, -(c - 25) * k * 0.0165 + v * k * 0.002];
  };
  const path = (P, from, to, col, w) => {
    x.strokeStyle = col; x.lineWidth = w; x.beginPath();
    for (let i = from; i < to; i++) { const q = at(P[i]); i === from ? x.moveTo(...q) : x.lineTo(...q); }
    x.stroke();
  };
  path(PATHS[0], 0, 5200, ink(0.25), 1.5);
  const head = 400 + Math.floor((((T * 650) + open * 2600) % 4800));
  PATHS.forEach((P, n) => {
    for (let s = 6; s > 0; s--) path(P, head - s * 60, head - (s - 1) * 60 + 1, n ? red(1 - s * 0.14) : ink(1 - s * 0.14), 4.5 - s * 0.5);
    const q = at(P[head]);
    x.fillStyle = n ? red(1) : ink(1); x.beginPath(); x.arc(q[0], q[1], 6, 0, 7); x.fill();
  });
});

// solids found by stepping along the ray; each gives its distance in d(p)
const solid = (body, { zoom = 0.36, spin = "vec2(.5,TURN*.8)", far = "3.5", skin = "" } = {}) => scene(body + `
vec4 scene(vec2 p){
 vec2 q=vec2(p.x-FX,FY-p.y)/(min(R.x,R.y)*${zoom});vec3 c=stars(p,58.,.1,.3)*.35;
 vec3 ro=vec3(0.,0.,5.),rd=normalize(vec3(q,0.)-ro);vec2 s=${spin};mat2 A=rot(s.x),B=rot(s.y);ro.yz=A*ro.yz;rd.yz=A*rd.yz;ro.xz=B*ro.xz;rd.xz=B*rd.xz;
 float t=5.-${far}*.6,gl=0.;bool hit=false;
 for(int i=0;i<110;i++){float h=d(ro+rd*t);if(h<.0015){hit=true;break;}gl+=.0012/(.02+h*h*40.);t+=h;if(t>5.+${far}*.6)break;}
 if(hit){vec3 x=ro+rd*t;vec2 e=vec2(.002,-.002);vec3 n=normalize(e.xyy*d(x+e.xyy)+e.yyx*d(x+e.yyx)+e.yxy*d(x+e.yxy)+e.xxx*d(x+e.xxx));
  float di=max(0.,dot(n,normalize(-rd+vec3(-.5,.6,.2))));c=INK*(.04+.6*di*di*di)+INK*pw(1.-abs(dot(n,rd)),3.)*.4;
  ${skin} }
 c+=ACC*gl*.05;
 return vec4(c,0.);
}`);

export const trefoil = solid(`
float d(vec3 p){float best=1e3,at=0.;
 // nearest point on the knot, searched coarsely then finely
 for(int i=0;i<48;i++){float u=float(i)/48.*2.*PI;vec3 k=vec3(sin(u)+2.*sin(2.*u),cos(u)-2.*cos(2.*u),-sin(3.*u))*.36;float l=length(p-k);if(l<best){best=l;at=u;}}
 for(float st=.065;st>.004;st*=.5)for(float g=-1.;g<=1.;g+=2.){float u=at+g*st;vec3 k=vec3(sin(u)+2.*sin(2.*u),cos(u)-2.*cos(2.*u),-sin(3.*u))*.36;float l=length(p-k);if(l<best){best=l;at=u;}}
 return (best-mix(.17,.05,OPEN))*.8;}`, { spin: "vec2(.25*sin(TURN),TURN*.7)", skin: "c+=ACC*pw(.5+.5*sin(atan(x.y,x.x)*3.-TURN*9.),10.);" });

export const menger = solid(`
float d(vec3 p){vec3 q=abs(p)-.85;float v=length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);float s=1./.85;
 for(int i=0;i<4;i++){vec3 a=mod(p*s,2.)-1.;s*=3.;vec3 r=abs(1.-3.*abs(a));float c=(min(max(r.x,r.y),min(max(r.y,r.z),max(r.z,r.x)))-1.)/s;
  float on=i<2?1.:OPEN;v=max(v,mix(-1.,c,on));}
 return v;}`, { spin: "vec2(.55,TURN*.5)", skin: "c=mix(c,ACC*(.15+di),step(max(abs(x.x),max(abs(x.y),abs(x.z))),.82));" });

export const gyroid = solid(`
float d(vec3 p){float f=7.;float g=dot(sin(p*f+TURN),cos(p.yzx*f));return max((abs(g)-mix(.28,1.1,OPEN))/f*.6,length(p)-1.15);}`,
 { spin: "vec2(.4,TURN*.4)", skin: "c=mix(c,ACC*(.2+di),step(dot(sin(x*7.+TURN),cos(x.yzx*7.)),0.));" });

export const horn = solid(`
float d(vec3 p){float x=p.x+1.6;float r=.62/(1.+max(x,0.)*mix(1.6,4.5,OPEN));float body=abs(length(p.yz)-r)-.008;return max(body,max(-x,p.x-1.6))*.45;}`,
 { zoom: 0.27, spin: "vec2(.18,.45*sin(TURN*.6))", skin: "float ln=ss(.85,1.,sin(atan(x.z,x.y)*24.));float rg=ss(.9,1.,sin(x.x*16.-TURN*12.));c=c*.45+INK*ln*.35+ACC*rg*1.3;" });

export const hopf = drawn((x, k, T, open) => {
  // circles of the 3-sphere, each linked once with every other
  const rings = 3, per = 10;
  for (let j = 0; j < rings; j++) for (let i = 0; i < per; i++) {
    const eta = 0.35 + j * 0.42 + open * 0.2 * Math.sin(T), f = (i / per) * Math.PI * 2 + T * (j % 2 ? -0.4 : 0.4);
    let a;
    for (let s = 0; s <= 72; s++) {
      const u = (s / 72) * Math.PI * 2;
      const w = Math.sin(eta) * Math.sin(u + f);
      const m = 1 / (1.15 - w);
      let p = [Math.cos(eta) * Math.cos(u) * m, Math.cos(eta) * Math.sin(u) * m, Math.sin(eta) * Math.cos(u + f) * m];
      [p[1], p[2]] = rot(p[1], p[2], 1.1);
      [p[0], p[2]] = rot(p[0], p[2], T * 0.35);
      const z = (k * 0.2 * 9) / (9 - p[2]);
      const b = [p[0] * z, -p[1] * z];
      if (a) {
        x.strokeStyle = j === 1 ? red(0.85) : ink(j ? 0.28 : 0.6);
        x.lineWidth = 1.4;
        x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke();
      }
      a = b;
    }
  }
});

// two kinds of tile that cover the plane and never repeat (de Bruijn's five grids)
const tiles = [];
{
  const g = [0.21, -0.37, 0.11, 0.33, -0.28], N = 7;
  const e = [0, 1, 2, 3, 4].map((i) => [Math.cos((i * 2 * Math.PI) / 5), Math.sin((i * 2 * Math.PI) / 5)]);
  for (let r = 0; r < 5; r++) for (let s = r + 1; s < 5; s++) for (let a = -N; a <= N; a++) for (let b = -N; b <= N; b++) {
    const det = e[r][0] * e[s][1] - e[r][1] * e[s][0];
    const x = ((a - g[r]) * e[s][1] - (b - g[s]) * e[r][1]) / det, y = ((b - g[s]) * e[r][0] - (a - g[r]) * e[s][0]) / det;
    const n = e.map((v, i) => (i === r ? a : i === s ? b : Math.ceil(x * v[0] + y * v[1] + g[i])));
    const pts = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => e.reduce((p, w, i) => {
      const c = n[i] + (i === r ? u : i === s ? v : 0);
      return [p[0] + w[0] * c, p[1] + w[1] * c];
    }, [0, 0]));
    const mid = [(pts[0][0] + pts[2][0]) / 2, (pts[0][1] + pts[2][1]) / 2];
    const d = Math.hypot(...mid);
    if (d < 11) tiles.push({ pts, mid, d, thin: (s - r) % 5 === 2 || (s - r) % 5 === 3 });
  }
}
export const tiling = drawn((x, k, T, open) => {
  const s = k * 0.052;
  x.rotate(T * 0.12);
  x.globalCompositeOperation = "source-over";
  for (const t of tiles) {
    if (t.d > 9) continue;
    const wave = Math.pow(0.5 + 0.5 * Math.sin(t.d * 0.9 - T * 5), 6);
    x.beginPath(); t.pts.forEach((p, i) => (i ? x.lineTo(p[0] * s, p[1] * s) : x.moveTo(p[0] * s, p[1] * s))); x.closePath();
    const hot = t.thin === open < 0.5;
    x.fillStyle = hot ? red(0.12 + wave * 0.85) : ink(0.04 + wave * 0.35);
    x.fill();
    x.strokeStyle = ink(0.55); x.lineWidth = 1.2; x.stroke();
  }
});

export const pendulum = {
  threshold: 0.9, glow: 0.6, base: 0.5,
  make() {
    // two double pendulums, one started a thousandth of a radian away
    let s, trails;
    const reset = () => { s = [0, 0.001].map((e) => [2.3, 2.6 + e, 0, 0]); trails = [[], []]; };
    reset();
    const f = ([a, b, va, vb]) => {
      const d = a - b, den = 3 - Math.cos(2 * d);
      return [va, vb,
        (-29.4 * Math.sin(a) - 9.8 * Math.sin(a - 2 * b) - 2 * Math.sin(d) * (vb * vb + va * va * Math.cos(d))) / den,
        (2 * Math.sin(d) * (2 * va * va + 19.6 * Math.cos(a) + vb * vb * Math.cos(d))) / den];
    };
    const add = (p, q, h) => p.map((v, i) => v + q[i] * h);
    let turn = 0;
    return {
      press: reset,
      step(dt, t, F) {
        turn += dt;
        s = s.map((p, n) => {
          for (let i = 0; i < 16; i++) {
            const h = F.real / 16, a = f(p), b = f(add(p, a, h / 2)), c = f(add(p, b, h / 2)), d = f(add(p, c, h));
            p = p.map((v, j) => v + (h / 6) * (a[j] + 2 * b[j] + 2 * c[j] + d[j]));
          }
          const x = Math.sin(p[0]) + Math.sin(p[1]), y = Math.cos(p[0]) + Math.cos(p[1]);
          trails[n].push([x, y]);
          if (trails[n].length > 220) trails[n].shift();
          return p;
        });
        F.pend = { s, trails, turn };
      },
      uniforms: () => ({}),
    };
  },
  picture(F) {
    const P = F.pend, k = Math.min(F.W, F.H) * 0.21;
    return F.picture(P.turn + ":" + k, F.pw, F.ph, (x) => {
      x.scale(F.dpr, F.dpr); x.fillStyle = "#000"; x.fillRect(0, 0, F.W, F.H);
      x.translate(F.W / 2, F.H / 2); x.globalCompositeOperation = "lighter"; x.lineCap = "round";
      P.trails.forEach((t, n) => {
        for (let i = 1; i < t.length; i++) {
          x.strokeStyle = (n ? red : ink)(0.3 + (i / t.length) * 0.6); x.lineWidth = 2 + (i / t.length) * 3;
          x.beginPath(); x.moveTo(t[i - 1][0] * k, t[i - 1][1] * k); x.lineTo(t[i][0] * k, t[i][1] * k); x.stroke();
        }
      });
      P.s.forEach(([a, b], n) => {
        const p = [Math.sin(a) * k, Math.cos(a) * k], q = [p[0] + Math.sin(b) * k, p[1] + Math.cos(b) * k];
        x.strokeStyle = (n ? red : ink)(0.9); x.lineWidth = 2.5;
        x.beginPath(); x.moveTo(0, 0); x.lineTo(...p); x.lineTo(...q); x.stroke();
        x.fillStyle = x.strokeStyle;
        for (const c of [p, q]) { x.beginPath(); x.arc(c[0], c[1], 7, 0, 7); x.fill(); }
      });
    });
  },
  frag: `uniform sampler2D PIC;
vec4 scene(vec2 p){return vec4(texture(PIC,p/R).rgb+stars(p,58.,.1,.3)*.3,0.);}`,
};
