import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Drawing } from "@/components/drawing";
import { Button } from "@/components/ui";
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
      <section className="project-head">
        <p className="kind">{project.kind}</p>
        <h1 className="large">{project.name}</h1>
        <p className="n-heading">{project.line}</p>
        <Drawing name={project.slug} />
      </section>

      <section>
        <p className="n-body">{project.about}</p>
      </section>

      <section>
        <ul className="grid">
          {project.points.map((p) => (
            <li key={p.name}>
              <h2 className="n-subheading">{p.name}</h2>
              <p>{p.line}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <dl className="grid">
          <div>
            <dt className="n-small n-quiet">Made with</dt>
            <dd>{project.tools.join(", ")}</dd>
          </div>
          <div>
            <dt className="n-small n-quiet">Last updated</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt className="n-small n-quiet">Code</dt>
            <dd>
              <a href={project.code}>GitHub</a>
            </dd>
          </div>
        </dl>
      </section>

      <section>
        <Button href={`/work/${next.slug}`}>{`Next: ${next.name}`}</Button>
      </section>
    </>
  );
}
