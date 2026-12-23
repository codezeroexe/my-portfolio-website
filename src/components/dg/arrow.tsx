"use client";

import { useEffect, useRef } from "react";
import { calm, grid, INK, threshold, ticker, type Grid } from "./grain";

// on a field of 44 by 24, pointing right
const SHAPE = "M0 10.4H34.6L26.2 2l2.4-2L42 12 28.6 24l-2.4-2 8.4-8.4H0z";

/** an arrow whose tail is grain; while its button is pointed at, the grain streams towards the tip */
export function Arrow({ back = false }: { back?: boolean }) {
  const box = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = box.current, el = cv?.closest("a, button");
    if (!cv || !el) return;
    const ctx = cv.getContext("2d")!, shape = new Path2D(SHAPE);
    let g: Grid | null = null;
    let t = 0, heat = 0, on = false;
    const draw = (dt: number) => {
      heat = calm() ? 0 : Math.min(1, Math.max(0, heat + (on ? dt : -dt) / 0.25));
      t += dt * heat;
      if (!g) return false;
      g.clear();
      for (let y = 0; y < g.rows; y++)
        for (let x = 0; x < g.cols; x++) {
          const u = back ? 1 - (x + 0.5) / g.cols : (x + 0.5) / g.cols;
          const rest = 1.9 * u + 0.02, flow = 0.55 + 0.75 * Math.sin(9 * u - 11 * t) + 0.5 * u;
          if (rest + (flow - rest) * heat * (u < 0.72 ? 1 : 0) > threshold(x, y)) g.cell(x, y, INK);
        }
      ctx.globalCompositeOperation = "destination-in";
      ctx.save();
      if (back) {
        ctx.translate(cv.width, 0);
        ctx.scale(-1, 1);
      }
      ctx.scale(cv.width / 44, cv.height / 24);
      ctx.fill(shape);
      ctx.restore();
      ctx.globalCompositeOperation = "source-over";
      return on || heat > 0;
    };
    const run = ticker(draw);
    const fit = () => {
      g = grid(cv, 1.5, false);
      draw(0);
    };
    const look = () => {
      on = el.matches(":hover, :focus-visible");
      run.start();
    };
    const ro = new ResizeObserver(fit);
    ro.observe(cv);
    const names = ["pointerenter", "pointerleave", "focus", "blur"];
    names.forEach((n) => el.addEventListener(n, look));
    return () => {
      ro.disconnect();
      run.stop();
      names.forEach((n) => el.removeEventListener(n, look));
    };
  }, [back]);
  return <canvas ref={box} className="dg-arrow" aria-hidden />;
}
