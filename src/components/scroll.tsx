"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { scroll } from "@/lib/scroll";

/** The site's own scroll bar (phones keep theirs) and the button back to the top. */
export function Scroll() {
  const path = usePathname();
  const bar = useRef<HTMLCanvasElement>(null);
  const grip = useRef<HTMLDivElement>(null);
  const up = useRef<HTMLButtonElement>(null);

  useEffect(() => scroll(bar.current!, grip.current!, up.current!), [path]);

  return (
    <>
      <div className="bar" aria-hidden>
        <canvas ref={bar} />
        <div ref={grip} />
      </div>
      <button ref={up} type="button" className="up" aria-label="Back to the top">
        <canvas />
      </button>
    </>
  );
}
