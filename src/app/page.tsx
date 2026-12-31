import { Drawing } from "@/components/drawing";
import { Offers } from "@/components/offers";
import { Reel } from "@/components/reel";
import { Start } from "@/components/start";
import { INTRO, LINE, VALUES } from "@/lib/site";

/** The front page says what Nihilum believes. The work has its own page. */
export default function Home() {
  return (
    <>
      <div className="opening">
        <Reel>
          <h1 className="n-display glass">{LINE}</h1>
        </Reel>
      </div>

      <section className="blank">
        <h2 className="large">It starts with a blank page</h2>
        <p>A template has already decided what you need. A blank page has to ask.</p>
        <p className="n-heading">{INTRO}</p>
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

      <section className="missing">
        <h2 className="large">What is missing?</h2>
        <p>Nobody wants software. They want a problem to stop. Pick yours.</p>
        <Offers />
      </section>

      <Start />
    </>
  );
}
