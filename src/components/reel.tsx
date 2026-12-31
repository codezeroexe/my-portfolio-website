"use client";

import { useEffect, useRef, useState } from "react";
import { REEL } from "@/lib/site";

/** The show reel: fills the window behind the front page. Silent until someone asks for sound. */
export function Reel() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true; // React leaves this out of the HTML, and browsers only start silent films
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) v.currentTime = REEL.still;
    else v.play().catch(() => {}); // refused, as in low power mode: the Play button is there
  }, []);

  const play = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const hear = () => {
    const v = video.current;
    if (!v) return;
    v.muted = sound;
    setSound(!sound);
  };

  return (
    <>
      <video
        ref={video}
        className="reel"
        poster={REEL.poster}
        loop
        muted
        playsInline
        preload="auto"
        aria-label="Show reel"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {REEL.files.map((f) => (
          <source key={f.src} {...f} />
        ))}
      </video>
      <p className="reel-controls">
        <button type="button" onClick={play}>
          {playing ? "Pause" : "Play"}
        </button>
        <button type="button" onClick={hear}>
          {sound ? "Sound off" : "Sound on"}
        </button>
      </p>
    </>
  );
}
