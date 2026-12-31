import { Reel } from "@/components/reel";
import { Button, Card, Ripple } from "@/components/ui";
import { INTRO, LINE, MAKES, VALUES } from "@/lib/site";

const TONES = ["ink", "red", "blue"] as const;

/** The front page says what Nihilum believes. The work has its own page. */
export default function Home() {
  return (
    <>
      <div className="opening">
        <Reel />
        <h1 className="n-display plate">{LINE}</h1>
      </div>

      <section>
        <p className="n-heading">{INTRO}</p>
      </section>

      <section className="stack">
        <h2 className="n-heading">It starts with a blank page</h2>
        <p className="n-body">No template and no theme. Everything on the page was put there on purpose.</p>
      </section>

      {VALUES.map((v, i) => (
        <section key={v.name} className="grid pairs">
          <div className="stack">
            <h2 className="n-heading">{v.name}</h2>
            <p className="n-body">{v.line}</p>
          </div>
          <Ripple className="picture" tone={TONES[i]} zoom={2 + i} aria-hidden />
        </section>
      ))}

      <section className="stack">
        <h2 className="n-heading">What Nihilum makes</h2>
        <ul className="grid">
          {MAKES.map((s, i) => (
            <li key={s.id}>
              <Card title={s.name} text={s.line} href={`/approach#${s.id}`} look="quiet" second={i === 1} />
            </li>
          ))}
        </ul>
      </section>

      <section className="stack">
        <h2 className="n-heading">[Closing line]</h2>
        <div className="actions">
          <Button accent tone="red" href="/work">
            See the work
          </Button>
          <Button href="/contact">Get in touch</Button>
        </div>
      </section>
    </>
  );
}
