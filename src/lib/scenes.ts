/* The four scenes beside the contact form. Each shows what is being asked for, being made:
     website  a page whose picture is pulled wider and narrower while the rest makes room
     app      a phone in conversation, with its parts around it
     ai       a mess of papers goes into the logo and comes out sorted
     other    an outline that cannot decide what it is
   The more urgent it is, the more hands work on it. A sheet is 900 units high and as wide as it needs. */

import { at, BLUE, clamp, curve, DEEP, dice, DONE, ease, H, INK, mix, outline, type P, pointer, type Pointer, RED, WHITE } from "./drawing-kit";

export type Kind = "website" | "app" | "ai" | "other";
/** What the form holds. `hands` glides from 1 to 5, `beat` jumps to 1 with every letter and fades. */
export type Form = { hands: number; beat: number; urgent: number };
type G = CanvasRenderingContext2D;
type Scene = (w: number) => (g: G, t: number, p: Pointer, dt: number, f: Form) => void;

const face = (size: number) => `400 ${size}px Nihilum, sans-serif`;
const box = (g: G, colour: string, x: number, y: number, w: number, h: number) => ((g.fillStyle = colour), g.fillRect(x, y, w, h));

export function logo(g: G, x: number, y: number, s: number, colour: string) {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.translate(-102, -102);
  g.fillStyle = colour;
  g.fill(curve(DONE));
  g.restore();
}

/** Hands on their way between seven places. */
function hands(g: G, t: number, f: Form, spots: P[], fill: string, edge: string, first?: P) {
  for (let i = 0; i < 5; i++) {
    const here = clamp(f.hands - i);
    if (!here) continue;
    let [x, y] = first ?? [0, 0];
    if (i || !first) {
      const c = 5 + t * 0.45 - i * 0.13; // together, but never to the same place
      const n = Math.floor(c);
      const k = ease((c % 1) * 1.7);
      const a = spots[(n * 2 + i * 3) % 7];
      const b = spots[((n + 1) * 2 + i * 3) % 7];
      [x, y] = [mix(a[0], b[0], k), mix(a[1], b[1], k)];
    }
    pointer(g, x, y, 1.35 * here, fill, edge);
  }
}

/* ---- Website ---- */

const website: Scene = (w) => {
  let grab = 0;
  return (g, t, p, dt, f) => {
    const a = Math.min(860, w - 50);
    const b = 770;
    const [x, y] = [w / 2 - a / 2, (H - b) / 2];
    const bar = 58;
    const own = clamp((p.x - x - a * 0.4) / (a * 0.42));
    const auto = 0.5 + 0.5 * Math.sin(t * 0.8) * (0.7 + 0.3 * Math.sin(t * 0.37));
    grab += (mix(auto, own, p.on) - grab) * (1 - Math.exp(-dt * 9));

    box(g, DEEP, x + 18, y + 18, a, b);
    box(g, WHITE, x, y, a, b);
    box(g, INK, x, y, a, bar);
    for (let i = 0; i < 3; i++) box(g, i ? WHITE : BLUE, x + 22 + i * 24, y + 22, 14, 14);
    box(g, WHITE, x + 112, y + 13, a - 134, bar - 26);
    box(g, INK, x + 128, y + 25, 150 + Math.sin(t * 0.5) * 20, 8);

    // the picture is pulled wider and narrower, and the headline moves out of its way
    const m = 34;
    const [top, tall] = [y + bar + m, 430];
    const px = x + mix(a * 0.4, a * 0.72, grab);
    const pw = x + a - m - px;
    g.save();
    g.beginPath();
    g.rect(px, top, pw, tall);
    g.clip();
    box(g, DEEP, px, top, pw, tall);
    logo(g, px + pw / 2, top + tall / 2, mix(2.1, 1.1, grab), WHITE);
    g.restore();
    g.strokeStyle = INK;
    g.lineWidth = 3;
    g.strokeRect(px, top, pw, tall);
    for (const [cx, cy] of [[px, top], [px + pw, top], [px, top + tall], [px + pw, top + tall]]) {
      box(g, INK, cx - 8, cy - 8, 16, 16);
      box(g, WHITE, cx - 5, cy - 5, 10, 10);
    }

    // the headline: words of these widths, set again whenever the room changes
    const wide = px - x - m * 2;
    let [hx, row] = [0, 0];
    for (const n of [92, 150, 60, 128, 104, 176, 74, 120, 96]) {
      const long = Math.min(n, wide);
      if (hx && hx + long > wide) [hx, row] = [0, row + 1];
      if (row > 5) break;
      box(g, INK, x + m + hx, top + row * 64, long, 42);
      hx += long + 18;
    }

    // three columns below, which breathe with the picture
    const under = top + tall + 34;
    const col = [mix(0.28, 0.44, grab), mix(0.44, 0.28, grab), 0.28].map((v) => v * (a - m * 2 - 40));
    let cx = x + m;
    col.forEach((c, i) => {
      if (i === 2) {
        box(g, INK, cx, under, c, 58);
        box(g, WHITE, cx + 22, under + 25, c * 0.4, 8);
        g.strokeStyle = WHITE;
        g.lineWidth = 4;
        g.beginPath();
        const r = cx + c - 36 + Math.sin(t * 3) * 5;
        g.moveTo(r - 8, under + 19);
        g.lineTo(r + 2, under + 29);
        g.lineTo(r - 8, under + 39);
        g.stroke();
      } else for (let n = 0; n < 7; n++) box(g, INK, cx, under + n * 25, c * [1, 0.92, 0.97, 0.84, 0.94, 0.88, 0.5][n] * (i && n === 6 ? 0.6 : 1), 9);
      cx += c + 20;
    });
    hands(g, t, f, [[x + 150, y + 34], [x + m + 40, top + 60], [x + a - 120, under + 34], [x + m + 60, under + 60], [x + 40, y + b - 40], [x + a * 0.5, under + 90], [x + a - 60, top + 40]], INK, WHITE, [px, top + tall]);
  };
};

/* ---- App ---- */

// what is said on the phone: whose turn, and how long the lines are
const TALK: [boolean, number[]][] = [[true, [190, 150]], [false, [120]], [true, [210, 180, 96]], [false, [170, 70]], [true, [84]], [false, [200, 150]], [true, [160, 204]], [false, [96]]];

const app: Scene = (w) => {
  let level = 0.3;
  return (g, t, p, dt, f) => {
    const [a, b] = [350, 700];
    const [x, y] = [w / 2 - a / 2, (H - b) / 2];
    level += (f.urgent - level) * (1 - Math.exp(-dt * 6));
    const sway = (d: number): P => [(p.x - w / 2) * d * p.on + Math.sin(t * 0.7 + d * 90) * 9, (p.y - H / 2) * d * p.on + Math.cos(t * 0.6 + d * 70) * 12];

    // every letter sends a frame outwards
    g.lineWidth = 3;
    g.strokeStyle = RED;
    for (let i = 0; i < 6; i++) {
      const r = 22 + i * 30 + ((t * 16) % 30);
      g.globalAlpha = clamp(0.14 + f.beat * 1.2 - i * 0.12) * (1 - r / 210);
      g.strokeRect(x - r, y - r, a + r * 2, b + r * 2);
    }
    g.globalAlpha = 1;

    // parts of the app, lying around the phone
    const gapX = Math.min(250, (w - a) / 4 + a / 2 + 14);
    const tile = (cx: number, cy: number, s: number, d: number, colour: string, draw: (s: number) => void) => {
      const [dx, dy] = sway(d);
      g.save();
      g.translate(w / 2 + cx + dx, H / 2 + cy + dy);
      box(g, colour, -s / 2, -s / 2, s, s);
      draw(s);
      g.restore();
    };
    const near = Math.min(1, (w - a) / 460);
    const big = 176 * near;
    tile(-gapX - 26, -210, big, 0.03, WHITE, (s) => {
      // how urgent it is
      for (let i = 0; i <= 28; i++) {
        const v = Math.PI * (0.75 + (1.5 * i) / 28);
        const hot = i / 28 <= level + 0.01;
        g.strokeStyle = hot ? RED : INK;
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(Math.cos(v) * s * (hot ? 0.24 : 0.3), Math.sin(v) * s * (hot ? 0.24 : 0.3));
        g.lineTo(Math.cos(v) * s * 0.39, Math.sin(v) * s * 0.39);
        g.stroke();
      }
      const v = Math.PI * (0.75 + 1.5 * level) + Math.sin(t * 40) * 0.05 * level ** 4;
      g.strokeStyle = INK;
      g.lineWidth = 7;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(Math.cos(v) * s * 0.2, Math.sin(v) * s * 0.2);
      g.stroke();
    });
    tile(gapX + 34, -110, big * 0.86, 0.05, RED, (s) => logo(g, 0, 0, s / 250, WHITE));
    tile(-gapX - 44, 60, big * 0.7, 0.06, RED, (s) => {
      // a switch that cannot leave it
      const k = at(t % 4, 0.4, 0.35) - at(t % 4, 2.4, 0.35);
      box(g, WHITE, -s * 0.34, -s * 0.18, s * 0.68, s * 0.36);
      box(g, k > 0.5 ? RED : INK, -s * 0.28 + k * s * 0.32, -s * 0.12, s * 0.24, s * 0.24);
    });
    tile(gapX + 20, 130, big, 0.035, WHITE, (s) => {
      for (let i = 0; i < 6; i++) {
        const h = s * (0.36 + 0.26 * Math.sin(t * 0.9 + i * 1.3) * Math.cos(t * 0.5 + i));
        box(g, i === 5 ? RED : INK, -s * 0.38 + i * s * 0.132, s * 0.36 - h, s * 0.1, h);
      }
    });
    tile(-gapX - 10, 265, big * 0.8, 0.045, INK, (s) => {
      g.strokeStyle = WHITE;
      g.lineWidth = 5;
      g.strokeRect(-s / 2, -s / 2, s, s);
      for (let i = 0; i < 4; i++) box(g, WHITE, -s * 0.32, -s * 0.28 + i * s * 0.17, s * [0.64, 0.5, 0.58, 0.3][i], 7);
    });

    // the phone
    box(g, WHITE, x, y, a, b);
    g.save();
    g.beginPath();
    g.rect(x, y, a, b);
    g.clip();
    box(g, INK, x, y, a, 86);
    box(g, RED, x + 20, y + 18, 50, 50);
    logo(g, x + 45, y + 43, 0.2, WHITE);
    g.fillStyle = WHITE;
    g.textAlign = "left";
    g.textBaseline = "middle";
    g.font = face(23);
    g.fillText("Nihilum", x + 86, y + 45);
    // the conversation moves up by one message at a time
    g.save();
    g.beginPath();
    g.rect(x, y + 86, a, b - 86);
    g.clip();
    const tall = (i: number) => TALK[((i % TALK.length) + TALK.length) % TALK.length][1].length * 28 + 32;
    const turnTime = 2.1;
    const n = Math.floor(t / turnTime);
    const c = t - n * turnTime;
    const come = at(c, 0, 0.5);
    let foot = y + b - 26 + (1 - come) * (tall(n) + 16);
    const thinks = !TALK[n % TALK.length][0] && c < 0.95;
    for (let i = n; foot > y + 60 && i > n - 9; i--) {
      const [mine, lines] = TALK[((i % TALK.length) + TALK.length) % TALK.length];
      const h = tall(i);
      const waits = i === n && thinks;
      const wide = waits ? 100 : Math.max(...lines) + 40;
      const mx = mine ? x + a - 20 - wide : x + 20;
      box(g, mine ? RED : INK, mx, foot - h, wide, h);
      if (waits) for (let j = 0; j < 3; j++) box(g, WHITE, mx + 22 + j * 22, foot - h / 2 - 6 - Math.max(0, Math.sin(t * 9 - j * 0.9)) * 9, 12, 12);
      else lines.forEach((l, j) => box(g, WHITE, mx + 20, foot - h + 24 + j * 28, l, 10));
      foot -= h + 16;
    }
    g.restore();
    g.restore();
    g.strokeStyle = WHITE;
    g.lineWidth = 6;
    g.strokeRect(x, y, a, b);
    hands(g, t, f, [[x + 90, y + b - 60], [x + a - 60, y + 330], [w / 2 - gapX - 30, H / 2 - 190], [w / 2 + gapX + 40, H / 2 - 90], [w / 2 - gapX - 40, H / 2 + 80], [w / 2 + gapX + 20, H / 2 + 170], [x + 60, y + 60]], INK, WHITE);
  };
};

/* ---- AI ---- */

/** The papers: letters, pictures, charts, lists and recordings. */
function paper(g: G, kind: number, fill: string, line: string) {
  box(g, fill, -36, -46, 72, 92);
  g.fillStyle = g.strokeStyle = line;
  g.lineWidth = 5;
  if (kind === 0) for (let i = 0; i < 5; i++) g.fillRect(-24, -32 + i * 15, [48, 40, 48, 34, 20][i], 6);
  else if (kind === 1) {
    g.fillRect(-26, -34, 52, 44);
    logo(g, 0, -12, 0.21, fill);
    g.fillRect(-26, 22, 34, 6);
  } else if (kind === 2) for (let i = 0; i < 4; i++) g.fillRect(-26 + i * 14, 32 - [22, 40, 30, 60][i], 10, [22, 40, 30, 60][i]);
  else if (kind === 3)
    for (let i = 0; i < 3; i++) {
      g.fillRect(-26, -30 + i * 23, 13, 13);
      g.fillRect(-6, -27 + i * 23, [32, 24, 30][i], 6);
    }
  else for (let i = 0; i < 7; i++) g.fillRect(-27 + i * 8, -[8, 20, 32, 14, 26, 18, 6][i], 5, [8, 20, 32, 14, 26, 18, 6][i] * 2);
}

const ai: Scene = (w) => {
  const roll = dice(8);
  const COUNT = 15;
  const LOOP = 11;
  const seat = Array.from({ length: COUNT }, (_, i) => ({ r: [roll(), roll(), roll(), roll()], kind: (i * 7 + 3) % 5, row: Math.floor(i / 5) }));
  return (g, t, p, _dt, f) => {
    const c = t % LOOP;
    const mid: P = [w / 2, 425];
    const wide = Math.min(w - 40, 760);
    const eat = f.beat * 0.5 + seat.reduce((sum, _, i) => sum + Math.exp(-(((c - 3.5 - i * 0.16) / 0.12) ** 2)), 0);

    seat.forEach(({ r, kind }, i) => {
      const pull = clamp(c - 2.5 - i * 0.16) ** 2;
      if (pull >= 1) return;
      // loose: spread over the upper part, drifting
      const come = at(c, -0.2 + i * 0.05, 0.9);
      let x = mix(20, w - 20, (((i * 7) % 5) + 0.2 + r[0] * 0.6) / 5) + Math.sin(t * 0.7 + r[1] * 9) * 16;
      let y = mix(20, 290, (Math.floor(i / 5) + 0.1 + r[1] * 0.8) / 3) + Math.cos(t * 0.8 + r[2] * 9) * 14 - (1 - come) * 460;
      let a = (r[2] - 0.5) * 2.2 + Math.sin(t * 0.6 + r[3] * 9) * 0.14;
      const [dx, dy] = [x - p.x, y - p.y];
      const push = p.on * 130 * Math.exp(-(dx * dx + dy * dy) / 18000);
      const far = Math.hypot(dx, dy) || 1;
      x += (dx / far) * push;
      y += (dy / far) * push;
      a += push * 0.008;
      g.save();
      g.translate(mix(x, mid[0], pull) + Math.sin(pull * 3) * 90 * (1 - pull) * (r[0] - 0.5) * 2, mix(y, mid[1], pull));
      g.rotate(a + pull * 3 * (r[2] - 0.5));
      g.scale(1 - pull * 0.75, 1 - pull * 0.75);
      if (r[3] < 0.35) paper(g, kind, INK, WHITE);
      else paper(g, kind, WHITE, INK);
      g.restore();
    });
    // sorted: one stack for each kind, ticked when it is complete
    seat.forEach(({ kind, row }, i) => {
      const out = at(c, 3.7 + i * 0.16, 0.7);
      const away = at(c, LOOP - 1 + kind * 0.05, 0.6);
      if (!out || away >= 1) return;
      const x = mix(mid[0], w / 2 + (kind - 2) * (wide / 5), out) + away * w;
      const y = mix(mid[1] + 40, 672 + row * 34, out);
      g.save();
      g.translate(x, y);
      g.scale(mix(0.3, 1.16, out), mix(0.3, 1.16, out));
      box(g, RED, -40, -50, 80, 100);
      paper(g, kind, WHITE, INK);
      g.restore();
    });
    for (let kind = 0; kind < 5; kind++) {
      const tick = at(c, 6.8 + kind * 0.14, 0.3);
      const away = at(c, LOOP - 1 + kind * 0.05, 0.6);
      if (!tick || away >= 1) continue;
      const [x, y] = [w / 2 + (kind - 2) * (wide / 5) + away * w, 846];
      g.strokeStyle = WHITE;
      g.lineWidth = 9;
      g.beginPath();
      g.moveTo(x - 16, y);
      g.lineTo(x - 16 + 12 * clamp(tick * 2), y + 12 * clamp(tick * 2));
      if (tick > 0.5) g.lineTo(x - 4 + 22 * (tick * 2 - 1), y + 12 - 26 * (tick * 2 - 1));
      g.stroke();
    }

    // the logo in its box, which is busy whenever something goes in
    const s = 1 + clamp(eat) * 0.06;
    g.save();
    g.translate(...mid);
    g.scale(s, 2 - s);
    box(g, INK, -210, -92, 420, 184);
    const lean = Math.sin(t * 1.3) * 0.02;
    g.rotate(lean);
    logo(g, 0, 0, 1.12, WHITE);
    g.restore();
    for (let i = 0; i < 9; i++) {
      // it is busy: lights along the edge
      const lit = (Math.floor(t * 9) + i * 2) % 9 < 1 + clamp(eat) * 5;
      box(g, lit ? WHITE : RED, mid[0] - 190 + i * 44.5, mid[1] + 74, 24, 6);
    }
    if (f.hands > 1.02) hands(g, t, { ...f, hands: f.hands - 1 }, [[mid[0] - 150, mid[1] - 40], [w / 2 - wide * 0.4, 700], [mid[0] + 150, mid[1] + 60], [w * 0.75, 180], [w * 0.25, 120], [w / 2 + wide * 0.3, 720], [w * 0.5, 250]], INK, WHITE);
  };
};

/* ---- Something else ---- */

const N = 180;
/** The same number of points on every outline, evenly spread, so that one can turn into another. */
const even = (line: P[]): P[] => {
  const steps = line.map((a, i) => Math.hypot(line[(i + 1) % line.length][0] - a[0], line[(i + 1) % line.length][1] - a[1]));
  const all = steps.reduce((x, y) => x + y, 0);
  let [i, gone] = [0, 0];
  return Array.from({ length: N }, (_, k) => {
    const want = (k / N) * all;
    while (gone + steps[i] < want && i < line.length - 1) gone += steps[i++];
    const q = steps[i] ? (want - gone) / steps[i] : 0;
    const [a, b] = [line[i], line[(i + 1) % line.length]];
    return [mix(a[0], b[0], q), mix(a[1], b[1], q)];
  });
};
const round = (r: number, n = 60): P[] => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * Math.PI * 2) * r, Math.sin((i / n) * Math.PI * 2) * r]);
const THINGS: P[][] = [
  outline().map(([x, y]): P => [(x - 102) * 2.9, (y - 102) * 2.9]),
  // a chair
  [[-150, -250], [-100, -250], [-100, -20], [130, -20], [130, 250], [82, 250], [82, 75], [-100, 75], [-100, 250], [-150, 250]],
  // a rocket
  [[0, -270], [58, -190], [80, -90], [80, 80], [160, 190], [160, 240], [60, 190], [36, 190], [0, 262], [-36, 190], [-60, 190], [-160, 240], [-160, 190], [-80, 80], [-80, -90], [-58, -190]],
  // a cup
  [[-190, -170], [120, -170], [120, -120], [215, -120], [215, 70], [120, 70], [120, 20], [165, 20], [165, -70], [120, -70], [100, 190], [-170, 190]],
  // a house
  [[0, -240], [120, -135], [120, -215], [170, -215], [170, -92], [235, -35], [180, -35], [180, 220], [50, 220], [50, 70], [-50, 70], [-50, 220], [-180, 220], [-180, -35], [-235, -35]],
  // a bolt
  [[40, -270], [-150, 40], [-20, 40], [-60, 270], [150, -60], [20, -60]],
  // a fish
  [...round(1, 40).slice(3, 38).map(([x, y]): P => [x * 190 - 40, y * 120]), [240, -130], [205, 0], [240, 130]].reverse() as P[],
];
let made: P[][] | undefined;
/** Every outline runs the same way and starts where the one before it does. */
const things = () =>
  (made ??= THINGS.reduce<P[][]>((all, raw) => {
    let line = even(raw);
    const area = line.reduce((sum, [x, y], i) => sum + x * line[(i + 1) % N][1] - line[(i + 1) % N][0] * y, 0);
    if (area < 0) line.reverse();
    if (all.length) {
      const first = all[0];
      let [best, least] = [0, Infinity];
      for (let s = 0; s < N; s += 2) {
        let sum = 0;
        for (let i = 0; i < N; i += 6) sum += (line[(i + s) % N][0] - first[i][0]) ** 2 + (line[(i + s) % N][1] - first[i][1]) ** 2;
        if (sum < least) [best, least] = [s, sum];
      }
      line = line.map((_, i) => line[(i + best) % N]);
    }
    return [...all, line];
  }, []));

const other: Scene = (w) => {
  const all = things();
  let [from, to, k, since] = [all[0], 0, 1, 0];
  let now = all[0];
  return (g, t, p, dt, f) => {
    since += dt;
    if (since > (to === 0 ? 3.4 : 2.1)) [from, to, k, since] = [now, (to + 1) % all.length, 0, 0];
    k = Math.min(1, k + dt / 0.75);
    const [cx, cy] = [w / 2, 430];
    const pin = (i: number) => Math.round((i * N) / 12);
    // the hand holds one point and pulls at it
    const held = pin(Math.floor(t / 2.6) % 12);
    const tug = Math.sin(((t % 2.6) / 2.6) * Math.PI) ** 2;
    const base = from.map(([x, y], i): P => {
      const late = ease(k * 1.5 - 0.5 * Math.abs(((i / N + 0.2) % 1) * 2 - 1));
      return [mix(x, all[to][i][0], late), mix(y, all[to][i][1], late)];
    });
    let grip: P | null = null;
    let near = 0;
    if (p.on > 0.02) {
      near = base.reduce((best, q, i) => (Math.hypot(q[0] + cx - p.x, q[1] + cy - p.y) < Math.hypot(base[best][0] + cx - p.x, base[best][1] + cy - p.y) ? i : best), 0);
      grip = [p.x - cx - base[near][0], p.y - cy - base[near][1]];
      const far = Math.hypot(...grip);
      const hold = p.on * clamp(1.5 - far / 220);
      grip = [grip[0] * hold, grip[1] * hold];
    }
    const pull = (i: number, at: number, d: P): P => {
      const s = Math.min(Math.abs(i - at), N - Math.abs(i - at));
      const v = Math.exp(-(s * s) / 60);
      return [d[0] * v, d[1] * v];
    };
    const out = Math.hypot(...base[held]) || 1;
    const own: P = [(base[held][0] / out) * 66 * tug * (1 - p.on), (base[held][1] / out) * 66 * tug * (1 - p.on)];
    const shape = base.map((q, i): P => {
      const a = pull(i, held, own);
      const b = grip ? pull(i, near, grip) : [0, 0];
      return [q[0] + a[0] + b[0], q[1] + a[1] + b[1]];
    });
    now = base;

    const [xs, ys] = [shape.map((q) => q[0]), shape.map((q) => q[1])];
    const [l, r, u, d] = [Math.min(...xs) + cx, Math.max(...xs) + cx, Math.min(...ys) + cy, Math.max(...ys) + cy];
    // construction: faint lines through its limits, and the circle it fits in
    g.strokeStyle = "rgb(11 10 11 / 0.16)";
    g.lineWidth = 2;
    g.beginPath();
    for (const x of [l, r, cx]) {
      g.moveTo(x, 0);
      g.lineTo(x, 790);
    }
    for (const y of [u, d, cy]) {
      g.moveTo(0, y);
      g.lineTo(w, y);
    }
    const reach = Math.max(...shape.map((q) => Math.hypot(...q)));
    g.moveTo(cx + reach, cy);
    g.arc(cx, cy, reach, 0, 7);
    g.stroke();

    const path = new Path2D();
    shape.forEach(([x, y], i) => (i ? path.lineTo(x + cx, y + cy) : path.moveTo(x + cx, y + cy)));
    path.closePath();
    g.fillStyle = INK;
    g.fill(path);
    // its points, each with two handles
    g.strokeStyle = RED;
    g.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      const n = pin(i);
      const [x, y] = [shape[n][0] + cx, shape[n][1] + cy];
      const [a, b] = [shape[(n + 3) % N], shape[(n + N - 3) % N]];
      const v = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
      const [dx, dy] = [((a[0] - b[0]) / v) * 44, ((a[1] - b[1]) / v) * 44];
      g.beginPath();
      g.moveTo(x - dx, y - dy);
      g.lineTo(x + dx, y + dy);
      g.stroke();
      for (const s of [-1, 1]) {
        g.beginPath();
        g.arc(x + dx * s, y + dy * s, 6, 0, 7);
        g.fillStyle = RED;
        g.fill();
      }
      box(g, RED, x - 9, y - 9, 18, 18);
      box(g, WHITE, x - 5, y - 5, 10, 10);
    }

    // its width is measured
    g.strokeStyle = INK;
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(l, 784);
    g.lineTo(l, 812);
    g.moveTo(r, 784);
    g.lineTo(r, 812);
    g.moveTo(l, 798);
    g.lineTo(r, 798);
    g.stroke();
    g.font = face(34);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = INK;
    g.fillText(String(Math.round(r - l)), cx, 848);

    const spot = (i: number): P => [shape[pin(i)][0] + cx, shape[pin(i)][1] + cy];
    hands(g, t, f, [1, 3, 5, 7, 9, 11, 0].map(spot), INK, WHITE, p.on < 0.5 ? [shape[held][0] + cx, shape[held][1] + cy] : [shape[near][0] + cx, shape[near][1] + cy]);
  };
};

export const SCENES: Record<Kind, Scene> = { website, app, ai, other };
