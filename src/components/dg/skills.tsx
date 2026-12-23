"use client";

import { useEffect, useState } from "react";
import { pin } from "@/components/field/client";
import { SKILLS, TOOLS } from "@/lib/site";

/** every tool is a thread in the loom behind the page; pointing at one pulls it tight */
export function Skills() {
  const [held, setHeld] = useState("");
  const [over, setOver] = useState("");
  const on = over || held;
  useEffect(() => pin(TOOLS.indexOf(on)), [on]);
  return (
    <ul className="dg-skills" data-ui data-busy={on ? "" : undefined}>
      {SKILLS.map((s, i) => (
        <li key={s.name} className="dg-set" style={{ "--at": i + 1 } as React.CSSProperties}>
          <h2>{s.name}</h2>
          <p>{s.line}</p>
          <div className="dg-tools">
            {s.tools.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={t === held}
                data-on={t === on ? "" : undefined}
                style={{ "--dye": `var(--dye-${Math.round((TOOLS.indexOf(t) / (TOOLS.length - 1)) * 4)})` } as React.CSSProperties}
                onClick={() => setHeld(t === held ? "" : t)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOver(t)}
                onPointerLeave={() => setOver("")}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOver(t)}
                onBlur={() => setOver("")}
              >
                {t}
              </button>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
