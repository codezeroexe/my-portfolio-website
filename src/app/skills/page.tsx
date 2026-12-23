import type { Metadata } from "next";
import { Room, Set } from "@/components/dg/blocks";
import { Letters } from "@/components/dg/letters";
import { Skills } from "@/components/dg/skills";
import { Scene } from "@/components/field/scene";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <Room className="dg-reading justify-center">
      <Scene scene="loom" />
      <Set as="h1" className="dg-title">
        <Letters>Skills</Letters>
      </Set>
      <Skills />
    </Room>
  );
}
