"use client";

import Link from "next/link";
import { useState } from "react";
import { pin } from "@/components/field/client";

/** the tools, which are also what is falling. Press one and it rains nothing else. */
export function Tools({ tools }: { tools: { name: string; used: { name: string; repo: string }[] }[] }) {
  const [on, setOn] = useState(-1);
  const used = tools[on]?.used ?? [];
  return (
    <div data-ui>
      <ul className="dg-tools" aria-label="Tools">
        {tools.map((t, i) => (
          <li key={t.name}>
            <button
              type="button"
              aria-pressed={i === on}
              onClick={() => {
                const to = i === on ? -1 : i;
                setOn(to);
                pin(to);
              }}
            >
              {t.name}
            </button>
          </li>
        ))}
      </ul>
      <p className="dg-copy mt-5 min-h-7" aria-live="polite">
        {used.length > 0 && (
          <span key={on} className="dg-set">
            Used in{" "}
            {used.map((u, i) => (
              <span key={u.repo}>
                {i > 0 && (i === used.length - 1 ? " and " : ", ")}
                <Link href={`/work/${u.repo}`} className="dg-link">
                  {u.name}
                </Link>
              </span>
            ))}
          </span>
        )}
      </p>
    </div>
  );
}
