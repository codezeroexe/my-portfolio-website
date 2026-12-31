import type { Metadata } from "next";
import { ContactLine } from "@/components/contact-line";
import { Placeholder } from "@/components/placeholder";
import { INTRO, MAKER, SKILLS } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <section>
        <h1>About</h1>
      </section>

      <section className="grid pairs">
        <div>
          <h2>The brand</h2>
          <p>{INTRO}</p>
          <p>It works with startups, agencies, small businesses and individuals.</p>
        </div>
        <Placeholder>Picture</Placeholder>
      </section>

      <section className="grid pairs">
        <div>
          <h2>The man behind the brand</h2>
          <h3>{MAKER.name}</h3>
          {MAKER.words.map((w) => (
            <p key={w}>{w}</p>
          ))}
        </div>
        <Placeholder>Picture</Placeholder>
      </section>

      <section>
        <dl className="grid">
          {MAKER.facts.map(([name, fact]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{fact}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2>Skills</h2>
        <ul className="grid">
          {SKILLS.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <ul>
                {s.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <ContactLine />
    </>
  );
}
