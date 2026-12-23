import type { Metadata } from "next";
import { CopyButton } from "@/components/dg/copy-button";
import { Room, Set } from "@/components/dg/blocks";
import { Scene } from "@/components/field/scene";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <Room className="justify-end">
      <Scene scene="lantern" word="hello" />
      <Set as="h1" className="dg-title">
        Say hi
      </Set>
      <Set at={2} className="mt-6 max-w-md">
        <p className="dg-copy">I’m open to work. Write to me, or find me in any of the places below.</p>
      </Set>
      <Set at={3} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <a href={`mailto:${EMAIL}`} className="dg-bracket">
          Write to me
        </a>
        <CopyButton value={EMAIL} />
      </Set>
    </Room>
  );
}
