import Link from "next/link";
import { GrainBall } from "@/components/dg/grain-ball";
import { Decode } from "@/components/dg/decode";
import { Headline, Kicker, ProjectCell, Section, Specs } from "@/components/dg/blocks";
import { getProjects } from "@/lib/projects-live";
import { ABILITIES, FACTS, ROLE } from "@/lib/site";

export const revalidate = 3600;

export default async function Home() {
  const projects = await getProjects();
  return (
    <>
      {/* ── the name ─────────────────────────────────────────── */}
      <section className="dg-wrap pt-10 md:pt-16">
        <Kicker left={ROLE} right="Open to work" />
        <Headline text="Hari." />
      </section>

      {/* ── the statement piece ──────────────────────────────── */}
      <section className="dg-wrap pt-16 md:pt-24">
        <div className="dg-cells lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-12 lg:col-span-5">
            <p className="dg-label">Fig. 01 — one lit object, made of grain</p>
            <p className="dg-statement">
              <Decode text="I like figuring out why something should exist, and how to make it feel right." />
            </p>
            <Link href="/about" className="dg-bracket self-start">
              How I work
            </Link>
          </div>
          <div className="!p-0 lg:col-span-7">
            <GrainBall className="block aspect-square w-full lg:aspect-auto lg:h-[640px]" />
          </div>
        </div>
      </section>

      {/* ── work ─────────────────────────────────────────────── */}
      <Section title="Selected work" label="01">
        <div className="dg-cells sm:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCell key={p.repo} p={p} i={i} />
          ))}
        </div>
        <Link href="/work" className="dg-bracket mt-8">
          All work
        </Link>
      </Section>

      {/* ── abilities ────────────────────────────────────────── */}
      <Section title="What I do" label="02">
        <div className="dg-cells sm:grid-cols-2">
          {ABILITIES.map((a) => (
            <div key={a.name} className="min-h-[180px]">
              <h3 className="text-[20px] leading-[26px] font-medium tracking-[-0.02em]">{a.name}</h3>
              <p className="text-quiet mt-3 max-w-sm text-[14px] leading-5">{a.line}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── facts ────────────────────────────────────────────── */}
      <Section title="In short" label="03">
        <Specs rows={FACTS} />
      </Section>

      {/* ── close ────────────────────────────────────────────── */}
      <section className="dg-wrap pb-24">
        <Link href="/contact" className="dg-cell dg-rule block py-16">
          <span className="dg-label text-quiet">Next</span>
          <span className="mt-4 block text-[56px] leading-none font-[550] tracking-[-0.05em] sm:text-[120px]">
            Say hi.
          </span>
        </Link>
      </section>
    </>
  );
}
