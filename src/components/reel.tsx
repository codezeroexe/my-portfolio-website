"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { bleed } from "@/lib/bleed";
import { REEL } from "@/lib/site";

/* Play, Pause and Sound from the Nihilum icons; the cross is for sound that is off */
const PLAY = "M9 4V44L43 24L9 4Z";
const PAUSE = "M9 5H20V43H9ZM28 5H39V43H28Z";
const SPEAKER = "M4 16H14L26 5V43L14 32H4Z";
const WAVE = "M34.92 12.4Q39.25 17.59 39.25 24Q39.25 30.41 34.92 35.6L31.08 32.4Q34.25 28.59 34.25 24Q34.25 19.41 31.08 15.6Z";
const CROSS = "M31 19.5L33.5 17L38 21.5L42.5 17L45 19.5L40.5 24L45 28.5L42.5 31L38 26.5L33.5 31L31 28.5L35.5 24Z";

const Glyph = ({ d }: { d: string }) => (
  <svg viewBox="0 0 48 48" width="14" height="14" fill="currentColor" aria-hidden>
    <path d={d} />
  </svg>
);

/** The show reel: fills the first screen, runs out into the page below it and scrolls away. `children` is the line on it. Silent until someone asks for sound. */
export function Reel({ children }: { children: ReactNode }) {
  const video = useRef<HTMLVideoElement>(null);
  const fade = useRef<HTMLCanvasElement>(null);
  const level = useRef(0); // the volume now
  const [playing, setPlaying] = useState(true);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPlaying(false);
    if (video.current) video.current.currentTime = REEL.still;
  }, []);

  useEffect(() => {
    if (fade.current && video.current) return bleed(fade.current, video.current, REEL.poster);
  }, []);

  // The sound follows how much of the film can be seen. It always glides, and the film stops only once it is silent.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    let seen = 0;
    let frame = 0;
    let last = 0;

    const step = (now: number) => {
      const run = playing && seen > 0;
      const goal = run && sound ? seen * seen : 0;
      const passed = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      level.current += (goal - level.current) * (1 - Math.exp(-passed * (playing ? 2.5 : 14)));
      const there = Math.abs(goal - level.current) < 0.004;
      if (there) level.current = goal;
      v.volume = level.current;
      v.muted = !sound && level.current === 0;
      if (there && !run) v.pause();
      frame = there ? 0 : requestAnimationFrame(step);
    };
    const glide = () => {
      if (playing && seen > 0 && v.paused) {
        v.volume = level.current;
        v.muted = !sound; // React leaves this out of the HTML, and browsers only start silent films
        v.play().catch((why) => {
          if (why.name === "NotAllowedError") setPlaying(false); // as in low power mode
        });
      }
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    const eye = new IntersectionObserver(
      (all) => {
        seen = all[all.length - 1].intersectionRatio;
        glide();
      },
      { threshold: Array.from({ length: 41 }, (_, i) => i / 40) },
    );
    eye.observe(v);
    return () => {
      eye.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing, sound]);

  return (
    <>
      <video ref={video} className="reel" poster={REEL.poster} loop muted playsInline preload="auto" aria-label="Show reel">
        {REEL.files.map((f) => (
          <source key={f.src} {...f} />
        ))}
      </video>
      <canvas ref={fade} className="reel-fade" aria-hidden />
      <div className="reel-bar">
        {children}
        <div className="reel-controls">
          <button type="button" className="glass" aria-label={playing ? "Pause the reel" : "Play the reel"} onClick={() => setPlaying(!playing)}>
            <Glyph d={playing ? PAUSE : PLAY} />
          </button>
          <button type="button" className="glass" aria-label={sound ? "Turn the sound off" : "Turn the sound on"} onClick={() => setSound(!sound)}>
            <Glyph d={SPEAKER + (sound ? WAVE : CROSS)} />
          </button>
        </div>
      </div>
    </>
  );
}
