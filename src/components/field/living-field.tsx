"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { connect, drag, point, press, scrolledTo, touched } from "./client";

const CONTROL = "a, button, input, textarea, select, label, [data-ui]";

/**
 * The canvas behind every page. It lives in the layout, so it keeps running
 * while pages change. Drawing happens in a worker: scrolling and typing never
 * wait for it.
 */
export function LivingField() {
  const box = useRef<HTMLDivElement>(null);
  const off = usePathname().startsWith("/studio");

  useEffect(() => {
    const el = box.current;
    if (!el || off) return;
    const canvas = document.createElement("canvas");
    if (!canvas.transferControlToOffscreen) return;
    el.append(canvas);

    let worker: Worker;
    try {
      worker = new Worker(new URL("../../field/worker.js", import.meta.url), { type: "module" });
      const off = canvas.transferControlToOffscreen();
      worker.postMessage({ type: "start", canvas: off, origin: location.origin }, [off]);
    } catch {
      canvas.remove();
      return;
    }
    const post = (m: Record<string, unknown>) => worker.postMessage(m);

    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => post({ type: "still", on: calm.matches });
    const size = () => {
      const r = el.getBoundingClientRect();
      const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
      // sharp, but never more than about five million pixels
      const dpr = Math.min(2, window.devicePixelRatio || 1, Math.sqrt(5e6 / (w * h)));
      post({ type: "size", w, h, dpr });
    };
    const seen = () => post({ type: "run", on: !document.hidden });
    size();
    motion();
    connect(post);
    worker.onmessage = ({ data }) => {
      if (data === "no-webgl") {
        canvas.remove();
        el.dataset.off = "";
      } else el.dataset.on = "";
    };

    // a press on the open field reaches the scene; a vertical drag turns it
    let held: { y: number; moved: boolean } | null = null;
    const down = (e: PointerEvent) => {
      touched(e.clientX, e.clientY);
      held = null;
      if (e.button || (e.target as Element).closest?.(CONTROL)) return;
      if (e.pointerType === "mouse") held = { y: e.clientY, moved: false };
    };
    let moved = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.timeStamp - moved > 30) {
        moved = e.timeStamp;
        point(true, e.clientX, e.clientY);
      }
      if (!held || !e.buttons) return;
      const dy = e.clientY - held.y;
      if (Math.abs(dy) < 4 && !held.moved) return;
      held = { y: e.clientY, moved: true };
      drag(dy / innerHeight);
    };
    const left = () => point(false);
    // a finger leads the scene the way the pointer does, and lets go a moment after it lifts
    let lifted = 0;
    const finger = (e: TouchEvent) => {
      clearTimeout(lifted);
      point(true, e.touches[0].clientX, e.touches[0].clientY);
    };
    const lift = () => {
      clearTimeout(lifted);
      lifted = window.setTimeout(left, 1200);
    };
    const click = (e: MouseEvent) => {
      const moved = held?.moved;
      held = null;
      if (moved || (e.target as Element).closest?.(CONTROL) || String(getSelection())) return;
      press(e.clientX, e.clientY);
    };
    // in tenths, so a scroll sends ten small messages and not hundreds
    const scroll = () => scrolledTo(Math.min(8, Math.round(scrollY / 22)) / 10);
    const ro = new ResizeObserver(size);
    ro.observe(el);
    addEventListener("pointerdown", down);
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", left);
    addEventListener("click", click);
    addEventListener("touchstart", finger, { passive: true });
    addEventListener("touchmove", finger, { passive: true });
    addEventListener("touchend", lift);
    addEventListener("touchcancel", lift);
    addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", seen);
    calm.addEventListener("change", motion);
    return () => {
      connect(null);
      ro.disconnect();
      removeEventListener("pointerdown", down);
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", left);
      removeEventListener("click", click);
      removeEventListener("touchstart", finger);
      removeEventListener("touchmove", finger);
      removeEventListener("touchend", lift);
      removeEventListener("touchcancel", lift);
      clearTimeout(lifted);
      removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", seen);
      calm.removeEventListener("change", motion);
      worker.terminate();
      canvas.remove();
    };
  }, [off]);

  return off ? null : <div ref={box} className="dg-field" aria-hidden />;
}
