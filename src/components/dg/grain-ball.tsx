"use client";

import { useEffect, useRef } from "react";

/**
 * The statement piece: one lit sphere, drawn only in characters.
 *
 * A monospace grid; each cell picks a glyph from its brightness under a light
 * that slowly circles the ball, plus a little grain so the shading dithers
 * instead of banding. Redrawn at about 30 frames a second (smoother looks
 * wrong for live characters), paused when off screen, and held on one still
 * frame under reduced motion.
 */
const RAMP = " .:-=+*#%@";

export function GrainBall({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(canvas);
    const ink = css.getPropertyValue("--gray-1000").trim() || "#ededed";
    const idle = css.getPropertyValue("--gray-500").trim() || "#454545";
    const mid = css.getPropertyValue("--gray-900").trim() || "#a1a1a1";

    let w = 0, h = 0, cell = 12, cols = 0, rows = 0, dpr = 1;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      cell = w < 480 ? 9 : 12;
      cols = Math.floor(w / (cell * 0.62));
      rows = Math.floor(h / cell);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${cell}px var(--font-mono), ui-monospace, monospace`;
      ctx.textBaseline = "top";
    };
    resize();

    // stable per-cell grain, so the texture holds still while the light moves
    let grain = new Float32Array(0);
    const seed = () => {
      grain = new Float32Array(cols * rows);
      for (let i = 0; i < grain.length; i++) grain[i] = Math.random() - 0.5;
    };
    seed();

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const cw = w / cols;
      const R = Math.min(w, h) * 0.42;
      const cx = w / 2, cy = h / 2;
      const a = t * 0.00025;
      let lx = Math.cos(a) * 0.8, ly = -0.45, lz = Math.sin(a) * 0.6 + 0.55;
      const ll = Math.hypot(lx, ly, lz);
      lx /= ll; ly /= ll; lz /= ll;
      for (let j = 0; j < rows; j++) {
        const y = j * cell + cell / 2;
        for (let i = 0; i < cols; i++) {
          const x = i * cw + cw / 2;
          const nx = (x - cx) / R, ny = (y - cy) / R;
          const d2 = nx * nx + ny * ny;
          const g = grain[j * cols + i];
          let ch: string, col: string;
          if (d2 > 1) {
            // the ground around the ball: sparse idle grain
            if (g > 0.47) { ch = "."; col = idle; } else continue;
          } else {
            const nz = Math.sqrt(1 - d2);
            let b = Math.max(0, nx * lx + ny * ly + nz * lz);
            b = Math.pow(b, 1.4) + g * 0.18;
            const k = Math.max(0, Math.min(RAMP.length - 1, Math.round(b * (RAMP.length - 1))));
            ch = RAMP[k];
            if (ch === " ") continue;
            col = k > 6 ? ink : k > 3 ? mid : idle;
          }
          ctx.fillStyle = col;
          ctx.fillText(ch, i * cw, j * cell);
        }
      }
    };

    let raf = 0, last = 0, visible = true;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || t - last < 33) return;
      last = t;
      draw(t);
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    const ro = new ResizeObserver(() => { resize(); seed(); draw(performance.now()); });
    ro.observe(canvas);
    document.fonts?.ready.then(() => { resize(); draw(performance.now()); });
    if (still) draw(4000);
    else raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
