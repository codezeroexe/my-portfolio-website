import type { Metadata } from "next";
import { Facts, Room, Set } from "@/components/dg/blocks";
import { Scene } from "@/components/field/scene";
import { BIO, FACTS, METHOD, NAME } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <Room className="justify-center">
      <Scene scene="record" word={NAME} />
      <Set as="h1" className="dg-title">
        About
      </Set>
      <Set at={2} className="dg-lead mt-8 max-w-xl">
        {METHOD[0]}
      </Set>
      <Set at={3} className="dg-copy mt-5 max-w-xl space-y-4">
        <p>{METHOD[1]}</p>
        <p>{BIO}</p>
      </Set>
      <Set at={5} className="mt-6 lg:mt-8">
        <Facts rows={FACTS} />
      </Set>
    </Room>
  );
}
