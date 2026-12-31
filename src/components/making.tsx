"use client";

import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { cutaway, DIAL, LAST, made, PUSH, settled, type Timer } from "@/lib/making";

const DRAW = { made, cutaway };

/** A drawing that follows the texts beside it as they scroll. The timer it ends with is real. */
export function Making({ kind, steps }: { kind: keyof typeof DRAW; steps: readonly { name: string; line: string }[] }) {
  const root = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLCanvasElement>(null);
  const push = useRef<HTMLButtonElement>(null);
  const dial = useRef<HTMLDivElement>(null);
  const timer = useRef<Timer>({ minutes: 25, left: 1500, running: false, over: 0 });
  const ends = useRef(0);
  const dirty = useRef(true);
  const [minutes, setMinutes] = useState(25);
  const [state, setState] = useState<"still" | "running" | "over">("still");

  const set = (m: number) => {
    m = Math.max(1, Math.min(60, Math.round(m)));
    timer.current = { minutes: m, left: m * 60, running: false, over: 0 };
    dirty.current = true;
    setMinutes(m);
    setState("still");
  };
  const press = () => {
    const q = timer.current;
    if (q.over) return set(q.minutes);
    q.running = !q.running;
    if (q.running) ends.current = Date.now() + q.left * 1000;
    dirty.current = true;
    setState(q.running ? "running" : "still");
  };
  const key = (e: KeyboardEvent) => {
    const by = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 }[e.key];
    if (!by) return;
    e.preventDefault();
    set(minutes + by);
  };

  useEffect(() => {
    const canvas = sheet.current;
    const box = root.current;
    const g = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !box || !g) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let [w, px, u, frame, last, beat] = [0, 1, NaN, 0, 0, -1];

    const goal = () => {
      const r = box.getBoundingClientRect();
      const words = box.querySelector("ol")?.getBoundingClientRect() ?? r;
      const line = innerWidth > 900 ? innerHeight / 2 : innerHeight * 0.76;
      return Math.max(-1, Math.min(LAST, ((line - words.top) / words.height) * (LAST + 1) - 0.5));
    };
    const run = (now: number) => {
      frame = requestAnimationFrame(run);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const to = goal();
      if (Number.isNaN(u) || calm.matches) {
        if (u !== to) dirty.current = true;
        u = to;
      } else if (Math.abs(to - u) > 0.0004) {
        u += (to - u) * (1 - Math.exp(-dt * 9));
        dirty.current = true;
      }
      const q = timer.current;
      if (q.running) {
        const left = Math.max(0, (ends.current - Date.now()) / 1000);
        if (Math.ceil(left) !== Math.ceil(q.left)) dirty.current = true;
        q.left = left;
        if (!left) {
          q.running = false;
          q.over = 0.001;
          setState("over");
        }
      } else if (q.over && q.over < 4) {
        q.over += dt;
        dirty.current = true;
      }
      // the hand is never quite still while it sketches
      const b = calm.matches ? 0 : Math.floor(now / 90);
      if (b !== beat && kind === "made" && u < 2) dirty.current = true;
      beat = b;
      if (!dirty.current || !w) return;
      dirty.current = false;
      DRAW[kind]({ g, w, px, u, beat, timer: { ...q, left: Math.ceil(q.left) } });
      const live = u > LAST - 0.25;
      if (box.dataset.live !== String(live)) box.dataset.live = String(live);
    };
    const size = new ResizeObserver(() => {
      const [a, b] = [canvas.clientWidth, canvas.clientHeight];
      if (!a || !b) return;
      const sharp = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(a * sharp);
      canvas.height = Math.round(b * sharp);
      g.setTransform(canvas.height / 900, 0, 0, canvas.height / 900, 0, 0);
      px = 900 / b;
      w = a * px;
      dirty.current = true;
      // the real controls lie exactly on the drawn ones
      const at = settled(w);
      const place = (el: HTMLElement | null, x: number, y: number, c: number, d: number) => {
        if (el) el.style.cssText = `left:${(at.x + x * at.s) / px}px;top:${(at.y + y * at.s) / px}px;width:${(c * at.s) / px}px;height:${(d * at.s) / px}px`;
      };
      place(push.current, PUSH.x, PUSH.y, PUSH.w, PUSH.h);
      place(dial.current, DIAL.x - DIAL.r - 16, DIAL.y - DIAL.r - 16, DIAL.r * 2 + 32, DIAL.r * 2 + 32);
    });
    size.observe(canvas);
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting || timer.current.running) frame = requestAnimationFrame(run);
    });
    seen.observe(box);
    document.fonts.ready.then(() => (dirty.current = true));
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
    };
  }, [kind]);

  const turn = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const r = e.currentTarget.getBoundingClientRect();
    const v = Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) / (Math.PI * 2);
    const m = Math.round(((v + 1) % 1) * 60) % 60 || 60;
    if (m !== timer.current.minutes || timer.current.running) set(m);
  };

  return (
    <div ref={root} className="making" data-live="false">
      <ol>
        {steps.map((s) => (
          <li key={s.name}>
            <h2 className="large">{s.name}</h2>
            <p>{s.line}</p>
          </li>
        ))}
      </ol>
      <div className="making-sheet">
        <canvas ref={sheet} aria-hidden />
        <div
          ref={dial}
          className="making-dial"
          role="slider"
          tabIndex={0}
          aria-label="Minutes"
          aria-valuemin={1}
          aria-valuemax={60}
          aria-valuenow={minutes}
          onKeyDown={key}
          onPointerDown={turn}
          onPointerMove={turn}
        />
        <button ref={push} type="button" onClick={press} aria-label={state === "over" ? "Again" : state === "running" ? "Stop the timer" : "Start the timer"} />
        <p className="making-say" role="status">
          {state === "over" ? "Nothing. The time is up." : ""}
        </p>
      </div>
    </div>
  );
}
