"use client";

import { useEffect, useRef } from "react";
import { calm, grid, RED, threshold, ticker, type Grid } from "./grain";

/**
 * The red of whatever it sits in: a link or a button. It loads in as grain from
 * the foot up and settles into red frosted glass, and leaves the same way.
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
    let q = 0, over = false; // up to 1 the grain rises, up to 2 it settles
    const to = () => (held.current || over ? 2 : 0);
    const draw = (dt: number) => {
      const end = to(), step = dt / 0.3;
      q = calm() ? end : end > q ? Math.min(end, q + step) : Math.max(end, q - step * 1.4);
      if (!g) return q !== end;
      g.clear();
      if (!q) return false;
      const up = Math.min(1, q), e = up * up * (3 - 2 * up) * 2, set = Math.max(0, q - 1), { rows, cols } = g;
      if (set) {
        const glass = ctx.createLinearGradient(0, 0, 0, cv.height);
        glass.addColorStop(0, `rgb(245 20 29 / ${0.5 * set})`);
        glass.addColorStop(1, `rgb(245 20 29 / ${0.3 * set})`);
        ctx.fillStyle = glass;
        ctx.fillRect(0, 0, cv.width, cv.height);
      }
      ctx.globalAlpha = 1 - 0.78 * set;
      for (let y = 0; y < rows; y++) {
        const foot = y / rows; // thick at the foot, thin at the front; settled, a little of it stays there
        const l = (e - 1 + foot) * (1 - set) + (foot * 0.75) * set;
        if (l > 0) for (let x = 0; x < cols; x++) if (l > threshold(x, y)) g.cell(x, y, RED);
      }
      ctx.globalAlpha = 1;
      return q !== end;
    };
    const run = ticker(draw);
    wake.current = run.start;
    const fit = () => {
      g = cv.clientWidth ? grid(cv, 3) : null;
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
