/** Sparks that move as one body, and make room for the pointer. Press to scatter them. */
export default {
  title: "Swarm",
  mode: "grain",
  threshold: 0.6,
  glow: 0.95,
  base: 0.4,
  enter: 1000,
  count: 130000,
  frag: `
vec4 scene(vec2 p){vec3 c=stars(p,64.,.1,.3)*.35;vec2 q=(p-vec2(FX,FY))/R.y;c+=vec3(.16,.05,.4)*.22*exp(-dot(q,q)*5.);return vec4(c,0.);}`,
  points: `
// the body follows a path; a spark further back in it is where the head was a moment ago
vec3 way(float t){return vec3(1.02*sin(t*.61)+.32*sin(t*1.37+1.),.46*sin(t*.83+2.)+.2*sin(t*1.71),.62*cos(t*.55)+.2*sin(t*1.1));}
vec2 spark(int id,out vec3 col){
 float a=h1(id,1),b=h1(id,2),g=h1(id,3),k=h1(id,4);
 float tt=T*.62,lag=pw(a,.9)*3.6;
 vec3 c=way(tt-lag),d=normalize(way(tt-lag+.03)-way(tt-lag-.03));
 vec3 n=normalize(cross(d,vec3(.2,1.,.1))),u=cross(n,d);
 // a sheet, wide and thin, that rolls and folds along its length
 float ro=lag*2.1+tt*.9+.8*sin(tt*.5+lag);float wide=.78*pw(sin(PI*pw(a,.62)),.7)+.05;
 float x=(b*2.-1.);float th=(g+k-1.)*.05;
 float fold=.24*sin(x*4.2+tt*2.2+lag*2.6)*wide+.07*sin(x*9.-tt*3.+lag*5.);
 vec3 e=n*cos(ro)+u*sin(ro),f=u*cos(ro)-n*sin(ro);
 vec3 p=c*.8+e*x*wide+f*(fold+th);
 p+=.075*vec3(n3(p*2.6+vec3(0.,tt*.8,0.)),n3(p*2.6+vec3(9.,tt*.8,4.)),n3(p*2.6+vec3(3.,1.,tt*.8)));
 if(k>.94)p+=(vec3(a,b,g)-.5)*.5;                       // stragglers
 // out of nowhere, all at once
 float en=eo(.12*b,.7+.3*b);p=mix(normalize(vec3(a,b,g)-.5)*3.2,p,en);
 // pressed: thrown out, then drawn back
 float s=min(R.x*(abs(SIDE)<.5?1.1:.66),R.y)*.86;
 float per=1./(1.9-p.z*.62);vec2 q=vec2(FX,FY)+vec2(p.x,-p.y)*s*1.22*per;
 for(int i=0;i<6;i++)if(PR[i].z>=0.&&PR[i].z<5.){vec2 z=q-PR[i].xy;float l=length(z)+1.;float g2=PR[i].z;q+=z/l*s*(.5+.6*g)*exp(-l/s*2.)*(1.-exp(-g2*7.))*exp(-g2*1.25);}
 vec2 z=q-M.xy;float l=length(z)+.1;float rad=s*.12;q+=z/l*rad*exp(-sq(l/rad)*.8)*M.z*1.05;
 float near=M.z*exp(-sq(l/rad)*.5);
 // colour by where in the body, brighter where the sheet turns to face the light
 vec3 nn=normalize(f+e*.7*cos(x*3.4+tt*2.2+lag*3.));float li=.25+1.1*pw(abs(dot(nn,normalize(vec3(.4,.8,.5)))),2.2);
 float h=sat(a*.95+.18*x+.12*sin(tt*.7));
 vec3 w=h<.33?mix(vec3(1.,.82,.3),vec3(1.,.22,.28),h/.33):h<.66?mix(vec3(1.,.22,.28),vec3(.62,.14,1.),(h-.33)/.33):mix(vec3(.62,.14,1.),vec3(.0,.72,1.),(h-.66)/.34);
 col=(w*li+vec3(1.,.9,.8)*near*.5)*per*per*(.55+.9*k*k)*.8*(.35+.65*en);
 return q;
}`,
};
