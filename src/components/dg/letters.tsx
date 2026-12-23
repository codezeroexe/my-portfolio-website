"use client";

import { useRef } from "react";

/**
 * Words whose letters gain weight as the pointer passes. Read out as one word.
 */
export function Letters({ children: text }: { children: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const each = (weigh: (el: HTMLElement) => string) => {
    for (const el of box.current?.children ?? []) (el as HTMLElement).style.setProperty("--near", weigh(el as HTMLElement));
  };
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const reach = e.currentTarget.getBoundingClientRect().height * 1.1;
    // measured before anything is written, so the row is laid out once
    const at = new Map(
      [...(box.current?.children ?? [])].map((el) => {
        const r = el.getBoundingClientRect();
        return [el, Math.max(0, 1 - Math.abs(e.clientX - r.left - r.width / 2) / reach)] as const;
      }),
    );
    each((el) => (at.get(el) ?? 0).toFixed(2));
  };
  return (
    <span className="dg-letters" onPointerMove={move} onPointerLeave={() => each(() => "0")}>
      <span className="sr-only">{text}</span>
      <span ref={box} aria-hidden>
        {[...text].map((c, i) => (
          <span key={i}>{c === " " ? "\u00a0" : c}</span>
        ))}
      </span>
    </span>
  );
}
