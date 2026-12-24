import { Field, SCENES } from "../../src/field/engine.js";
import * as mine from "./scenes.js";
Object.assign(SCENES, mine);

const cards = [...document.querySelectorAll("figure")].map((el) => {
  const canvas = el.querySelector("canvas");
  const card = { el, canvas, key: el.dataset.scene, seen: false, field: null };
  canvas.addEventListener("click", () => card.field?.click(0, 0));
  new IntersectionObserver(([e]) => (card.seen = e.isIntersecting)).observe(canvas);
  new ResizeObserver(() => size(card)).observe(canvas);
  return card;
});
function size(c) {
  if (!c.field) return;
  const w = c.canvas.clientWidth, h = c.canvas.clientHeight;
  c.field.resize(w, h, Math.min(2, devicePixelRatio));
  c.field.pic = c.field.pic && { t: c.field.pic.t };
}
function start(c) {
  try {
    const f = (c.field = new Field(c.canvas));
    Object.assign(f.opt, { style: c.key, cell: 9, sat: 1, align: "center", glow: 0.45, speed: 5 });
    f.fx = f.fy = 0.5;
    size(c);
  } catch (e) {
    c.el.querySelector("p").textContent = "Could not draw: " + e.message;
    c.seen = false;
  }
}
let last = 0;
(function loop(t) {
  requestAnimationFrame(loop);
  if (t - last < 27) return;
  const dt = Math.min(0.1, (t - last) / 1000);
  last = t;
  for (const c of cards) {
    if (!c.seen) continue;
    if (!c.field) start(c);
    c.field?.frame(t, dt);
  }
})(0);
