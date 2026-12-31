import { Card } from "@/components/ui";
import { PROJECTS } from "@/lib/projects";

export function ProjectList() {
  return (
    <ul className="grid pairs">
      {PROJECTS.map((p, i) => (
        <li key={p.slug}>
          <Card title={p.name} text={p.line} href={`/work/${p.slug}`} look="logo" second={i % 2 === 1} />
        </li>
      ))}
    </ul>
  );
}
