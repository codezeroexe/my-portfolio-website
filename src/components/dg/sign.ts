import { threshold } from "./grain";

const INK = [237, 237, 237], RED = [245, 20, 29];
const N = 512; // the letter is traced once at this size

let letter: Uint8ClampedArray | null = null;
/** the H of the name in Geist Serif, a little heavier so that it holds when small; ask again once the font is there */
function trace() {
  const c = document.createElement("canvas");
  c.width = c.height = N;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.font = `${N * 0.5}px "Geist Serif", Georgia, serif`;
  g.textAlign = "center";
  g.lineWidth = N * 0.034;
  g.fillText("H", N / 2, N / 2 + N * 0.1775);
  g.strokeText("H", N / 2, N / 2 + N * 0.1775);
  const d = g.getImageData(0, 0, N, N).data;
  letter = new Uint8ClampedArray(N * N);
  for (let i = 0; i < letter.length; i++) letter[i] = d[i * 4 + 3];
}
export const signFont = () => document.fonts.load('40px "Geist Serif"', "H").then(() => void (letter = null));

/**
 * The site's sign: the first letter of the name wound into a black hole with a
 * red rim. `wind` is 1 as it is meant to be seen and 0 with the letter upright;
 * `cell` is the size of its grain in pixels, 0 for none.
 */
export function drawSign(ctx: CanvasRenderingContext2D, x0: number, y0: number, size: number, wind: number, cell: number, fine = 3) {
  if (!letter) trace();
  const n = Math.round(size), im = ctx.createImageData(n, n), all = fine * fine;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const t = cell ? threshold(Math.floor(x / cell), Math.floor(y / cell)) : 0;
      let ink = 0, red = 0;
      for (let k = 0; k < all; k++) {
        const u = ((x + ((k % fine) + 0.5) / fine) / n) * 2 - 1, v = ((y + (Math.floor(k / fine) + 0.5) / fine) / n) * 2 - 1;
        const r = Math.hypot(u, v);
        if (r < 0.2) continue;
        if (r < 0.335) {
          red++;
          continue;
        }
        const pull = Math.exp(-(r - 0.335) * 3.7), a = Math.atan2(v, u) - 3.2 * wind * pull, far = r * (1 + 0.25 * pull * wind);
        // the letter fills half of its own square, so what the turn brings in from outside is still there
        const i = Math.round((far * Math.cos(a) * 0.27 + 0.5) * N), j = Math.round((far * Math.sin(a) * 0.27 + 0.5) * N);
        if (letter![j * N + i] > 127 && 0.2 + (r - 0.31) * 4.2 > t) ink++;
      }
      const o = (y * n + x) * 4, sum = ink + red;
      if (!sum) continue;
      for (let c = 0; c < 3; c++) im.data[o + c] = (INK[c] * ink + RED[c] * red) / sum;
      im.data[o + 3] = (255 * sum) / all;
    }
  ctx.putImageData(im, Math.round(x0), Math.round(y0));
}
