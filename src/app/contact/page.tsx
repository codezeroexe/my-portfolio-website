import type { Metadata } from "next";
import { CopyButton } from "@/components/dg/copy-button";
import { DitherText } from "@/components/dg/dither-text";
import { Room, Set } from "@/components/dg/blocks";
import { Socials } from "@/components/dg/socials";
import { Scene } from "@/components/field/scene";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <Room className="dg-contact">
      <Scene scene="pulsar" />
      <Set className="dg-contact-words">
        <h1 className="dg-title">
          <DitherText>Let’s talk</DitherText>
        </h1>
        <p className="dg-lead">I’m open to work.</p>
      </Set>
      <Set at={1} className="dg-contact-mail">
        <CopyButton value={EMAIL} className="dg-mail" />
        <a href={`mailto:${EMAIL}`} className="dg-btn" data-main>
          <span>Email me</span>
        </a>
      </Set>
      <Set at={2} className="dg-contact-links dg-pane">
        <Socials mail />
      </Set>
    </Room>
  );
}
