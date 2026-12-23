"use client";

import { useEffect, useRef } from "react";
import { show } from "@/components/field/client";
import { NAME } from "@/lib/site";

/** the last screen of the main page; the field changes to the name in metal as it comes up */
export function HomeEnd({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const see = new IntersectionObserver(
      ([e]) => show(e.isIntersecting ? { scene: "metal", word: NAME, full: true, fx: 0.5, fy: 0.63, fyNarrow: 0.56 } : { scene: "hole" }),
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
