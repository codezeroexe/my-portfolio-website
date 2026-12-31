"use client";

import { useEffect, useRef, useState } from "react";
import { Switch } from "@/components/ui";
import { REEL } from "@/lib/site";

/** The show reel: fills the first screen and scrolls away with it. Silent until someone asks for sound. */
export function Reel() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPlaying(false);
    if (video.current) video.current.currentTime = REEL.still;
  }, []);

  // runs only while it can be seen
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = !sound; // React leaves this out of the HTML, and browsers only start silent films
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || !playing) v.pause();
      else
        v.play().catch((why) => {
          if (why.name === "NotAllowedError") setPlaying(false); // as in low power mode
        });
    });
    seen.observe(v);
    return () => seen.disconnect();
  }, [playing, sound]);

  return (
    <>
      <video ref={video} className="reel" poster={REEL.poster} loop muted playsInline preload="auto" aria-label="Show reel">
        {REEL.files.map((f) => (
          <source key={f.src} {...f} />
        ))}
      </video>
      <div className="reel-controls plate">
        <Switch label="Play" checked={playing} onChange={setPlaying} />
        <Switch label="Sound" checked={sound} onChange={setSound} />
      </div>
    </>
  );
}
