"use client";

import { useEffect, useRef } from "react";
import { NEVER } from "@/lib/site";

/** What Nihilum does not do. Each line is crossed out as it comes into view. */
export function Never() {
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const seen = new IntersectionObserver(
      (all) => {
        for (const e of all) if (e.isIntersecting) (e.target as HTMLElement).dataset.on = "true";
      },
      { rootMargin: "0px 0px -28% 0px" },
    );
    for (const li of ref.current?.children ?? []) seen.observe(li);
    return () => seen.disconnect();
  }, []);
  return (
    <section className="never">
      <h2>What we do not do</h2>
      <ul ref={ref}>
        {NEVER.map((n) => (
          <li key={n}>
            <span>{n}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
