import Link from "next/link";
import { Room, Set } from "@/components/dg/blocks";
import { Scene } from "@/components/field/scene";

export default function NotFound() {
  return (
    <Room className="justify-end">
      <Scene scene="cells" word="404" full drip fx={0.5} fy={0.42} fyNarrow={0.42} />
      <h1 className="sr-only">404</h1>
      <Set className="dg-pane dg-bar">
        <p>This page isn’t here.</p>
        <div className="dg-actions">
          <Link href="/" className="dg-btn" data-main>
            <span>Go home</span>
          </Link>
        </div>
      </Set>
    </Room>
  );
}
