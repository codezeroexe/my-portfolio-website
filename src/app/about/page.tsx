import type { Metadata } from "next";
import { ContactLine } from "@/components/contact-line";
import { Ripple } from "@/components/ui";
import { INTRO, MAKER, SKILLS } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <section>
        <h1 className="n-display">About</h1>
      </section>

      <section className="grid pairs">
        <div className="stack">
          <h2 className="n-heading">The brand</h2>
          <p>{INTRO}</p>
          <p>It works with startups, agencies, small businesses and individuals.</p>
        </div>
        <Ripple className="picture" zoom={3} aria-hidden />
      </section>

      <section className="grid pairs">
        <div className="stack">
          <h2 className="n-heading">The man behind the brand</h2>
          <h3 className="n-subheading">{MAKER.name}</h3>
          {MAKER.words.map((w) => (
            <p key={w}>{w}</p>
          ))}
        </div>
        <Ripple className="picture" tone="ink" zoom={5} aria-hidden />
      </section>

      <section>
        <dl className="grid">
          {MAKER.facts.map(([name, fact]) => (
            <div key={name}>
              <dt className="n-small n-quiet">{name}</dt>
              <dd>{fact}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="stack">
        <h2 className="n-heading">Skills</h2>
        <ul className="grid">
          {SKILLS.map((s) => (
            <li key={s.name}>
              <h3 className="n-subheading">{s.name}</h3>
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
