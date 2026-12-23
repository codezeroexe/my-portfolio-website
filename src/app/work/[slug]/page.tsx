import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Headline, Kicker, Specs } from "@/components/dg/blocks";
import { projects, repoUrl } from "@/lib/projects";
import { fmtDate, getProjects } from "@/lib/projects-live";

export const revalidate = 3600;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.repo }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.repo === slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = await getProjects();
  const i = all.findIndex((x) => x.repo === slug);
  if (i < 0) notFound();
  const p = all[i];
  const next = all[(i + 1) % all.length];

  return (
    <>
      <section className="dg-wrap pt-10 md:pt-16">
        <Kicker left={`Project ${String(i + 1).padStart(2, "0")}`} right={p.topics[0]} />
        <Headline text={p.name} />
      </section>

      <section className="dg-wrap dg-section">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="dg-label mb-4">About it</p>
            <p className="dg-copy max-w-md">{p.description}</p>
          </div>
          <div className="lg:col-span-7">
            <Specs
              rows={[
                ["Stack", p.topics.join(", ")],
                ...(p.pushed_at ? [["Updated", fmtDate(p.pushed_at)] as [string, string]] : []),
                [
                  "Source",
                  <a key="src" href={repoUrl(p.repo)} target="_blank" rel="noopener noreferrer" className="dg-link">
                    GitHub ↗
                  </a>,
                ],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="dg-wrap pb-24">
        <Link href={`/work/${next.repo}`} className="dg-cell dg-rule block py-16">
          <span className="dg-label text-quiet">Next project</span>
          <span className="mt-4 block text-[56px] leading-none font-[550] tracking-[-0.05em] sm:text-[120px]">
            {next.name}
          </span>
        </Link>
      </section>
    </>
  );
}
