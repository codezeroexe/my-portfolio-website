import type { Metadata } from "next";
import { Portrait } from "@/components/portrait";
import { Start } from "@/components/start";
import { COMPANY, MAKER, SKILLS } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <Portrait>
        <h1>There is someone behind nothing</h1>
      </Portrait>

      <div className="both">
        <section className="company">
          <h2 className="large">The company</h2>
          {COMPANY.words.map((w) => (
            <p key={w}>{w}</p>
          ))}
          <dl>
            {COMPANY.numbers.map(([n, what]) => (
              <div key={what}>
                <dt>{what}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="maker">
          <h2 className="large">The maker</h2>
          {MAKER.words.map((w) => (
            <p key={w}>{w}</p>
          ))}
          <dl>
            {MAKER.facts.map(([name, fact]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{fact}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="skills">
        <h2 className="large">What fits in one mind</h2>
        <dl>
          {SKILLS.map((s) => (
            <div key={s.name}>
              <dt>{s.name}</dt>
              <dd>
                {s.tools.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Start />
    </>
  );
}
