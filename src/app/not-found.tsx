import Link from "next/link";
import { Room, Set } from "@/components/dg/blocks";
import { Scene } from "@/components/field/scene";

export default function NotFound() {
  return (
    <Room className="justify-end">
      <Scene scene="burrow" />
      <Set as="h1" className="dg-title">
        Too deep
      </Set>
      <Set at={2} className="mt-6">
        <p className="dg-copy">There is no page at this address.</p>
        <Link href="/" className="dg-bracket mt-8">
          Go home
        </Link>
      </Set>
    </Room>
  );
}
