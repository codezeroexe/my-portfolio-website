"use client";

import { useEffect, useRef } from "react";
import { NAME } from "@/lib/site";
import { calm, INK, RED, threshold, ticker } from "./grain";
import { drawSign } from "./sign";

// in heights of the mark
const TYPE = 0.86, TRACK = -0.045, GAP = 0.3, WIDTH = 3.02;

/**
 * The black hole and the name, set in the site's own type and thinning into
 * grain at the foot like the one on the main page. Under the pointer the hole
 * turns and red grain passes through the letters. Once started it always finishes.
 */
export function Wordmark() {
  const box = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current, link = el?.closest("a");
    if (!el || !link) return;
    const ctx = el.getContext("2d")!, layer = document.createElement("canvas"), c = layer.getContext("2d")!;
    let turn = 0.5, p = 1, cell = 2;
    const draw = (dt: number) => {
      const w = el.width, h = el.height;
      if (!h) return false;
      p = Math.min(1, p + dt / 1.1);
      turn += dt * 7 * Math.sin(Math.PI * p);
      ctx.clearRect(0, 0, w, h);
      drawSign(ctx, 0, 0, h / 2, turn, cell);
      const size = h * TYPE, foot = h * 0.81, left = h * (1 + GAP);
      layer.width = w;
      layer.height = h;
      const front = -0.35 + p * 1.7;
      for (let y = 0; y * cell < h; y++)
        for (let x = Math.floor(left / cell) - 2; x * cell < w; x++) {
          const v = (foot - y * cell) / (size * 0.71), d = Math.abs((x * cell - left) / (w - left) - front) / 0.3, t = threshold(x, y);
          const red = p < 1 && 1.25 - d * 1.25 > t;
          if (!red && 0.36 + 1.5 * v < t) continue;
          c.fillStyle = red ? RED : INK;
          c.fillRect(x * cell, y * cell, cell, cell);
        }
      // cut to the letters
      const word = document.createElement("canvas");
      word.width = w;
      word.height = h;
      const k = word.getContext("2d")!;
      k.font = `600 ${size}px Geist, system-ui, sans-serif`;
      let x = left;
      for (const l of NAME) {
        k.fillText(l, x, foot);
        x += k.measureText(l).width + size * TRACK;
      }
      c.globalCompositeOperation = "destination-in";
      c.drawImage(word, 0, 0);
      c.globalCompositeOperation = "source-over";
      ctx.drawImage(layer, 0, 0);
      return p < 1;
    };
    const run = ticker(draw);
    const fit = () => {
      const dpr = Math.min(3, devicePixelRatio || 1);
      el.width = Math.round(el.clientWidth * dpr);
      el.height = Math.round(el.clientHeight * dpr);
      cell = Math.max(1, Math.round(1.1 * dpr));
      draw(0);
    };
    const play = () => {
      if (p < 1 || calm()) return;
      p = 0;
      run.start();
    };
    let gone = false;
    document.fonts.load("600 20px Geist").then(() => gone || fit(), () => {});
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    link.addEventListener("pointerenter", play);
    link.addEventListener("focus", play);
    return () => {
      gone = true;
      ro.disconnect();
      run.stop();
      link.removeEventListener("pointerenter", play);
      link.removeEventListener("focus", play);
    };
  }, []);
  return (
    <>
      <span className="sr-only">{NAME}</span>
      <canvas ref={box} className="dg-mark" style={{ aspectRatio: WIDTH }} aria-hidden />
    </>
  );
}
