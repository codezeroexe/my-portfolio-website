import type { Metadata } from "next";
import Link from "next/link";
import { ContactLine } from "@/components/contact-line";
import { Accordion } from "@/components/ui";
import { PROJECTS } from "@/lib/projects";
import { MAKES, PRINCIPLES } from "@/lib/site";

export const metadata: Metadata = { title: "Approach" };

export default function Approach() {
  return (
    <>
      <section className="stack">
        <h1 className="n-display">Approach</h1>
        <p>What Nihilum makes, and how it is done.</p>
      </section>

      <section className="stack">
        <h2 className="n-heading">How it is done</h2>
        <Accordion items={PRINCIPLES.map((p) => ({ title: p.name, text: p.line }))} open={[0]} />
      </section>

      <section className="stack">
        <h2 className="n-heading">What it makes</h2>
        <ul className="grid">
          {MAKES.map((m) => (
            <li key={m.id} id={m.id}>
              <h3 className="n-subheading">{m.name}</h3>
              <p>{m.line}</p>
              {m.proof.length > 0 ? (
                <ul>
                  {PROJECTS.filter((p) => (m.proof as string[]).includes(p.slug)).map((p) => (
                    <li key={p.slug}>
                      <Link href={`/work/${p.slug}`}>{p.name}</Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>This site is one of them.</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <ContactLine />
    </>
  );
}
