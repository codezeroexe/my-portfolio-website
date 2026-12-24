"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, ViewTransition } from "react";
import { Arrow } from "@/components/dg/arrow";
import { DitherText } from "@/components/dg/dither-text";
import { Rise } from "@/components/dg/rise";
import { Steps } from "@/components/dg/steps";
import { LOOKS, show } from "@/components/field/client";
import { repoUrl, type Project } from "@/lib/projects";

type View = "idea" | "how";

/** one project, one screen. Views it has no content for are not offered. */
export function ProjectRoom({ p, at, count, prev, next }: { p: Project; at: number; count: number; prev?: Project; next?: Project }) {
  const [view, setView] = useState<View>("idea");
  const [look, setLook] = useState(p.scene);
  const router = useRouter();
  const views: [View, string][] = [["idea", "The idea"]];
  if (p.points?.length) views.push(["how", "How it works"]);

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
      <div className="dg-project">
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
              {p.about && (
                <p className="dg-copy dg-story dg-set" style={{ "--at": 1 } as React.CSSProperties}>
                  {p.about}
                </p>
              )}
              <p className="dg-copy dg-made dg-set" style={{ "--at": 2 } as React.CSSProperties}>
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
          {LOOKS[p.repo] && (
            <div role="group" aria-label="Visual to compare" className="dg-switch">
              {LOOKS[p.repo].map((scene, i) => (
                <button
                  key={scene}
                  type="button"
                  aria-pressed={scene === look}
                  onClick={() => {
                    setLook(scene);
                    show({ scene });
                  }}
                >
                  <Rise on={scene === look} />
                  <span>Visual {i + 1}</span>
                </button>
              ))}
            </div>
          )}
          <a href={p.url || repoUrl(p.repo)} target="_blank" rel="noopener noreferrer" className="dg-btn">
            <span>{!p.url || p.url.includes("github.com") ? "Source" : "Visit"}</span>
          </a>
        </div>
      </div>

      {next && <Turn prev={prev && prev.repo !== next.repo ? prev : undefined} next={next} at={at} count={count} />}
    </>
  );
}

/** where to go from here: the name of the project the pointer is on the way to, and two arrows */
function Turn({ prev, next, at, count }: { prev?: Project; next: Project; at: number; count: number }) {
  const [back, setBack] = useState(false);
  const to = back && prev ? prev : next;
  return (
    <nav aria-label="Projects" className="dg-turn dg-pane" onPointerLeave={() => setBack(false)}>
      <Link href={`/work/${to.repo}`} className="dg-step dg-step-name" tabIndex={-1} aria-hidden>
        <Rise />
        <Steps count={count} at={(at + (to === prev ? -1 : 1) + count) % count} />
        <span>{to.name}</span>
      </Link>
      {prev && (
        <Link
          href={`/work/${prev.repo}`}
          className="dg-step"
          rel="prev"
          aria-label={`Previous project: ${prev.name}`}
          onPointerEnter={() => setBack(true)}
          onFocus={() => setBack(true)}
          onBlur={() => setBack(false)}
        >
          <Rise />
          <Arrow back />
        </Link>
      )}
      <Link href={`/work/${next.repo}`} className="dg-step" rel="next" aria-label={`Next project: ${next.name}`} onPointerEnter={() => setBack(false)}>
        <Rise />
        <Arrow />
      </Link>
    </nav>
  );
}
