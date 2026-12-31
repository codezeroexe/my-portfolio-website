import type { Metadata } from "next";
import { ContactLine } from "@/components/contact-line";
import { Placeholder } from "@/components/placeholder";
import { INTRO, VALUES } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <section>
        <h1>About</h1>
        <p>{INTRO}</p>
        <Placeholder>Picture</Placeholder>
      </section>

      <section>
        <h2>Values</h2>
        <ul className="grid">
          {VALUES.map((v) => (
            <li key={v.name}>
              <h3>{v.name}</h3>
              <p>{v.line}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Who it is for</h2>
        <ul>
          <li>Startups</li>
          <li>Agencies</li>
          <li>Small businesses</li>
          <li>Individuals</li>
        </ul>
      </section>

      <ContactLine />
    </>
  );
}
