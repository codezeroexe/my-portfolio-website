import type { Metadata } from "next";
import { Decode } from "@/components/dg/decode";
import { Headline, Kicker, Section, Specs } from "@/components/dg/blocks";
import { ABILITIES, BIO, FACTS, METHOD, TOOLS } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <section className="dg-wrap pt-10 md:pt-16">
        <Kicker left="How I work" right="Kerala → Pune" />
        <Headline text="About." />
      </section>

      <section className="dg-wrap dg-section">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="dg-copy space-y-5 lg:col-span-4">
            <p>{METHOD[0]}</p>
          </div>
          <div className="dg-copy space-y-5 lg:col-span-4">
            <p>{METHOD[1]}</p>
          </div>
          <p className="dg-statement lg:col-span-4">
            <Decode text="The boring parts matter." />
          </p>
        </div>
      </section>

      <Section title="Abilities" label="01">
        <div className="dg-cells sm:grid-cols-2">
          {ABILITIES.map((a) => (
            <div key={a.name} className="min-h-[180px]">
              <h3 className="text-[20px] leading-[26px] font-medium tracking-[-0.02em]">{a.name}</h3>
              <p className="text-quiet mt-3 max-w-sm text-[14px] leading-5">{a.line}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tools" label="02">
        <ul className="dg-cells grid-cols-2 md:grid-cols-4">
          {TOOLS.map((t) => (
            <li key={t} className="font-pixel flex aspect-[4/3] items-end text-[26px] leading-none sm:text-[32px]">
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Facts" label="03">
        <Specs rows={FACTS} />
      </Section>

      <Section title="Off the clock" label="04">
        <p className="dg-copy max-w-xl">{BIO}</p>
      </Section>
    </>
  );
}
