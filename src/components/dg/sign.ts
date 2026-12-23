import { INK, RED, threshold } from "./grain";

/** two arms winding into the hole; the unit is the radius of the whole sign */
function arms(turn: number) {
  const p = new Path2D(), N = 40;
  for (const a0 of [turn, turn + Math.PI]) {
    const at = (u: number, side: number) => {
      const r = 0.98 - 0.3 * u ** 0.8 + side * (0.015 + 0.125 * Math.sin(Math.PI * Math.min(1, u * 0.62)) ** 1.2);
      const a = a0 + 2.75 * u;
      return [Math.min(1, r) * Math.cos(a), Math.min(1, r) * Math.sin(a)] as const;
    };
    for (let i = 0; i <= N; i++) i ? p.lineTo(...at(i / N, 1)) : p.moveTo(...at(0, 1));
    for (let i = N; i >= 0; i--) p.lineTo(...at(i / N, -1));
    p.closePath();
  }
  return p;
}

/**
 * The site's sign: a black hole with a red rim and two arms of white dust. True
 * edges, grain inside. `cell` in pixels; 0 leaves the arms solid, for the smallest sizes.
 */
export function drawSign(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, turn: number, cell: number) {
  const n = Math.ceil(radius * 2), layer = document.createElement("canvas");
  layer.width = layer.height = n;
  const c = layer.getContext("2d")!;
  c.fillStyle = INK;
  if (!cell) c.fillRect(0, 0, n, n);
  else
    for (let j = 0; j * cell < n; j++)
      for (let i = 0; i * cell < n; i++) {
        const dx = ((i + 0.5) * cell) / radius - 1, dy = ((j + 0.5) * cell) / radius - 1;
        // how far along its arm this spot is: tails are thin, the end at the rim is whole
        const along = ((((Math.atan2(dy, dx) - turn) % Math.PI) + Math.PI) % Math.PI) / 2.75;
        const r = Math.hypot(dx, dy), u = along < 0.2 && r < 0.86 ? along + Math.PI / 2.75 : along;
        if (0.12 + 1.35 * u > threshold(i, j)) c.fillRect(i * cell, j * cell, cell, cell);
      }
  c.globalCompositeOperation = "destination-in";
  c.translate(radius, radius);
  c.scale(radius, radius);
  c.fill(arms(turn));
  ctx.drawImage(layer, x, y);
  ctx.beginPath();
  ctx.arc(x + radius, y + radius, radius * 0.44, 0, Math.PI * 2);
  ctx.lineWidth = radius * 0.15;
  ctx.strokeStyle = RED;
  ctx.stroke();
}
