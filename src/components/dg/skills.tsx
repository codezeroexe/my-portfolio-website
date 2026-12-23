"use client";

import Link from "next/link";
import { useState } from "react";
import { pin } from "@/components/field/client";
import { repoUrl } from "@/lib/projects";
import { SKILLS, TOOLS } from "@/lib/site";

const USED = new Map(SKILLS.flatMap((s) => s.tools));

/** the tools, which are also what is falling. Press one and it rains nothing else. */
export function Skills({ shown }: { shown: { name: string; repo: string }[] }) {
  const [on, setOn] = useState("");
  const used = USED.get(on) ?? [];
  const press = (t: string) => {
    const to = t === on ? "" : t;
    setOn(to);
    pin(TOOLS.indexOf(to));
  };
  return (
    <div data-ui>
      <ul className="dg-skills">
        {SKILLS.map((s, i) => (
          <li key={s.name} className="dg-set" style={{ "--at": i + 1 } as React.CSSProperties}>
            <h2>{s.name}</h2>
            <div>
              <p>{s.line}</p>
              <div className="dg-tools">
                {s.tools.map(([t]) => (
                  <button key={t} type="button" aria-pressed={t === on} onClick={() => press(t)}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="dg-copy dg-used" aria-live="polite">
        {used.length > 0 && (
          <span key={on} className="dg-set">
            {on}, used in{" "}
            {used.map((repo, i) => {
              const p = shown.find((x) => x.repo === repo.toLowerCase());
              return (
                <span key={repo}>
                  {i > 0 && (i === used.length - 1 ? " and " : ", ")}
                  {p ? (
                    <Link href={`/work/${p.repo}`} className="dg-link">
                      {p.name}
                    </Link>
                  ) : (
                    <a href={repoUrl(repo)} target="_blank" rel="noopener noreferrer" className="dg-link">
                      {repo === "my-portfolio-website" ? "this site" : repo}
                    </a>
                  )}
                </span>
              );
            })}
          </span>
        )}
      </p>
    </div>
  );
}
