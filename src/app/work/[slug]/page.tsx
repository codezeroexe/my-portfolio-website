import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Placeholder } from "@/components/placeholder";
import { PROJECTS } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: PROJECTS.find((p) => p.slug === slug)?.name };
}

export default async function Project({ params }: Props) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const project = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <>
      <section>
        <h1>{project.name}</h1>
        <p>{project.line}</p>
        <Placeholder>Main picture or film</Placeholder>
      </section>

      <section>
        <dl className="grid">
          <div>
            <dt>Client</dt>
            <dd>[Client]</dd>
          </div>
          <div>
            <dt>Kind</dt>
            <dd>{project.kind}</dd>
          </div>
          <div>
            <dt>Made with</dt>
            <dd>[Tools]</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>[Year]</dd>
          </div>
          <div>
            <dt>Link</dt>
            <dd>[Address]</dd>
          </div>
        </dl>
      </section>

      <section>
        <h2>The problem</h2>
        <p>[A short paragraph]</p>
      </section>

      <section>
        <h2>What was built</h2>
        <p>[A short paragraph]</p>
        <div className="grid pairs">
          <Placeholder>Picture</Placeholder>
          <Placeholder>Picture</Placeholder>
        </div>
      </section>

      <section>
        <h2>The result</h2>
        <p>[A short paragraph]</p>
      </section>

      <section>
        <h2>Next project</h2>
        <p>
          <Link href={`/work/${next.slug}`}>{next.name}</Link>
        </p>
      </section>
    </>
  );
}
