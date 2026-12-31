"use client";

import { useRouter } from "next/navigation";
import { Drawing } from "@/components/drawing";
import { Button } from "@/components/ui";
import { MAKES } from "@/lib/site";

/** What Nihilum makes: three panels side by side. A click anywhere on one opens the contact form with that choice made. */
export function Offers() {
  const router = useRouter();
  return (
    <ul className="offers">
      {MAKES.map((m) => (
        <li
          key={m.id}
          className={`offer offer-${m.id}`}
          onClick={(e) => {
            if (!(e.target as Element).closest("a")) router.push(`/contact?for=${m.id}`);
          }}
        >
          <Drawing name={m.id} />
          <div className="offer-words">
            <h3 className="n-heading">{m.title}</h3>
            <p>{m.line}</p>
            <p className="n-small">{m.such}</p>
            <Button tone={m.id === "app" ? "red" : "black"} href={`/contact?for=${m.id}`} aria-label={`I want this: ${m.ask}`}>
              I want this
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
