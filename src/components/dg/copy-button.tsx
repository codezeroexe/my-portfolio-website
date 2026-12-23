"use client";

import { useEffect, useRef, useState } from "react";
import { press } from "@/components/field/client";
import { copy } from "@/lib/copy";

/** an address and the word Copy: pressing either copies it, and the word says so */
export function CopyButton({ value, className = "" }: { value: string; className?: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      type="button"
      className={`dg-nav dg-copy-btn ${className}`}
      aria-label={`Copy ${value}`}
      data-done={done ? "" : undefined}
      onClick={async (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        press(r.left + r.width / 2, r.top + r.height / 2);
        if (!(await copy(value))) return;
        setDone(true);
        clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setDone(false), 1800);
      }}
    >
      <span>{value}</span>
      <span className="dg-swap">
        <span aria-hidden={done}>Copy</span>
        <span aria-hidden={!done}>Copied</span>
      </span>
      <span className="sr-only" role="status">{done ? "Copied" : ""}</span>
    </button>
  );
}
