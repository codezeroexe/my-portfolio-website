"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, ViewTransition } from "react";
import { dim } from "@/components/field/client";
import { Arrow } from "@/components/dg/arrow";
import { DitherText } from "@/components/dg/dither-text";
import { GrainPicture } from "@/components/dg/grain-picture";
import { Rise } from "@/components/dg/rise";
import { repoUrl, type Project } from "@/lib/projects";

type View = "idea" | "how" | "screen";

/** one project, one screen. Views it has no content for are not offered. */
export function ProjectRoom({ p, prev, next }: { p: Project; prev?: Project; next?: Project }) {
  const [view, setView] = useState<View>("idea");
  const router = useRouter();
  const views: [View, string][] = [["idea", "The idea"]];
  if (p.points?.length) views.push(["how", "How it works"]);
  if (p.image?.src) views.push(["screen", "On screen"]);

  useEffect(() => dim(view === "screen"), [view]);

  useEffect(() => {
    const go = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || (e.target as Element).closest?.("[role=group]")) return;
      const to = { ArrowLeft: prev, ArrowRight: next }[e.key];
      if (to) router.push(`/work/${to.repo}`);
    };
    // on a phone, a sideways swipe does what the arrow keys do
    let from: Touch | null = null;
    const start = (e: TouchEvent) => void (from = e.touches.length === 1 ? e.touches[0] : null);
    const end = (e: TouchEvent) => {
      if (!from) return;
      const x = e.changedTouches[0].clientX - from.clientX, y = e.changedTouches[0].clientY - from.clientY;
      from = null;
      if (Math.abs(x) < 60 || Math.abs(x) < Math.abs(y) * 2) return;
      const to = x > 0 ? prev : next;
      if (to) router.push(`/work/${to.repo}`);
    };
    addEventListener("keydown", go);
    addEventListener("touchstart", start, { passive: true });
    addEventListener("touchend", end);
    return () => {
      removeEventListener("keydown", go);
      removeEventListener("touchstart", start);
      removeEventListener("touchend", end);
    };
  }, [prev, next, router]);

  return (
    <>
      <div className="dg-project" data-view={view}>
        <h1 className="dg-title" style={{ "--n": p.name.length } as React.CSSProperties}>
          <ViewTransition name={`name-${p.repo}`} share="dg-name" default="none">
            <span className="inline-block">
              <DitherText>{p.name}</DitherText>
            </span>
          </ViewTransition>
        </h1>

        <div className="dg-view" key={view}>
          {view === "idea" && (
            <>
              <p className="dg-lead dg-set max-w-md">{p.line || p.description}</p>
              <p className="dg-copy dg-set mt-2" style={{ "--at": 1 } as React.CSSProperties}>
                {p.topics.join(", ")}
              </p>
            </>
          )}
          {view === "how" && (
            <ul className="dg-points">
              {p.points!.slice(0, 4).map(([t, d], i) => (
                <li key={t} className="dg-set" style={{ "--at": i } as React.CSSProperties}>
                  <h2>{t}</h2>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
          )}
          {view === "screen" && p.image && <GrainPicture src={p.image.src} alt={p.image.alt} />}
        </div>

        <div className="dg-set mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ "--at": 3 } as React.CSSProperties}>
          {views.length > 1 && (
            <div role="group" aria-label="What to show" className="dg-switch">
              {views.map(([v, label]) => (
                <button key={v} type="button" aria-pressed={v === view} onClick={() => setView(v)}>
                  <Rise on={v === view} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          )}
          <a href={p.url || repoUrl(p.repo)} target="_blank" rel="noopener noreferrer" className="dg-btn">
            <span>{!p.url || p.url.includes("github.com") ? "Source" : "Visit"}</span>
          </a>
        </div>
      </div>

      {next && (
        <nav aria-label="Projects" className="dg-turn dg-pane">
          {prev && prev.repo !== next.repo && (
            <Link href={`/work/${prev.repo}`} className="dg-step" rel="prev">
              <Rise />
              <Arrow back />
              <span>{prev.name}</span>
            </Link>
          )}
          <Link href={`/work/${next.repo}`} className="dg-step" rel="next">
            <Rise />
            <span>{next.name}</span>
            <Arrow />
          </Link>
        </nav>
      )}
    </>
  );
}
