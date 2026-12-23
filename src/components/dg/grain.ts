/** The site's grain for small drawings in the page: square cells, set in order by how light a spot is. */

const M = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
export const threshold = (x: number, y: number) => (M[(y & 7) * 8 + (x & 7)] + 0.5) / 64;

export const INK = "#ededed";
export const RED = "#f5141d";

export type Grid = {
  cols: number;
  rows: number;
  clear: () => void;
  cell: (x: number, y: number, colour: string) => void;
};

/** a canvas at the screen's own sharpness, addressed in cells of about `size` css pixels; without a gap the cells touch */
export function grid(canvas: HTMLCanvasElement, size: number, gap = true): Grid | null {
  const g = canvas.getContext("2d");
  if (!g) return null;
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
  canvas.width = w;
  canvas.height = h;
  const c = Math.max(1, gap ? Math.round(size * dpr) : Math.floor(size * dpr + 0.01));
  const dot = gap && c > 2 ? c - Math.max(1, Math.round(c * 0.22)) : c;
  return {
    cols: Math.ceil(w / c),
    rows: Math.ceil(h / c),
    clear: () => g.clearRect(0, 0, w, h),
    cell(x, y, colour) {
      g.fillStyle = colour;
      g.fillRect(x * c, y * c, dot, dot);
    },
  };
}

/** calls `draw` on every frame until it answers false; asking again while it runs changes nothing */
export function ticker(draw: (dt: number) => boolean) {
  let raf = 0, last = 0;
  const tick = (t: number) => {
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 1 / 60;
    last = t;
    raf = draw(dt) ? requestAnimationFrame(tick) : 0;
  };
  return {
    start() {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
  };
}

export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The pool of red under the pointer: whole in the middle, grain at the rim. It
 * eases after the pointer, opens when it is aimed and closes when it is let go.
 * Everything that the pointer colours in place uses this one, in cells.
 */
export function pool() {
  const at = { x: 0, y: 0, r: 0 }, to = { x: 0, y: 0, r: 0 };
  let rim = 1;
  return {
    aim(x: number, y: number, r: number) {
      if (at.r < 0.5) [at.x, at.y] = [x, y];
      [to.x, to.y, to.r] = [x, y, r];
    },
    /** how far the grain runs in from the edge */
    soft: (v: number) => void (rim = v),
    close: () => void (to.r = 0),
    /** moves on; false once it is still */
    step(dt: number) {
      const k = 1 - Math.exp(-dt * 16), g = 1 - Math.exp(-dt * (to.r > at.r ? 9 : 7));
      at.x += (to.x - at.x) * k;
      at.y += (to.y - at.y) * k;
      at.r += (to.r - at.r) * g;
      if (to.r === 0 && at.r < 0.5) at.r = 0;
      return Math.abs(to.r - at.r) > 0.05 || (at.r > 0 && Math.hypot(to.x - at.x, to.y - at.y) > 0.05);
    },
    light: (x: number, y: number) => (at.r ? (at.r - Math.hypot(x + 0.5 - at.x, y + 0.5 - at.y)) / rim : 0),
  };
}
