"use client";

import { usePathname, useRouter } from "next/navigation";
import { startTransition, useEffect, useLayoutEffect, useRef } from "react";
import { covered, settled } from "@/components/field/client";
import { calm, ticker } from "./grain";
import { isProject, passage, type Phase } from "./passage";

const CLOSE = 0.27, OPEN = 0.42, PASS = 0.5; // seconds
const PATIENCE = 0.8; // for the page's visual, once the page is there
const LIMIT = 4; // a page that takes longer than this is not waited for

/**
 * The way from page to page. A link closes the screen in grain, the page
 * changes behind it, and the screen opens again, in a shape of the page's own.
 * A project opens at once, since its name travels there; the cut only passes
 * over it. Back and forward open without closing first.
 */
export function Passages() {
  const box = useRef<HTMLCanvasElement>(null);
  const path = usePathname(), router = useRouter();
  const arrive = useRef<(path: string) => void>(undefined);
  const seen = useRef(path);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let paint: ReturnType<typeof passage> | null = null;
    let phase: Phase = "close", p = 0, held = 0, to = "", here = "";

    const begin = (where: string, how: Phase) => {
      const cell = innerWidth < 760 ? 5 : 7; // css pixels
      const w = Math.ceil(innerWidth / cell), h = Math.ceil(innerHeight / cell);
      if (how !== "open" || !paint || !to) {
        el.width = w;
        el.height = h;
        el.style.width = `${w * cell}px`;
        el.style.height = `${h * cell}px`;
        paint = passage(el, where);
      }
      phase = how;
      p = held = 0;
      paint!(how, 0);
      el.hidden = false;
      run.start();
    };
    const end = () => {
      el.hidden = true;
      paint = null;
      to = here = "";
      delete document.documentElement.dataset.covered;
      covered(false);
      return false;
    };
    const run = ticker((dt) => {
      if (!paint) return false;
      if (phase === "close" && p >= 1) {
        // closed, and waiting for the page
        held += dt;
        if (here ? settled() || held > PATIENCE : held > LIMIT) begin(here || to, "open");
        return true;
      }
      p = Math.min(1, p + dt / (phase === "close" ? CLOSE : phase === "open" ? OPEN : PASS));
      paint(phase, phase === "open" ? 1 - (1 - p) ** 2 : p * p * (3 - 2 * p));
      if (p < 1) return true;
      if (phase !== "close") return end();
      const href = to;
      covered(true);
      document.documentElement.dataset.covered = "";
      startTransition(() => router.push(href));
      return true;
    });

    arrive.current = (now) => {
      if (calm()) return void end();
      if (isProject(now) && !to) return begin(now, "pass");
      if (phase === "close" && to) {
        // closed already: it opens once the visual is there
        here = now;
        held = 0;
      } else begin(now, "open");
    };
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || calm()) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target || a.hasAttribute("download") || a.origin !== location.origin) return;
      if (a.pathname === location.pathname || isProject(a.pathname) || /^\/(studio|api)/.test(a.pathname) || /\.\w+$/.test(a.pathname)) return;
      e.preventDefault(); // Next leaves the link alone then
      const free = !to, turning = phase === "close" && p < 1;
      if (free || turning) to = a.pathname + a.search + a.hash; // the last link pressed wins
      if (free) begin(a.pathname, "close");
    };
    document.addEventListener("click", click, true);
    return () => {
      document.removeEventListener("click", click, true);
      run.stop();
      end();
      arrive.current = undefined;
    };
  }, [router]);

  // before the new page is painted, so that it is never seen uncovered
  useLayoutEffect(() => {
    if (seen.current === path) return;
    seen.current = path;
    arrive.current?.(path);
  }, [path]);

  return <canvas ref={box} className="dg-passage" hidden aria-hidden />;
}
