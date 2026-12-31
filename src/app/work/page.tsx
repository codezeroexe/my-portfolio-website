import type { Metadata } from "next";
import { Drawing } from "@/components/drawing";
import { Start } from "@/components/start";
import { Button } from "@/components/ui";
import { MORE_PROJECTS, PROJECTS } from "@/lib/projects";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <>
      <section className="work-head">
        <h1 className="large">What nothing became</h1>
        <p>Each of these was a blank page first. One of them now talks back.</p>
      </section>

      <div className="steps works">
        {PROJECTS.map((p) => (
          <section key={p.slug} className={`value ${p.slug}`}>
            <div className="value-words">
              <p className="kind">{p.kind}</p>
              <h2 className="large">{p.name}</h2>
              <p className="n-heading">{p.line}</p>
              <p className="more">{p.more}</p>
              <Button href={`/work/${p.slug}`}>{`Look inside ${p.name}`}</Button>
            </div>
            <Drawing name={p.slug} />
          </section>
        ))}
      </div>

      <section className="missing">
        <h2 className="large">And the rest</h2>
        <p>Research, security, a live game and a hundred thousand opinions. Nobody asked for a range. There is one.</p>
        <ul className="rest">
          {MORE_PROJECTS.map((p) => (
            <li key={p.slug}>
              <Drawing name={p.slug} />
              <p className="kind">{p.kind}</p>
              <h3 className="n-subheading">
                <a href={p.code}>{p.name}</a>
              </h3>
              <p>{p.line}</p>
            </li>
          ))}
        </ul>
      </section>

      <Start />
    </>
  );
}
