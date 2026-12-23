import type { Metadata } from "next";
import { Facts, Room, Set } from "@/components/dg/blocks";
import { DitherText } from "@/components/dg/dither-text";
import { Scene } from "@/components/field/scene";
import { FACTS, PHILOSOPHY } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <Room className="justify-end">
      <Scene scene="core" />
      <h1 className="sr-only">About</h1>
      <Set as="p" className="dg-say">
        <DitherText>
          The polished surface is only part of it. <em>The structure underneath is what makes it work.</em>
        </DitherText>
      </Set>
      <Set at={2} className="dg-thoughts">
        {PHILOSOPHY.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Set>
      <Set at={3} className="mt-[min(36px,3dvh)]">
        <Facts rows={FACTS} />
      </Set>
    </Room>
  );
}
