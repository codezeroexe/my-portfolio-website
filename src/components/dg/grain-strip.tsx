"use client";

import { useEffect, useRef } from "react";
import { calm, grid, INK, RED, threshold, ticker, type Grid } from "./grain";

/**
 * The strip of grain in the bar. The pointer leaves a red trail in it that
 * settles again, and a click fills it from end to end.
 */
export function GrainStrip() {
  const box = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let g: Grid | null = null;
    let heat = new Float32Array(0);
    let sweep = -1; // how far a click has got, in widths of the strip
    let from = 0;
    const draw = (dt: number) => {
      if (!g) return false;
      const { cols, rows } = g;
      let warm = sweep >= 0;
      if (sweep >= 0) {
        const was = sweep;
        sweep += dt * 1.7;
        for (let x = 0; x < cols; x++) {
          const d = Math.abs(x / cols - from);
          if (d >= was - 0.02 && d < sweep) for (let y = 0; y < rows; y++) heat[y * cols + x] = 1.25;
        }
        if (sweep > 1) sweep = -1;
      }
      g.clear();
      const cool = Math.exp(-dt * 2.6);
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x, h = (heat[i] *= cool), t = threshold(x, y);
          if (h > 0.02) warm = true;
          if (h > t) g.cell(x, y, RED);
          else if ((x / cols) ** 1.7 * 0.5 > t) g.cell(x, y, "#8a8a8a");
        }
      return warm;
    };
    const run = ticker(draw);
    const fit = () => {
      if (!el.clientWidth) return void (g = null);
      g = grid(el, 4);
      heat = new Float32Array(g ? g.cols * g.rows : 0);
      draw(0);
    };
    let px = -1;
    const move = (e: PointerEvent) => {
      if (!g || calm()) return;
      const r = el.getBoundingClientRect(), k = g.cols / r.width;
      const x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k;
      // fill in between two events, so a quick pass leaves one trail and not spots
      const n = px < 0 ? 1 : Math.ceil(Math.abs(x - px) / 2) || 1;
      for (let s = 1; s <= n; s++) {
        const cx = px < 0 ? x : px + ((x - px) * s) / n;
        for (let yy = 0; yy < g.rows; yy++)
          for (let xx = Math.max(0, Math.floor(cx - 9)); xx < Math.min(g.cols, cx + 9); xx++) {
            const h = 1.15 * Math.exp(-((xx - cx) ** 2 + (yy - y) ** 2) / 22), i = yy * g.cols + xx;
            if (h > heat[i]) heat[i] = h;
          }
      }
      px = x;
      run.start();
    };
    const leave = () => void (px = -1);
    const click = (e: MouseEvent) => {
      if (calm()) return;
      const r = el.getBoundingClientRect();
      from = (e.clientX - r.left) / r.width;
      sweep = 0;
      run.start();
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("click", click);
    return () => {
      ro.disconnect();
      run.stop();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("click", click);
    };
  }, []);
  return <canvas ref={box} className="dg-grain" data-ui aria-hidden />;
}
