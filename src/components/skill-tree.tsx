"use client";

import { useEffect, useRef } from "react";
import { SKILLS } from "@/lib/site";
import { tree } from "@/lib/tree";

/** Everything the maker works with, as a tree that reacts. The words are plain text; only the curves are drawn. */
export function SkillTree() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (box.current && canvas.current) return tree(box.current, canvas.current);
  }, []);
  return (
    <div ref={box} className="tree">
      <canvas ref={canvas} aria-hidden />
      <div className="root" aria-hidden />
      <ul>
        {SKILLS.map((s) => (
          <li key={s.name} className="group">
            <button type="button" className="branch">
              {s.name}
            </button>
            <ul>
              {s.tools.map(([tool, used]) => (
                <li key={tool} className="leaf">
                  {tool} {used && <small>{used}</small>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
