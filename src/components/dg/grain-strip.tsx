"use client";

import { useEffect, useRef } from "react";
import { calm, grid, pool, RED, threshold, ticker, type Grid } from "./grain";

/** The strip of grain in the bar. It turns red under the pointer, and a click opens the red from end to end for a moment. */
export function GrainStrip() {
  const box = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let g: Grid | null = null;
    let held = 0, over = false, last = [0, 0];
    const spot = pool(), REACH = 15;
    spot.soft(REACH * 0.62);
    const draw = (dt: number) => {
      if (!g) return false;
      if (held > 0 && (held -= dt) <= 0) {
        if (over) spot.aim(last[0], last[1], REACH);
        else spot.close();
      }
      const moving = spot.step(dt) || held > 0;
      g.clear();
      for (let y = 0; y < g.rows; y++)
        for (let x = 0; x < g.cols; x++) {
          const t = threshold(x, y);
          if (spot.light(x, y) > t) g.cell(x, y, RED);
          else if ((x / g.cols) ** 1.7 * 0.5 > t) g.cell(x, y, "#8a8a8a");
        }
      return moving;
    };
    const run = ticker(draw);
    const fit = () => {
      if (!el.clientWidth) return void (g = null);
      g = grid(el, 4);
      draw(0);
    };
    const place = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(), k = g!.cols / r.width;
      return (last = [(e.clientX - r.left) * k, (e.clientY - r.top) * k]);
    };
    const move = (e: PointerEvent) => {
      if (!g || calm() || e.pointerType !== "mouse") return;
      const [x, y] = place(e);
      over = true;
      if (held <= 0) spot.aim(x, y, REACH);
      run.start();
    };
    const leave = () => {
      over = false;
      if (held <= 0) spot.close();
      run.start();
    };
    const press = (e: PointerEvent) => {
      if (!g || calm()) return;
      const [x, y] = place(e);
      spot.aim(x, y, g.cols + REACH);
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
  return <canvas ref={box} className="dg-grain" data-ui aria-hidden />;
}
