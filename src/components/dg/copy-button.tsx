"use client";

import { useEffect, useRef, useState } from "react";
import { press } from "@/components/field/client";

/** copies its value, says so with a burst of grain, and sends a pulse through the scene */
export function CopyButton({
  value,
  label = "Copy email",
  className = "dg-btn",
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [done, setDone] = useState(0);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      type="button"
      className={`${className} dg-copy-btn`}
      title={`Copy ${value}`}
      data-done={done ? "" : undefined}
      onClick={async (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        press(r.left + r.width / 2, r.top + r.height / 2);
        try {
          await navigator.clipboard.writeText(value);
          setDone((n) => n + 1);
          clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setDone(0), 1600);
        } catch {
          window.location.href = `mailto:${value}`;
        }
      }}
    >
      <span className="dg-swap">
        <span aria-hidden={done > 0}>{label}</span>
        <span aria-hidden={!done}>Copied</span>
      </span>
      <span className="sr-only" role="status">{done ? "Copied" : ""}</span>
      {done > 0 && (
        <span key={done} className="dg-burst" aria-hidden>
          {Array.from({ length: 18 }, (_, i) => (
            <i key={i} style={{ "--a": `${i * 20 + (i % 3) * 7}deg`, "--d": `${34 + ((i * 17) % 40)}px` } as React.CSSProperties} />
          ))}
        </span>
      )}
    </button>
  );
}
