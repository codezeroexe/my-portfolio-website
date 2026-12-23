"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { dim } from "@/components/field/client";
import { GrainPicture } from "@/components/dg/grain-picture";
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
    addEventListener("keydown", go);
    return () => removeEventListener("keydown", go);
  }, [prev, next, router]);

  return (
    <>
      <div className="dg-project" data-view={view}>
        <h1 className="dg-title dg-set">{p.name}</h1>

        <div className="dg-view" key={view}>
          {view === "idea" && (
            <>
              {p.line && <p className="dg-lead dg-set max-w-md">{p.line}</p>}
              <p className="dg-copy dg-set mt-4 max-w-md" style={{ "--at": 1 } as React.CSSProperties}>
                {p.description}
              </p>
              <p className="dg-label dg-set mt-6" style={{ "--at": 2 } as React.CSSProperties}>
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
                  {label}
                </button>
              ))}
            </div>
          )}
          <a href={p.url || repoUrl(p.repo)} target="_blank" rel="noopener noreferrer" className="dg-bracket">
            {!p.url || p.url.includes("github.com") ? "Source" : "Visit"}
          </a>
        </div>
      </div>

      {next && (
        <nav aria-label="Projects" className="dg-turn">
          {prev && prev.repo !== next.repo && (
            <Link href={`/work/${prev.repo}`} className="dg-bracket text-quiet">
              {prev.name}
            </Link>
          )}
          <Link href={`/work/${next.repo}`} className="dg-bracket">
            {next.name}
          </Link>
        </nav>
      )}
    </>
  );
}
