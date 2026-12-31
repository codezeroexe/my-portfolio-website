import type { Metadata } from "next";
import { ContactLine } from "@/components/contact-line";
import { ProjectList } from "@/components/project-list";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <>
      <section>
        <h1>Work</h1>
      </section>
      <section>
        <ProjectList />
      </section>
      <ContactLine />
    </>
  );
}
