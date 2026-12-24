import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Room } from "@/components/dg/blocks";
import { ProjectRoom } from "@/components/dg/project-room";
import { projectView } from "@/components/field/client";
import { Scene } from "@/components/field/scene";
import { projects } from "@/lib/projects";
import { getProjects } from "@/lib/projects-live";

export const revalidate = 3600;
// projects only change with a new build, so any other address is a page that does not exist
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.repo }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.repo === slug);
  return p ? { title: p.name, description: p.line ?? p.description } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = await getProjects();
  const i = all.findIndex((x) => x.repo === slug);
  if (i < 0) notFound();
  const n = all.length;

  return (
    <Room className="justify-end">
      <Scene {...projectView(all[i], i)} />
      <ProjectRoom
        key={slug}
        p={all[i]}
        at={i}
        count={n}
        prev={n > 1 ? all[(i - 1 + n) % n] : undefined}
        next={n > 1 ? all[(i + 1) % n] : undefined}
      />
    </Room>
  );
}
