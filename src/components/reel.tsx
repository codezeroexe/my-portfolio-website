"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { bleed } from "@/lib/bleed";
import { reel, SHAPES } from "@/lib/reel";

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
  const film = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLImageElement>(null);
  const fade = useRef<HTMLCanvasElement>(null);
  const live = useRef<ReturnType<typeof reel>>(null);
  const [playing, setPlaying] = useState(true);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    if (!film.current || !first.current || !fade.current) return;
    const below = bleed(fade.current, film.current, first.current);
    const it = reel(film.current, { playing: setPlaying, sound: setSound, took: below.film });
    live.current = it;
    return () => {
      it.stop();
      below.stop();
    };
  }, []);

  return (
    <>
      <div ref={film} className="reel" role="img" aria-label="Show reel">
        <picture>
          {["still", "first"].flatMap((kind) =>
            SHAPES.map(([name, q]) => {
              const media = [kind === "still" && "(prefers-reduced-motion: reduce)", q !== "all" && q].filter(Boolean).join(" and ");
              return media && <source key={kind + name} media={media} srcSet={`/reel/${kind}-${name}.jpg`} />;
            }),
          )}
          <img ref={first} src="/reel/first-phone.jpg" alt="" fetchPriority="high" decoding="async" />
        </picture>
      </div>
      <canvas ref={fade} className="reel-fade" aria-hidden />
      <div className="reel-grain" aria-hidden />
      <div className="reel-bar">
        {children}
        <div className="reel-controls">
          <button type="button" className="glass" aria-label={playing ? "Pause the reel" : "Play the reel"} onClick={() => live.current?.play()}>
            <Glyph d={playing ? PAUSE : PLAY} />
          </button>
          <button type="button" className="glass" aria-label={sound ? "Turn the sound off" : "Turn the sound on"} onClick={() => live.current?.sound()}>
            <Glyph d={SPEAKER + (sound ? WAVE : CROSS)} />
          </button>
        </div>
      </div>
    </>
  );
}
