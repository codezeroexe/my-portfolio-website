import Link from "next/link";
import { ContactLine } from "@/components/contact-line";
import { Placeholder } from "@/components/placeholder";
import { ProjectList } from "@/components/project-list";
import { INTRO, LINE, REEL, SERVICES, STEPS } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section>
        <h1>{LINE}</h1>
        {REEL ? <video src={REEL} controls playsInline preload="metadata" /> : <Placeholder>Show reel</Placeholder>}
      </section>

      <section>
        <p>{INTRO}</p>
        <p>
          <Link href="/contact">Start a project</Link>
        </p>
      </section>

      <section>
        <h2>Work</h2>
        <ProjectList heading="h3" />
        <p>
          <Link href="/work">All work</Link>
        </p>
      </section>

      <section>
        <h2>Services</h2>
        <ul className="grid">
          {SERVICES.map((s) => (
            <li key={s.id}>
              <h3>
                <Link href={`/services#${s.id}`}>{s.name}</Link>
              </h3>
              <p>{s.line}</p>
            </li>
          ))}
        </ul>
      </section>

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

      <ContactLine />
    </>
  );
}
