/* Runs the scenes beside the contact form: one turns into the next in strips. When the message is sent the logo takes over,
   leaves the page, and comes back once the message has arrived. */

import { clamp, ease, H, INK, mix, WHITE } from "./drawing-kit";
import { type Form, type Kind, logo, SCENES } from "./scenes";

const STRIPS = 9;
const TURN = 0.8;

export function stage(canvas: HTMLCanvasElement, beside: HTMLElement) {
  const g = canvas.getContext("2d");
  const host = canvas.parentElement!;
  if (!g) return null;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  type Draw = ReturnType<(typeof SCENES)[Kind]>;
  let [wide, high, x0, y0, k, w] = [1, 1, 0, 0, 1, H];
  let kind: Kind = "other";
  let state: "writing" | "sending" | "sent" = "writing";
  let gone = 0; // how far the logo has left, 0 to 1
  let light = false;

  const mark: Draw = (c) => {
    const s = Math.min(3.6, (w - 40) / 226);
    logo(c, w / 2 + ease(gone) * (w + 500), H / 2, s, light ? WHITE : INK);
  };
  let now: Draw = SCENES.other(H);
  let old: Draw | null = null;
  const kinds = new WeakMap<Draw, Kind>([[now, "other"]]);
  let turned = 1; // 0 to 1
  let back = false; // the last change is being taken back
  let next: Draw | null = null; // waits until the scene before it has turned
  const form: Form = { hands: 1, beat: 0, urgent: 0.3 };
  let hands = 1;
  let urgent = 0.3;
  const p = { x: 0, y: 0, on: 0, over: false };
  let t = still ? 5.6 : 0;

  const place = () => {
    const box = canvas.getBoundingClientRect();
    [wide, high] = [box.width, box.height];
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(wide * dpr);
    canvas.height = Math.round(high * dpr);
    const side = beside.getBoundingClientRect();
    const edge = side.left - box.left;
    const aside = side.top - box.top < high - 40; // the form is beside it, not below
    x0 = aside ? side.right - box.left + wide * 0.03 : 0;
    y0 = parseFloat(getComputedStyle(host).paddingTop) - (aside ? 0 : innerWidth * 0.82);
    const y1 = aside ? Math.min(high, innerHeight) - edge * 0.7 : high;
    k = Math.min((y1 - y0) / H, (wide - x0) / 720);
    y0 += (y1 - y0 - k * H) / 2;
    w = (wide - x0 - (aside ? edge * 0.6 : 0)) / k;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    now = state === "writing" ? SCENES[kind](w) : mark;
    if (now !== mark) kinds.set(now, kind);
    old = next = null;
    turned = 1;
    back = false;
  };

  const draw = (dt: number) => {
    g.save();
    g.clearRect(0, 0, wide, high);
    g.translate(x0, y0);
    g.scale(k, k);
    const run = (d: Draw) => {
      g.save();
      d(g, t, p, dt, form);
      g.restore();
    };
    if (old && turned < 1) {
      for (const [d, first] of [[old, false], [now, true]] as const) {
        g.save();
        g.beginPath();
        for (let i = 0; i < STRIPS; i++) {
          const at = ease(turned * 1.6 - 0.6 * (((i * 4) % STRIPS) / STRIPS)) * (w + 80) - 40;
          const [y, h] = [(i * H) / STRIPS - (i ? 0 : 60), H / STRIPS + (i && i < STRIPS - 1 ? 0 : 60)];
          if (first) g.rect(-40, y, at + 40, h);
          else g.rect(at, y, w + 80 - at, h);
        }
        g.clip();
        run(d);
        g.restore();
      }
    } else run(now);
    g.restore();
  };

  let [frame, last, seen] = [0, 0, true];
  const step = (at: number) => {
    const dt = Math.max(0, Math.min(0.05, (at - last) / 1000));
    last = at;
    t += dt * mix(0.85, 1.7, form.urgent ** 2);
    form.beat *= Math.exp(-dt * 5);
    form.hands += (hands - form.hands) * (1 - Math.exp(-dt * 7));
    form.urgent += (urgent - form.urgent) * (1 - Math.exp(-dt * 7));
    p.on += ((p.over ? 1 : 0) - p.on) * (1 - Math.exp(-dt * 7));
    turned = clamp(turned + ((back ? -1 : 1) * dt * (next ? 3 : 1)) / TURN);
    if (back && turned === 0) [now, turned, back] = [old!, 1, false];
    if (turned === 1) {
      old = null;
      if (next) [old, now, next, turned] = [now, next, null, 0];
    }
    gone = clamp(gone + ((state === "sending" && now === mark && turned === 1 ? 1 : -1) * dt) / 0.7);
    draw(dt);
    frame = seen ? requestAnimationFrame(step) : 0;
  };
  const wake = () => {
    if (still) {
      if (next) now = next;
      [form.hands, form.urgent, turned, old, next, gone] = [hands, urgent, 1, null, null, state === "sending" ? 1 : 0];
      draw(9);
    } else if (seen && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(step);
    }
  };
  /** Turns to a scene, or to the logo. In the middle of a turn nothing jumps: the turn goes back, or ends quickly first. */
  const change = (to: Kind | null) => {
    const is = (d: Draw | null) => !!d && (to ? kinds.get(d) === to : d === mark);
    const make = () => {
      if (!to) return mark;
      const d = SCENES[to](w);
      kinds.set(d, to);
      return d;
    };
    if (!old) {
      if (!is(now)) [old, now, turned, back] = [now, make(), 0, false];
      next = null;
    } else if (is(now) || is(old)) {
      back = is(old);
      next = null;
    } else if (!is(next)) next = make();
    wake();
  };

  const move = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    const [x, y] = [e.clientX - box.left, e.clientY - box.top];
    p.over = !still && x > x0 && y < high && !(e.target as Element).closest?.(".letter");
    if (p.over) [p.x, p.y] = [(x - x0) / k, (y - y0) / k];
  };
  const out = () => (p.over = false);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerdown", move);
  host.addEventListener("pointerleave", out);
  place();
  let size = `${wide} ${high}`;
  const sized = new ResizeObserver(() => {
    const box = canvas.getBoundingClientRect();
    if (`${box.width} ${box.height}` === size) return;
    size = `${box.width} ${box.height}`;
    // only taller, because the message grew: the scene stays as it is
    if (box.width === wide && Math.min(box.height, innerHeight) === Math.min(high, innerHeight)) {
      const dpr = canvas.width / wide;
      high = box.height;
      canvas.height = Math.round(high * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    } else place();
    draw(0);
  });
  sized.observe(canvas);
  const view = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    wake();
  });
  view.observe(canvas);
  document.fonts?.ready.then(() => still && wake());
  wake();

  return {
    look(next: Kind) {
      if (next === kind) return;
      kind = next;
      if (state === "writing") change(kind);
    },
    /** One letter was typed. */
    tap() {
      form.beat = 1;
    },
    hurry(k: number) {
      [hands, urgent] = [1 + Math.round(k * 4), k];
      if (still) wake();
    },
    turn(next: typeof state) {
      if (next === state) return;
      state = next;
      light = kind === "app" || kind === "ai";
      change(state === "writing" ? kind : null);
    },
    stop() {
      cancelAnimationFrame(frame);
      sized.disconnect();
      view.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", move);
      host.removeEventListener("pointerleave", out);
    },
  };
}
