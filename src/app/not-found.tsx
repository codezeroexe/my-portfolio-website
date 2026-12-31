import type { Metadata } from "next";
import { Button } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="stack">
      <h1 className="n-display">Page not found</h1>
      <Button href="/">Go home</Button>
    </section>
  );
}
