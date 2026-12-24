/**
 * Ultron: an orb that listens, and the units it sends out. Two are always at
 * work round it. A click sends another, which goes round, does its job and
 * sinks back into the core.
 */
const N = 7, TAIL = 7;
const LEAVE = 0.9, HOME = 0.9; // seconds on the way out and back

export default {
  title: "Orb",
  threshold: 0.9,
  glow: 0.75,
  base: 0.45,
  enter: 1100,
  make() {
    let made = 0, turn = 0, voice = 0, said = 0;
    const unit = (stay) => {
      const i = made++;
      return { age: 0, stay, a: i * 2.4, tilt: 0.5 + ((i * 0.77) % 1) * 1.9, lean: i * 1.9, speed: 0.95 + ((i * 0.37) % 1) * 0.45, back: [] };
    };
    const units = [unit(9), unit(14)];
    const v4 = new Float32Array(N * TAIL * 4);
    return {
      press() {
        said = 1;
        if (units.length < N) units.push(unit(6));
      },
      step(dt, t, F) {
        const s = F.real;
        turn += s * 0.22;
        said = Math.max(0, said - s * 0.9);
        // it speaks in phrases, and a little louder when a unit goes
        const talk = Math.max(0, Math.sin(t * 0.55) * 1.3 - 0.2) * (0.55 + 0.45 * Math.sin(t * 5.1) * Math.sin(t * 3.3));
        voice += (Math.max(talk, said) - voice) * Math.min(1, s * 9);
        for (let i = units.length - 1; i >= 0; i--) {
          const u = units[i];
          u.age += s;
          if (u.age > LEAVE + u.stay + HOME) units.splice(i, 1);
        }
        while (units.length < 2) units.push(unit(12));
        v4.fill(0);
        units.forEach((u, i) => {
          const out = Math.min(1, u.age / LEAVE), home = Math.min(1, Math.max(0, (u.age - LEAVE - u.stay) / HOME));
          const far = 1.42 * (1 - (1 - out) ** 3) * (1 - home * home * (3 - 2 * home));
          for (let k = 0; k < TAIL; k++) {
            const a = u.a + (u.age - k * 0.055) * u.speed, x = Math.cos(a) * far, z0 = Math.sin(a) * far;
            const y = z0 * Math.cos(u.tilt), z = z0 * Math.sin(u.tilt), c = Math.cos(u.lean), q = Math.sin(u.lean);
            v4.set([x * c - y * q, x * q + y * c, z, 1 - k / TAIL], (i * TAIL + k) * 4);
          }
        });
      },
      uniforms: () => ({ UNIT: { v4 }, TURN: turn, VOICE: voice }),
    };
  },
  frag: `
uniform vec4 UNIT[${N * TAIL}];uniform float TURN,VOICE;
// light on one side of the shell: dots in rings, larger where the voice passes
float shell(vec3 n){n.yz=rot(.35)*n.yz;n.xz=rot(TURN)*n.xz;float la=asin(clamp(n.y,-1.,1.)),r=floor(la/PI*22.+.5),w=cos(r*PI/22.);
 float m=max(1.,floor(w*44.+.5)),lo=atan(n.z,n.x)/(2.*PI)*m;vec2 d=vec2((fract(lo)-.5)*2.*PI*w/m,la-r*PI/22.);
 float wave=.5+.5*sin(la*7.-T*4.2+sin(lo/m*12.)*1.2);float z=.021+.028*VOICE*wave;return ss(z,z*.45,length(d));}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.05:.6),R.y)*(mid?.31:.31);vec2 q=vec2(p.x-FX,FY-p.y)/s;vec3 c=stars(p,58.,.12,.3)*.4;
 float in1=eo(0.,.8),rad=(1.+.03*VOICE)*mix(.2,1.,bk(0.,.75)),l=length(q)/rad;
 // the far side of the shell, the core, then the near side
 float z=l<1.?sqrt(1.-l*l):0.;vec2 u=q/rad;float rim=l<1.?pw(1.-z,2.2):0.;
 if(l<1.)c=c*.2+INK*.22*shell(vec3(u,-z))*in1;
 float core=length(q);c+=ACC*(.10+.28*VOICE)*exp(-core*core*3.2)*in1;
 {const float D=6.;vec3 ro=vec3(0.,0.,D),rd=normalize(vec3(q,0.)-ro);mat2 A=rot(.6+T*.21),B=rot(T*.33);ro.yz=A*ro.yz;rd.yz=A*rd.yz;ro.xz=B*ro.xz;rd.xz=B*rd.xz;
  float h=(.27+.06*VOICE)*in1;vec3 m=1./rd,k=abs(m)*h,a=-m*ro-k,b=-m*ro+k;float t0=max(a.x,max(a.y,a.z)),t1=min(b.x,min(b.y,b.z));
  if(t0<t1){vec3 x=abs(ro+rd*t0)/h;float e=max(min(x.x,x.y),max(min(x.y,x.z),min(x.x,x.z)));vec3 n=step(a.yzx,a)*step(a.zxy,a);
   c=ACC*(.65+.9*dot(n,vec3(.5,1.,.25))+.7*VOICE)+INK*.9*ss(.86,.97,e);}}
 for(int i=0;i<${N * TAIL};i++){vec4 v=UNIT[i];if(v.w<=0.||v.z>=0.)continue;float r=.07*v.w,d=length(q-v.xy);if(length(v.xy)>.98||l>1.)c+=INK*.75*v.w*v.w*ss(r,r*.5,d);}
 if(l<1.){float li=.4+1.2*max(0.,dot(vec3(u,z),normalize(vec3(-.5,.65,.6))));float g=shell(vec3(u,z));
  c=mix(c,mix(INK*li*1.4,ACC*1.5,ss(.35,.9,VOICE*(1.2-l))),g*in1);c+=INK*.3*rim*in1;}
 for(int i=0;i<${N * TAIL};i++){vec4 v=UNIT[i];if(v.w<=0.||v.z<0.)continue;float r=.085*(1.+.18*v.z)*v.w,d=length(q-v.xy);
  c=mix(c,v.w>.99?ACC*1.7:ACC*1.1*v.w,ss(r,r*.6,d)*v.w*in1);if(v.w>.99)c+=ACC*.5*exp(-d*d*60.)*in1;}
 return vec4(c*seg(0.,.15),0.);
}`,
};
