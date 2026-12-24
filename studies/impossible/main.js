import { Field, SCENES } from "../../src/field/engine.js";
import * as mine from "./heroes.js";
const { hand, ...scenes } = mine;
Object.assign(SCENES, scenes);

const NAMES = {
  orbital: ["Orbital", "The electron of a hydrogen atom. Click for the next state."],
  spacetime: ["Spacetime", "Two masses bending space. Click to merge them."],
  mobius: ["Möbius strip", "One side, one edge. Click to cut it in half."],
  penrose: ["Penrose triangle", "Drag to catch it out. Let go and it is impossible again."],
  tesseract: ["Tesseract", "A cube in four dimensions. Click to turn it through them."],
};
const $ = (s) => document.querySelector(s);
const canvas = $("canvas"), nav = $("nav"), note = $("#note");
let field, key, drag = null, vy = 0, vp = 0, level = 0;
function size() {
  const w = innerWidth, h = innerHeight, narrow = w < 760 || w / h < 0.9;
  field.fx = narrow ? 0.5 : 0.66;
  field.fy = narrow ? 0.62 : 0.5;
  field.veil = narrow ? [1, 0.2, 0.45, 0.7] : [0, 0.18, 0.5, 0.65];
  field.edge = 0.4;
  field.resize(w, h, level ? 1 : Math.min(1.5, devicePixelRatio));
}
function show(k) {
  key = k;
  Object.assign(hand, { yaw: 0, pitch: 0, step: 0 });
  vy = vp = 0;
  field.opt.style = k;
  field.intro(performance.now(), 2);
  note.textContent = NAMES[k][1];
  [...nav.children].forEach((b) => b.setAttribute("aria-pressed", b.dataset.k === k));
  history.replaceState(null, "", "#" + k);
}
try {
  field = new Field(canvas);
  Object.assign(field.opt, { cell: 9, sat: 1, align: "left", glow: 0.5, speed: 5 });
} catch (e) {
  note.textContent = "Could not draw: " + e.message;
  throw e;
}
for (const k in NAMES) {
  const b = document.createElement("button");
  b.textContent = NAMES[k][0];
  b.dataset.k = k;
  b.onclick = () => show(k);
  nav.append(b);
}
canvas.onpointerdown = (e) => { canvas.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, far: 0 }; vy = vp = 0; };
canvas.onpointermove = (e) => {
  tx = (e.clientX / innerWidth) * 2 - 1;
  ty = 1 - (e.clientY / innerHeight) * 2;
  if (!drag) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  drag.far += Math.abs(dx) + Math.abs(dy);
  drag.x = e.clientX;
  drag.y = e.clientY;
  vy = -dx * 0.006;
  vp = dy * 0.004;
  hand.yaw += vy;
  hand.pitch = Math.max(-1, Math.min(1, hand.pitch + vp));
};
canvas.onpointerup = () => { if (drag && drag.far < 8) hand.step++; drag = null; };
canvas.onpointercancel = () => (drag = null);
let tx = 0, ty = 0, last = 0, slow = 0, n = 0;
addEventListener("resize", size);
size();
show(NAMES[location.hash.slice(1)] ? location.hash.slice(1) : "orbital");
(function loop(t) {
  requestAnimationFrame(loop);
  if (t - last < 27) return;
  const gap = t - last, dt = Math.min(0.1, gap / 1000);
  last = t;
  hand.x += (tx - hand.x) * Math.min(1, dt * 4);
  hand.y += (ty - hand.y) * Math.min(1, dt * 4);
  if (!drag) {
    hand.yaw += vy; hand.pitch += vp;
    const e = Math.exp(-dt * 3);
    vy *= e; vp *= e;
    // the triangle goes back to the one corner it works from
    if (key === "penrose" && Math.abs(vy) < 0.01) {
      hand.yaw -= Math.round(hand.yaw / 6.2832) * 6.2832;
      hand.yaw *= Math.exp(-dt * 2.5); hand.pitch *= Math.exp(-dt * 2.5);
    }
  }
  field.frame(t, dt);
  // a slow machine gets fewer pixels
  if (gap < 1000) { slow += gap; if (++n === 45) { if (slow / n > 50 && !level) { level = 1; size(); } slow = n = 0; } }
})(0);
