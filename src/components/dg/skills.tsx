"use client";

import { useEffect, useRef, useState } from "react";
import { Rise } from "@/components/dg/rise";
import { pin } from "@/components/field/client";
import { SKILLS, TOOLS } from "@/lib/site";

/**
 * Every tool is a node in the web behind the page. Resting on one brings it
 * forward, and it stays there until another is chosen.
 */
export function Skills() {
  const [on, setOn] = useState("");
  const rest = useRef(0);
  useEffect(() => pin(TOOLS.indexOf(on)), [on]);
  useEffect(() => () => clearTimeout(rest.current), []);
  return (
    <ul className="dg-skills" data-ui>
      {SKILLS.map((s, i) => (
        <li key={s.name} className="dg-set" style={{ "--at": i + 1 } as React.CSSProperties}>
          <h2>{s.name}</h2>
          <p>{s.line}</p>
          <div className="dg-tools">
            {s.tools.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={t === on}
                onClick={() => setOn(t)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") rest.current = window.setTimeout(setOn, 120, t);
                }}
                onPointerLeave={() => clearTimeout(rest.current)}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOn(t)}
              >
                <Rise on={t === on} />
                <span>{t}</span>
              </button>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
