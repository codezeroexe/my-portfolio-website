/* The film runs on below its own edge and dissolves into the page as fine particles.
   A canvas starts a little above the edge, on top of the film and showing exactly the same, so there is no seam. */

const VERTEX = "#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0,1);}";
/* size: canvas, D: device pixels per pixel, over: how much lies on the film, V: film on screen, A: width / height of the picture */
const FRAGMENT = `#version 300 es
precision highp float;uniform sampler2D F;uniform vec2 size,V;uniform float D,over,A,T;out vec4 o;
const vec3 PAPER=vec3(.9255,.9176,.9216);
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 z=gl_FragCoord.xy,X=vec2(z.x,size.y*D-z.y)/D;
float u=clamp((X.y-over)/(size.y-over),0.,1.),a=h(z)*6.2832,m=sqrt(h(z+31.7));
vec2 p=vec2(X.x,X.y-over+V.y)+vec2(cos(a),sin(a))*m*u*V.y*.11;
vec2 s=V.x/V.y>A?vec2(V.x,V.x/A):vec2(V.y*A,V.y),q=(p-V*.5)/s+.5;
q=1.-abs(1.-abs(q));
vec3 c=textureLod(F,q,0.).rgb;
vec2 w=X/V.y;float reach=u+(n(w*vec2(2.6,2.)+vec2(T*.05,0))-.5)*.34*smoothstep(0.,.3,u)*(1.-u)*2.;
float k=1.-smoothstep(.04,.94,reach),lum=dot(c,vec3(.3,.6,.1));
k=clamp(k+(h(z+7.1)-.5)*.7*k*(1.-k)*2.,0.,1.);
c=mix(PAPER,c,k);float e=smoothstep(0.,over*.8,X.y);o=vec4(c*e,e);}`;

/** `box` is what the film fills, `poster` the picture that stands there before it plays. `film` says which video is running. */
export function bleed(canvas: HTMLCanvasElement, box: HTMLElement, poster: HTMLImageElement) {
  const g = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!g) return { film: () => {}, stop: () => {} };
  let at: Record<string, WebGLUniformLocation | null> = {};
  let video: HTMLVideoElement | null = null;
  let on = false;
  let dead = false;
  let fresh = true; // the film has a picture that is not in the texture yet
  let picture = 0; // width / height of what is in the texture
  let frame = 0;

  const init = () => {
    const p = g.createProgram();
    for (const [type, code] of [[g.VERTEX_SHADER, VERTEX], [g.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const s = g.createShader(type)!;
      g.shaderSource(s, code);
      g.compileShader(s);
      g.attachShader(p, s);
    }
    g.linkProgram(p);
    g.useProgram(p);
    at = Object.fromEntries(["size", "V", "D", "over", "A", "T"].map((n) => [n, g.getUniformLocation(p, n)]));
    g.bindTexture(g.TEXTURE_2D, g.createTexture());
    for (const n of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, n, g.LINEAR);
    for (const n of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, n, g.CLAMP_TO_EDGE);
    fresh = true;
    picture = 0;
  };

  const draw = () => {
    if (dead || g.isContextLost()) return;
    if (fresh) {
      const film = video && video.readyState >= 2 && video.videoWidth > 0 ? video : null;
      const from = film ?? (poster.complete && poster.naturalWidth ? poster : null);
      if (from) {
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, from);
        picture = film ? film.videoWidth / film.videoHeight : poster.naturalWidth / poster.naturalHeight;
        fresh = false;
      }
    }
    const [w, h] = [canvas.clientWidth, canvas.clientHeight];
    if (!picture || !w || !h) return;
    const D = Math.min(2, devicePixelRatio || 1, Math.max(1, 3600 / w));
    const [a, b] = [Math.round(w * D), Math.round(h * D)];
    if (canvas.width !== a || canvas.height !== b) {
      canvas.width = a;
      canvas.height = b;
    }
    g.viewport(0, 0, a, b);
    g.uniform2f(at.size, w, b / D);
    g.uniform2f(at.V, box.clientWidth, box.clientHeight);
    g.uniform1f(at.D, D);
    g.uniform1f(at.over, box.clientHeight - canvas.offsetTop);
    g.uniform1f(at.A, picture);
    g.uniform1f(at.T, video?.currentTime ?? 0);
    g.drawArrays(g.TRIANGLES, 0, 3);
  };
  const again = () => {
    fresh = true;
    if (on) draw();
  };

  // one drawing for every new picture of the film, and only while the fade is on screen
  const frames = "requestVideoFrameCallback" in HTMLVideoElement.prototype;
  const next = () => {
    cancel();
    if (!on || dead || !video) return;
    frame = frames ? video.requestVideoFrameCallback(tick) : requestAnimationFrame(tick);
  };
  const cancel = () => (frames ? video?.cancelVideoFrameCallback(frame) : cancelAnimationFrame(frame));
  const tick = () => {
    if (frames || !video?.paused) again();
    next();
  };

  const seen = new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
    if (on) again();
    next();
  });
  const size = new ResizeObserver(draw);
  const lost = (e: Event) => e.preventDefault();
  const back = () => {
    init();
    again();
  };
  init();
  seen.observe(canvas);
  size.observe(canvas);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", back);
  poster.addEventListener("load", again);
  const film = (v: HTMLVideoElement) => {
    cancel();
    video?.removeEventListener("seeked", again);
    video = v;
    v.addEventListener("seeked", again);
    again();
    next();
  };
  const stop = () => {
    dead = true;
    cancel();
    seen.disconnect();
    size.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", back);
    poster.removeEventListener("load", again);
    video?.removeEventListener("seeked", again);
  };
  return { film, stop };
}
