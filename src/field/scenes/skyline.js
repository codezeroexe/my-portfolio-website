/**
 * Slot 4: a city of blocks that rise and fall; the highest are lit. A click
 * pulls it down and builds another.
 */
export default {
  title: "Skyline",
  threshold: 0.9,
  glow: 0.7,
  base: 0.5,
  enter: 1000,
  make() {
    let from = 0, to = 0, k = 1;
    return {
      press() {
        if (k < 1) return; // one city at a time
        [from, to, k] = [to, to + 37, 0];
      },
      step: (dt, t, F) => (k = Math.min(1, k + F.real / 1.7)),
      uniforms: () => ({ MOVE: [from, to, k] }),
    };
  },
  frag: `
uniform vec3 MOVE;
float tall(vec2 id){
 float l=length(id);if(l>11.6)return 0.;float o=h1(ivec2(id)+9),k=sat(MOVE.z*1.7-.7*o);float r=h1(ivec2(id)+50+int(k<.5?MOVE.x:MOVE.y));
 float h=.35+.85*(.5+.5*sin(id.x*.31+id.y*.17-T*.9))*(.45+.55*r)+3.4*pw(r,5.)*(.7+.3*sin(T*.6+r*40.));
 h*=ss(11.8,7.,l)*sq(1.-2.*min(k,1.-k));
 return h*bk(.03*l,.45+.045*l)+.04;}
vec4 scene(vec2 p){
 bool mid=abs(SIDE)<.5;float s=min(R.x*(mid?1.12:.64),R.y)*.052;vec2 q=vec2(p.x-FX,FY+R.y*.06-p.y)/s;
 float yaw=.785+.12*sin(T*.12);const float PIT=.62;float cp=cos(PIT),sp=sin(PIT);
 vec3 f=vec3(-sin(yaw)*cp,-sp,-cos(yaw)*cp),rt=vec3(cos(yaw),0.,-sin(yaw)),up=cross(rt,f);
 vec3 ro=rt*q.x+up*q.y-f*30.,c=stars(p,58.,.12,.3)*.4;
 // from the highest a block can be down to the floor, cell by cell
 float t=(ro.y-4.6)/-f.y;vec3 x=ro+f*t;vec2 id=floor(x.xz),st=sign(f.xz),inv=1./f.xz;vec2 nx=(id+max(st,0.)-x.xz)*inv,dl=abs(inv);float tt=0.;int ax=0;
 for(int i=0;i<48;i++){float h=tall(id);float te=min(nx.x,nx.y);float yi=x.y+f.y*tt,yo=x.y+f.y*te;
  if(h>.045){vec3 w;float k=0.;bool hit=false;int fc=0;
   if(yi<=h){hit=true;fc=ax;w=x+f*tt;}else if(yo<=h){hit=true;fc=2;w=x+f*((h-x.y)/f.y);}
   if(hit){vec2 u=w.xz-id;float g=sat(h/3.);
    // only what stands highest takes the accent
    vec3 a=mix(INK*.34,INK*.7,sat(w.y/2.4)),b=mix(INK*(.16+.42*sat(h/2.6)),ACC,ss(2.65,2.75,h));
    if(fc==2){float ed=min(min(u.x,1.-u.x),min(u.y,1.-u.y));c=b*(.75+.65*g)+INK*ss(.1,.03,ed)*.35;if(ed<.03)c*=.3;}
    else{float e2=fc==0?u.y:u.x;float win=step(.2,fract(w.y*4.))*step(.18,fract(e2*3.));c=a*(fc==0?.2:.42)*(.35+.65*ss(0.,1.2,w.y))+a*win*.28*step(.62,h1(ivec2(id*7.)+ivec2(floor(w.y*4.),floor(e2*3.))));c+=b*ss(.09,.0,h-w.y)*.6;if(min(e2,1.-e2)<.05)c*=.35;}
    c*=ss(12.5,8.,length(id))*.9+.1;break;}}
  if(yo<0.)break;if(nx.x<nx.y){tt=nx.x;nx.x+=dl.x;id.x+=st.x;ax=0;}else{tt=nx.y;nx.y+=dl.y;id.y+=st.y;ax=1;}}
 return vec4(c*seg(0.,.1),0.);
}`,
};
