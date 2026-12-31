/* The particle gradient: something solid that comes apart into fine grain. */


const smooth = (x: number) => ((x = Math.max(0, Math.min(1, x))), x * x * (3 - 2 * x));

/** A picture that is only opacity. `solid(x, y)` says how solid each point is, from 0 to 1; the grain decides the rest. */
export function grain(w: number, h: number, solid: (x: number, y: number) => number) {
  const c = document.createElement("canvas");
  [c.width, c.height] = [Math.max(1, Math.round(w)), Math.max(1, Math.round(h))];
  const g = c.getContext("2d")!;
  const all = g.createImageData(c.width, c.height);
  for (let i = 0; i < c.width * c.height; i++) {
    const k = Math.max(0, Math.min(1, solid(i % c.width, Math.floor(i / c.width))));
    // in between, some points are nearly whole and others nearly gone
    all.data[i * 4 + 3] = 255 * smooth(k + (Math.random() - 0.5) * 2.4 * k * (1 - k) * 2);
  }
  g.putImageData(all, 0, 0);
  return c;
}


