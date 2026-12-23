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
