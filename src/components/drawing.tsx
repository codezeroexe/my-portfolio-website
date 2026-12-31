"use client";

import { useEffect, useRef } from "react";
import type { Drawing as Kind, Pointer } from "@/lib/drawing-kit";
import { FACT_DRAWINGS } from "@/lib/about-drawings";
import { VALUE_DRAWINGS } from "@/lib/drawings";
import { OFFER_DRAWINGS } from "@/lib/offer-drawings";
import { MORE_DRAWINGS, WORK_DRAWINGS } from "@/lib/work-drawings";

const DRAWINGS = { ...VALUE_DRAWINGS, ...OFFER_DRAWINGS, ...WORK_DRAWINGS, ...MORE_DRAWINGS, ...FACT_DRAWINGS };

/** One of the live drawings. It runs only while it is on screen and stands still for people who turned motion off. */
export function Drawing({ name }: { name: keyof typeof DRAWINGS }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !g) return;
    const { make, still }: Kind = DRAWINGS[name];
    const host = canvas.closest<HTMLElement>(".offer, .rest li, .facts li") ?? canvas; // an offer or a card reacts as a whole
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const p: Pointer = { x: 0, y: 0, on: 0 };
    let inside = false;
    let t = 0;
    let last = 0;
    let frame = 0;
    let shown = false;
    let w = 0;
    let px = 1;
    let paint: ReturnType<typeof make> | undefined;

    const draw = (dt: number) => {
      p.on += ((inside ? 1 : 0) - p.on) * (1 - Math.exp(-dt * 8));
      paint?.({ g, w, px }, calm.matches ? still : t, p, dt);
    };
    const run = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      t += dt;
      draw(dt);
      frame = requestAnimationFrame(run);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (calm.matches) draw(0);
      else if (shown) {
        last = performance.now();
        frame = requestAnimationFrame(run);
      }
    };

    const size = new ResizeObserver(() => {
      const [a, b] = [canvas.clientWidth, canvas.clientHeight];
      if (!a || !b) return;
      const sharp = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(a * sharp);
      canvas.height = Math.round(b * sharp);
      g.setTransform(canvas.height / 900, 0, 0, canvas.height / 900, 0, 0);
      px = 900 / b;
      w = a * px;
      paint = make(w, px);
      draw(0);
    });
    size.observe(canvas);
    const seen = new IntersectionObserver(([e]) => {
      shown = e.isIntersecting;
      start();
    });
    seen.observe(canvas);

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      p.x = (e.clientX - box.left) * px;
      p.y = (e.clientY - box.top) * px;
      inside = true;
    };
    const leave = () => {
      inside = false;
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    calm.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      calm.removeEventListener("change", start);
    };
  }, [name]);

  return <canvas ref={ref} className="drawing" aria-hidden />;
}
