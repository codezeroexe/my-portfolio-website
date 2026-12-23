import { INK, threshold } from "./grain";

const TILT = 0.62; // of the stroke, from upright

/**
 * The site's sign: a zero with a stroke through it, the way null is written.
 * The stroke stands clear of the ring, and past it the ring thins out into
 * grain. `turn` is the stroke's own, in radians; `cell` is the size of the
 * grain in pixels, 0 for none.
 */
export function drawSign(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, turn = 0, cell = 0, ink = INK) {
  const n = Math.ceil(size), h = size / 2;
  const layer = document.createElement("canvas");
  layer.width = layer.height = n;
  const c = layer.getContext("2d")!;
  const a = TILT + turn, nx = Math.cos(a), ny = Math.sin(a);
  c.fillStyle = ink;
  if (!cell) c.fillRect(0, 0, n, n);
  else
    for (let j = 0; j * cell < n; j++)
      for (let i = 0; i * cell < n; i++) {
        const s = (((i + 0.5) * cell) / h - 1) * nx + (((j + 0.5) * cell) / h - 1) * ny;
        if (s < 0 || 1.25 - s * 1.3 > threshold(i, j)) c.fillRect(i * cell, j * cell, cell, cell);
      }
  c.translate(h, h);
  c.scale(h, h);
  // the ring, a little squarer than an ellipse
  const ring = new Path2D();
  for (const [w, t] of [[0.67, 0.86], [0.44, 0.63]])
    for (let i = 0; i <= 120; i++) {
      const u = (i / 120) * Math.PI * 2, p = 2 / 2.3, co = Math.cos(u), si = Math.sin(u);
      const px = Math.sign(co) * Math.abs(co) ** p * w, py = Math.sign(si) * Math.abs(si) ** p * t;
      if (i) ring.lineTo(px, py);
      else ring.moveTo(px, py);
    }
  c.globalCompositeOperation = "destination-in";
  c.fill(ring, "evenodd");
  c.rotate(a);
  c.globalCompositeOperation = "destination-out";
  c.fillRect(-0.195, -1.5, 0.39, 3);
  c.globalCompositeOperation = "source-over";
  c.fillStyle = ink;
  c.fillRect(-0.1, -0.99, 0.2, 1.98);
  ctx.drawImage(layer, x, y);
}
