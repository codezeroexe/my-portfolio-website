"use client";

import { useState } from "react";

/** copies its value; after the press it says what happened */
export function CopyButton({
  value,
  label = "Copy email",
  done: said = "Copied",
  className = "dg-bracket",
}: {
  value: string;
  label?: string;
  done?: string;
  className?: string;
}) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={className}
      title={`Copy ${value}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          window.location.href = `mailto:${value}`;
        }
      }}
    >
      <span aria-live="polite">{done ? said : label}</span>
    </button>
  );
}
