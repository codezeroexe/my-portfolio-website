import type { Metadata } from "next";
import { ContactLine } from "@/components/contact-line";
import { Placeholder } from "@/components/placeholder";
import { INTRO, SKILLS } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <section>
        <h1>About</h1>
        <p>{INTRO}</p>
        <Placeholder>Picture</Placeholder>
      </section>

      <section>
        <h2>Who is behind it</h2>
        <p>[A short paragraph]</p>
      </section>

      <section>
        <h2>Skills</h2>
        <ul className="grid">
          {SKILLS.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <ul>
                {s.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Background</h2>
        <ul>
          <li>[Year, role or project]</li>
          <li>[Year, role or project]</li>
          <li>[Year, role or project]</li>
        </ul>
      </section>

      <section>
        <h2>Who it is for</h2>
        <ul>
          <li>Startups</li>
          <li>Agencies</li>
          <li>Small businesses</li>
          <li>Individuals</li>
        </ul>
      </section>

      <ContactLine />
    </>
  );
}
