import { Field, SCENES } from "./engine.js";

/**
 * Runs the field on one canvas: about 30 frames a second, one scene at a time,
 * and gives ground when the machine is slow (coarser, then coarser again, then
 * a still picture) so that the page itself never waits for it.
 */

// how each scene likes to be shown; a page can override any of it
const LOOK = {
  hole: { zoom: 0.92, veil: 0.82, clear: -0.06, fx: 0.715, fy: 0.45, fyNarrow: 0.36 },
  cells: { veil: 0 },
  dawn: { veil: 0.3, clear: -0.22, fx: 0.62, fy: 0.5, fyNarrow: 0.36 },
  core: { zoom: 0.78, veil: 0.9, clear: 0.05, fx: 0.76, fy: 0.5 },
  pulsar: { zoom: 0.72, veil: 0.5, fx: 0.56, fy: 0.47, fyNarrow: 0.22 },
  web: { zoom: 0.8, veil: 1, clear: 0.1, fx: 0.74, fy: 0.5, fyNarrow: 0.18, narrow: [0.66, 0.82] },
  shells: { zoom: 0.8, veil: 0.6, fx: 0.72, fy: 0.5 },
  split: { zoom: 0.78, veil: 0.6, fx: 0.72, fy: 0.5 },
  loop: { zoom: 0.76, veil: 0.6, fx: 0.72, fy: 0.5 },
  maze: { zoom: 0.8, veil: 0.6, fx: 0.72, fy: 0.5 },
  plates: { zoom: 0.74, veil: 0.6, fx: 0.72, fy: 0.5 },
  strands: { zoom: 0.76, veil: 0.6, fx: 0.72, fy: 0.5 },
  halves: { zoom: 0.74, veil: 0.6, fx: 0.72, fy: 0.5 },
  pair: { zoom: 0.76, veil: 0.6, fx: 0.72, fy: 0.5 },
  prism: { zoom: 0.68, veil: 0.6, fx: 0.71, fy: 0.5 },
  gimbal: { zoom: 0.72, veil: 0.6, fx: 0.71, fy: 0.5 },
  ribbon: { zoom: 0.72, veil: 0.6, fx: 0.7, fy: 0.5 },
  cube: { zoom: 0.72, veil: 0.6, fx: 0.71, fy: 0.5 },
};
const LEAVE = 260;
const FRAME = 1000 / 30;

export function createRunner(canvas, ready, shown) {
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
  let tell = false; // somebody waits for the new scene to be seen

  const scene = (v) => (v && v.scene in SCENES ? v.scene : "hole");

  function lay() {
    if (!now) return;
    const look = { ...LOOK[scene(now)], ...now };
    const narrow = size.w < 760 || size.w / size.h < 0.9;
    // letters this small need finer grain to stay letters
    const cell = (narrow && now.full ? 6 : 9) + [0, 3, 6, 6][level];
    Object.assign(field.opt, {
      style: scene(now), sat: look.sat ?? 1, cell, align: narrow ? "center" : "left",
      palette: look.palette || "", glow: look.glow ?? 0.5, density: look.density ?? 0.5, speed: 5,
    });
    field.fx = narrow ? 0.5 : (look.fx ?? 0.7);
    field.fy = narrow ? (look.fyNarrow ?? 0.27) : (look.fy ?? 0.48);
    const clear = (look.clear ?? 0) + (size.w < 1200 ? 0.12 : 0);
    field.veil = narrow ? [1, ...(look.narrow ?? [0.48, 0.68]), look.veil] : [0, 0.22 + clear, 0.6 + clear, look.veil];
    // on a phone a whole scene has to fit across the screen
    field.zoom = size.w < 760 ? (look.zoom ?? 1) : 1;
    field.edge = look.veil > 0.5 ? 0.85 : 0.4;
    if (now.word) field.word = now.word;
    field.full = now.full ? 1 : 0;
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
    else field.intro(performance.now(), v.quick ? 1.5 : 1);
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
    ready?.();
    ready = null;
    if (tell) shown?.();
    tell = false;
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
      tell ||= !!m.cut;
      if (now && scene(now) === scene(v) && now.word === v.word && !next) {
        now = v;
        lay();
        if (still) once();
        return;
      }
      if (!now || still || m.cut) {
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
    pin(m) {
      field.pin = m.i;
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
