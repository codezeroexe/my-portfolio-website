import type { Metadata } from "next";
import Link from "next/link";
import { Drawing } from "@/components/drawing";
import { Portrait } from "@/components/portrait";
import { PuneTime } from "@/components/pune-time";
import { SkillTree } from "@/components/skill-tree";
import { Start } from "@/components/start";
import { COMPANY, FACTS, MAKER } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

/** A name, the way a dictionary would print it. */
function Say({ name, sound, spelled, what }: typeof COMPANY.say) {
  return (
    <p className="say">
      <b>{name}</b> <span aria-hidden>/{sound}/</span> <span>{spelled}</span> <i>{what}</i>
    </p>
  );
}

export default function About() {
  return (
    <>
      <Portrait>
        <h1>There is someone behind nothing</h1>
        <div className="company">
          <h2>The company</h2>
          <Say {...COMPANY.say} />
          <p>{COMPANY.line}</p>
          <dl>
            {COMPANY.numbers.map(([n, what]) => (
              <div key={what}>
                <dt>{what}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="maker">
          <h2>The maker</h2>
          <Say {...MAKER.say} />
          <p>{MAKER.line}</p>
          <dl>
            <div>
              <dt>Pune, right now</dt>
              <dd>
                <PuneTime />
              </dd>
            </div>
          </dl>
        </div>
      </Portrait>

      <ul className="facts">
        {FACTS.map((f) => (
          <li key={f.id} className={f.id}>
            <Drawing name={f.id} />
            <div>
              <p className="kind">{f.kind}</p>
              <h2>{"href" in f ? <Link href={f.href}>{f.title}</Link> : f.title}</h2>
              <p>{f.line}</p>
            </div>
          </li>
        ))}
      </ul>

      <section className="skills">
        <h2 className="large">What fits in one mind</h2>
        <SkillTree />
      </section>

      <Start />
    </>
  );
}
