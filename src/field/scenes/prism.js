/**
 * Slot 1: a turning crystal, and one ray through it. A click cracks it: the
 * shards fly apart, hang in the air with their broken sides red, and are drawn
 * back into one crystal.
 */
const LAST = 2.5; // seconds from the crack to whole again
const smooth = (a, b, x) => ((x = Math.min(1, Math.max(0, (x - a) / (b - a)))), x * x * (3 - 2 * x));

const unit = (v) => v.map((x) => x / Math.hypot(...v));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// the crystal: six sides, a crown and a base, each a direction and how far out it is
const FACES = [
  ...[0, 1, 2, 3, 4, 5].map((i) => [Math.cos((i * Math.PI) / 3), 0, Math.sin((i * Math.PI) / 3), 0.62]),
  ...[0, 1, 2, 3].map((i) => [...unit([Math.cos((i * Math.PI) / 2 + 0.4), 1.05, Math.sin((i * Math.PI) / 2 + 0.4)]), 0.86]),
  ...[0, 1, 2, 3].map((i) => [...unit([Math.cos((i * Math.PI) / 2 + 1.1), -0.8, Math.sin((i * Math.PI) / 2 + 1.1)]), 0.84]),
];
// where it breaks
const CRACKS = [
  [...unit([0.9, 0.28, 0.35]), 0.04],
  [...unit([-0.3, 0.92, 0.22]), -0.38],
  [...unit([0.25, 0.9, -0.3]), 0.36],
  [...unit([-0.3, 0.2, 0.93]), 0.05],
];
const MOST = 16;

/** every shard: its middle, and which side of each crack it is on, as bits */
function shards() {
  const found = new Map();
  const n = 26;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n * 2; j++)
      for (let k = 0; k < n; k++) {
        const p = [(i + 0.5) / n - 0.5, (j + 0.5) / n - 1, (k + 0.5) / n - 0.5].map((v) => v * 1.5);
        if (FACES.some((f) => dot(p, f) > f[3])) continue;
        const key = CRACKS.reduce((s, c, b) => s | (dot(p, c) > c[3] ? 1 << b : 0), 0);
        const at = found.get(key) ?? [0, 0, 0, 0];
        found.set(key, [at[0] + p[0], at[1] + p[1], at[2] + p[2], at[3] + 1]);
      }
  return [...found].sort((a, b) => b[1][3] - a[1][3]).slice(0, MOST).map(([key, s]) => ({ key, at: [0, 1, 2].map((a) => s[a] / s[3]) }));
}

const flat = (list, count) => {
  const out = new Float32Array(count * 4);
  list.forEach((v, i) => out.set(v, i * 4));
  return { v4: out };
};

export default {
  title: "Prism",
  threshold: 0.9,
  glow: 0.8,
  base: 0.5,
  enter: 1000,
  make() {
    const parts = shards();
    const planes = flat([...FACES, ...CRACKS], FACES.length + CRACKS.length);
    const middle = flat(parts.map((s) => [...s.at, s.key]), MOST);
    // each shard has its own way out, its own tumble and its own moment
    const way = parts.map((s, i) => {
      const out = unit(s.at);
      return { out, far: 0.5 + 0.26 * ((i * 0.618) % 1), axis: unit([out[2] + 0.3, Math.cos(i * 2.4), -out[0]]), spin: (i % 2 ? 1 : -1) * (0.9 + 0.5 * ((i * 0.37) % 1)), late: 0.09 * ((i * 0.755) % 1) };
    });
    const move = new Float32Array(MOST * 4), turned = new Float32Array(MOST * 4);
    let turn = 0, at = 0, waiting = 0;
    return {
      press: () => (waiting = Math.min(2, waiting + 1)),
      step(dt, t, F) {
        turn += dt * 0.2;
        if (!waiting) return;
        at += F.real;
        if (at >= LAST) {
          at = 0;
          waiting--;
        }
      },
      uniforms() {
        parts.forEach((s, i) => {
          const w = way[i], x = at - 0.2 - w.late;
          // out fast, slower and slower in the air, then drawn in
          const burst = x > 0 ? 1 - Math.exp(-5.5 * x) + 0.1 * x : 0;
          const back = 1 - smooth(1.45, 2.2, at - w.late * 0.6) ** 1.4;
          const o = burst * back, a = (w.spin * (burst + 0.25 * Math.max(0, x)) * back) / 2;
          move.set([...w.out.map((v) => v * w.far * o), 0], i * 4);
          turned.set([...w.axis.map((v) => v * Math.sin(a)), Math.cos(a)], i * 4);
        });
        const open = smooth(0.2, 0.6, at) * (1 - smooth(1.5, 2.25, at));
        // the cracks light before it breaks, and once more as it closes
        const crack = smooth(0, 0.18, at) * (1 - smooth(0.2, 0.45, at)) + smooth(2.12, 2.24, at) * (1 - smooth(2.24, LAST, at));
        return {
          TURN: turn, OPEN: open, CRACK: crack, REACH: at < 1 ? smooth(0, 0.18, at) : 1,
          APART: at > 0.2 && at < 2.29 ? parts.length : 0,
          PL: planes, SH: middle, MV: { v4: move }, QT: { v4: turned },
        };
      },
    };
  },
  frag: `
uniform float TURN,OPEN,CRACK,REACH,APART;
const int NP=14,NC=4;
uniform vec4 PL[18],SH[16],MV[16],QT[16];
int KEY=0,NN=NP; // the shard being looked through, and how many planes bound it
vec4 QN=vec4(0.,0.,0.,1.);
vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
vec4 plane(int i){return i<NP?PL[i]:PL[i]*(((KEY>>(i-NP))&1)==1?-1.:1.);}
// lit panels in a dark room, seen through the glass
vec3 room(vec3 d){d=qr(QN,d);float a=atan(d.z,d.x);float v=pw(max(0.,sin(a*3.+T*.12)),9.)*ss(-.9,.1,d.y)*2.1;v+=2.6*ss(.86,.96,dot(d,normalize(vec3(-.5,.75,.45))));v+=1.5*ss(.9,.985,dot(d,normalize(vec3(.8,-.25,.5))));
 v+=.5*pw(.5+.5*sin(d.y*9.+a),12.);return vec3(v);}
// where the ray enters: how far, and through which plane
vec2 enter(vec3 ro,vec3 rd){float t0=-1e3,t1=1e3;int at=-1;for(int i=0;i<NN;i++){vec4 P=plane(i);float k=dot(rd,P.xyz),h=P.w-dot(ro,P.xyz);if(abs(k)<1e-5){if(h<0.)t1=-1e4;continue;}float t=h/k;if(k<0.){if(t>t0){t0=t;at=i;}}else t1=min(t1,t);}
 return t0<t1&&t0>0.?vec2(t0,float(at)):vec2(1e3,-1.);}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.1:.6),R.y)*.4*(1.-(mid?.24:.36)*OPEN);vec2 q=vec2(p.x-FX,FY-p.y)/s;
 const float D=5.;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q,0.)-ro);
 mat2 A=rot(.3+.12*sin(T*.3)),B=rot(TURN),Z=rot(.32);
 ro.xy=Z*ro.xy;rd.xy=Z*rd.xy;ro.yz=A*ro.yz;rd.yz=A*rd.yz;ro.xz=B*ro.xz;rd.xz=B*rd.xz;ro/=mix(.4,1.,bk(0.,.65));
 vec3 c=vec3(0.);
 // one ray goes in as ink and leaves in the accent, unless there is no crystal to bend it
 {vec2 z=rot(-.42)*q;float w=.035+.17*sat(z.x);float v=exp(-sq(z.y/(z.x<0.?.03:w)));c+=(z.x<0.?INK*.8:ACC*1.25*(1.-OPEN))*v*exp(-max(0.,z.x)*.45)*ss(.55,.95,abs(z.x))*seg(.3,.9);}
 c+=stars(p,58.,.1,.3)*.4;
 vec2 hit=vec2(1e3,-1.);vec3 O=ro,V=rd;
 if(APART<.5)hit=enter(ro,rd);
 else{int best=-1;NN=NP+NC;
  for(int i=0;i<int(APART);i++){vec3 m=SH[i].xyz+MV[i].xyz,b=ro-m;float u=dot(b,rd);if(dot(b,b)-u*u>.95)continue;
   vec4 iq=vec4(-QT[i].xyz,QT[i].w);KEY=int(SH[i].w+.5);vec3 lo=qr(iq,b)+SH[i].xyz,ld=qr(iq,rd);vec2 h=enter(lo,ld);if(h.x<hit.x){hit=h;best=i;O=lo;V=ld;}}
  if(best>=0){KEY=int(SH[best].w+.5);QN=QT[best];}}
 if(hit.x<900.){int side=int(hit.y+.5);vec3 n0=plane(side).xyz;vec3 x0=O+V*hit.x;float fr=.04+.96*pw(1.-max(0.,-dot(V,n0)),5.);vec3 g=room(reflect(V,n0))*fr*1.6;float red=0.,all=0.;
  float ed=1e3;for(int i=0;i<NN;i++){if(i==side)continue;vec4 P=plane(i);ed=min(ed,P.w-dot(x0,P.xyz));}
  for(int w=0;w<6;w++){float f=float(w)/5.;float ior=1.32+.36*f;vec3 d=refract(V,n0,1./ior),x=x0-n0*.001;vec3 l=vec3(0.);
   for(int b=0;b<4;b++){float t=1e3;vec3 n=vec3(0.);for(int i=0;i<NN;i++){vec4 P=plane(i);float k=dot(d,P.xyz);if(k<=1e-4)continue;float h=(P.w-dot(x,P.xyz))/k;if(h>1e-4&&h<t){t=h;n=P.xyz;}}
    x+=d*t;vec3 o=refract(d,-n,ior);if(dot(o,o)>.01){l+=room(o)*(b==0?.75:.95);break;}d=reflect(d,-n);l+=.035;}
   all+=l.x;if(w==4||w==1)red+=l.x;}
  // a facet is either ink or the accent, never a mix of the two
  if(side<NP)g+=mix(INK,ACC*1.5,ss(.33,.4,red/(all+.001)))*all*.27;
  else g=side==NP?ACC*(.12+1.3*exp(-dot(x0,x0)*2.6)+all*.2+fr):INK*(all*.25+fr); // the longest break is red, the others clear
  g+=INK*.02;{float e=exp(-sq(ed*s/PX*.75));g=g*(1.-e*OPEN)+INK*e*.85;}
  // the cracks run in from where the ray lands
  if(CRACK>.001&&APART<.5||CRACK>.001&&side<NP){float e=1e3;for(int i=0;i<NC;i++)e=min(e,abs(dot(x0,PL[NP+i].xyz)-PL[NP+i].w));e=min(1.,1.6*exp(-sq(e*s/PX*.5)))*CRACK*ss(0.,.35,REACH*2.8-(q.x+1.));g=mix(g,INK*2.4,e);}
  c=mix(c*.12,g,1.);}
 return vec4(c*seg(0.,.15),0.);
}`,
};
