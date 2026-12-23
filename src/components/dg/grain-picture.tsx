"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A picture that arrives as grain: ordered dots of its own light, finer and
 * finer, and then the real thing. Drawn once, over the loaded image, and then
 * the canvas is gone.
 */
const B = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];

export function GrainPicture({ src, alt }: { src: string; alt: string }) {
  const img = useRef<HTMLImageElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"wait" | "grain" | "done">("wait");

  useEffect(() => {
    const im = img.current, c = cv.current;
    if (!im || !c) return;
    let raf = 0;
    const run = () => {
      const ctx = c.getContext("2d");
      const small = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      if (!ctx || !small || matchMedia("(prefers-reduced-motion: reduce)").matches) return setState("done");
      const cell = 5;
      const w = Math.ceil(im.clientWidth / cell), h = Math.ceil(im.clientHeight / cell);
      small.canvas.width = w;
      small.canvas.height = h;
      small.drawImage(im, 0, 0, w, h);
      let d: Uint8ClampedArray;
      try {
        d = small.getImageData(0, 0, w, h).data;
      } catch {
        return setState("done"); // a picture from elsewhere that may not be read
      }
      c.width = w * cell;
      c.height = h * cell;
      setState("grain");
      const cx = w / 2, cy = h / 2, far = Math.hypot(cx, cy);
      let t0 = 0;
      const tick = (t: number) => {
        t0 ||= t;
        const p = (t - t0) / 700;
        if (p >= 1) return setState("done");
        ctx.clearRect(0, 0, c.width, c.height);
        for (let y = 0; y < h; y++)
          for (let x = 0; x < w; x++) {
            const at = p * 2.4 - Math.hypot(x - cx, y - cy) / far; // from the middle outwards
            if (at <= 0) { ctx.fillStyle = "#000"; ctx.fillRect(x * cell, y * cell, cell, cell); continue; }
            const th = (B[(y & 7) * 8 + (x & 7)] + 0.5) / 64;
            if (at > 1 && th < (at - 1) * 2.4) continue; // this cell is now the picture
            const i = (y * w + x) * 4, l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255;
            ctx.fillStyle = "#000";
            ctx.fillRect(x * cell, y * cell, cell, cell);
            if (l * 1.25 * Math.min(1, at * 1.6) > th) {
              ctx.fillStyle = "#ededed";
              ctx.fillRect(x * cell, y * cell, cell - 1, cell - 1);
            }
          }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (im.complete && im.naturalWidth) run();
    else im.addEventListener("load", run, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      im.removeEventListener("load", run);
    };
  }, [src]);

  return (
    <figure
      className="dg-picture"
      data-state={state}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect(), s = e.currentTarget.style;
        s.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 7).toFixed(2)}deg`);
        s.setProperty("--rx", `${((0.5 - (e.clientY - r.top) / r.height) * 5).toFixed(2)}deg`);
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--rx");
        e.currentTarget.style.removeProperty("--ry");
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- any URL the studio is given has to work */}
      <img ref={img} src={src} alt={alt} />
      {state !== "done" && <canvas ref={cv} aria-hidden />}
    </figure>
  );
}
