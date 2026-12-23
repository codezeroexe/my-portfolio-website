"use client";

import { press } from "@/components/field/client";
import { EMAIL } from "@/lib/site";

/** opens a mail, and sends a pulse through the scene */
export function WriteButton() {
  return (
    <a href={`mailto:${EMAIL}`} className="dg-btn" data-main onClick={(e) => {
      const r = e.currentTarget.getBoundingClientRect();
      press(r.left + r.width / 2, r.top + r.height / 2);
    }}>
      Write to me
    </a>
  );
}
