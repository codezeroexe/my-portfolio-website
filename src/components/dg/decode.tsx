"use client";

import { useEffect, useLayoutEffect, useRef, type ElementType } from "react";

/**
 * Words arrive decoded letter by letter, in reading order, once.
 *
 * The server renders the real text, so it is there for readers, search and
 * screen readers before any script runs. On the client the text is swapped for
 * characters before first paint and resolves left to right when it first comes
 * into view. Reduced motion, or a press or key, lands it at once.
 */
const CHARS = "-+:=*#%@/\\<>[]01";
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Decode({
  text,
  as: Tag = "span",
  className,
  duration,
  delay = 0,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  duration?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useIso(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const total = duration ?? Math.min(1100, 420 + text.length * 22);
    const order = [...text].map((c, i) => ({ c, i, at: (i / Math.max(1, text.length - 1)) * 0.72 }));
    const scramble = (p: number) =>
      order
        .map(({ c, at }) => {
          if (c === " " || p >= at + 0.28) return c;
          if (p < at) return p < at - 0.2 ? "\u00a0" : CHARS[(Math.random() * 4) | 0];
          return CHARS[(Math.random() * CHARS.length) | 0];
        })
        .join("");

    el.textContent = scramble(0);
    let raf = 0;
    let start = 0;
    let done = false;
    const land = () => {
      done = true;
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
    const tick = (t: number) => {
      if (done) return;
      if (!start) start = t + delay;
      const p = Math.max(0, (t - start) / total);
      if (p >= 1) return land();
      el.textContent = scramble(p);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    window.addEventListener("pointerdown", land, { once: true });
    window.addEventListener("keydown", land, { once: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", land);
      window.removeEventListener("keydown", land);
      el.textContent = text;
    };
  }, [text, duration, delay]);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text}
    </Tag>
  );
}
