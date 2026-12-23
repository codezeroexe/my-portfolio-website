"use client";

import { Bricolage_Grotesque, Syne, Unbounded } from "next/font/google";
import { useState } from "react";
import { Scene } from "@/components/field/scene";

// temporary: three rough heroes to choose from
const storm = Bricolage_Grotesque({ subsets: ["latin"], weight: "800" });
const swarm = Unbounded({ subsets: ["latin"], weight: "700" });
const sun = Syne({ subsets: ["latin"], weight: "800" });
const HEROES = [
  { name: "Storm", scene: "storm", font: storm.className, size: "min(25vw, 48dvh)" },
  { name: "Swarm", scene: "swarm", font: swarm.className, size: "min(18vw, 36dvh)" },
  { name: "Sun", scene: "sun", font: sun.className, size: "min(22vw, 42dvh)" },
];

export default function Heroes() {
  const [on, setOn] = useState(1);
  const h = HEROES[on];
  return (
    <div className="dg-room dg-wrap justify-end">
      <Scene scene={h.scene} />
      <h1 className={h.font} style={{ fontSize: h.size, lineHeight: 0.9, letterSpacing: "-0.06em" }}>
        Hari
      </h1>
      <p className="dg-lead mt-6">AI developer and web designer.</p>
      <div className="dg-switch mt-8 self-start" role="group" aria-label="Hero">
        {HEROES.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
            {x.name}
          </button>
        ))}
      </div>
    </div>
  );
}
