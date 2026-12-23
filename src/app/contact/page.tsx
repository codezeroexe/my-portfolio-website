import type { Metadata } from "next";
import { CopyButton } from "@/components/dg/copy-button";
import { Room, Set } from "@/components/dg/blocks";
import { Letters } from "@/components/dg/letters";
import { WriteButton } from "@/components/dg/write-button";
import { Scene } from "@/components/field/scene";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <Room className="justify-end">
      <Scene scene="signal" />
      <Set as="h1" className="dg-title">
        <Letters>Let’s talk</Letters>
      </Set>
      <Set at={2} className="dg-glass dg-card mt-8">
        <p className="dg-lead">I’m open to work.</p>
        <p className="dg-copy mt-1">{EMAIL}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <WriteButton />
          <CopyButton value={EMAIL} />
        </div>
      </Set>
    </Room>
  );
}
