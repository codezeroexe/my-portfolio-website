"use client";

import { useEffect, useRef, useState } from "react";
import { Rise } from "@/components/dg/rise";
import { Mark } from "@/components/dg/socials";
import { copy } from "@/lib/copy";

/** an address and the word Copy: pressing either copies it, and the word says so. `tile` gives it the ground, the mark and the red of the social links. */
export function CopyButton({ value, className = "", tile = false }: { value: string; className?: string; tile?: boolean }) {
  const [done, setDone] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      type="button"
      className={`dg-nav dg-copy-btn ${tile ? "dg-copy-tile" : ""} ${className}`}
      aria-label={`Copy ${value}`}
      data-done={done ? "" : undefined}
      onClick={async () => {
        if (!(await copy(value))) return;
        setDone(true);
        clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setDone(false), 1800);
      }}
    >
      {tile && (
        <>
          <Rise on={done} />
          <Mark label="Gmail" />
        </>
      )}
      <span>{value}</span>
      <span className="dg-swap">
        <span aria-hidden={done}>Copy</span>
        <span aria-hidden={!done}>Copied</span>
      </span>
      <span className="sr-only" role="status">{done ? "Copied" : ""}</span>
    </button>
  );
}
