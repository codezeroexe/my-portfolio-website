/* The logo beside the contact form, made out of what the visitor asks for:
     other    the mark in thin slices that slide apart and close again
     website  a page of running lines that turns dark where the mark is
     app      a wall of switches, on where the mark is
     ai       loose strokes that fall into line where the mark is
   Everything is drawn in rows, so one state can turn into the next row by row. */

import { clamp, dice, distance, ease, INK, mix, outline, RED, WHITE } from "./drawing-kit";

export type Kind = "other" | "website" | "app" | "ai";
type Row = { y: number; spans: [number, number][] };

const TURN = 0.9; // seconds from one state to the next
const LEAVE = 0.9; // seconds to leave the page
const wave = (a: number, b: number) => Math.sin(a) * 0.6 + Math.sin(b * 1.7 + a * 0.4) * 0.4;

export function shapes(canvas: HTMLCanvasElement, beside: HTMLElement) {
  const g = canvas.getContext("2d");
  const host = canvas.parentElement!;
  if (!g) return null;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const line = outline();

  // the panel the logo stands in, and the logo in it
  let [w, h, x0, x1, y0, y1, s, ox, oy] = [1, 1, 0, 1, 0, 1, 1, 0, 0];
  // a slice is a few thinner strips, so its ends follow the curve
  let slices: { y: number; tall: number; strips: { y: number; tall: number; top: [number, number][]; low: [number, number][] }[] }[] = [];
  let lines: (Row & { words: number[]; long: number; at: number; pace: number })[] = [];
  let cells: { x: number; y: number; on: number; now: number }[] = [];
  let strokes: { x: number; y: number; in: number; a: number }[] = [];
  let [cell, gap] = [16, 12];

  /** Where a level line enters and leaves the mark, in pixels. */
  const spans = (y: number) => {
    const v = (y - oy) / s;
    const xs: number[] = [];
    line.forEach(([ax, ay], i) => {
      const [bx, by] = line[(i + 1) % line.length];
      if (ay > v !== by > v) xs.push(ox + s * (ax + ((v - ay) / (by - ay)) * (bx - ax)));
    });
    xs.sort((a, b) => a - b);
    return Array.from({ length: xs.length >> 1 }, (_, i): [number, number] => [xs[i * 2], xs[i * 2 + 1]]);
  };

  const place = () => {
    const box = canvas.getBoundingClientRect();
    [w, h] = [box.width, box.height];
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const side = beside.getBoundingClientRect();
    const wide = side.top - box.top < h - 40;
    const edge = side.left - box.left;
    x0 = wide ? side.right - box.left + w * 0.05 : 0;
    x1 = w;
    y0 = parseFloat(getComputedStyle(host).paddingTop) - (wide ? 0 : innerWidth * 0.8);
    y1 = wide ? Math.min(h, innerHeight) - edge : h;
    const [ys, xs] = [line.map((p) => p[1]), line.map((p) => p[0])];
    const [l, r, t, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    s = Math.min((x1 - x0 - edge * (wide ? 1 : 2)) / (r - l), ((y1 - y0) * 0.86) / (b - t));
    ox = (x0 + x1 - (wide ? edge : 0)) / 2 - ((l + r) / 2) * s;
    oy = (y0 + y1) / 2 - ((t + b) / 2) * s;

    const tall = ((b - t) * s) / 46;
    slices = Array.from({ length: 46 }, (_, i) => {
      const y = oy + t * s + i * tall;
      const thin = tall / 6;
      const strips = Array.from({ length: 6 }, (_, n) => {
        const from = y + n * thin;
        const [top, low, mid] = [spans(from + 0.02), spans(from + thin - 0.02), spans(from + thin / 2)];
        return { y: from, tall: thin, top: top.length === mid.length ? top : mid, low: low.length === mid.length ? low : mid };
      });
      return { y, tall, strips };
    });

    const roll = dice(11);
    const pitch = wide ? 15 : 10;
    lines = Array.from({ length: Math.floor((y1 - y0) / pitch) }, (_, i) => {
      const y = y0 + (i + 0.5) * pitch;
      const words: number[] = [];
      let long = 0;
      while (long < w) {
        const n = pitch * (1 + roll() ** 1.6 * 7);
        words.push(long, long + n);
        long += n + pitch * 0.42;
      }
      return { y, spans: spans(y), words, long, at: roll() * long, pace: 14 + roll() * 34 };
    });

    cell = wide ? 19 : 12;
    cells = [];
    for (let y = y0 + cell / 4; y < y1; y += cell * 0.64)
      for (let x = x0 + cell / 2; x < x1; x += cell * 1.2) {
        const on = distance(line, (x - ox) / s, (y - oy) / s) * s < cell * 0.16 ? 1 : 0;
        cells.push({ x, y, on, now: on });
      }

    gap = wide ? 12 : 8;
    strokes = [];
    for (let y = y0 + gap / 2; y < y1; y += gap)
      for (let x = x0 + gap / 2; x < x1; x += gap)
        strokes.push({ x, y, in: clamp(0.6 - (distance(line, (x - ox) / s, (y - oy) / s) * s) / gap), a: roll() });
  };

  let kind: Kind = "other";
  let old: Kind = "other";
  let turned = -9;
  let t = 0;
  let speed = 1;
  let pace = 1;
  let [gone, leave] = [0, false];
  let light = false; // the finished mark is white on the dark grounds
  let calm = false; // after sending: only the finished mark
  const p = { x: 0, y: 0, on: 0, over: false };
  let waves: { x: number; y: number; t: number }[] = [];

  /** Which state a row is in now, and how tall it is while it turns. */
  const turn = (y: number): [Kind, number] => {
    const k = clamp(((t - turned) / TURN) * 1.7 - 0.7 * clamp((y - y0) / (y1 - y0)));
    return [k < 0.5 ? old : kind, Math.abs(Math.cos(Math.PI * k))];
  };
  /** How far a row has left the page. */
  const away = (y: number) => {
    if (!gone) return 0;
    const late = (Math.sin(y * 12.9) * 43758.5) % 1;
    return ease(gone * 1.5 - Math.abs(late) * 0.5) ** 1.5 * (w - x0 + 60);
  };
  /** What a typed letter does here: a front that runs through the panel from the form. */
  const hit = (x: number, y: number) => {
    let sum = 0;
    for (const v of waves) {
      const age = t - v.t;
      const d = Math.hypot(x - v.x, y - v.y) - age * 900;
      if (d < 90 && d > -90) sum += Math.exp(-(d * d) / 1400) * (1 - age / 1.4);
    }
    return Math.min(1, sum);
  };
  const near = (x: number, y: number, r: number) => p.on * Math.exp(-((x - p.x) ** 2 + (y - p.y) ** 2) / (r * r));

  const draw = (dt: number) => {
    g.clearRect(0, 0, w, h);
    const shows = (k: Kind) => kind === k || (old === k && t - turned < TURN);

    if (shows("other")) {
      const under = new Path2D();
      const over = new Path2D();
      const c = t % 7;
      const apart = calm ? 0 : clamp((c - 2.2) / 1.1) * clamp((5.4 - c) / 1.1);
      const open = apart * apart * (3 - 2 * apart);
      for (const q of slices) {
        const [is, tall] = turn(q.y);
        if (is !== "other") continue;
        const i = (q.y - slices[0].y) / q.tall;
        let d = open * wave(i * 0.33 + t * 0.9, Math.floor(i / 4) + t * 0.5) * s * 38;
        d += p.on * Math.exp(-((q.y - p.y) ** 2) / (s * s * 260)) * (ox + 102 * s - p.x) * 0.55;
        for (const v of waves) {
          const age = t - v.t;
          d += Math.exp(-((q.y - v.y) ** 2) / (s * s * 40)) * Math.sin(age * 9) * Math.exp(-age * 3.4) * s * 26;
        }
        const go = away(q.y);
        const mid = q.y + q.tall / 2;
        const flat = (y: number, more: number) => mid + (y - mid) * tall + (tall > 0.98 ? more : 0);
        for (const z of q.strips) {
          const [up, down] = [flat(z.y, -0.2), flat(z.y + z.tall, 0.2)];
          z.top.forEach(([a, b], j) => {
            const [e, f] = z.low[j] ?? [a, b];
            const add = (path: Path2D, x: number) => {
              path.moveTo(a + x, up);
              path.lineTo(b + x, up);
              path.lineTo(f + x, down);
              path.lineTo(e + x, down);
              path.closePath();
            };
            if (Math.abs(d) > 0.6) add(under, go);
            add(over, d + go);
          });
        }
      }
      g.fillStyle = RED;
      g.fill(under);
      g.fillStyle = light ? WHITE : INK;
      g.fill(over);
    }

    if (shows("website")) {
      const thin = new Path2D();
      const thick = new Path2D();
      for (const q of lines) {
        const [is, tall] = turn(q.y);
        const pitch = lines[1].y - lines[0].y;
        const push = p.on * Math.exp(-((q.y - p.y) ** 2) / 3200) * clamp((p.x - x0) / 40);
        q.at = (q.at + dt * pace * (q.pace * (1 + push * 9) + 900 * hit(x0 + 80, q.y))) % q.long;
        if (is !== "website") continue;
        const go = away(q.y);
        const big = pitch * 0.8 * tall;
        const small = pitch * mix(0.2, 0.36, push) * tall;
        for (let n = 0; n < 2; n++)
          for (let i = 0; i < q.words.length; i += 2) {
            const a = Math.max(x0, q.words[i] - q.at + n * q.long + x0);
            const b = Math.min(x1, q.words[i + 1] - q.at + n * q.long + x0);
            if (b <= a) continue;
            let from = a;
            for (const [l, r] of q.spans) {
              const [e, f] = [Math.max(a, l), Math.min(b, r)];
              if (f <= e) continue;
              if (e > from) thin.rect(from + go, q.y - small / 2, e - from, small);
              thick.rect(e + go, q.y - big / 2, f - e, big);
              from = f;
            }
            if (b > from) thin.rect(from + go, q.y - small / 2, b - from, small);
          }
      }
      g.fillStyle = WHITE;
      g.fill(thin);
      g.fillStyle = INK;
      g.fill(thick);
    }

    if (shows("app")) {
      const [off, on, knobs, dim] = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
      const c = (t % 8) / 8;
      for (const q of cells) {
        const [is, tall] = turn(q.y);
        // now and then a front passes and flips every switch once
        const front = Math.abs((q.x - x0) / (x1 - x0) + ((q.y - y0) / (y1 - y0)) * 0.5 - c * 4 + 0.6) < 0.09;
        const flip = front || near(q.x, q.y, cell * 4.2) > 0.42 || hit(q.x, q.y) > 0.35;
        const want = flip ? 1 - q.on : q.on;
        q.now += (want - q.now) * (still ? 1 : 1 - Math.exp(-dt * 13 * Math.min(pace, 2)));
        if (is !== "app") continue;
        const [a, b] = [cell, cell * 0.46 * tall];
        const x = q.x - a / 2 + away(q.y);
        const lit = q.now > 0.5;
        (lit ? on : off).rect(x, q.y - b / 2, a, b);
        const r = b * 0.62;
        (lit ? knobs : dim).rect(x + b * 0.19 + (a - r - b * 0.38) * q.now, q.y - r / 2, r, r);
      }
      g.fillStyle = "rgb(255 255 255 / 0.13)";
      g.fill(off);
      g.fillStyle = "rgb(255 255 255 / 0.5)";
      g.fill(dim);
      g.fillStyle = RED;
      g.fill(on);
      g.fillStyle = WHITE;
      g.fill(knobs);
    }

    if (shows("ai")) {
      const STEPS = 6;
      const paths = Array.from({ length: STEPS + 1 }, () => new Path2D());
      const c = t % 9;
      const known = clamp(c / 2.4) * clamp((9 - c) / 1.2);
      for (const q of strokes) {
        const [is, tall] = turn(q.y);
        if (is !== "ai") continue;
        const far = (q.x - x0) / (x1 - x0);
        const pull = near(q.x, q.y, 110);
        const loose = Math.max(hit(q.x, q.y), pull);
        const sure = q.in * (still ? 1 : ease(known * 2.2 - far * 1.1 - q.a * 0.1)) * (1 - loose * 0.8);
        const free = wave(q.x * 0.011 + t * 0.5, q.y * 0.009 - t * 0.33) * 3.1 + q.a * 0.5;
        let a = mix(free, -1.12, sure);
        if (pull > 0.02) a = mix(a, Math.atan2(p.y - q.y, p.x - q.x), pull);
        const half = (gap * mix(0.36, 0.62, Math.max(sure, pull * 0.6)) * tall) || 0;
        const x = q.x + away(q.y);
        const [dx, dy] = [Math.cos(a) * half, Math.sin(a) * half];
        const path = paths[Math.round(sure * STEPS)];
        path.moveTo(x - dx, q.y - dy);
        path.lineTo(x + dx, q.y + dy);
      }
      g.lineCap = "butt";
      paths.forEach((path, i) => {
        g.strokeStyle = i > 1 ? WHITE : INK;
        g.lineWidth = gap * mix(0.12, 0.62, i / STEPS);
        g.stroke(path);
      });
    }
  };

  let [frame, last, seen] = [0, 0, true];
  const step = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    pace += (speed - pace) * (1 - Math.exp(-dt * 3));
    // turning and leaving keep their own time, the rest follows the slider
    const own = t;
    t += dt * pace;
    const extra = t - own - dt;
    turned += extra;
    for (const v of waves) v.t += extra;
    waves = waves.filter((v) => t - v.t < 1.4);
    p.on += ((p.over ? 1 : 0) - p.on) * (1 - Math.exp(-dt * 7));
    gone = clamp(gone + ((leave ? 1 : -1) * dt) / LEAVE);
    draw(dt);
    frame = seen ? requestAnimationFrame(step) : 0;
  };
  const wake = () => {
    if (still) {
      [turned, gone, t] = [0, leave ? 1 : 0, 10];
      draw(0);
    } else if (seen && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(step);
    }
  };

  const move = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    const [x, y] = [e.clientX - box.left, e.clientY - box.top];
    p.over = !still && x > x0 - 10 && y < h && !(e.target as Element).closest?.(".letter");
    if (p.over) [p.x, p.y] = [x, y];
  };
  const out = () => (p.over = false);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerdown", move);
  host.addEventListener("pointerleave", out);
  const size = new ResizeObserver(() => {
    place();
    if (still) wake();
    else draw(0);
  });
  size.observe(canvas);
  const view = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    wake();
  });
  view.observe(canvas);
  place();
  wake();

  const to = (next: Kind) => {
    if (next === kind) return;
    [old, kind, turned] = [kind, next, t];
    wake();
  };
  let chosen: Kind = "other";
  return {
    look(next: Kind) {
      chosen = next;
      to(next);
    },
    /** One typed letter. */
    tap() {
      if (still) return;
      waves.push({ x: x0 - 60, y: mix(oy + 44 * s, oy + 160 * s, Math.random()), t });
      waves = waves.slice(-6);
    },
    hurry(k: number) {
      speed = mix(0.6, 2.6, k ** 1.5);
    },
    leave(yes: boolean) {
      leave = yes;
      wake();
    },
    /** The message arrived: the finished mark comes back and stays. */
    done(yes: boolean) {
      if (yes === calm) return;
      calm = yes;
      light = yes && (chosen === "app" || chosen === "ai");
      leave = false;
      // out of sight now, so it changes at once
      [old, kind, turned] = yes ? ["other", "other", t - TURN] : [kind, chosen, t];
      wake();
    },
    stop() {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", move);
      host.removeEventListener("pointerleave", out);
    },
  };
}
