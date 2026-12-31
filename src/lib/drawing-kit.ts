/* What the drawings on the front page share. Each drawing is a loop drawn live with the browser's own 2D canvas.
   A drawing gets the time in seconds and the pointer, and works on a sheet 900 units high and as wide as it needs. */

export type Pointer = { x: number; y: number; on: number }; // `on` glides from 0 to 1 as the pointer comes in
export type Sheet = { g: CanvasRenderingContext2D; w: number; px: number }; // px: one screen pixel, in units
export type Drawing = { still: number; make: (w: number, px: number) => (s: Sheet, t: number, p: Pointer, dt: number) => void };
export type P = [number, number];

export const H = 900;
export const INK = "#0B0A0B";
export const RED = "#E5301F";
export const DEEP = "#1F5C96";
export const BLUE = "#8FB8DE";
export const WHITE = "#fff";

export const clamp = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (x: number) => ((x = clamp(x)), x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2);
export const at = (t: number, from: number, time: number) => ease((t - from) / time);
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** The same "random" numbers every time. */
export const dice = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/* The mark's inner curve, as someone would draw it: seven points, each with the way its two handles pull.
   The other half is the same, turned around (102, 102). */
export const NODES: [P, P, P][] = [
  [[-8, 152], [42, -14], [38, -15]],
  [[61, 78], [-16, 28], [14, -24]],
  [[108, 44], [-19, 0], [5, 0]],
  [[122, 44], [-5, 0], [17, 0]],
  [[142, 68], [4, -14], [-6, 20]],
  [[125, 120], [5, -16], [-3, 10]],
  [[134, 126], [-7, 7], [21, -24]],
];

/** The curve with every point's handles pulled out by `k`, from 0 (straight lines) to 1 (finished). */
export const curve = (k: number[]) => {
  const n = [0, 1].flatMap((half) =>
    NODES.map(([p, i, o], j) => {
      const s = half ? -1 : 1;
      const q: P = half ? [204 - p[0], 204 - p[1]] : p;
      return { p: q, i: [q[0] + i[0] * k[j] * s, q[1] + i[1] * k[j] * s], o: [q[0] + o[0] * k[j] * s, q[1] + o[1] * k[j] * s] };
    }),
  );
  const d = new Path2D();
  d.moveTo(...n[0].p);
  n.forEach((a, j) => {
    const b = n[(j + 1) % n.length];
    d.bezierCurveTo(a.o[0], a.o[1], b.i[0], b.i[1], ...b.p);
  });
  d.closePath();
  return d;
};
export const DONE = NODES.map(() => 1);
let whole: Path2D | undefined;

/** The finished mark as a closed line of points. */
export const outline = (): P[] => {
  const all = [0, 1].flatMap((half) =>
    NODES.map(([p, i, o]) => {
      const s = half ? -1 : 1;
      const q: P = half ? [204 - p[0], 204 - p[1]] : p;
      return { p: q, i: [q[0] + i[0] * s, q[1] + i[1] * s], o: [q[0] + o[0] * s, q[1] + o[1] * s] };
    }),
  );
  return all.flatMap((a, j) => {
    const b = all[(j + 1) % all.length];
    return Array.from({ length: 12 }, (_, k): P => {
      const t = k / 12;
      const [e, f, g, h] = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3];
      return [e * a.p[0] + f * a.o[0] + g * b.i[0] + h * b.p[0], e * a.p[1] + f * a.o[1] + g * b.i[1] + h * b.p[1]];
    });
  });
};

/** How far a point is from a closed line, negative inside. */
export const distance = (line: P[], x: number, y: number) => {
  let near = 1e9;
  let inside = false;
  for (let j = 0; j < line.length; j++) {
    const [ax, ay] = line[j];
    const [bx, by] = line[(j + 1) % line.length];
    const [dx, dy] = [bx - ax, by - ay];
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    near = Math.min(near, (ax + dx * t - x) ** 2 + (ay + dy * t - y) ** 2);
    if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * dx) inside = !inside;
  }
  return Math.sqrt(near) * (inside ? -1 : 1);
};


/** The mark with its own outline repeated outwards. `flow` moves the lines, `s` is the size of one unit of the mark. */
export function ripple(g: CanvasRenderingContext2D, x: number, y: number, s: number, lines: number, flow: number, on: string, off: string, mark: string) {
  const gap = 13;
  const MARK = (whole ??= curve(DONE));
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.translate(-102, -102);
  g.lineJoin = "round";
  for (let i = lines; i >= 0; i--) {
    const r = (i + (flow % 1)) * gap;
    g.lineWidth = r * 2;
    g.strokeStyle = on;
    g.stroke(MARK);
    if (r > gap / 2) {
      g.lineWidth = (r - gap / 2) * 2;
      g.strokeStyle = off;
      g.stroke(MARK);
    }
  }
  g.fillStyle = mark;
  g.fill(MARK);
  g.restore();
}

/** The Nihilum pointer: a circle with one sharp corner. */
export function pointer(g: CanvasRenderingContext2D, x: number, y: number, s: number, fill: string, edge: string) {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(21, 0);
  g.arc(21, 21, 21, -Math.PI / 2, Math.PI);
  g.closePath();
  g.fillStyle = fill;
  g.strokeStyle = edge;
  g.lineWidth = 3.5;
  g.fill();
  g.stroke();
  g.restore();
}
