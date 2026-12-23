"use client";

import { useEffect, useRef } from "react";
import { LINKS } from "@/lib/site";
import { calm, grid, INK, RED, threshold, ticker, type Grid } from "./grain";

// on a square of 24: filled shapes, and lines with their width
const ICONS: Record<string, { fill?: string; line?: string; width?: number }> = {
  GitHub: {
    fill: "M12 .3a12 12 0 0 0-3.8 23.38c.6.12.82-.25.82-.57l-.01-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.41-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3",
  },
  LinkedIn: { fill: "M2 1.5h5v5H2z", line: "M4.5 9v14M12 23V9M12 15.5c0-6.5 9-6.5 9 0V23", width: 4.4 },
  Instagram: { fill: "M16.2 5h3v3h-3z", line: "M2 2h20v20H2zM7.6 12a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0-8.8 0", width: 2.8 },
};

/** how much of each cell the icon covers, on a grid n cells across */
function sample(label: string, n: number) {
  const k = 6, c = document.createElement("canvas");
  c.width = c.height = n * k;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  const icon = ICONS[label];
  g.scale((n * k) / 24, (n * k) / 24);
  if (icon?.fill) g.fill(new Path2D(icon.fill));
  if (icon?.line) {
    g.lineWidth = icon.width ?? 2;
    g.stroke(new Path2D(icon.line));
  }
  const d = g.getImageData(0, 0, n * k, n * k).data, out = new Float32Array(n * n);
  for (let y = 0; y < n * k; y++) for (let x = 0; x < n * k; x++) out[Math.floor(y / k) * n + Math.floor(x / k)] += d[(y * n * k + x) * 4 + 3] / 255 / (k * k);
  return out;
}

/** one tile: its icon in grain, and red grain that rises through it while it is pointed at */
function Tile({ label, href }: { label: string; href: string }) {
  const link = useRef<HTMLAnchorElement>(null);
  const ground = useRef<HTMLCanvasElement>(null);
  const icon = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const a = link.current, gc = ground.current, ic = icon.current;
    if (!a || !gc || !ic) return;
    let g: Grid | null = null, m: Grid | null = null;
    let shape = new Float32Array(0);
    let up = 0, to = 0;
    const draw = (dt: number) => {
      const step = dt / 0.34;
      up = calm() ? to : to > up ? Math.min(to, up + step) : Math.max(to, up - step);
      const e = up * up * (3 - 2 * up);
      if (g) {
        g.clear();
        for (let y = 0; y < g.rows; y++) {
          const l = e * 2 - (1 - y / g.rows); // thick at the foot, thin at the front
          if (l > 0) for (let x = 0; x < g.cols; x++) if (l > threshold(x, y)) g.cell(x, y, RED);
        }
      }
      if (m) {
        m.clear();
        for (let y = 0; y < m.rows; y++)
          for (let x = 0; x < m.cols; x++) {
            // whole at the top left, thinning away from the light; pointed at, it fills in
            const l = 1.25 - ((x + y * 1.4) / m.cols) * 0.36 * (1 - e);
            if (shape[y * m.cols + x] > 0.5 && l > threshold(x, y)) m.cell(x, y, INK);
          }
      }
      return up !== to;
    };
    const run = ticker(draw);
    const fit = () => {
      g = grid(gc, 4);
      m = grid(ic, 1.5, false);
      if (m) shape = sample(label, m.cols);
      draw(0);
    };
    const aim = (v: number) => () => {
      to = v;
      run.start();
    };
    const on = aim(1), off = aim(0);
    const enter = (e: PointerEvent) => e.pointerType === "mouse" && on();
    const focus = () => a.matches(":focus-visible") && on();
    const ro = new ResizeObserver(fit);
    ro.observe(a);
    a.addEventListener("pointerenter", enter);
    a.addEventListener("pointerleave", off);
    a.addEventListener("pointerdown", on);
    a.addEventListener("focus", focus);
    a.addEventListener("blur", off);
    return () => {
      ro.disconnect();
      run.stop();
      a.removeEventListener("pointerenter", enter);
      a.removeEventListener("pointerleave", off);
      a.removeEventListener("pointerdown", on);
      a.removeEventListener("focus", focus);
      a.removeEventListener("blur", off);
    };
  }, [label]);
  return (
    <a ref={link} href={href} target="_blank" rel="me noopener noreferrer">
      <canvas ref={ground} className="ground" aria-hidden />
      <canvas ref={icon} className="icon" aria-hidden />
      <span>{label}</span>
    </a>
  );
}

/** square tiles that share their edges */
export function Socials() {
  return (
    <ul className="dg-social">
      {LINKS.map(([label, href]) => (
        <li key={label}>
          <Tile label={label} href={href} />
        </li>
      ))}
    </ul>
  );
}
