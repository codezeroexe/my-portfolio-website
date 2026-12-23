"use client";

import { useEffect, useRef } from "react";
import { calm, grid, INK, RED, threshold, ticker, type Grid } from "./grain";

/**
 * Large words that the pointer can draw on: it leaves red grain in the letters,
 * with black grain thinning out around it, and they set again behind it. Words
 * that are red already get white grain. A tap
 * or a click sends one wave through the whole word.
 */
export function DitherText({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLSpanElement>(null);
  const art = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current, cv = art.current;
    if (!el || !cv || calm()) return;
    let g: Grid | null = null;
    let heat = new Float32Array(0);
    let size = 0, reach = 0; // of a letter and of the pointer, in cells
    let wave = -1, wx = 0, wy = 0;
    const letters = document.createElement("canvas");
    const ctx = cv.getContext("2d")!;

    // the same letters in the same places as the page's own, whatever the browser did to space them
    const trace = () => {
      const pen = letters.getContext("2d")!, at = cv.getBoundingClientRect();
      const k = cv.width / at.width;
      letters.width = cv.width;
      letters.height = cv.height;
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), spot = document.createRange();
      while (walk.nextNode()) {
        const node = walk.currentNode as Text, css = getComputedStyle(node.parentElement!);
        pen.font = `${css.fontWeight} ${parseFloat(css.fontSize) * k}px ${css.fontFamily}`;
        pen.fillStyle = css.color === getComputedStyle(el).color ? RED : INK;
        const m = pen.measureText("H");
        for (let i = 0; i < node.data.length; i++) {
          if (!node.data[i].trim()) continue;
          spot.setStart(node, i);
          spot.setEnd(node, i + 1);
          const r = spot.getBoundingClientRect(), tall = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
          pen.fillText(node.data[i], (r.left - at.left) * k, (r.top + r.height / 2 - at.top) * k - tall / 2 + m.fontBoundingBoxAscent);
        }
      }
    };

    const draw = (dt: number) => {
      if (!g) return false;
      const { cols, rows } = g, far = Math.hypot(cols, rows);
      let warm = wave >= 0;
      if (wave >= 0) wave = wave > far ? -1 : wave + dt * Math.max(150, far * 1.3);
      g.clear();
      const dark: [number, number][] = [];
      const cool = Math.exp(-dt * 2.1);
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          let h = (heat[i] *= cool);
          if (wave >= 0) {
            const d = wave - Math.hypot(x - wx, y - wy);
            if (d > 0 && d < size * 0.3 && h < 1.1) h = heat[i] = 1.1;
          }
          if (h < 0.02) continue;
          warm = true;
          const t = threshold(x, y);
          if (h > t) g.cell(x, y, RED);
          else if (h > t * 0.5) dark.push([x, y]);
        }
      // the traced letters give the cells their colour, then cut everything to shape
      ctx.globalCompositeOperation = "source-in";
      ctx.drawImage(letters, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      for (const [x, y] of dark) g.cell(x, y, "#000");
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(letters, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      return warm;
    };
    const run = ticker(draw);
    const fit = () => {
      const px = parseFloat(getComputedStyle(el).fontSize), cell = Math.min(6, Math.max(2.5, px / 40));
      g = grid(cv, cell);
      size = px / cell;
      reach = size * 0.17;
      heat = new Float32Array(g ? g.cols * g.rows : 0);
      letters.width = 0; // traced again when it is next needed
    };
    const place = (e: PointerEvent) => {
      if (!letters.width) trace();
      const r = cv.getBoundingClientRect(), k = g!.cols / r.width;
      return [(e.clientX - r.left) * k, (e.clientY - r.top) * k];
    };
    let px = NaN, py = NaN;
    const move = (e: PointerEvent) => {
      if (!g || e.pointerType !== "mouse") return;
      const [x, y] = place(e);
      const n = Number.isNaN(px) ? 1 : Math.ceil(Math.hypot(x - px, y - py) / (reach * 0.5)) || 1;
      for (let s = 1; s <= n; s++) {
        const cx = n === 1 ? x : px + ((x - px) * s) / n, cy = n === 1 ? y : py + ((y - py) * s) / n, w = reach * 2;
        for (let yy = Math.max(0, Math.floor(cy - w)); yy < Math.min(g.rows, cy + w); yy++)
          for (let xx = Math.max(0, Math.floor(cx - w)); xx < Math.min(g.cols, cx + w); xx++) {
            const h = 1.3 * Math.exp(-((xx - cx) ** 2 + (yy - cy) ** 2) / (reach * reach)), i = yy * g.cols + xx;
            if (h > heat[i]) heat[i] = h;
          }
      }
      [px, py] = [x, y];
      run.start();
    };
    const leave = () => void (px = py = NaN);
    const press = (e: PointerEvent) => {
      if (!g) return;
      [wx, wy] = place(e);
      wave = 0;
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
