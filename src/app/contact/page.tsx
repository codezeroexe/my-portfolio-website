import type { Metadata } from "next";
import { CopyButton } from "@/components/dg/copy-button";
import { DitherText } from "@/components/dg/dither-text";
import { Room, Set } from "@/components/dg/blocks";
import { Socials } from "@/components/dg/socials";
import { Scene } from "@/components/field/scene";
import { EMAIL, OPEN_TO, ROLES } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <Room className="dg-contact dg-hero">
        <Scene scene="pulsar" />
        <Set className="dg-contact-words">
          <h1 className="dg-title">
            <DitherText>Let’s talk</DitherText>
          </h1>
          <p className="dg-lead max-w-lg">I’m open to freelance projects, developer roles, leadership roles and more.</p>
          <ul className="dg-roles">
            {ROLES.map((r) => (
              <li key={r.name}>
                <a href="#hire">
                  <DitherText>{r.name}</DitherText>
                </a>
              </li>
            ))}
          </ul>
        </Set>
        <Set at={1} className="dg-contact-mail">
          <CopyButton value={EMAIL} className="dg-mail" />
          <div className="dg-actions">
            <a href={`mailto:${EMAIL}`} className="dg-btn" data-main>
              <span>Email me</span>
            </a>
            <a href="#hire" className="dg-btn">
              <span>What I can do</span>
            </a>
          </div>
        </Set>
        <Set at={2} className="dg-contact-links dg-pane">
          <Socials mail />
        </Set>
      </Room>

      <section id="hire" className="dg-hire dg-wrap">
        <h2 className="dg-section">
          <DitherText>What I can do</DitherText>
        </h2>
        <div className="dg-pane dg-offer">
          {ROLES.map((r) => (
            <section key={r.name}>
              <h3>{r.name}</h3>
              <p>{r.line}</p>
              <ul>
                {r.can.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <h2 className="dg-section">
          <DitherText>What I’m open to</DitherText>
        </h2>
        <dl className="dg-pane dg-open">
          {OPEN_TO.map(([name, line]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{line}</dd>
            </div>
          ))}
        </dl>
        <div className="dg-pane dg-bar dg-end-bar">
          <p>Tell me what you need.</p>
          <a href={`mailto:${EMAIL}`} className="dg-btn" data-main>
            <span>Email me</span>
          </a>
          <CopyButton value={EMAIL} />
        </div>
      </section>
    </>
  );
}
