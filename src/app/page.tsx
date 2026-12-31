import { Drawing } from "@/components/drawing";
import { Reel } from "@/components/reel";
import { Button, Card } from "@/components/ui";
import { INTRO, LINE, MAKES, VALUES } from "@/lib/site";

/** The front page says what Nihilum believes. The work has its own page. */
export default function Home() {
  return (
    <>
      <div className="opening">
        <Reel />
        <h1 className="n-display glass">{LINE}</h1>
      </div>

      <section>
        <p className="n-heading">{INTRO}</p>
      </section>

      <section className="blank">
        <h2 className="large">It starts with a blank page</h2>
        <p>No template and no theme. Everything on the page was put there on purpose.</p>
      </section>

      <div className="steps">
        {VALUES.map((v) => (
          <section key={v.id} className={`value ${v.id}`}>
            <div className="value-words">
              <h2 className="large">{v.name}</h2>
              <p className="n-heading">{v.line}</p>
              <p>{v.more}</p>
            </div>
            <Drawing name={v.id} />
          </section>
        ))}
      </div>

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
