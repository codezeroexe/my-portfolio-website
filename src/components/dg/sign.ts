import { INK, threshold } from "./grain";

const TILT = Math.PI / 4; // of the stroke, from upright

/**
 * The site's sign: a circle with a stroke through it, the way null is written.
 * The stroke stands clear of the ring, and past it the ring thins out into
 * grain. `turn` is the stroke's own, in radians; `cell` is the size of the
 * grain in pixels, 0 for none.
 */
export function drawSign(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, turn = 0, cell = 0, ink = INK, open = 1) {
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
        const f = open < 0 ? -s : s, dim = (1 - Math.abs(open)) * 0.55;
        if ((f < 0 ? 1.02 : 1.25 - f * 1.3) - dim > threshold(i, j)) c.fillRect(i * cell, j * cell, cell, cell);
      }
  c.translate(h, h);
  c.scale(h, h);
  // turned about the stroke, the ring narrows across it
  c.save();
  c.rotate(a);
  c.scale(Math.max(0.001, Math.abs(open)), 1);
  const ring = new Path2D();
  ring.arc(0, 0, 0.76, 0, Math.PI * 2);
  ring.moveTo(0.54, 0);
  ring.arc(0, 0, 0.54, 0, Math.PI * 2);
  c.globalCompositeOperation = "destination-in";
  c.fill(ring, "evenodd");
  c.restore();
  c.rotate(a);
  c.globalCompositeOperation = "destination-out";
  c.fillRect(-0.2, -1.5, 0.4, 3);
  c.globalCompositeOperation = "source-over";
  c.fillStyle = ink;
  c.fillRect(-0.105, -1, 0.21, 2);
  ctx.drawImage(layer, x, y);
}
