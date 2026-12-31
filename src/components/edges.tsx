"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { INK, RED } from "@/lib/drawing-kit";
import { grain } from "@/lib/grain";

const DEEP = 260; // the furthest the page can be pulled down

/** What shows beyond the page. Below the end the footer's black goes on. Above the top, what the page starts with comes apart
    into the particle gradient: the film on the front page, the colour of the page elsewhere. */
export function Edges() {
  const path = usePathname();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const main = document.querySelector("main");
    const sheet = box.current?.querySelector("canvas");
    const g = sheet?.getContext("2d");
    if (!box.current || !main || !sheet || !g) return;
    const holder = box.current;
    const fine = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const paper = getComputedStyle(document.body).backgroundColor;
    const first = () => {
      const c = main.firstElementChild ? getComputedStyle(main.firstElementChild).backgroundColor : "";
      return !c || c === "rgba(0, 0, 0, 0)" ? paper : c;
    };
    let [pull, frame, last, low] = [0, 0, 0, null as boolean | null];
    let mask: HTMLCanvasElement | undefined;
    let sharp = 1;

    const ground = () => {
      const now = scrollY > (root.scrollHeight - innerHeight) / 2;
      root.style.backgroundColor = now ? INK : first();
      if (now === low) return;
      low = now;
      // above the top the page is pulled by the code below, so the browser must not pull it too
      root.style.overscrollBehaviorY = !now && fine.matches ? "none" : "";
    };
    const prepare = () => {
      sharp = Math.min(2, devicePixelRatio || 1);
      const w = 1024;
      const h = DEEP * sharp;
      const turn = (Math.PI * 2) / w; // both sides of the picture meet, so it can stand side by side
      mask = grain(w, h, (x, y) => (y / h) * 1.25 - 0.12 + 0.13 * Math.sin(x * turn + 1) * Math.sin(x * turn * 2 + y / h) + 0.05 * Math.sin(x * turn * 5));
    };
    const paint = () => {
      if (!mask) prepare();
      const [w, h] = [innerWidth, DEEP];
      const [a, b] = [Math.round(w * sharp), Math.round(h * sharp)];
      if (sheet.width !== a || sheet.height !== b) [sheet.width, sheet.height] = [a, b];
      g.globalCompositeOperation = "copy";
      const film = document.querySelector<HTMLVideoElement>(".reel video.on") ?? document.querySelector<HTMLImageElement>(".reel img");
      const [fw, fh] = film instanceof HTMLVideoElement ? [film.videoWidth, film.videoHeight] : [film?.naturalWidth ?? 0, film?.naturalHeight ?? 0];
      const top = first();
      if (film && fw && fh) {
        // the film goes on upwards, mirrored at its edge
        const s = Math.max(a / fw, (innerHeight * sharp) / fh);
        g.setTransform(1, 0, 0, -1, 0, b);
        g.drawImage(film, (a - fw * s) / 2, (innerHeight * sharp - fh * s) / 2, fw * s, fh * s);
        g.setTransform(1, 0, 0, 1, 0, 0);
      } else {
        g.fillStyle = top;
        g.fillRect(0, 0, a, b);
      }
      g.globalCompositeOperation = "destination-in";
      g.fillStyle = g.createPattern(mask!, "repeat-x")!;
      g.fillRect(0, 0, a, b);
      g.globalCompositeOperation = "destination-over";
      g.fillStyle = film ? paper : top === "rgb(229, 48, 31)" ? INK : RED;
      g.fillRect(0, 0, a, b);
      g.globalCompositeOperation = "source-over";
    };
    const place = () => {
      const y = Math.round(pull * 2) / 2;
      main.style.transform = y ? `translateY(${y}px)` : "";
      holder.style.height = `${y}px`;
    };
    const run = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      pull *= Math.exp(-dt * 7);
      if (pull < 0.5) pull = 0;
      if (pull && document.querySelector(".reel video")) paint();
      place();
      frame = pull ? requestAnimationFrame(run) : 0;
    };
    const wheel = (e: WheelEvent) => {
      if (!fine.matches || e.ctrlKey || scrollY > 0) return;
      if (e.deltaY >= 0) {
        pull = Math.max(0, pull - e.deltaY);
        return;
      }
      for (let q = e.target as HTMLElement | null; q && q !== main; q = q.parentElement) if (q.scrollTop > 0) return; // a field that scrolls by itself
      const by = Math.min(120, -e.deltaY * (e.deltaMode ? 16 : 1));
      pull = Math.min(DEEP, pull + by * 0.45 * (1 - pull / DEEP) ** 2);
      if (!frame) {
        paint();
        last = performance.now();
        frame = requestAnimationFrame(run);
      }
    };
    const idle = setTimeout(() => fine.matches && !mask && prepare(), 1500);
    ground();
    addEventListener("scroll", ground, { passive: true });
    addEventListener("resize", ground);
    addEventListener("wheel", wheel, { passive: true });
    // some pages change their colour
    const colours = new MutationObserver(() => setTimeout(ground, 550));
    if (main.firstElementChild) colours.observe(main.firstElementChild, { attributes: true, attributeFilter: ["data-kind"] });
    return () => {
      clearTimeout(idle);
      cancelAnimationFrame(frame);
      colours.disconnect();
      removeEventListener("scroll", ground);
      removeEventListener("resize", ground);
      removeEventListener("wheel", wheel);
      pull = 0;
      place();
    };
  }, [path]);

  return (
    <div ref={box} className="beyond" aria-hidden>
      <canvas />
    </div>
  );
}
