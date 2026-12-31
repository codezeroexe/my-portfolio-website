import type { Metadata } from "next";
import Link from "next/link";
import { ContactLine } from "@/components/contact-line";
import { PROJECTS } from "@/lib/projects";
import { MAKES, PRINCIPLES } from "@/lib/site";

export const metadata: Metadata = { title: "Approach" };

export default function Approach() {
  return (
    <>
      <section>
        <h1>Approach</h1>
        <p>What Nihilum makes, and how it is done.</p>
      </section>

      <section>
        <h2>How it is done</h2>
        <ol className="grid pairs">
          {PRINCIPLES.map((p) => (
            <li key={p.name}>
              <h3>{p.name}</h3>
              <p>{p.line}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>What it makes</h2>
        <ul className="grid">
          {MAKES.map((m) => (
            <li key={m.id} id={m.id}>
              <h3>{m.name}</h3>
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
