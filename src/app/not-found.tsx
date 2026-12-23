import Link from "next/link";
import { Room, Set } from "@/components/dg/blocks";
import { Scene } from "@/components/field/scene";

export default function NotFound() {
  return (
    <Room className="justify-end">
      <Scene scene="metal" word="404" full drip fx={0.5} fy={0.42} fyNarrow={0.42} />
      <h1 className="sr-only">404</h1>
      <Set className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <p className="dg-lead">This page isn’t here.</p>
        <Link href="/" className="dg-btn" data-main>
          Go home
        </Link>
      </Set>
    </Room>
  );
}
