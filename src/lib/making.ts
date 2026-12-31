/* The drawing of the Approach page. A small timer, called Nil, gets made as the reader scrolls:
   `u` is how far the reader is, 0 when the first step is done, 1 for the second, and so on. The sheet is 900 units high. */

import { BLUE, clamp, DEEP, dice, ease, H, INK, mix, type P, RED, WHITE } from "./drawing-kit";

const TAU = Math.PI * 2;
export const LAST = 5;

export type Timer = { minutes: number; left: number; running: boolean; over: number }; // left in seconds; over: seconds since it reached nothing
export type Scene = { g: CanvasRenderingContext2D; w: number; px: number; u: number; beat: number; top: number; timer: Timer }; // top: what the menu covers
export type Box = { x: number; y: number; s: number }; // where the timer stands, and the size of one of its units

export const PANEL = { w: 460, h: 680 };
export const DIAL = { x: 230, y: 292, r: 168 };
export const PUSH = { x: 34, y: 562, w: 392, h: 84 };
export const SENTENCE = "Something that tells me when to stop.";

const span = (u: number, a: number, b: number) => ease((u - a) / (b - a));

export const settled = (w: number, top: number): Box => {
  const s = Math.min(1.02, (w - 60) / PANEL.w, (H - top - 60) / PANEL.h);
  return { x: w / 2 - (PANEL.w * s) / 2, y: Math.max(505, (H + top) / 2) - (PANEL.h * s) / 2, s };
};

const clock = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** The finished timer, in its own units. */
function face(g: CanvasRenderingContext2D, timer: Timer) {
  g.fillStyle = INK;
  g.fillRect(0, 0, PANEL.w, PANEL.h);
  g.fillStyle = WHITE;
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.font = "400 30px Nihilum, sans-serif";
  g.fillText("Nil", 34, 52);
  const part = timer.left / 3600;
  for (let i = 0; i < 60; i++) {
    const v = (i / 60) * TAU - TAU / 4;
    const on = i / 60 < part - 1e-6;
    const [a, b] = on ? [DIAL.r - 44, DIAL.r] : [DIAL.r - (i % 5 ? 14 : 24), DIAL.r];
    g.strokeStyle = on ? RED : WHITE;
    g.globalAlpha *= on ? 1 : 0.45;
    g.lineWidth = on ? 7 : 4;
    g.beginPath();
    g.moveTo(DIAL.x + Math.cos(v) * a, DIAL.y + Math.sin(v) * a);
    g.lineTo(DIAL.x + Math.cos(v) * b, DIAL.y + Math.sin(v) * b);
    g.stroke();
    if (!on) g.globalAlpha /= 0.45;
  }
  const v = part * TAU - TAU / 4;
  g.strokeStyle = WHITE;
  g.lineWidth = 12;
  g.beginPath();
  g.moveTo(DIAL.x + Math.cos(v) * (DIAL.r - 50), DIAL.y + Math.sin(v) * (DIAL.r - 50));
  g.lineTo(DIAL.x + Math.cos(v) * (DIAL.r + 16), DIAL.y + Math.sin(v) * (DIAL.r + 16));
  g.stroke();
  g.fillStyle = WHITE;
  g.textAlign = "center";
  g.font = `400 ${timer.over ? 34 : 50}px Nihilum, sans-serif`;
  g.fillText(timer.over ? "Nothing" : clock(timer.left), DIAL.x, DIAL.y + 3);
  g.fillStyle = RED;
  g.fillRect(PUSH.x, PUSH.y, PUSH.w, PUSH.h);
  g.fillStyle = WHITE;
  g.font = "600 28px Geist, sans-serif";
  g.fillText(timer.over ? "Again" : timer.running ? "Stop" : "Start", PUSH.x + PUSH.w / 2, PUSH.y + PUSH.h / 2 + 2);
}

/* the outline of the timer, as strokes a hand would make */
const line = (a: P, b: P, n = 14): P[] => Array.from({ length: n + 1 }, (_, i) => [mix(a[0], b[0], i / n), mix(a[1], b[1], i / n)]);
const box = (x: number, y: number, w: number, h: number): P[] => [...line([x, y], [x + w, y]), ...line([x + w, y], [x + w, y + h]), ...line([x + w, y + h], [x, y + h]), ...line([x, y + h], [x, y])];
const round = (x: number, y: number, r: number): P[] => Array.from({ length: 61 }, (_, i) => [x + r * Math.cos((i / 60) * TAU - TAU / 4), y + r * Math.sin((i / 60) * TAU - TAU / 4)]);
const STROKES: P[][] = [
  box(0, 0, PANEL.w, PANEL.h),
  round(DIAL.x, DIAL.y, DIAL.r),
  round(DIAL.x, DIAL.y, DIAL.r - 44),
  line([DIAL.x + DIAL.r - 50, DIAL.y + 40], [DIAL.x + DIAL.r + 16, DIAL.y + 58], 5),
  line([DIAL.x - 74, DIAL.y], [DIAL.x + 74, DIAL.y], 8),
  box(PUSH.x, PUSH.y, PUSH.w, PUSH.h),
  line([34, 52], [96, 52], 5),
];

/** Draws the strokes one after the other up to `k`; `wild` is how far the hand is off. */
function sketch(g: CanvasRenderingContext2D, strokes: P[][], k: number, wild: number, seed: number) {
  strokes.forEach((s, j) => {
    const own = clamp(k * strokes.length * 0.6 - j * 0.6 + 0.0001 + (k >= 1 ? 9 : 0));
    if (own <= 0) return;
    for (let pass = 0; pass < (wild > 0.05 ? 2 : 1); pass++) {
      const roll = dice(seed * 50 + j * 7 + pass);
      const off = [(roll() - 0.5) * 14 * wild, (roll() - 0.5) * 14 * wild];
      const wave = [roll() * 6, roll() * 6];
      const n = Math.max(2, Math.ceil(s.length * own));
      g.beginPath();
      for (let i = 0; i < n; i++) {
        const x = s[i][0] + off[0] + wild * (Math.sin(i * 0.5 + wave[0]) * 6 + (roll() - 0.5) * 4);
        const y = s[i][1] + off[1] + wild * (Math.cos(i * 0.45 + wave[1]) * 6 + (roll() - 0.5) * 4);
        if (i) g.lineTo(x, y);
        else g.moveTo(x, y);
      }
      g.stroke();
    }
  });
}

/* the ideas that did not make it, drawn beside the one that did */
const DROPPED: [number, number, P[][]][] = [
  [-1, 150, [box(0, 0, 130, 130), line([65, 65], [65, 22], 4), line([65, 65], [98, 80], 4)]],
  [1, 190, [line([0, 0], [120, 0], 6), line([120, 0], [0, 160], 9), line([0, 160], [120, 160], 6), line([120, 160], [0, 0], 9)]],
  [-1, 450, [round(65, 65, 65), line([40, 48], [40, 58], 2), line([90, 48], [90, 58], 2), line([36, 88], [94, 88], 4)]],
];

/* what somebody always suggests: where it sits on the timer, and its words */
const EXTRAS: [number, number, number, number, string, string][] = [
  [-120, 70, 200, 62, "7 day streak!", BLUE],
  [330, 26, 210, 62, "Cloudy, 24°", WHITE],
  [-96, 470, 176, 62, "Share", WHITE],
  [356, 420, 190, 62, "Rate us", BLUE],
  [250, 508, 236, 62, "Go premium", WHITE],
  [-60, 616, 250, 62, "Meet the mascot", BLUE],
];

/** The timer is made in front of you. */
export function made({ g, w, px, u, beat, top, timer }: Scene) {
  const end = span(u, 4.45, 5);
  const to = settled(w, top);
  const s = mix(Math.min(0.9, (w - 60) / (PANEL.w + 60), (H - top - 92) / PANEL.h), to.s, end);
  const at: Box = { x: w / 2 - (PANEL.w * s) / 2, y: mix(Math.max(525, (H + top + 40) / 2) - (PANEL.h * s) / 2, to.y, end), s };
  const side = at.x;
  g.fillStyle = WHITE;
  g.fillRect(0, 0, w, H);

  // the finished sheet: the frame of the timer carried outwards
  if (end > 0) {
    const reach = end * Math.max(w, H);
    g.fillStyle = BLUE;
    g.fillRect(at.x - reach, at.y - reach, PANEL.w * s + reach * 2, PANEL.h * s + reach * 2);
  }
  if (timer.over && timer.over < 4) {
    g.strokeStyle = INK;
    for (let i = 0; i < 9; i++) {
      const r = (timer.over * 260 - i * 34) * 1;
      if (r < 0) continue;
      g.globalAlpha = clamp(1.4 - timer.over / 3) * clamp(1 - r / 700);
      g.lineWidth = 6;
      g.strokeRect(at.x - r, at.y - r, PANEL.w * s + r * 2, PANEL.h * s + r * 2);
    }
    g.globalAlpha = 1;
  }

  // the sentence: typed in the middle, then kept above everything
  const typed = SENTENCE.slice(0, Math.round(SENTENCE.length * clamp((u + 0.6) / 0.55)));
  const up = span(u, 0.3, 0.75);
  const big = Math.min(46, w / 15);
  const small = Math.max(20, 13 * px);
  const size = mix(big, small, up);
  g.globalAlpha = 1 - end;
  g.font = `400 ${size}px Nihilum, sans-serif`;
  g.textBaseline = "middle";
  g.textAlign = "left";
  const words = up < 0.02 ? [typed.slice(0, 20), typed.slice(20)] : [typed];
  const wide = g.measureText(up < 0.02 ? "Something that tells" : SENTENCE).width;
  const x0 = w / 2 - wide / 2;
  const y0 = mix(H / 2 - 30, (top + at.y) / 2, up);
  g.fillStyle = INK;
  if (up < 0.02) {
    words.forEach((q, i) => g.fillText(i ? q.trimStart() : q, x0, y0 + i * size * 1.35));
    const l = typed.length > 20 ? 1 : 0;
    if (beat % 6 < 3 || u < -0.06) {
      g.fillStyle = RED;
      g.fillRect(x0 + g.measureText(l ? words[1].trimStart() : words[0]).width + 6, y0 + l * size * 1.35 - size * 0.55, Math.max(4, 2 * px), size * 1.1);
    }
  } else g.fillText(SENTENCE, x0, y0);
  g.globalAlpha = 1;

  const drawn = clamp((u - 0.5) / 0.5);
  const wild = 1 - span(u, 1.4, 1.95);
  const solid = span(u, 2.4, 2.95);
  const plan = span(u, 1.5, 2) * (1 - span(u, 2.45, 2.9));

  // lines and numbers of the plan
  if (plan > 0) {
    g.globalAlpha = plan;
    g.strokeStyle = BLUE;
    g.lineWidth = Math.max(1.5, px);
    g.beginPath();
    for (const v of [0, PUSH.x, DIAL.x, PUSH.x + PUSH.w, PANEL.w]) {
      g.moveTo(at.x + v * s, H / 2 - (H / 2 - top - 52) * plan);
      g.lineTo(at.x + v * s, H / 2 + (H / 2) * plan);
    }
    for (const v of [0, DIAL.y, PUSH.y, PUSH.y + PUSH.h, PANEL.h]) {
      g.moveTo(w / 2 - (w / 2) * plan, at.y + v * s);
      g.lineTo(w / 2 + (w / 2) * plan, at.y + v * s);
    }
    g.stroke();
    const type = Math.max(17, 12 * px);
    g.font = `500 ${type}px "Geist Mono", ui-monospace, monospace`;
    g.fillStyle = DEEP;
    const note = (left: boolean, y: number, ...rows: string[]) => {
      if (side < 9 * type) return;
      rows.forEach((r, i) => {
        // both sides stand equally far from the drawing they explain
        g.textAlign = left ? "right" : "left";
        g.fillText(r, left ? at.x - 1.6 * type : at.x + PANEL.w * s + 1.6 * type, at.y + y * s + ((i - rows.length) * 1.4 + 0.45) * type);
      });
    };
    note(true, DIAL.y, "one turn", "= 60 minutes");
    note(false, DIAL.y, "a number,", "not a clock");
    note(true, PUSH.y, "one button", "start / stop");
    note(false, PUSH.y, "looked away?", "keep counting");
    note(true, PANEL.h, "at 0: say so");
    g.globalAlpha = 1;
  }

  g.save();
  g.translate(at.x, at.y);
  g.scale(s, s);
  g.lineCap = g.lineJoin = "round";
  if (drawn > 0 && solid < 1) {
    g.strokeStyle = wild > 0.5 ? DEEP : INK;
    g.lineWidth = Math.max(4, 2.2 * px);
    sketch(g, STROKES, drawn, wild, Math.floor(beat / 2) % 4);
    const others = clamp((u - 0.62) / 0.36) * (1 - span(u, 1.3, 1.7));
    if (others > 0 && side > 150) {
      g.globalAlpha = 1 - span(u, 1.3, 1.7);
      for (const [dir, y, strokes] of DROPPED) {
        g.save();
        g.translate(dir < 0 ? -side / s / 2 - 65 : PANEL.w + side / s / 2 - 65, y);
        g.strokeStyle = BLUE;
        sketch(g, strokes, others * 1.2 > 1 ? 1 : others * 1.2, 0.6, Math.floor(beat / 2) % 4);
        g.strokeStyle = RED;
        sketch(g, [line([-14, -10], [146, 150])], clamp(others * 4 - 3), 0.6, 9);
        g.restore();
      }
      g.globalAlpha = 1;
    }
  }
  if (solid > 0) {
    // the surface rises over the plan
    g.save();
    g.beginPath();
    g.rect(-40, PANEL.h * (1 - solid) - 2, PANEL.w + 80, PANEL.h * solid + 4);
    g.clip();
    face(g, timer);
    g.restore();
    if (solid < 1) {
      g.fillStyle = RED;
      g.fillRect(-40, PANEL.h * (1 - solid) - 4, PANEL.w + 80, 8);
    }
  }
  // everything somebody suggested comes on, and goes
  EXTRAS.forEach(([x, y, a, b, text, fill], i) => {
    const on = span(u, 2.72 + i * 0.05, 2.86 + i * 0.05);
    const cut = span(u, 3.32 + i * 0.09, 3.42 + i * 0.09);
    const fall = clamp((u - 3.42 - i * 0.09) / 0.2);
    if (on <= 0 || fall >= 1) return;
    g.save();
    g.translate(x + a / 2, y + b / 2 + fall * fall * 1100);
    g.rotate(fall * (i % 2 ? 0.7 : -0.6));
    g.scale(on, on);
    g.fillStyle = fill;
    g.fillRect(-a / 2, -b / 2, a, b);
    g.strokeStyle = INK;
    g.lineWidth = 4;
    g.strokeRect(-a / 2, -b / 2, a, b);
    g.fillStyle = INK;
    g.font = "600 25px Geist, sans-serif";
    g.textAlign = "center";
    g.fillText(text, 0, 2);
    g.fillStyle = RED;
    g.fillRect(-a / 2 - 12, -5, (a + 24) * cut, 10);
    g.restore();
  });
  g.restore();

  // how far along it is, in the marks of its own dial
  const along = clamp((u + 0.6) / (LAST + 0.6)) * 60;
  for (let i = 0; i < 60; i++) {
    const on = i < along;
    const long = on ? 26 : i % 5 ? 9 : 16;
    g.fillStyle = on ? RED : INK;
    g.fillRect(0, ((i + 0.5) / 60) * H - 2, long, 4);
  }
}
