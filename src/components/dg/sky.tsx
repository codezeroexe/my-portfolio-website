"use client";

import { useEffect, useState } from "react";
import { show } from "@/components/field/client";

const SKIES = ["hole", "orbit", "aurora", "tide", "koi", "drift"];

/** the home page's scene, and a way to change it */
export function Sky() {
  const [i, setI] = useState(0);
  useEffect(() => show({ scene: SKIES[i] }), [i]);
  return (
    <button type="button" className="dg-bracket text-quiet" onClick={() => setI((i + 1) % SKIES.length)}>
      Change the sky
    </button>
  );
}
