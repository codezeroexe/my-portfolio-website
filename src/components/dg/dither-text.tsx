"use client";

import { useEffect, useRef } from "react";
import { calm, grid, INK, pool, RED, threshold, ticker, type Grid } from "./grain";

/**
 * Large words that turn red under the pointer, in one clean pool with a rim of
 * grain. A click opens it over the whole word for a moment. Words that are red
 * already turn white.
 */
export function DitherText({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLSpanElement>(null);
  const art = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current, cv = art.current;
    if (!el || !cv || calm()) return;
    let g: Grid | null = null;
    let reach = 0, ox = 0, oy = 0; // in cells, and how far the grid is shifted, in pixels of the canvas
    let held = 0, last = [0, 0];
    const spot = pool();
    const letters = document.createElement("canvas");
    const ctx = cv.getContext("2d")!;

    // the same letters in the same places as the page's own, whatever the browser did to space them
    const trace = () => {
      const pen = letters.getContext("2d")!, at = cv.getBoundingClientRect();
      const k = cv.width / at.width;
      letters.width = cv.width;
      letters.height = cv.height;
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange();
      while (walk.nextNode()) {
        const node = walk.currentNode as Text, css = getComputedStyle(node.parentElement!);
        pen.font = `${css.fontWeight} ${parseFloat(css.fontSize) * k}px ${css.fontFamily}`;
        pen.lineWidth = 0.8 * k;
        pen.fillStyle = pen.strokeStyle = css.color === getComputedStyle(el).color ? RED : INK;
        const m = pen.measureText("H");
        for (let i = 0; i < node.data.length; i++) {
          if (!node.data[i].trim()) continue;
          range.setStart(node, i);
          range.setEnd(node, i + 1);
          const r = range.getBoundingClientRect(), tall = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
          const x = (r.left - at.left) * k, y = (r.top + r.height / 2 - at.top) * k - tall / 2 + m.fontBoundingBoxAscent;
          pen.fillText(node.data[i], x, y);
          pen.strokeText(node.data[i], x, y); // a hair wider, so that none of the word shows around it
        }
      }
    };

    const draw = (dt: number) => {
      if (!g) return false;
      if (held > 0 && (held -= dt) <= 0) {
        if (over) spot.aim(last[0], last[1], reach);
        else spot.close();
      }
      const moving = spot.step(dt) || held > 0;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      g.clear();
      ctx.setTransform(1, 0, 0, 1, ox, oy);
      for (let y = 0; y <= g.rows; y++) for (let x = 0; x <= g.cols; x++) if (spot.light(x, y) > threshold(x, y)) g.cell(x, y, RED);
      // the traced letters give the cells their colour and their edges
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-in";
      ctx.drawImage(letters, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      return moving;
    };
    const run = ticker(draw);
    let over = false;
    const fit = () => {
      const px = parseFloat(getComputedStyle(el).fontSize), wide = matchMedia("(min-width: 760px)").matches;
      const cell = px > 100 && wide ? 6 : 3;
      g = grid(cv, cell, false);
      reach = (px / cell) * (px > 100 ? 0.42 : 0.75);
      spot.soft(reach * 0.62);
      letters.width = 0; // traced again when it is next needed
      // on the main page the letters already end in grain, and these cells fall on the same squares
      const host = el.closest(".dg-giant")?.firstElementChild;
      ox = oy = 0;
      if (host && g) {
        const a = cv.getBoundingClientRect(), b = host.getBoundingClientRect(), k = cv.width / a.width, c = Math.floor(cell * k + 0.01);
        ox = Math.round(((((b.left - a.left) * k) % c) + c) % c) - c;
        oy = Math.round(((((b.bottom - 0.07 * px - a.top) * k) % c) + c) % c) - c;
      }
    };
    const place = (e: PointerEvent) => {
      if (!letters.width) trace();
      const r = cv.getBoundingClientRect(), k = g!.cols / r.width;
      return (last = [(e.clientX - r.left) * k, (e.clientY - r.top) * k]);
    };
    const move = (e: PointerEvent) => {
      if (!g || e.pointerType !== "mouse") return;
      const [x, y] = place(e);
      over = true;
      if (held <= 0) spot.aim(x, y, reach);
      run.start();
    };
    const leave = () => {
      over = false;
      if (held <= 0) spot.close();
      run.start();
    };
    const press = (e: PointerEvent) => {
      if (!g) return;
      const [x, y] = place(e);
      spot.aim(x, y, Math.hypot(g.cols, g.rows) + reach);
      held = 0.55;
      run.start();
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", press);
    return () => {
      ro.disconnect();
      run.stop();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", press);
    };
  }, []);
  return (
    <span ref={box} className="dg-dither">
      {children}
      <canvas ref={art} aria-hidden />
    </span>
  );
}
