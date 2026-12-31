import Link from "next/link";
import { Placeholder } from "@/components/placeholder";
import { INTRO, LINE, REEL, SERVICES, VALUES } from "@/lib/site";

/** The front page says what Nihilum believes. The work has its own page. */
export default function Home() {
  return (
    <>
      <section>
        <h1>{LINE}</h1>
        {REEL ? <video src={REEL} controls playsInline preload="metadata" /> : <Placeholder>Show reel</Placeholder>}
      </section>

      <section>
        <p>{INTRO}</p>
      </section>

      <section>
        <h2>It starts with a blank page</h2>
        <p>No template and no theme. Everything on the page was put there on purpose.</p>
      </section>

      {VALUES.map((v) => (
        <section key={v.name} className="grid pairs">
          <div>
            <h2>{v.name}</h2>
            <p>{v.line}</p>
          </div>
          <Placeholder>Picture or animation</Placeholder>
        </section>
      ))}

      <section>
        <h2>What Nihilum makes</h2>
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
        <h2>[Closing line]</h2>
        <ul className="links">
          <li>
            <Link href="/work">See the work</Link>
          </li>
          <li>
            <Link href="/contact">Start a project</Link>
          </li>
        </ul>
      </section>
    </>
  );
}
