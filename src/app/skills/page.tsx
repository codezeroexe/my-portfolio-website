import type { Metadata } from "next";
import { Room, Set } from "@/components/dg/blocks";
import { Skills } from "@/components/dg/skills";
import { DitherText } from "@/components/dg/dither-text";
import { Scene } from "@/components/field/scene";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <Room className="dg-reading justify-center">
      <Scene scene="web" />
      <Set as="h1" className="dg-title dg-serif">
        <DitherText>Skills</DitherText>
      </Set>
      <Skills />
    </Room>
  );
}
