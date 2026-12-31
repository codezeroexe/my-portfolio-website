/* The skill tree: curves from the mark to each group, and from each group to its tools. They are drawn behind the words,
   from where the words stand. The one that is pointed at lights up all the way back; the others give way to the pointer. */

import { BLUE, distance, INK, mix, outline, type P, RED, ripple } from "./drawing-kit";
import { grain } from "./grain";

type Line = { a: P; b: P; c: P; d: P; group: number; leaf: number; heat: number };

export function tree(box: HTMLElement, canvas: HTMLCanvasElement) {
  const g = canvas.getContext("2d");
  if (!g) return () => {};
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const root = box.querySelector<HTMLElement>(".root")!;
  const groups = [...box.querySelectorAll<HTMLElement>(".branch")];
  const leaves = [...box.querySelectorAll<HTMLElement>(".leaf")];
  const home = leaves.map((l) => groups.indexOf(l.closest(".group")!.querySelector(".branch")!));
  let lines: Line[] = [];
  let [w, h, frame, last, t, on] = [0, 0, 0, 0, 0, 0];
  let [group, leaf] = [-1, -1]; // what is pointed at
  let [mx, my, inside] = [0, 0, false];
  let mid: P = [0, 0];
  let size = 0.5;
  const REACH = 260; // the ripple with its grain, in units of the mark around its middle
  const own = document.createElement("canvas"); // the ripple is drawn here first, and its outer lines come apart
  const o2 = own.getContext("2d")!;
  let mask: HTMLCanvasElement | undefined;
  const shape = outline();

  const measure = () => {
    [w, h] = [canvas.clientWidth, canvas.clientHeight];
    const sharp = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(w * sharp);
    canvas.height = Math.round(h * sharp);
    g.setTransform(sharp, 0, 0, sharp, 0, 0);
    const o = canvas.getBoundingClientRect(); // reaches the edge of the page, so that the ripple is never cut off
    const place = (e: HTMLElement) => {
      const r = e.getBoundingClientRect();
      return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top, y: (r.top + r.bottom) / 2 - o.top };
    };
    const m = place(root);
    const before = own.width;
    mid = [(m.l + m.r) / 2, m.y];
    size = (m.r - m.l) / 300;
    own.width = own.height = Math.ceil(REACH * 2 * size * sharp);
    if (!mask || before !== own.width) {
      const unit = 1 / (size * sharp);
      mask = grain(own.width, own.height, (x, y) => Math.max(0, Math.min(1, 1 - (distance(shape, x * unit - REACH + 102, y * unit - REACH + 102) - 14) / 128)) ** 1.35);
    }
    const tall = getComputedStyle(box).getPropertyValue("--tall").trim() === "1"; // phones: a trunk down the left side
    const at = groups.map(place);
    const heat = lines.map((l) => l.heat);
    const join = (a: P, d: P, group: number, leaf: number): Line => {
      const [b, c]: P[] = tall ? [[a[0], d[1]], [a[0], d[1]]] : [[mix(a[0], d[0], 0.5), a[1]], [mix(a[0], d[0], 0.5), d[1]]];
      return { a, b, c, d, group, leaf, heat: 0 };
    };
    lines = [
      ...at.map((q, i) => join(tall ? [mid[0], m.b] : [m.r, mid[1]], [q.l - 12, q.y], i, -1)),
      ...leaves.map((e, i) => {
        const q = place(e);
        const p = at[home[i]];
        return join(tall ? [p.l + 10, p.b] : [p.r + 14, p.y], [q.l - 12, q.y], home[i], i);
      }),
    ];
    lines.forEach((l, i) => (l.heat = heat[i] ?? 0));
    draw(0);
  };

  const draw = (dt: number) => {
    g.clearRect(0, 0, w, h);
    if (mask) {
      const half = own.width / 2;
      o2.globalCompositeOperation = "source-over";
      o2.clearRect(0, 0, own.width, own.height);
      ripple(o2, half, half, half / REACH, 12, t * 0.4, RED, INK, "#fff");
      o2.globalCompositeOperation = "destination-in";
      o2.drawImage(mask, 0, 0);
      g.drawImage(own, mid[0] - REACH * size, mid[1] - REACH * size, REACH * 2 * size, REACH * 2 * size);
    }
    on = calm.matches ? 0 : on + ((inside ? 1 : 0) - on) * (1 - Math.exp(-dt * 6));
    const any = group >= 0;
    for (const l of [...lines].sort((a, b) => a.heat - b.heat)) {
      const lit = any && l.group === group && (leaf < 0 || l.leaf < 0 || l.leaf === leaf);
      l.heat = calm.matches ? +lit : l.heat + (+lit - l.heat) * (1 - Math.exp(-dt * 10));
      const pull = (q: P): P => {
        const [x, y] = [mx - q[0], my - q[1]];
        const k = on * 0.42 * Math.exp(-(x * x + y * y) / 52000);
        return [q[0] - x * k, q[1] - y * k];
      };
      const [b, c] = [pull(l.b), pull(l.c)];
      g.globalAlpha = mix(any ? 0.22 : 0.42, 1, l.heat);
      g.strokeStyle = l.heat > 0.4 ? RED : "#fff";
      g.lineWidth = mix(1.5, 3.5, l.heat);
      g.beginPath();
      g.moveTo(...l.a);
      g.bezierCurveTo(...b, ...c, ...l.d);
      g.stroke();
      const s = leaf < 0 && l.leaf >= 0 ? 0 : l.heat;
      if (s > 0.05) {
        // the handles of the curve that is lit
        g.globalAlpha = s;
        g.strokeStyle = g.fillStyle = BLUE;
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(...l.a);
        g.lineTo(...b);
        g.moveTo(...l.d);
        g.lineTo(...c);
        g.stroke();
        for (const q of [b, c]) g.fillRect(q[0] - 4, q[1] - 4, 8, 8);
      }
      // something on its way out from the middle
      const step = l.leaf < 0 ? 0 : 1;
      const turn = (t * 0.9 + (any ? 0 : l.group * 1.7)) % (any ? 2 : 7);
      const u = turn - step;
      if (u > 0 && u < 1 && !calm.matches && (!any || l.heat > 0.4)) {
        const v = 1 - u;
        const [e, f, m, n] = [v ** 3, 3 * v * v * u, 3 * v * u * u, u ** 3];
        g.globalAlpha = any ? 1 : 0.9;
        g.fillStyle = "#fff";
        g.fillRect(e * l.a[0] + f * b[0] + m * c[0] + n * l.d[0] - 4, e * l.a[1] + f * b[1] + m * c[1] + n * l.d[1] - 4, 8, 8);
      }
    }
    g.globalAlpha = 1;
  };

  const run = (now: number) => {
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
    last = now;
    t += dt;
    draw(dt);
    frame = requestAnimationFrame(run);
  };
  const point = (e: Event) => {
    const q = e.target as HTMLElement;
    const l = q.closest<HTMLElement>(".leaf");
    const b = q.closest<HTMLElement>(".branch");
    leaf = l ? leaves.indexOf(l) : -1;
    group = l ? home[leaf] : b ? groups.indexOf(b) : -1;
    leaves.forEach((x, i) => x.toggleAttribute("data-lit", group >= 0 && home[i] === group && (leaf < 0 || leaf === i)));
    groups.forEach((x, i) => x.toggleAttribute("data-lit", i === group));
    box.toggleAttribute("data-busy", group >= 0);
    if (calm.matches) draw(0);
  };
  const ends = new AbortController();
  const until = { signal: ends.signal };
  box.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const r = canvas.getBoundingClientRect();
    [mx, my, inside] = [e.clientX - r.left, e.clientY - r.top, true];
  }, until);
  box.addEventListener("pointerover", (e) => e.pointerType !== "touch" && point(e), until);
  box.addEventListener("click", point, until); // for fingers
  box.addEventListener("focusin", point, until);
  box.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "touch") return;
    inside = false;
    point({ target: box } as unknown as Event);
  }, until);
  const sizes = new ResizeObserver(measure);
  sizes.observe(box);
  const seen = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (!e.isIntersecting || calm.matches) return;
    last = performance.now();
    frame = requestAnimationFrame(run);
  });
  seen.observe(box);
  document.fonts.ready.then(() => ends.signal.aborted || measure());
  return () => {
    ends.abort();
    cancelAnimationFrame(frame);
    sizes.disconnect();
    seen.disconnect();
  };
}
