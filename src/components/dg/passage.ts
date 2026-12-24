import { threshold } from "./grain";

/**
 * How the screen closes and opens again on the way to each page. A shape says
 * when a spot is reached, from 0 to 1, once for closing and once for opening.
 * Each one is taken from what waits on that page.
 */
type Spot = {
  /** across and down, 0 to 1 */
  x: number;
  y: number;
  /** from the page's visual: how far, against the farthest corner, and which way, 0 to 1 round */
  r: number;
  a: number;
};
type Shape = { at: [number, number]; narrow: [number, number]; close: (s: Spot) => number; open: (s: Spot) => number };

const part = (v: number) => v - Math.floor(v);
const hash = (n: number) => part(Math.sin(n * 127.1) * 43758.5);

// the black hole: everything falls in along its arms, and the page comes back out of it
const arms = (s: Spot) => part(s.a * 3 + s.r * 1.6) * 0.3;
const hole: Shape = { at: [0.715, 0.45], narrow: [0.5, 0.36], close: (s) => (1 - s.r) * 0.7 + arms(s), open: (s) => s.r * 0.7 + arms(s) };

// four projects: four columns, one after the other
const column = (s: Spot) => Math.min(3, Math.floor(s.x * 4)) * 0.15 + (1 - s.y) * 0.55;
const work: Shape = { at: [0.5, 0.5], narrow: [0.5, 0.5], close: column, open: column };

// the web of skills: threads that run in from both sides
const thread = (s: Spot) => {
  const n = Math.floor(s.y * 22);
  return (n & 1 ? s.x : 1 - s.x) * 0.6 + hash(n + 1) * 0.4;
};
const skills: Shape = { at: [0.5, 0.5], narrow: [0.5, 0.5], close: thread, open: thread };

// the core: two halves meet, then part and show what is inside
const about: Shape = { at: [0.5, 0.5], narrow: [0.5, 0.5], close: (s) => 1 - Math.abs(s.y - 0.5) * 2, open: (s) => Math.abs(s.y - 0.5) * 2 };

// the pulsar: its two beams go half round
const beam = (s: Spot) => part(s.a * 2);
const contact: Shape = { at: [0.56, 0.47], narrow: [0.5, 0.22], close: beam, open: beam };

// a project: one cut along the stroke of the logo
const cut = (s: Spot) => (s.x + s.y) / 2;
const project: Shape = { at: [0.5, 0.5], narrow: [0.5, 0.5], close: cut, open: cut };

export const isProject = (path: string) => /^\/work\/./.test(path);
export const shapeFor = (path: string): Shape =>
  isProject(path) ? project : ({ "/work": work, "/skills": skills, "/about": about, "/contact": contact } as Record<string, Shape>)[path] ?? hole;

export type Phase = "close" | "open" | "pass";
const SOFT = 0.16, EDGE = 0.045; // the grain at the front, and the red that rides on it

/** a picture with one pixel to a cell; the page scales it up */
export function passage(canvas: HTMLCanvasElement, path: string) {
  const w = canvas.width, h = canvas.height, ctx = canvas.getContext("2d")!;
  const shape = shapeFor(path), [cx, cy] = w < h ? shape.narrow : shape.at;
  const far = Math.max(...[0, 1].flatMap((x) => [0, 1].map((y) => Math.hypot((x - cx) * w, (y - cy) * h))));
  const close = new Float32Array(w * h), open = new Float32Array(w * h);
  for (let y = 0, i = 0; y < h; y++)
    for (let x = 0; x < w; x++, i++) {
      const dx = x + 0.5 - cx * w, dy = y + 0.5 - cy * h;
      const s = { x: (x + 0.5) / w, y: (y + 0.5) / h, r: Math.hypot(dx, dy) / far, a: Math.atan2(dy, dx) / (2 * Math.PI) + 0.5 };
      close[i] = shape.close(s);
      open[i] = shape.open(s);
    }
  const img = ctx.createImageData(w, h), px = new Uint32Array(img.data.buffer);
  const BLACK = 0xff000000, RED = 0xff1d14f5; // little end first
  return (phase: Phase, p: number) => {
    const map = phase === "open" ? open : close, front = p * (1 + SOFT + EDGE);
    for (let y = 0, i = 0; y < h; y++)
      for (let x = 0; x < w; x++, i++) {
        const t = threshold(x, y), d = front - map[i]; // how long ago the front came by
        const there = d / SOFT > t, gone = (d - EDGE) / SOFT > t;
        px[i] = phase === "close" ? (gone ? BLACK : there ? RED : 0) : phase === "open" ? (gone ? 0 : there ? RED : BLACK) : there && !gone ? RED : 0;
      }
    ctx.putImageData(img, 0, 0);
  };
}
