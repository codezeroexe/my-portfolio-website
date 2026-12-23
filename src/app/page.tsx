import Link from "next/link";
import { Room, Set } from "@/components/dg/blocks";
import { Scene } from "@/components/field/scene";
import { BEHIND, NAME, ROLE } from "@/lib/site";

export default function Home() {
  return (
    <Room className="justify-end">
      <Scene scene="hole" word={BEHIND} />
      <Set as="h1" className="dg-giant">
        {NAME}
      </Set>
      <Set at={3} className="mt-8 max-w-[26rem] md:mt-10">
        <p className="dg-lead">{ROLE}.</p>
        <p className="dg-copy mt-3">
          I like figuring out why something should exist, and how to make it feel right.
        </p>
      </Set>
      <Set at={5} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Link href="/work" className="dg-bracket">
          See the work
        </Link>
      </Set>
    </Room>
  );
}
