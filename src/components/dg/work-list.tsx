"use client";

import Link from "next/link";
import { useEffect, useRef, useState, ViewTransition } from "react";
import { Arrow } from "@/components/dg/arrow";
import { DitherText } from "@/components/dg/dither-text";
import { Rise } from "@/components/dg/rise";
import { Steps } from "@/components/dg/steps";
import { projectView, show } from "@/components/field/client";
import type { Project } from "@/lib/projects";

/**
 * Every project by name, as large as the number of them allows. The one being
 * looked at owns the whole field.
 */
export function WorkList({ projects }: { projects: Project[] }) {
  const [on, setOn] = useState(0);
  const rest = useRef(0);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const p = projects[on];
  const n = projects.length;

  useEffect(() => {
    if (p) show({ ...projectView(p, on), quick: true });
  }, [p, on]);

  // only once the pointer rests on a name, so crossing the list changes nothing
  const look = (i: number, wait = 0) => {
    clearTimeout(rest.current);
    rest.current = window.setTimeout(setOn, wait, i);
  };
  useEffect(() => () => clearTimeout(rest.current), []);

  const key = (e: React.KeyboardEvent) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    if (!links.current.includes(document.activeElement as HTMLAnchorElement)) return look((on + d + n) % n);
    links.current[(on + d + n) % n]?.focus();
  };

  if (!p) return <p className="dg-copy">Nothing to show yet.</p>;
  return (
    <div className="dg-work" style={{ "--n": n } as React.CSSProperties} onKeyDown={key}>
      <ol className="dg-names dg-set">
        {projects.map((x, i) => (
          <li key={x.repo}>
            <Link
              ref={(el) => void (links.current[i] = el)}
              href={`/work/${x.repo}`}
              data-on={i === on || undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && look(i, 130)}
              onPointerLeave={() => clearTimeout(rest.current)}
              onFocus={() => look(i)}
            >
              <ViewTransition name={`name-${x.repo}`} share="dg-name" default="none">
                <span className="inline-block">
                  <DitherText>{x.name}</DitherText>
                </span>
              </ViewTransition>
              {/* a phone has no pointer to rest on a name, so each row says what it is */}
              <span className="dg-row-line">{x.line ?? x.description}</span>
              <span className="dg-row-arrow">
                <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="dg-about" key={p.repo}>
        <p className="dg-lead dg-set">{p.line ?? p.description}</p>
      </div>
      {n > 1 && (
        <div className="dg-turn dg-pane" role="group" aria-label="Choose a project">
          <Link className="dg-step dg-step-name" href={`/work/${p.repo}`}>
            <Rise />
            <Steps count={n} at={on} />
            <span>Open {p.name}</span>
          </Link>
          <button type="button" className="dg-step" aria-label="Previous project" onClick={() => look((on - 1 + n) % n)}>
            <Rise />
            <Arrow back />
          </button>
          <button type="button" className="dg-step" aria-label="Next project" onClick={() => look((on + 1) % n)}>
            <Rise />
            <Arrow />
          </button>
        </div>
      )}
    </div>
  );
}
