/* The three facts on the About page, each as a small live picture. */

import { at, BLUE, clamp, DEEP, dice, type Drawing, H, INK, mix, type P, pointer, RED, ripple, WHITE } from "./drawing-kit";

const within = (x: number, low: number, high: number) => Math.max(low, Math.min(high, x));

const bez = (a: P, b: P, c: P, d: P, t: number): P => {
  const u = 1 - t;
  const [e, f, g, h] = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3];
  return [e * a[0] + f * b[0] + g * c[0] + h * d[0], e * a[1] + f * b[1] + g * c[1] + h * d[1]];
};

/** Kerala to Pune, as a curve with handles. The pointer pulls the route about; the ends stay where they are. */
const route: Drawing = {
  still: 2.6,
  make: (w) => {
    const from: P = [w * 0.7, 730];
    const to: P = [w * 0.26, 215];
    let [bx, by] = [0, 0];
    return ({ g, px }, t, p, dt) => {
      const k = 1 - Math.exp(-dt * 6);
      // the pull gets weaker the further it goes, and the handles never leave the sheet
      const [dx, dy] = [p.x - w / 2, p.y - H / 2];
      const far = Math.hypot(dx, dy) || 1;
      const pull = (150 * Math.tanh(far / 300) * p.on) / far;
      bx += (dx * pull - bx) * k;
      by += (dy * pull - by) * k;
      const c1: P = [within(w * 0.86 + bx, 40, w - 40), 400 + by];
      const c2: P = [within(w * 0.12 + bx, 40, w - 40), 560 + by];
      g.fillStyle = INK;
      g.fillRect(0, 0, w, H);
      g.strokeStyle = "#3a3639";
      g.lineWidth = Math.max(1, px);
      g.beginPath();
      for (let x = (w / 2) % 90; x < w; x += 90) g.rect(x, 0, 0, H);
      for (let y = 0; y < H; y += 90) g.rect(0, y, w, 0);
      g.stroke();
      // the handles
      g.strokeStyle = g.fillStyle = BLUE;
      g.lineWidth = Math.max(2, 1.2 * px);
      g.beginPath();
      g.moveTo(...from);
      g.lineTo(...c1);
      g.moveTo(...to);
      g.lineTo(...c2);
      g.stroke();
      for (const [x, y] of [c1, c2]) g.fillRect(x - 9, y - 9, 18, 18);
      // the way still to go, and the way already gone
      const go = at(t % 6, 0.4, 3.6) * (1 - at(t % 6, 5.5, 0.5));
      for (const [colour, wide, end] of [["#8a8488", 4, 1], [RED, 11, go]] as const) {
        g.strokeStyle = colour;
        g.lineWidth = wide;
        g.beginPath();
        g.moveTo(...from);
        for (let i = 1; i <= 48; i++) g.lineTo(...bez(from, c1, c2, to, (i / 48) * end));
        g.stroke();
      }
      for (const [[x, y], name, left] of [[from, "Kerala", false], [to, "Pune", true]] as const) {
        g.fillStyle = WHITE;
        g.fillRect(x - 15, y - 15, 30, 30);
        g.font = "400 58px Nihilum, sans-serif";
        g.textBaseline = "middle";
        g.textAlign = "center";
        g.fillText(name, x, y + (left ? -62 : 70));
      }
      const [x, y] = bez(from, c1, c2, to, go);
      pointer(g, x, y, 1.7, WHITE, INK);
    };
  },
};

/** A small network. Whatever comes near finds it locked. */
const study: Drawing = {
  still: 1,
  make: (w) => {
    const gap = 128;
    const roll = dice(11);
    const cols = Math.ceil(w / gap) + 1;
    const rows = Math.ceil(H / gap) + 1;
    const dots = Array.from({ length: cols * rows }, (_, i) => ({
      x: (i % cols) * gap + (Math.floor(i / cols) % 2) * (gap / 2) - 30 + (roll() - 0.5) * 34,
      y: Math.floor(i / cols) * gap - 10 + (roll() - 0.5) * 34,
      shut: 0,
      beat: roll() * 9,
    }));
    const ties: [number, number][] = [];
    dots.forEach((a, i) => dots.forEach((b, j) => {
      if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < gap * 1.24) ties.push([i, j]);
    }));
    let [x, y] = [w * 0.5, 450];
    return ({ g, px }, t, p, dt) => {
      // alone, the visitor wanders about
      // with a hand on it, the whole pointer (about 90 units) stays on the sheet
      const tx = within(mix(w * (0.5 + 0.34 * Math.sin(t * 0.55)), p.x, p.on), 16, w - 104);
      const ty = within(mix(450 + 260 * Math.sin(t * 0.83 + 1), p.y, p.on), 16, H - 104);
      const k = 1 - Math.exp(-dt * 9);
      x += (tx - x) * k;
      y += (ty - y) * k;
      for (const d of dots) {
        const near = Math.hypot(d.x - x, d.y - y) < 235 ? 1 : 0;
        d.shut += (near - d.shut) * (1 - Math.exp(-dt * (near ? 14 : 3)));
      }
      g.fillStyle = DEEP;
      g.fillRect(0, 0, w, H);
      g.lineWidth = Math.max(2.5, 1.3 * px);
      for (const [i, j] of ties) {
        const open = 1 - Math.max(dots[i].shut, dots[j].shut);
        if (open < 0.03) continue;
        g.strokeStyle = BLUE;
        g.globalAlpha = 0.75 * open;
        g.beginPath();
        g.moveTo(dots[i].x, dots[i].y);
        g.lineTo(dots[j].x, dots[j].y);
        g.stroke();
        // a thought on its way
        const s = (t * 0.6 + dots[i].beat + j) % 5;
        if (s < 1) {
          g.globalAlpha = open;
          g.fillStyle = WHITE;
          g.fillRect(mix(dots[i].x, dots[j].x, s) - 5, mix(dots[i].y, dots[j].y, s) - 5, 10, 10);
        }
      }
      g.globalAlpha = 1;
      for (const d of dots) {
        const s = d.shut;
        const r = mix(11, 30, s);
        g.fillStyle = WHITE;
        if (s > 0.25) {
          // a lock: the bow comes down as it shuts
          const lift = (1 - s) * 22;
          g.strokeStyle = WHITE;
          g.lineWidth = 8;
          g.beginPath();
          g.moveTo(d.x - 16, d.y);
          g.lineTo(d.x - 16, d.y - 38 - lift);
          g.lineTo(d.x + 16, d.y - 38 - lift);
          g.lineTo(d.x + 16, d.y - 10 - lift);
          g.stroke();
        }
        g.fillRect(d.x - r, d.y - r * 0.6, r * 2, r * 1.5);
        if (s > 0.5) {
          g.fillStyle = DEEP;
          g.fillRect(d.x - 4, d.y - 4, 8, 18);
        }
      }
      pointer(g, x, y, 2, INK, WHITE);
    };
  },
};

/** A door that is never quite closed. */
const open: Drawing = {
  still: 1,
  make: (w) => {
    const [wide, top, floor] = [330, 120, 770];
    const left = w / 2 - wide * 0.62;
    return ({ g }, t, p) => {
      const a = mix(0.62 + 0.1 * Math.sin(t * 1.1), 1.42, clamp(p.on));
      const edge = left + wide * Math.cos(a); // the free side of the door
      const lean = 78 * Math.sin(a);
      g.fillStyle = RED;
      g.fillRect(0, 0, w, H);
      g.save();
      g.beginPath();
      g.rect(left, top, wide, floor - top);
      g.clip();
      ripple(g, left + wide * 0.56, 450, 0.85, 34, t * 0.5, WHITE, INK, WHITE);
      g.restore();
      // the light on the floor
      g.fillStyle = WHITE;
      g.beginPath();
      g.moveTo(edge, floor);
      g.lineTo(left + wide, floor);
      g.lineTo(left + wide * 1.35, H);
      g.lineTo(edge + (edge - left) * 0.35 + 30, H);
      g.fill();
      g.strokeStyle = INK;
      g.lineWidth = 14;
      g.strokeRect(left, top, wide, floor - top);
      g.fillStyle = INK;
      g.fillRect(0, floor - 5, left, 10);
      g.fillRect(left + wide, floor - 5, w, 10);
      // the door itself, coming towards you
      g.beginPath();
      g.moveTo(left, top);
      g.lineTo(edge, top - lean);
      g.lineTo(edge, floor + lean);
      g.lineTo(left, floor);
      g.closePath();
      g.fill();
      const [kx, ky] = [mix(left, edge, 0.84), 460];
      g.fillStyle = WHITE;
      g.fillRect(kx - 14 * Math.cos(a), ky - 14, 28 * Math.cos(a) + 3, 28);
    };
  },
};

export const FACT_DRAWINGS = { route, study, open };
