import type { Metadata } from "next";
import { Room, Set } from "@/components/dg/blocks";
import { Tools } from "@/components/dg/tools";
import { Scene } from "@/components/field/scene";
import { getProjects } from "@/lib/projects-live";
import { ABILITIES, TOOLS } from "@/lib/site";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Skills" };

export default async function Skills() {
  const projects = await getProjects();
  const tools = TOOLS.map((name) => ({
    name,
    used: projects.filter((p) => p.topics.includes(name)).map((p) => ({ name: p.name, repo: p.repo })),
  }));
  return (
    <Room className="justify-center">
      <Scene scene="rain" />
      <Set as="h1" className="dg-title">
        Skills
      </Set>
      <ul className="dg-abilities">
        {ABILITIES.map((a, i) => (
          <Set as="li" key={a.name} at={i + 1}>
            <h2>{a.name}</h2>
            <p>{a.line}</p>
          </Set>
        ))}
      </ul>
      <Set at={6} className="mt-6 lg:mt-8">
        <Tools tools={tools} />
      </Set>
    </Room>
  );
}
