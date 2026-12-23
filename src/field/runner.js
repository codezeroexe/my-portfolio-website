import { Field, SCENES } from "./engine.js";

/**
 * Runs the field on one canvas: about 30 frames a second, one scene at a time,
 * and gives ground when the machine is slow (coarser, then coarser again, then
 * a still picture) so that the page itself never waits for it.
 */

// how each scene likes to be shown; a page can override any of it
const LOOK = {
  hole: { sat: 0.36, veil: 0.3, knob: 0.25 },
  legion: { sat: 0.4, veil: 0.2 },
  burrow: { sat: 0.6, veil: 0.85 },
  terraces: { sat: 0.6, veil: 0.97, fine: true },
  horizon: { sat: 0.5, veil: 0.96, fine: true },
  lantern: { sat: 0.5, veil: 0.85, fine: true },
  name: { sat: 0.6, veil: 0.96, fine: true, fx: 0.72, fy: 0.45 },
  record: { sat: 0.6, veil: 0.97, fine: true, clear: 0.12, fx: 0.735 },
  rain: { sat: 0.5, veil: 0.97, clear: 0.16, palette: "Ink", glow: 0.35, density: 0.6 },
};
const LEAVE = 360;
const FRAME = 1000 / 30;

export function createRunner(canvas) {
  const field = new Field(canvas);
  const raf = globalThis.requestAnimationFrame ?? ((f) => setTimeout(() => f(performance.now()), 16));
  let size = { w: 1, h: 1, dpr: 1 };
  let now = null; // what is showing
  let next = null; // what comes after it has left
  let leaveAt = 0;
  let on = true;
  let still = false;
  let looping = false;
  let last = 0;
  let level = 0;
  let slow = 0;
  let count = 0;
  let dim = 0;
  let dimTo = 0;
  let knobTo = 0.5;
  let warmed = false;

  const scene = (v) => (v && v.scene in SCENES ? v.scene : "name");

  function lay() {
    if (!now) return;
    const look = { ...LOOK[scene(now)], ...now };
    const narrow = size.w < 760 || size.w / size.h < 0.9;
    const cell = (look.fine ? 9 : narrow ? 10 : 12) + [0, 3, 6, 6][level];
    Object.assign(field.opt, {
      style: scene(now), sat: look.sat, cell, align: narrow ? "center" : "left",
      palette: look.palette || "", glow: look.glow ?? 0.5, density: look.density ?? 0.5, speed: 5,
    });
    field.fx = narrow ? 0.5 : (look.fx ?? 0.7);
    field.fy = narrow ? (look.fyNarrow ?? 0.27) : (look.fy ?? 0.48);
    const clear = (look.clear ?? 0) + (size.w < 1200 ? 0.12 : 0);
    field.veil = narrow ? [1, 0.48, 0.68, look.veil] : [0, 0.22 + clear, 0.6 + clear, look.veil];
    field.edge = look.veil > 0.5 ? 0.85 : 0.4;
    if (now.word) field.word = now.word;
    field.resize(size.w, size.h, level ? 1 : size.dpr);
  }
  function begin(v, instant) {
    now = v;
    next = null;
    field.leave = [0, 0, 0, 0];
    field.pin = -1;
    knobTo = v.knob ?? LOOK[scene(v)].knob ?? SCENES[scene(v)].knob?.def ?? 0.5;
    field.opt.knob = knobTo;
    lay();
    slow = count = 0;
    if (still || instant) field.ent = 1;
    else field.intro(performance.now(), v.quick ? 1.9 : 1.15);
  }
  function once() {
    // one held picture, past the entrance, with whatever moves already in place
    if (!now) return;
    field.ent = 1;
    field.real = 0.1;
    const st = field.state();
    for (let i = 0; i < 30; i++) st?.step?.(0.1, (field.t += 0.1), field);
    field.leave[2] = 0;
    dim = dimTo;
    paint(performance.now(), 0);
  }
  function paint(t, dt) {
    const v = field.veil;
    if (dim > 0.002) field.veil = [0, 2, 3, Math.max(v[3], 0) * (1 - dim) + dim * 0.96];
    field.frame(t, dt);
    field.veil = v;
  }
  function warm() {
    // compile the other scenes one by one while nothing else is going on
    if (warmed) return;
    warmed = true;
    const rest = Object.keys(SCENES);
    const step = () => {
      const k = rest.shift();
      if (!k || level > 1) return;
      if (on) try { field.compile(k); } catch { /* it will say so when it is shown */ }
      setTimeout(step, 700);
    };
    setTimeout(step, 1500);
  }
  function loop(t) {
    if (!on || still) return void (looping = false);
    raf(loop);
    if (!now) return;
    const gap = t - last;
    if (gap < FRAME - 6) return;
    last = t;
    if (next) {
      const p = Math.min(1, (t - leaveAt) / LEAVE);
      field.leave[2] = p;
      if (p >= 1) begin(next);
    }
    dim += (dimTo - dim) * 0.16;
    field.opt.knob += (knobTo - field.opt.knob) * 0.14;
    paint(t, Math.min(0.1, gap / 1000));
    // too slow for too long: draw less
    if (field.ent >= 1 && !next && gap < 2500) {
      warm();
      count++;
      slow += gap;
      if (count >= 40) {
        const mean = slow / count;
        slow = count = 0;
        if (mean > 56 && level < 3) {
          level++;
          if (level === 3) { still = true; return once(); }
          lay();
        }
      }
    }
  }
  function wake() {
    if (still) return once();
    if (looping || !on) return;
    looping = true;
    last = performance.now();
    slow = count = 0;
    raf(loop);
  }

  return {
    size(m) {
      size = m;
      lay();
      if (still) once();
    },
    show(m) {
      const v = m.view;
      if (now && scene(now) === scene(v) && now.word === v.word && !next) {
        now = v;
        lay();
        if (still) once();
        return;
      }
      if (!now || still) {
        begin(v);
        return wake();
      }
      if (!next) {
        leaveAt = performance.now();
        const [x, y] = m.from ?? [size.w * field.focusX(), size.h * field.focusY()];
        const d = field.dpr;
        field.leave = [x * d, y * d, 0, 0];
      }
      next = v;
    },
    press: (m) => !still && !next && field.click(m.x, m.y),
    /** where the pointer is; without one the scene faces front */
    point(m) {
      field.ptarget = m.on ? 1 : 0;
      if (m.on) [field.px, field.py] = [m.x, m.y];
    },
    drag(m) {
      knobTo = Math.min(1, Math.max(0, knobTo + m.dy));
    },
    pin(m) {
      field.pin = m.i;
      field.opt.palette = m.i >= 0 ? "Amber" : "Ink";
      if (still) once();
    },
    dim(m) {
      dimTo = m.to;
      if (still) once();
    },
    run(m) {
      on = m.on;
      wake();
    },
    still(m) {
      still = m.on || level === 3;
      wake();
    },
  };
}
