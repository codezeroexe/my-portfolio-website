/* The scroll bar and the button back to the top. The bar is one block that stretches with speed, with a notch where each part of
   the page starts. It shows while someone scrolls or reaches for it, and fades away again. The button is a solid block with the arrow missing: the page shows through it. */

import { clamp, INK, mix, RED, WHITE } from "./drawing-kit";

const WIDE = 40; // the sheet the bar is drawn on
const MID = WIDE - 16; // the middle of the bar
export const SIZE = 56; // the button

type Ground = "light" | "dark" | "red" | "busy";
type Part = { el: Element; ground: Ground };
const INKS = { light: { line: INK, block: RED }, dark: { line: WHITE, block: RED }, red: { line: WHITE, block: INK }, busy: { line: WHITE, block: WHITE } };

const kind = (r: number, g: number, b: number): Ground => (r > 160 && g < 110 && b < 110 ? "red" : 0.3 * r + 0.6 * g + 0.1 * b < 120 ? "dark" : "light");

/** `bar` is drawn on, `grip` is what the hand holds, `up` is the button with its own canvas. */
export function scroll(bar: HTMLCanvasElement, grip: HTMLElement, up: HTMLButtonElement) {
  const g = bar.getContext("2d");
  const sheet = up.querySelector("canvas");
  const u = sheet?.getContext("2d");
  if (!g || !sheet || !u) return () => {};
  const root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const probe = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  const drawn = new WeakMap<Element, Ground | null>(); // what the canvases look like at the edge, looked at once
  let parts: Part[] = [];
  let [h, sharp, v, hot, over, t, last, frame, was, looked] = [0, 1, 0, 0, 0, 0, 0, 0, scrollY, -1e9];
  let [near, pointed] = [false, false];
  let held: number | null = null;

  let [rest, seen] = [0, scrollY];
  /** Shows the bar, and lets it fade once nobody scrolls, holds it or points at it. */
  const show = () => {
    bar.parentElement!.toggleAttribute("data-on", max() > 0);
    clearTimeout(rest);
    rest = window.setTimeout(() => (near || held !== null ? show() : bar.parentElement!.removeAttribute("data-on")), 900);
  };

  const max = () => root.scrollHeight - innerHeight;
  const block = () => {
    const size = Math.max(48, Math.min(h * 0.28, (h * h) / root.scrollHeight));
    return { size, top: (max() > 0 ? clamp(scrollY / max()) : 0) * (h - size) };
  };

  /** Everything with a colour of its own that reaches the right edge, outer parts first. */
  const look = (now: number) => {
    looked = now;
    const edge = root.clientWidth - 16;
    parts = [];
    for (const el of document.querySelectorAll("main, main *, footer, footer *")) {
      const r = el.getBoundingClientRect();
      if (r.right < edge || r.left > edge || r.height < 40) continue;
      if (el.closest("footer")) {
        if (el.tagName === "FOOTER") parts.push({ el, ground: "busy" }); // red lines on black
        continue;
      }
      if (el instanceof HTMLCanvasElement) {
        if (!drawn.has(el) && el.width > 1 && r.top < innerHeight * 2 && r.bottom > -innerHeight && probe) {
          probe.clearRect(0, 0, 1, 1);
          probe.drawImage(el, el.width * 0.985, el.height * 0.5, 1, 1, 0, 0, 1, 1);
          const p = probe.getImageData(0, 0, 1, 1).data;
          drawn.set(el, p[3] > 200 ? kind(p[0], p[1], p[2]) : null);
        }
        const ground = drawn.get(el);
        if (ground) parts.push({ el, ground });
        continue;
      }
      const c = (getComputedStyle(el).backgroundColor.match(/[\d.]+/g) ?? []).map(Number);
      if (c.length === 3 || c[3] > 0.6) parts.push({ el, ground: kind(c[0], c[1], c[2]) });
    }
  };

  const draw = (now: number) => {
    if (now - looked > 700) look(now);
    const { size, top } = block();
    const here = parts.map((p) => ({ ...p, r: p.el.getBoundingClientRect() })).filter((p) => p.r.bottom > 0 && p.r.top < innerHeight);
    const at = (y: number) => here.findLast((p) => p.r.top <= y && p.r.bottom > y)?.ground ?? "light";

    g.setTransform(sharp, 0, 0, sharp, 0, 0);
    g.clearRect(0, 0, WIDE, h);
    let before = -99;
    for (const el of document.querySelectorAll("main > *, footer")) {
      const y = ((el.getBoundingClientRect().top + scrollY) / root.scrollHeight) * h;
      if (y - before < 14 || y < 4) continue;
      before = y;
      g.fillStyle = INKS[at(y)].line;
      g.fillRect(MID - 6, y - 1, 12, 2);
    }
    // the block leaves a trail behind it, and changes its colour exactly where the page does
    const more = size * 0.35 * Math.abs(v);
    const a = Math.max(0, top - (v > 0 ? more : 0));
    const b = Math.min(h, top + size + (v < 0 ? more : 0));
    const wide = mix(8, 13, hot);
    const cuts = [a, ...here.flatMap((p) => [p.r.top, p.r.bottom]).filter((y) => y > a && y < b).sort((x, y) => x - y), b];
    for (let i = 1; i < cuts.length; i++) {
      if (cuts[i] - cuts[i - 1] < 0.1) continue;
      g.fillStyle = INKS[at((cuts[i] + cuts[i - 1]) / 2)].block;
      g.fillRect(MID - wide / 2, cuts[i - 1], wide, cuts[i] - cuts[i - 1]);
    }

    const far = scrollY > innerHeight * 0.8;
    if (up.hasAttribute("data-on") !== far) up.toggleAttribute("data-on", far);
    if (!far) return;
    u.setTransform(sharp, 0, 0, sharp, 0, 0);
    u.clearRect(0, 0, SIZE, SIZE);
    u.globalCompositeOperation = "source-over";
    const box = up.getBoundingClientRect();
    u.fillStyle = INKS[at((box.top + box.bottom) / 2)].line;
    u.fillRect(0, 0, SIZE, SIZE);
    u.globalCompositeOperation = "destination-out";
    u.lineWidth = 6;
    const gone = over > 0.02 ? ((t * 1.6) % 1) * SIZE : 0;
    for (const below of [0, SIZE]) {
      const y = 14 + below - gone;
      u.beginPath();
      u.moveTo(16, y + 12);
      u.lineTo(28, y);
      u.lineTo(40, y + 12);
      u.moveTo(28, y);
      u.lineTo(28, y + 28);
      u.stroke();
    }
  };

  const run = (now: number) => {
    const dt = Math.max(0.001, Math.min(0.05, (now - last) / 1000));
    last = now;
    const want = calm.matches ? 0 : Math.max(-1, Math.min(1, (scrollY - was) / dt / 2600));
    was = scrollY;
    v += (want - v) * (1 - Math.exp(-dt * (Math.abs(want) > Math.abs(v) ? 18 : 6)));
    if (Math.abs(v) < 0.002) v = 0;
    const wide = near || held !== null ? 1 : 0;
    hot += (wide - hot) * (1 - Math.exp(-dt * 14));
    over += (+pointed - over) * (1 - Math.exp(-dt * 12));
    if (pointed && !calm.matches) t += dt;
    else if (!pointed && over < 0.02) over = t = 0;
    draw(now);
    frame = v || want || over || pointed || Math.abs(wide - hot) > 0.01 ? requestAnimationFrame(run) : 0;
  };
  const wake = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(run);
  };
  const measure = () => {
    h = innerHeight;
    sharp = Math.min(2, devicePixelRatio || 1);
    [bar.width, bar.height] = [WIDE * sharp, h * sharp];
    [sheet.width, sheet.height] = [SIZE * sharp, SIZE * sharp];
    looked = -1e9;
    wake();
  };

  const ends = new AbortController();
  const until = { signal: ends.signal };
  const go = (e: PointerEvent) => {
    const { size } = block();
    scrollTo({ top: clamp((e.clientY - (held ?? 0)) / (h - size)) * max(), behavior: "instant" });
    wake();
  };
  grip.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    grip.setPointerCapture(e.pointerId);
    const { size, top } = block();
    held = e.clientY > top - 8 && e.clientY < top + size + 8 ? e.clientY - top : size / 2;
    go(e);
  }, until);
  grip.addEventListener("pointermove", (e) => held !== null && go(e), until);
  for (const n of ["pointerup", "pointercancel"]) grip.addEventListener(n, () => ((held = null), show(), wake()), until);
  for (const [n, to] of [["pointerenter", true], ["pointerleave", false]] as const) {
    grip.addEventListener(n, () => ((near = to), show(), wake()), until);
    up.addEventListener(n, (e) => ((pointed = to && (e as PointerEvent).pointerType !== "touch"), wake()), until);
  }
  up.addEventListener("click", (e) => {
    scrollTo({ top: 0, behavior: calm.matches ? "instant" : "smooth" });
    pointed = false;
    // the keyboard goes back to the start as well; a click must not leave a frame around the logo
    if (!e.detail) document.querySelector<HTMLElement>(".site-nav a")?.focus({ preventScroll: true });
  }, until);
  addEventListener("scroll", () => {
    if (scrollY !== seen) show(); // a new page also reports a scroll, without anyone scrolling
    seen = scrollY;
    wake();
  }, { passive: true, signal: ends.signal });
  addEventListener("wheel", show, { passive: true, signal: ends.signal }); // also at the very top and end
  addEventListener("resize", measure, until);
  const size = new ResizeObserver(measure);
  size.observe(document.body);
  // a page may change its colours while it stands still
  const colours = new MutationObserver(() => setTimeout(() => ((looked = -1e9), wake()), 520));
  colours.observe(document.querySelector("main") ?? document.body, { subtree: true, attributes: true, attributeFilter: ["data-kind"] });
  const later = setTimeout(() => ((looked = -1e9), wake()), 1200);
  root.classList.add("own-bar");

  return () => {
    ends.abort();
    clearTimeout(later);
    clearTimeout(rest);
    bar.parentElement?.removeAttribute("data-on");
    cancelAnimationFrame(frame);
    size.disconnect();
    colours.disconnect();
    root.classList.remove("own-bar");
  };
}
