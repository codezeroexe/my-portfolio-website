import type { Metadata } from "next";
import { MessageForm } from "@/components/message-form";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <section className="stack">
        <h1 className="n-display">Say something</h1>
        <p className="n-body">Say what should exist. That is enough to start.</p>
        <p>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </section>

      <section className="stack">
        <h2 className="n-heading">Write a message</h2>
        <MessageForm />
      </section>
    </>
  );
}
