"use client";

import { useEffect } from "react";

const LEANS = ".dg-btn, .dg-nav, .dg-social a, .dg-tools button";

/** controls lean a few pixels towards the pointer while it is over them; css springs them back */
export function Lean() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let on: HTMLElement | null = null;
    const rest = () => {
      on?.style.removeProperty("--lx");
      on?.style.removeProperty("--ly");
      on = null;
    };
    const move = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>(LEANS) ?? null;
      if (el !== on) rest();
      if (!el || e.pointerType !== "mouse") return;
      on = el;
      const r = el.getBoundingClientRect();
      const px = (v: number) => `${(Math.max(-1, Math.min(1, v)) * 4).toFixed(1)}px`;
      el.style.setProperty("--lx", px((e.clientX - r.left) / r.width * 2 - 1));
      el.style.setProperty("--ly", px((e.clientY - r.top) / r.height * 2 - 1));
    };
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", rest);
    return () => {
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", rest);
      rest();
    };
  }, []);
  return null;
}
