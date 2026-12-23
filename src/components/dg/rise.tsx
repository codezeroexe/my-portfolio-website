"use client";

import { useEffect, useRef } from "react";
import { calm, grid, RED, threshold, ticker, type Grid } from "./grain";

/**
 * The red of whatever it sits in: a link or a button. It loads in as grain from
 * the foot up, the grain melts into clean red frosted glass, and it leaves the same way.
 * `on` holds it there, for the page you are on.
 */
export function Rise({ on = false }: { on?: boolean }) {
  const box = useRef<HTMLCanvasElement>(null);
  const held = useRef(on);
  const wake = useRef<() => void>(undefined);
  useEffect(() => {
    held.current = on;
    wake.current?.();
  }, [on]);
  useEffect(() => {
    const cv = box.current, el = cv?.parentElement;
    if (!cv || !el) return;
    const ctx = cv.getContext("2d")!;
    let g: Grid | null = null;
    let q = 0, over = false;
    const draw = (dt: number) => {
      const end = held.current || over ? 1 : 0, step = dt / 0.36;
      q = calm() ? end : end > q ? Math.min(end, q + step) : Math.max(end, q - step);
      if (!g) return q !== end;
      const { rows, cols } = g, e = q * q * (3 - 2 * q) * 1.6;
      g.clear();
      if (!q) return false;
      for (let y = 0; y < rows; y++) {
        const l = (e - 1 + y / rows) / 0.6; // the front is a band of grain; behind it the glass is whole
        if (l > 0) for (let x = 0; x < cols; x++) if (l > threshold(x, y)) g.cell(x, y, RED);
      }
      // the cells become the glass itself, so nothing is left over once they have closed up
      const glass = ctx.createLinearGradient(0, 0, 0, cv.height);
      glass.addColorStop(0, "rgb(245 20 29 / 0.5)");
      glass.addColorStop(1, "rgb(245 20 29 / 0.32)");
      ctx.globalCompositeOperation = "source-in";
      ctx.fillStyle = glass;
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.globalCompositeOperation = "source-over";
      return q !== end;
    };
    const run = ticker(draw);
    wake.current = run.start;
    const fit = () => {
      g = cv.clientWidth ? grid(cv, 3, false) : null;
      draw(0);
    };
    const aim = (v: boolean) => {
      over = v;
      run.start();
    };
    const enter = (e: PointerEvent) => e.pointerType === "mouse" && aim(true);
    const down = () => aim(true), out = () => aim(false);
    const focus = () => el.matches(":focus-visible") && aim(true);
    const ro = new ResizeObserver(fit);
    ro.observe(cv);
    run.start();
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerleave", out);
    el.addEventListener("pointercancel", out);
    el.addEventListener("focus", focus);
    el.addEventListener("blur", out);
    return () => {
      ro.disconnect();
      run.stop();
      wake.current = undefined;
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerleave", out);
      el.removeEventListener("pointercancel", out);
      el.removeEventListener("focus", focus);
      el.removeEventListener("blur", out);
    };
  }, []);
  return <canvas ref={box} className="dg-rise" aria-hidden />;
}
