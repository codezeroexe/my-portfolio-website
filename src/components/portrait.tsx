"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { portrait } from "@/lib/portrait";

/** The top of the About page. `children` are the words beside the picture. */
export function Portrait({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const place = useRef<HTMLButtonElement>(null);
  const live = useRef<ReturnType<typeof portrait>>(null);
  const [photo, setPhoto] = useState(false);
  const [plain, setPlain] = useState(false); // no WebGL: just the photo

  useEffect(() => {
    if (!canvas.current || !place.current) return;
    live.current = portrait(canvas.current, place.current);
    setPlain(!live.current);
    return () => live.current?.stop();
  }, []);

  return (
    <section
      className="about-head"
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const box = e.currentTarget.getBoundingClientRect();
        live.current?.point(e.clientX - box.left, e.clientY - box.top);
      }}
      onPointerLeave={() => live.current?.point()}
    >
      <canvas ref={canvas} aria-hidden />
      {children}
      <p className="about-hint" aria-hidden>
        {photo ? "That is Hari. Click again to undo." : "Click to see who."}
      </p>
      <button
        ref={place}
        type="button"
        aria-pressed={photo}
        aria-label="Show the photo of Hari, who is taking a picture of you with a phone"
        onClick={() => {
          live.current?.turn(photo ? 0 : 1);
          setPhoto(!photo);
        }}
      >
        {plain && <img src="/about/hari.webp" alt="" />}
      </button>
    </section>
  );
}
