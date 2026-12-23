const FAR = 1e10;

/** one line of the exact distance transform (Felzenszwalb and Huttenlocher) */
function line(f, at, stride, n, v, z, tmp) {
  let k = 0;
  v[0] = 0;
  z[0] = -FAR;
  z[1] = FAR;
  for (let q = 0; q < n; q++) tmp[q] = f[at + q * stride];
  for (let q = 1; q < n; q++) {
    let s;
    do {
      const r = v[k];
      s = (tmp[q] + q * q - tmp[r] - r * r) / (2 * (q - r));
    } while (s <= z[k] && --k >= 0);
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = FAR;
  }
  for (let q = 0, i = 0; q < n; q++) {
    while (z[i + 1] < q) i++;
    f[at + q * stride] = (q - v[i]) ** 2 + tmp[v[i]];
  }
}
function transform(f, w, h) {
  const n = Math.max(w, h), v = new Int32Array(n), z = new Float64Array(n + 1), tmp = new Float64Array(n);
  for (let x = 0; x < w; x++) line(f, x, w, h, v, z, tmp);
  for (let y = 0; y < h; y++) line(f, y * w, 1, w, v, z, tmp);
}

/** how far each point is from the edge of a shape, in pixels: positive inside, negative outside */
function edge(inside, w, h) {
  const out = new Float64Array(w * h), ins = new Float64Array(w * h);
  for (let i = 0; i < out.length; i++) (inside(i) ? ins : out)[i] = FAR;
  transform(out, w, h);
  transform(ins, w, h);
  return ins.map((v, i) => Math.sqrt(v) - Math.sqrt(out[i]));
}

function soften(f, w, h, r) {
  const tmp = new Float64Array(Math.max(w, h));
  const run = (at, stride, n) => {
    for (let i = 0; i < n; i++) tmp[i] = f[at + i * stride];
    const get = (i) => tmp[Math.min(n - 1, Math.max(0, i))];
    let sum = 0;
    for (let i = -r; i <= r; i++) sum += get(i);
    for (let i = 0; i < n; i++) {
      f[at + i * stride] = sum / (2 * r + 1);
      sum += get(i + r + 1) - get(i - r);
    }
  };
  for (let y = 0; y < h; y++) run(y * w, 1, w);
  for (let x = 0; x < w; x++) run(x, w, h);
}

/**
 * The signed distance to what is drawn, with its corners rounded to `round`
 * pixels the way surface tension would, as shares of the width.
 */
export function signedDistance(g, w, h, round) {
  const px = g.getImageData(0, 0, w, h).data;
  // shrink the shape and grow it back: that rounds the corners that stick out
  const thin = edge((i) => px[i * 4 + 3] > 127, w, h);
  const d = edge((i) => thin[i] > round, w, h);
  soften(d, w, h, 4);
  soften(d, w, h, 3);
  return Float32Array.from(d, (v) => (v + round) / w);
}
