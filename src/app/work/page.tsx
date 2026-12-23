import type { Metadata } from "next";
import { Room } from "@/components/dg/blocks";
import { WorkList } from "@/components/dg/work-list";
import { getProjects } from "@/lib/projects-live";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Work" };

export default async function Work() {
  const projects = await getProjects();
  return (
    <Room className="justify-center">
      <h1 className="sr-only">Work</h1>
      <WorkList projects={projects} />
    </Room>
  );
}
