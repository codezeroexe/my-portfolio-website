import { Button } from "@/components/ui";

/** Closes every page except the contact page. */
export function ContactLine() {
  return (
    <section className="stack">
      <h2 className="n-heading">[Closing line]</h2>
      <Button accent tone="red" href="/contact">
        Get in touch
      </Button>
    </section>
  );
}
