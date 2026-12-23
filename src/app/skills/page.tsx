import type { Metadata } from "next";
import { Room, Set } from "@/components/dg/blocks";
import { Skills } from "@/components/dg/skills";
import { Scene } from "@/components/field/scene";
import { projects } from "@/lib/projects";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <Room className="justify-center">
      <Scene scene="rain" />
      <Set as="h1" className="dg-title">
        Skills
      </Set>
      <Skills shown={projects.map((p) => ({ name: p.name, repo: p.repo }))} />
    </Room>
  );
}
