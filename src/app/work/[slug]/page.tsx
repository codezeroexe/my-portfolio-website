import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Placeholder } from "@/components/placeholder";
import { PROJECTS } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  return { title: project?.name, description: project?.line };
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
        <Placeholder>Picture</Placeholder>
      </section>

      <section>
        <p>{project.about}</p>
      </section>

      <section>
        <ul className="grid">
          {project.points.map((p) => (
            <li key={p.name}>
              <h2>{p.name}</h2>
              <p>{p.line}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <dl className="grid">
          <div>
            <dt>Made with</dt>
            <dd>{project.tools.join(", ")}</dd>
          </div>
          <div>
            <dt>Last updated</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt>Code</dt>
            <dd>
              <a href={project.code}>GitHub</a>
            </dd>
          </div>
        </dl>
      </section>

      <section>
        <p>
          Next: <Link href={`/work/${next.slug}`}>{next.name}</Link>
        </p>
      </section>
    </>
  );
}
