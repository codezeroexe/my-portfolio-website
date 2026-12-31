import Link from "next/link";
import { Making } from "@/components/making";
import { Start } from "@/components/start";
import { CUTAWAY, DEAL, MADE, NEVER } from "@/lib/site";

/** The Approach page. Two versions stand next to each other until one is chosen. */
export function Approach({ kind }: { kind: "made" | "cutaway" }) {
  return (
    <>
      <section className="work-head">
        <h1 className="large">{kind === "made" ? "Watch it get made" : "Take it apart"}</h1>
        <p>{kind === "made" ? "Scroll down and a small thing gets built. Scroll up and it never happened." : "Scroll, and a small thing shows you what it is standing on."}</p>
        <nav className="versions" aria-label="Versions of this page">
          <Link href="/approach" aria-current={kind === "made" ? "page" : undefined}>
            Version 1: made
          </Link>
          <Link href="/approach/cutaway" aria-current={kind === "cutaway" ? "page" : undefined}>
            Version 2: cutaway
          </Link>
        </nav>
      </section>

      <Making key={kind} kind={kind} steps={kind === "made" ? MADE : CUTAWAY} />

      <section className="deal">
        <h2 className="large">Who does what</h2>
        <table>
          <thead>
            <tr>
              <td />
              <th scope="col">From you</th>
              <th scope="col">From us</th>
            </tr>
          </thead>
          <tbody>
            {DEAL.map((d) => (
              <tr key={d.name}>
                <th scope="row">{d.name}</th>
                <td>{d.you}</td>
                <td>{d.us}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="never">
        <h2 className="large">What we do not do</h2>
        <ul>
          {NEVER.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>

      <Start />
    </>
  );
}
