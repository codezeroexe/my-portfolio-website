"use client";

import Link from "next/link";
import { useEffect, useRef, useState, ViewTransition } from "react";
import { Letters } from "@/components/dg/letters";
import { slotView, show } from "@/components/field/client";
import type { Project } from "@/lib/projects";

/**
 * Every project by name, as large as the number of them allows. The one being
 * looked at owns the whole field. Left alone, the list walks through itself
 * once; any touch, key or pointer stops that.
 */
export function WorkList({ projects }: { projects: Project[] }) {
  const [on, setOn] = useState(0);
  const idle = useRef(true);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const p = projects[on];
  const n = projects.length;

  useEffect(() => {
    if (n) show({ ...slotView(on), quick: true });
  }, [n, on]);

  useEffect(() => {
    if (n < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    const t = setInterval(() => {
      if (document.hidden) return;
      if (!idle.current || ++i >= n) {
        clearInterval(t);
        if (idle.current) setOn(0);
        return;
      }
      setOn(i);
    }, 5200);
    return () => clearInterval(t);
  }, [n]);

  const look = (i: number) => {
    idle.current = false;
    setOn(i);
  };
  const key = (e: React.KeyboardEvent) => {
    const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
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
              onPointerEnter={(e) => e.pointerType === "mouse" && look(i)}
              onFocus={() => look(i)}
            >
              <ViewTransition name={`name-${x.repo}`} share="dg-name" default="none">
                <span className="inline-block">
                  <Letters>{x.name}</Letters>
                </span>
              </ViewTransition>
            </Link>
          </li>
        ))}
      </ol>
      <div className="dg-about" key={p.repo}>
        <p className="dg-lead dg-set">{p.line ?? p.description}</p>
      </div>
    </div>
  );
}
