/* The contact page: the visitor's words are set along the ripple of the mark, line after line outwards.
   Every key sends a wave through the lines, the pointer pushes the letters aside, and sending pulls everything into the mark. */

import { clamp, curve, distance, DONE, INK, mix, outline, type P, RED } from "./drawing-kit";

const MANY = 26; // points on one line of the ripple are every 360 / 288 degrees
const TURNS = 288;
const FIRST = 40;
const GAP = 30;
const SIZE = 25; // of a letter, in units of the mark
const STEP = SIZE * 0.6 * 1.08; // Geist Mono: every letter is 0.6 wide

type Ring = { x: Float32Array; y: Float32Array; along: Float32Array; long: number; room: number };
let rings: Ring[] | undefined;

/** The outline repeated outwards, as closed lines of points around (0, 0). */
const make = () => {
  const line = outline();
  const away = new Float32Array(TURNS);
  return Array.from({ length: MANY }, (_, n): Ring => {
    const want = FIRST + n * GAP;
    const x = new Float32Array(TURNS + 1);
    const y = new Float32Array(TURNS + 1);
    const along = new Float32Array(TURNS + 1);
    for (let i = 0; i <= TURNS; i++) {
      const a = ((i % TURNS) / TURNS) * Math.PI * 2 - Math.PI / 2;
      const [c, s] = [Math.cos(a), Math.sin(a)];
      if (i < TURNS) {
        // walk in from outside until the distance is right
        let r = n ? away[i] + GAP * 1.6 : 260;
        for (let k = 0; k < 14; k++) {
          const d = distance(line, 102 + c * r, 102 + s * r) - want;
          r -= d;
          if (d < 0.2) break;
        }
        away[i] = r;
      }
      x[i] = c * away[i % TURNS];
      y[i] = s * away[i % TURNS];
      if (i) along[i] = along[i - 1] + Math.hypot(x[i] - x[i - 1], y[i] - y[i - 1]);
    }
    return { x, y, along, long: along[TURNS], room: Math.floor(along[TURNS] / STEP) - 2 };
  });
};

export type Colours = { ink: string; mark: string; fresh: string };

export function voice(canvas: HTMLCanvasElement, beside: HTMLElement) {
  const g = canvas.getContext("2d");
  if (!g) return null;
  const all = (rings ??= make());
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const MARK = curve(DONE);
  let look: Colours = { ink: INK, mark: INK, fresh: RED };
  let words: string[] = [];
  let born: number[] = [];
  let rows: number[] = []; // where each line of the ripple stops reading, in letters
  let waves: number[] = [];
  let [w, h, t, last, frame, turned, speed, hurry] = [0, 0, 0, 0, 0, 0, 9, 9];
  let [gone, going, shown, dead] = [0, 0, false, false]; // gone: how much has been swallowed, 0 to 1
  let [cx, cy, s, left, soft] = [0, 0, 1, 0, 1];
  let hand: { x: number; y: number; on: number; inside: boolean } = { x: 0, y: 0, on: 0, inside: false };

  const measure = () => {
    [w, h] = [canvas.clientWidth, canvas.clientHeight];
    if (!w || !h) return;
    const sharp = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(w * sharp);
    canvas.height = Math.round(h * sharp);
    g.setTransform(sharp, 0, 0, sharp, 0, 0);
    const box = canvas.getBoundingClientRect();
    const words = beside.getBoundingClientRect();
    const wide = words.right - box.left < w * 0.8; // the words stand to the left; on phones they stand below
    left = wide ? words.right - box.left : -1;
    soft = wide ? w * 0.1 : 1;
    cx = wide ? (left + w) / 2 + w * 0.02 : w / 2;
    cy = wide ? h * 0.54 : h * 0.5;
    s = wide ? Math.max(0.62, Math.min(1.25, (w - left) / 760)) : w / 560;
    draw(0);
  };

  const draw = (dt: number) => {
    if (!w || dead) return;
    g.clearRect(0, 0, w, h);
    const still = calm.matches;
    gone = still ? going : gone + Math.sign(going - gone) * Math.min(Math.abs(going - gone), dt / 1.3);
    speed += (hurry - speed) * (1 - Math.exp(-dt * 3));
    if (!still) turned += speed * dt;
    hand.on += ((hand.inside ? 1 : 0) - hand.on) * (1 - Math.exp(-dt * 8));
    waves = waves.filter((x) => t - x < 1.8);
    const [hx, hy] = [(hand.x - cx) / s, (hand.y - cy) / s];
    const reach = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) / s;

    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.lineWidth = Math.max(1.6, 1.1 / s);
    for (let n = 0; n < all.length; n++) {
      const ring = all[n];
      const deep = FIRST + n * GAP;
      if (deep > reach + 60) break;
      const used = n ? (rows[n - 1] ?? words.length) : 0;
      const mine = (rows[n] ?? words.length) - used;
      const out = clamp((gone * 1.9 - n * 0.06) / 0.9);
      const k = 1 - out ** 3; // how far this line still is from the middle
      let push = 0;
      if (!still) for (const x of waves) push += 11 * Math.exp(-(((deep - (t - x) * 620) / 46) ** 2));
      const way = n % 2 ? -1 : 1;
      const start = (((way * turned * (1 + n * 0.05) + n * 173) % ring.long) + ring.long) % ring.long;
      const fade = (x: number) => (left < 0 ? 1 : clamp((cx + x * s - left) / soft));
      const spot = (l: number): [number, number, number] => {
        l = ((l % ring.long) + ring.long) % ring.long;
        let [a, b] = [0, TURNS];
        while (b - a > 1) {
          const m = (a + b) >> 1;
          if (ring.along[m] <= l) a = m;
          else b = m;
        }
        const u = (l - ring.along[a]) / (ring.along[b] - ring.along[a] || 1);
        let x = mix(ring.x[a], ring.x[b], u);
        let y = mix(ring.y[a], ring.y[b], u);
        // a smooth direction: from two points further apart
        const [p, q] = [(a - 1 + TURNS) % TURNS, (b + 1) % TURNS];
        const angle = Math.atan2(ring.y[q] - ring.y[p], ring.x[q] - ring.x[p]);
        const r = Math.hypot(x, y) || 1;
        [x, y] = [(x * k * (r + push)) / r, (y * k * (r + push)) / r];
        if (hand.on > 0.01) {
          const [dx, dy] = [x - hx, y - hy];
          const d = Math.hypot(dx, dy) || 1;
          const f = (22 * hand.on * Math.exp(-((d / 85) ** 2))) / Math.max(d, 14);
          [x, y] = [x + dx * f, y + dy * f];
        }
        return [x, y, angle];
      };

      if (k > 0.01) {
        // the line itself, where no words stand yet
        const from = mine > 0 ? mine * STEP + STEP * 0.4 : 0;
        const to = mine > 0 ? ring.long - STEP * 0.4 : ring.long;
        g.strokeStyle = look.ink;
        const base = 0.62 * Math.max(0.16, Math.exp(-n * 0.1)) * Math.min(1, k * 3);
        if (to - from > 4) {
          const parts = Math.max(12, Math.round((to - from) / (n > 9 ? 16 : 9)));
          // in short runs, so that each can fade on its own towards the words on the left
          let before = spot(start + from);
          let level = -1;
          g.beginPath();
          g.moveTo(before[0], before[1]);
          for (let i = 1; i <= parts; i++) {
            const at = spot(start + from + ((to - from) * i) / parts);
            const f = Math.round(fade(at[0]) * 12) / 12;
            if (f !== level) {
              if (level > 0) {
                g.globalAlpha = base * level;
                g.stroke();
              }
              g.beginPath();
              g.moveTo(before[0], before[1]);
              level = f;
            }
            g.lineTo(at[0], at[1]);
            before = at;
          }
          if (level > 0) {
            g.globalAlpha = base * level;
            g.stroke();
          }
        }
        for (let i = 0; i < mine; i++) {
          const letter = words[used + i];
          if (letter === " ") continue;
          const [x, y, angle] = spot(start + (i + 0.7) * STEP);
          const f = fade(x);
          if (f < 0.03 || Math.abs(y * s) > h) continue;
          const age = still ? 9 : t - born[used + i];
          const near = 1 - clamp(age / 0.45);
          const size = SIZE * (1 + 1.5 * near ** 2) * Math.max(0.2, k);
          g.save();
          g.translate(x, y);
          g.rotate(angle);
          g.font = `600 ${size}px "Geist Mono", monospace`;
          g.globalAlpha = f * Math.min(1, k * 3);
          g.fillStyle = age < 1.1 ? look.fresh : look.ink;
          g.fillText(letter, 0, 0);
          g.restore();
        }
      }
    }
    // the mark, which swells a little with everything it takes in
    const beat = still ? 0 : waves.reduce((a, x) => a + 0.07 * Math.exp(-(t - x) * 7), 0);
    const full = 1 + Math.min(0.16, beat) + 0.22 * Math.sin(Math.PI * clamp(gone));
    g.globalAlpha = 1;
    g.scale(full, full);
    g.translate(-102, -102);
    g.fillStyle = look.mark;
    g.fill(MARK);
    g.restore();
  };

  const run = (now: number) => {
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
    last = now;
    t += dt;
    draw(dt);
    frame = requestAnimationFrame(run);
  };
  const start = () => {
    cancelAnimationFrame(frame);
    if (dead || !shown) return;
    if (calm.matches) return draw(0);
    last = performance.now();
    frame = requestAnimationFrame(run);
  };
  const ends = new AbortController();
  const host = canvas.parentElement!;
  host.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const box = canvas.getBoundingClientRect();
    hand = { ...hand, x: e.clientX - box.left, y: e.clientY - box.top, inside: true };
  }, { signal: ends.signal });
  host.addEventListener("pointerleave", () => (hand.inside = false), { signal: ends.signal });
  calm.addEventListener("change", start, { signal: ends.signal });
  const size = new ResizeObserver(measure);
  size.observe(canvas);
  const seen = new IntersectionObserver(([e]) => {
    shown = e.isIntersecting;
    start();
  });
  seen.observe(canvas);
  document.fonts.ready.then(() => draw(0));

  const redraw = () => calm.matches && draw(0);
  return {
    say(text: string) {
      const next = [...text.replace(/\s+/g, " ")];
      let same = 0;
      while (same < next.length && next[same] === words[same]) same++;
      if (next.length > words.length && waves.length < 6) waves.push(t);
      // a pasted text arrives one letter after the other
      born = next.map((_, i) => (i < same ? born[i] : t + Math.min(0.9, (i - same) * 0.012)));
      words = next;
      // whole words only: one that does not fit starts the next line
      rows = [];
      for (let from = 0, n = 0; from < words.length && n < all.length; n++) {
        let to = Math.min(words.length, from + all[n].room);
        if (to < words.length) {
          const gap = words.lastIndexOf(" ", to);
          if (gap > from) to = gap + 1;
        }
        rows.push((from = to));
      }
      redraw();
    },
    look(next: Colours) {
      look = next;
      redraw();
    },
    /** 0 for no hurry, 1 for yesterday */
    hurry(k: number) {
      hurry = 9 + 150 * k ** 2;
    },
    /** 1 pulls all lines into the mark, 0 lets them out again */
    swallow(to: 0 | 1) {
      going = to;
      redraw();
    },
    stop() {
      dead = true;
      ends.abort();
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
    },
  };
}
