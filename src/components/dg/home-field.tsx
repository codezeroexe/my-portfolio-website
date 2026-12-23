"use client";

import { useEffect, useRef } from "react";
import { show } from "@/components/field/client";

/** the last screen of the main page; the field changes as it comes up */
export function HomeEnd({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const see = new IntersectionObserver(
      ([e]) => show(e.isIntersecting ? { scene: "passage", full: true } : { scene: "hole" }),
      { rootMargin: "-55% 0px -45% 0px" },
    );
    see.observe(el);
    return () => see.disconnect();
  }, []);
  return (
    <section ref={box} id="contact" className="dg-end dg-wrap">
      {children}
    </section>
  );
}
