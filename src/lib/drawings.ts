/* The three drawings on the front page. Each one is a loop drawn live with the browser's own 2D canvas.
   A drawing gets the time in seconds and the pointer, and works on a sheet 900 units high and as wide as it needs. */

export type Pointer = { x: number; y: number; on: number }; // `on` glides from 0 to 1 as the pointer comes in
export type Sheet = { g: CanvasRenderingContext2D; w: number; px: number }; // px: one screen pixel, in units
export type Drawing = { still: number; make: (w: number, px: number) => (s: Sheet, t: number, p: Pointer, dt: number) => void };
export type DrawingName = "restraint" | "precision" | "independence";

type P = [number, number];

const H = 900;
const INK = "#0B0A0B";
const RED = "#E5301F";
const DEEP = "#1F5C96";
const BLUE = "#8FB8DE";
const WHITE = "#fff";

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => ((x = clamp(x)), x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2);
const at = (t: number, from: number, time: number) => ease((t - from) / time);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** The same "random" numbers every time. */
const dice = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/* The mark's inner curve, as someone would draw it: seven points, each with the way its two handles pull.
   The other half is the same, turned around (102, 102). */
const NODES: [P, P, P][] = [
  [[-8, 152], [42, -14], [38, -15]],
  [[61, 78], [-16, 28], [14, -24]],
  [[108, 44], [-19, 0], [5, 0]],
  [[122, 44], [-5, 0], [17, 0]],
  [[142, 68], [4, -14], [-6, 20]],
  [[125, 120], [5, -16], [-3, 10]],
  [[134, 126], [-7, 7], [21, -24]],
];

/** The curve with every point's handles pulled out by `k`, from 0 (straight lines) to 1 (finished). */
const curve = (k: number[]) => {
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
const DONE = NODES.map(() => 1);

/* ---- Restraint: a page full of parts loses all of them but one ---- */

const restraint: Drawing = {
  still: 9,
  make(w, px) {
    const roll = dice(11);
    const least = Math.max(88, 44 * px);
    const cells: number[][] = [];
    const cut = (x: number, y: number, a: number, b: number) => {
      const wide = a > b * (0.8 + roll() * 0.9);
      const side = wide ? a : b;
      if (side < least * 2 || (a * b < least * least * 5 && roll() < 0.35)) return void cells.push([x, y, a, b]);
      const c = side * (0.32 + roll() * 0.36);
      if (wide) {
        cut(x, y, c, b);
        cut(x + c, y, a - c, b);
      } else {
        cut(x, y, a, c);
        cut(x, y + c, a, b - c);
      }
    };
    const edge = 24 * px;
    cut(edge, edge, w - edge * 2, H - edge * 2);
    const seat = cells.reduce((a, b) =>
      Math.hypot(a[0] + a[2] / 2 - w * 0.34, a[1] + a[3] / 2 - 560) < Math.hypot(b[0] + b[2] / 2 - w * 0.34, b[1] + b[3] / 2 - 560) ? a : b,
    );
    const parts = cells
      .filter((c) => c !== seat)
      .map((c) => ({ c, kind: Math.floor(roll() * 8), start: roll(), end: Math.sqrt(roll()), gone: 0 }));
    const mark = curve(DONE);
    const gap = Math.max(7, 5 * px);

    return ({ g }, t, p, dt) => {
      t %= 11;
      g.fillStyle = INK;
      g.fillRect(0, 0, w, H);
      g.strokeStyle = g.fillStyle = WHITE;
      g.lineWidth = 1.5 * px;
      for (const q of parts) {
        const [x, y, a, b] = [q.c[0] + gap, q.c[1] + gap, q.c[2] - gap * 2, q.c[3] - gap * 2];
        const near = p.on > 0.5 && Math.hypot(x + a / 2 - p.x, y + b / 2 - p.y) < 190 ? 1 : 0;
        q.gone += (near - q.gone) * (1 - Math.exp(-dt * (near ? 9 : 2.5)));
        const from = at(t, 2.8 + q.end * 3.2, 0.55);
        const to = at(t, q.start * 1.6, 0.6) * (1 - q.gone);
        if (to - from < 0.004) continue;
        g.save();
        g.beginPath();
        g.rect(x - px + (a + 2 * px) * from, y - px, (a + 2 * px) * (to - from), b + 2 * px);
        g.clip();
        g.beginPath();
        const r = Math.min(a, b) / 2;
        const [cx, cy] = [x + a / 2, y + b / 2];
        if (q.kind === 0) g.fillRect(x, y, a, b);
        else if (q.kind === 1) {
          g.rect(x, y, a, b);
          g.moveTo(x, y);
          g.lineTo(x + a, y + b);
          g.moveTo(x + a, y);
          g.lineTo(x, y + b);
        } else if (q.kind === 2) {
          const step = Math.max(18, 9 * px);
          for (let i = 0; i * step < b - step / 2; i++) g.fillRect(x, y + i * step, a * [1, 0.86, 0.94, 0.6][i % 4], step * 0.36);
        } else if (q.kind === 3) {
          g.rect(x, y, a, b);
          g.moveTo(cx + r * 0.7, cy);
          g.arc(cx, cy, r * 0.7, 0, 7);
          g.moveTo(x, cy);
          g.lineTo(x + a, cy);
          g.moveTo(cx, y);
          g.lineTo(cx, y + b);
        } else if (q.kind === 4) {
          const step = Math.max(14, 7 * px);
          for (let i = 0; i <= a / step; i++) {
            g.moveTo(x + i * step, y + b);
            g.lineTo(x + i * step, y + (i % 5 ? b * 0.62 : 0));
          }
        } else if (q.kind === 5) {
          const step = Math.max(16, 8 * px);
          g.rect(x, y, a, b);
          g.save();
          g.clip();
          for (let i = 0; i < a + b; i += step) {
            g.moveTo(x + i, y);
            g.lineTo(x + i - b, y + b);
          }
          g.stroke();
          g.restore();
        } else if (q.kind === 6) {
          g.moveTo(x, cy);
          g.lineTo(x + a, cy);
          g.fillRect(x + a * 0.62, cy - r * 0.5, Math.max(8, 5 * px), r);
        } else {
          g.rect(x, y, a, b);
          g.fillRect(x, y, a, Math.min(b * 0.28, 30));
        }
        g.stroke();
        g.restore();
      }
      // the one that stays: a part like the others until there is room for it
      const k = at(t, 5.6, 2.2) * (1 - at(t, 9.9, 1.1));
      const small = Math.min((seat[2] - gap * 2) / 222, (seat[3] - gap * 2) / 124);
      const big = Math.min((w * 0.62) / 222, 480 / 124);
      const s = Math.exp(mix(Math.log(small), Math.log(big), k));
      g.save();
      g.translate(mix(seat[0] + seat[2] / 2, w / 2, k), mix(seat[1] + seat[3] / 2, H / 2, k));
      g.scale(s, s);
      g.translate(-102, -102);
      g.fillStyle = RED;
      g.fill(mark);
      g.restore();
    };
  },
};

/* ---- Precision: circles are laid down first, then the handles are pulled until the shape lies on them ---- */

const RINGS = [
  [110.5, 92.2, 48.9],
  [128.1, 59.9, 14.9],
  [293.5, 207.7, 177.4],
  [-69.7, 29.2, 138.4],
];
const PULLS = [2, 3, 4, 5, 6, 1, 0];
const [RING, PULL] = [0.6, 0.85]; // seconds for each
const PULLING = 0.4 + RINGS.length * RING + 0.3;

const precision: Drawing = {
  still: 9.4,
  make(w) {
    const s = Math.min((w * 0.74) / 222, 560 / 124);
    const X = (x: number) => w / 2 + (x - 102) * s;
    const Y = (y: number) => H / 2 + (y - 102) * s;
    const done = PULLING + PULLS.length * PULL;
    const end = done + 3.6;

    return ({ g, px }, t, p) => {
      t %= end + 1.2;
      const back = at(t, end - 0.2, 1.1);
      const k = NODES.map((_, j) => at(t, PULLING + PULLS.indexOf(j) * PULL + 0.25, PULL - 0.25) * (1 - back));
      const tools = 1 - at(t, done + 0.2, 0.7);
      g.fillStyle = DEEP;
      g.fillRect(0, 0, w, H);

      g.save();
      g.translate(X(0), Y(0));
      g.scale(s, s);
      g.fillStyle = WHITE;
      g.fill(curve(k));
      g.restore();

      g.strokeStyle = g.fillStyle = BLUE;
      g.lineWidth = 1.5 * px;
      g.font = `500 ${14 * px}px Geist, sans-serif`;
      let hand: P = [X(-8), Y(152)];

      // the two lines the shape sits between
      const l = at(t, 0, 0.7) * (1 - back);
      g.beginPath();
      for (const y of [44, 160]) {
        g.moveTo(w / 2 - (w / 2) * l, Y(y));
        g.lineTo(w / 2 + (w / 2) * l, Y(y));
      }
      g.stroke();

      RINGS.forEach(([cx, cy, r], j) => {
        const q = at(t, 0.4 + j * RING, RING) * (1 - back);
        if (q <= 0) return;
        const a0 = [-2.4, -0.8, 3.6, 0.7][j];
        const a1 = a0 + Math.PI * 2 * q;
        g.beginPath();
        g.arc(X(cx), Y(cy), r * s, a0, a1);
        g.stroke();
        if (t < PULLING) hand = [X(cx) + Math.cos(a1) * r * s, Y(cy) + Math.sin(a1) * r * s];
        if (px > 2.5) return; // too small for the numbers
        g.globalAlpha = q * tools;
        const [lx, ly] = [X(cx) + Math.cos(a0) * r * s + 10 * px, Y(cy) + Math.sin(a0) * r * s - 10 * px];
        g.fillText(`R ${r.toFixed(1)}`, Math.max(12 * px, Math.min(w - 70 * px, lx)), Math.max(24 * px, Math.min(H - 12 * px, ly)));
        g.globalAlpha = 1;
      });

      // points and handles
      if (tools > 0 && t > PULLING - 0.3) {
        g.globalAlpha = tools * clamp((t - PULLING + 0.3) / 0.3);
        const box = 4 * px;
        for (const m of [1, -1])
          NODES.forEach(([q, i, o], j) => {
            const [x, y] = m > 0 ? q : [204 - q[0], 204 - q[1]];
            g.beginPath();
            for (const v of [i, o]) {
              g.moveTo(X(x), Y(y));
              g.lineTo(X(x + v[0] * k[j] * m), Y(y + v[1] * k[j] * m));
            }
            g.stroke();
            if (k[j] > 0)
              for (const v of [i, o]) {
                g.beginPath();
                g.arc(X(x + v[0] * k[j] * m), Y(y + v[1] * k[j] * m), 3.5 * px, 0, 7);
                g.fill();
              }
            g.fillStyle = DEEP;
            g.fillRect(X(x) - box, Y(y) - box, box * 2, box * 2);
            g.strokeRect(X(x) - box, Y(y) - box, box * 2, box * 2);
            g.fillStyle = BLUE;
          });
        g.globalAlpha = 1;
      }

      // the hand: from one handle to the next, then away
      const tip = (n: number, q: number): P => [X(NODES[n][0][0] + NODES[n][2][0] * q), Y(NODES[n][0][1] + NODES[n][2][1] * q)];
      const n = Math.floor((t - PULLING) / PULL);
      if (n >= 0) {
        const j = Math.min(n, PULLS.length - 1);
        const [rx, ry, rr] = RINGS[RINGS.length - 1];
        const from: P = j ? tip(PULLS[j - 1], 1) : [X(rx) + Math.cos(0.7) * rr * s, Y(ry) + Math.sin(0.7) * rr * s];
        const go = at(t, PULLING + j * PULL, 0.25);
        const to = tip(PULLS[j], k[PULLS[j]]);
        hand = n > j ? tip(PULLS[j], 1) : [mix(from[0], to[0], go), mix(from[1], to[1], go)];
      }
      if (tools > 0 && t > 0.4) {
        g.save();
        g.globalAlpha = tools * clamp((t - 0.4) / 0.2);
        g.translate(...hand);
        g.scale(px * 0.62, px * 0.62);
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(21, 0);
        g.arc(21, 21, 21, -Math.PI / 2, Math.PI);
        g.closePath();
        g.fillStyle = INK;
        g.strokeStyle = WHITE;
        g.lineWidth = 3.5;
        g.fill();
        g.stroke();
        g.restore();
      }

      // the visitor's pointer measures
      if (p.on > 0.01) {
        g.globalAlpha = p.on;
        g.strokeStyle = g.fillStyle = BLUE;
        g.lineWidth = px;
        g.beginPath();
        g.moveTo(0, p.y);
        g.lineTo(w, p.y);
        g.moveTo(p.x, 0);
        g.lineTo(p.x, H);
        g.stroke();
        g.fillStyle = WHITE;
        const words = `${((p.x - X(0)) / s).toFixed(1)}  ${((p.y - Y(0)) / s).toFixed(1)}`;
        const [a, b] = [g.measureText(words).width + 16 * px, 26 * px];
        const [x, y] = [p.x + a > w ? p.x - a : p.x, p.y < b ? p.y : p.y - b];
        g.fillRect(x, y, a, b);
        g.fillStyle = INK;
        g.fillText(words, x + 8 * px, y + 18 * px);
        g.globalAlpha = 1;
      }
    };
  },
};

/* ---- Independence: one line, never lifted, goes from the idea to the finished thing ---- */

const strip = () => {
  const out: P[] = [[0, 450]];
  const line = (...to: P[]) => {
    for (const [x, y] of to) {
      const [a, b] = out[out.length - 1];
      const n = Math.ceil(Math.hypot(x - a, y - b) / 12);
      for (let i = 1; i <= n; i++) out.push([mix(a, x, i / n), mix(b, y, i / n)]);
    }
  };
  const path = (n: number, f: (u: number) => P) => {
    for (let i = 1; i <= n; i++) out.push(f(i / n));
  };
  let x = 0;
  // the idea: a tangle that pulls itself straight
  line([(x += 260), 450]);
  let o = x;
  path(420, (u) => {
    const a = u * Math.PI * 2 * 5;
    const r = 250 * Math.sin(Math.PI * u) ** 0.8 * (0.72 + 0.28 * Math.sin(u * 23));
    return [o + u * 620 + r * Math.sin(a), 450 + r * Math.cos(a) * 0.95 - r * (1 - Math.min(1, u * 9))];
  });
  line([(x = o + 620 + 260), 450]);
  // the design: one drawn curve
  o = x;
  path(120, (u) => [o + u * 560, 450 - 230 * Math.sin(u * Math.PI * 2) * Math.sin(Math.PI * u)]);
  line([(x = o + 560 + 240), 450]);
  // the page: a window with its bar
  o = x;
  line([o, 180], [o + 820, 180], [o + 820, 270], [o, 270], [o, 720], [o + 820, 720], [o + 820, 450], [(x = o + 820 + 280), 450]);
  // the code: rows with their indents
  o = x;
  line([o, 190], [o + 420, 190], [o + 420, 255], [o + 80, 255], [o + 80, 320], [o + 560, 320], [o + 560, 385], [o + 160, 385], [o + 160, 450]);
  line([o + 460, 450], [o + 460, 515], [o + 160, 515], [o + 160, 580], [o + 620, 580], [o + 620, 645], [o + 80, 645], [o + 80, 710], [o + 740, 710], [o + 740, 450]);
  line([(x = o + 740 + 240), 450]);
  // the phone
  o = x;
  line([o, 130], [o + 340, 130], [o + 340, 770], [o, 770], [o, 690], [o + 340, 690], [o + 340, 450], [(x = o + 340 + 160), 450]);
  // and it is signed
  o = x;
  const s = 3.5;
  const seg = (j: number, half: number) => {
    const spot = (n: number): [P, P, P] => {
      const [p, i, q] = NODES[n % 7];
      const turned = (half + Math.floor(n / 7)) % 2 ? -1 : 1;
      const c: P = turned < 0 ? [204 - p[0], 204 - p[1]] : p;
      return [c, [c[0] + i[0] * turned, c[1] + i[1] * turned], [c[0] + q[0] * turned, c[1] + q[1] * turned]];
    };
    const [a, , b] = spot(j);
    const [d, c] = spot(j + 1);
    path(24, (u) => {
      const f = (i: 0 | 1) => (1 - u) ** 3 * a[i] + 3 * u * (1 - u) ** 2 * b[i] + 3 * u * u * (1 - u) * c[i] + u ** 3 * d[i];
      return [o + (f(0) + 8) * s, 450 + (f(1) - 102) * s];
    });
  };
  const sway = (from: P, to: P) => path(40, (u) => [mix(from[0], to[0], u), mix(from[1], to[1], (1 - Math.cos(Math.PI * u)) / 2)]);
  sway([o, 450], [(o += 240), 450 + 50 * s]);
  for (const half of [0, 1, 0]) for (let j = 0; j < 7; j++) seg(j, half);
  x = o + 220 * s;
  sway([x, 450 - 50 * s], [(x += 240), 450]);
  line([(x += 200), 450]);
  return { points: out, width: x };
};

const independence: Drawing = {
  still: 9,
  make(w, px) {
    const { points, width } = strip();
    const long = [0];
    for (let i = 1; i < points.length; i++) long.push(long[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
    const total = long[long.length - 1];
    const find = (d: number) => {
      let [a, b] = [0, long.length - 1];
      while (b - a > 1) {
        const m = (a + b) >> 1;
        if (long[m] <= d) a = m;
        else b = m;
      }
      return a;
    };
    const spot = (d: number): P => {
      const lap = Math.floor(d / total);
      d -= lap * total;
      const i = find(d);
      const k = (d - long[i]) / (long[i + 1] - long[i] || 1);
      return [mix(points[i][0], points[i + 1][0], k) + lap * width, mix(points[i][1], points[i + 1][1], k)];
    };
    // the sheet moves at an even pace: the line's own way forward, averaged over a long stretch
    const STEPS = 400;
    const pace = Array.from({ length: STEPS }, (_, i) => {
      let sum = 0;
      for (let j = -40; j <= 40; j++) sum += spot((i / STEPS) * total + (j / 40) * 1900)[0];
      return sum / 81 - (i / STEPS) * width;
    });
    const view = (d: number) => {
      const f = (((d / total) % 1) + 1) % 1 * STEPS;
      const i = Math.floor(f);
      return (d / total) * width + mix(pace[i], pace[(i + 1) % STEPS], f - i);
    };

    return ({ g }, t, p) => {
      const d = t * 1250 + total * 2;
      const left = view(d) - w * (w > 1700 ? 0.72 : 0.6);
      const bend = (x: number, y: number): P => {
        if (p.on < 0.01) return [x, y];
        const [a, b] = [x - p.x, y - p.y];
        const push = 70 * p.on * Math.exp(-(a * a + b * b) / 26000);
        const n = Math.hypot(a, b) || 1;
        return [x + (a / n) * push, y + (b / n) * push];
      };
      g.fillStyle = RED;
      g.fillRect(0, 0, w, H);
      g.strokeStyle = WHITE;
      g.lineWidth = Math.max(9, 3.5 * px);
      g.lineJoin = "miter";
      g.beginPath();
      const lap = Math.floor(d / total);
      const last = find(d - lap * total);
      let open = false;
      for (let l = lap - Math.ceil((w + 900) / width); l <= lap; l++) {
        const [a, b] = [l * width - left, l === lap ? last : points.length - 1];
        if (a > w || a + width < -900) continue;
        for (let i = 0; i <= b; i++) {
          const x = points[i][0] + a;
          if (x < -60 || x > w + 60) {
            open = false;
            continue;
          }
          const q = bend(x, points[i][1]);
          if (open) g.lineTo(...q);
          else g.moveTo(...q);
          open = true;
        }
      }
      const h = spot(d);
      const head = bend(h[0] - left, h[1]);
      g.lineTo(...head);
      g.stroke();
      const r = Math.max(15, 6 * px);
      g.fillStyle = INK;
      g.fillRect(head[0] - r, head[1] - r, r * 2, r * 2);
    };
  },
};

export const DRAWINGS: Record<DrawingName, Drawing> = { restraint, precision, independence };
