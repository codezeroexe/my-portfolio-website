import type { Metadata } from "next";
import { ContactLine } from "@/components/contact-line";
import { Placeholder } from "@/components/placeholder";
import { QUESTIONS, SERVICES, STEPS } from "@/lib/site";

export const metadata: Metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <section>
        <h1>Services</h1>
        <p>[One sentence on the services]</p>
      </section>

      {SERVICES.map((s) => (
        <section key={s.id} id={s.id} className="grid pairs">
          <div>
            <h2>{s.name}</h2>
            <p>{s.line}</p>
            <h3>What is included</h3>
            <ul>
              <li>[Item]</li>
              <li>[Item]</li>
              <li>[Item]</li>
            </ul>
          </div>
          <Placeholder>Picture</Placeholder>
        </section>
      ))}

      <section>
        <h2>How it works</h2>
        <ol className="grid">
          {STEPS.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.line}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>Questions</h2>
        {QUESTIONS.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <ContactLine />
    </>
  );
}
