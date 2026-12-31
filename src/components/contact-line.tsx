import Link from "next/link";

/** Closes every page except the contact page. */
export function ContactLine() {
  return (
    <section>
      <h2>[Closing line]</h2>
      <p>
        <Link href="/contact">Start a project</Link>
      </p>
    </section>
  );
}
