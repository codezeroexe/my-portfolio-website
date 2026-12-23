"use client";

import { useState } from "react";
import { NAME } from "@/lib/site";

/**
 * The name cut from square blocks, with a red one for the dot of the i. Under
 * the pointer the dot hops back over the letters, each gives way as it lands,
 * and it returns to its place. A hop always finishes, whatever the pointer does.
 */
export function Wordmark() {
  const [play, setPlay] = useState(false);
  return (
    <span className="dg-mark" data-play={play ? "" : undefined} onPointerEnter={() => setPlay(true)}>
      <span className="sr-only">{NAME}</span>
      <svg viewBox="0 0 30 10" fill="currentColor" aria-hidden>
        <path className="h" d="M0 0h3v10H0zM3.5 3.8H6v2.6H3.5zM6.5 0h3v10h-3z" />
        <path className="a" d="M11 3h4.2v2.2H11zM11 5.7h4.2V10H11zm1.7 1.5v1.3h1.4V7.2zM15.7 3h3v7h-3z" fillRule="evenodd" />
        <path className="r" d="M20.2 3h3v7h-3zM23.7 3h2.3v2.5h-2.3z" />
        <path d="M27 3h3v7h-3z" />
        <rect className="dot" x="27" y="0" width="3" height="2.5" onAnimationEnd={() => setPlay(false)} />
      </svg>
    </span>
  );
}
