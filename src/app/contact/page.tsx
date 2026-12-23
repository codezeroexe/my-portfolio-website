import type { Metadata } from "next";
import { CopyButton } from "@/components/dg/copy-button";
import { Room, Set } from "@/components/dg/blocks";
import { Socials } from "@/components/dg/socials";
import { WriteButtons } from "@/components/dg/write-buttons";
import { Scene } from "@/components/field/scene";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <Room className="justify-end">
      <Scene scene="signal" />
      <Set as="h1" className="dg-title">
        Let’s talk
      </Set>
      <Set at={2} className="dg-pane dg-card mt-8">
        <p className="dg-lead">I’m open to work.</p>
        <CopyButton value={EMAIL} />
        <WriteButtons />
        <Socials />
      </Set>
    </Room>
  );
}
