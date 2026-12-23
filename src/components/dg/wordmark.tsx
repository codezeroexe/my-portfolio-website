"use client";

import { useEffect, useRef } from "react";
import { NAME } from "@/lib/site";
import { calm, grid, INK, RED, threshold, ticker, type Grid } from "./grain";

// the letters, cell by cell; o is the dot of the i, in red
const WORD = [
  "XXX..XXX.....................ooo",
  "XXX..XXX.....................ooo",
  "XXX..XXX........................",
  "XXX..XXX..XXXXXX...XXX.XXX...XXX",
  "XXXXXXXX..X..XXXX..XXXXXXX...XXX",
  "XXXXXXXX.....XXXX..XXXX......XXX",
  "XXX..XXX..XXXXXXX..XXX.......XXX",
  "XXX..XXX.XXX..XXX..XXX.......XXX",
  "XXX..XXX.XXX..XXX..XXX.......XXX",
  "XXX..XXX..XXXX.XX..XXX.......XXX",
];
const SIGN = 17; // the hole in front of them is this many cells across
const COLS = SIGN + 4 + WORD[0].length;

/**
 * A small black hole and the name, both in the site's grain. Under the pointer
 * the hole turns faster, the letters come apart from left to right and set
 * again behind a red edge. Once started it always finishes.
 */
export function Wordmark() {
  const box = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current;
    const link = el?.closest("a");
    if (!el || !link) return;
    let g: Grid | null = null;
    let turn = 0.6, p = 1;
    const draw = (dt: number) => {
      if (!g) return false;
      p = Math.min(1, p + dt / 1.2);
      turn += dt * 9 * Math.sin(Math.PI * p);
      g.clear();
      const mid = (SIGN - 1) / 2;
      for (let y = 0; y < SIGN; y++)
        for (let x = 0; x < SIGN; x++) {
          const dx = x - mid, dy = y - mid, r = Math.hypot(dx, dy) / (SIGN / 2);
          if (r < 0.4 || r > 1) continue;
          if (r < 0.56) g.cell(x, y, RED);
          else if ((1.25 - r) * (0.75 + 0.75 * Math.sin(2 * Math.atan2(dy, dx) + 5 * r - turn)) > threshold(x, y)) g.cell(x, y, INK);
        }
      const top = Math.floor((SIGN - WORD.length) / 2);
      const front = p * 1.5 - 0.1;
      WORD.forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
          if (row[x] === ".") continue;
          // whole at the head, thinning towards the foot
          let l = row[x] === "o" ? 1 : 1.2 - 0.065 * y;
          const behind = front - x / row.length;
          const loose = p < 1 && behind > 0 && behind < 0.4;
          if (loose) l = Math.abs(behind / 0.4 - 0.5) * 1.5;
          if (l > threshold(x, y)) g!.cell(x + SIGN + 4, y + top, row[x] === "o" || (loose && behind < 0.12) ? RED : INK);
        }
      });
      return p < 1;
    };
    const run = ticker(draw);
    const fit = () => {
      g = grid(el, el.clientWidth / COLS, false);
      draw(0);
    };
    const play = () => {
      if (p < 1 || calm()) return;
      p = 0;
      run.start();
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    link.addEventListener("pointerenter", play);
    link.addEventListener("focus", play);
    return () => {
      ro.disconnect();
      run.stop();
      link.removeEventListener("pointerenter", play);
      link.removeEventListener("focus", play);
    };
  }, []);
  return (
    <>
      <span className="sr-only">{NAME}</span>
      <canvas ref={box} className="dg-mark" style={{ aspectRatio: `${COLS} / ${SIGN}` }} aria-hidden />
    </>
  );
}
