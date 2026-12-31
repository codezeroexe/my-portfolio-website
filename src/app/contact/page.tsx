import type { Metadata } from "next";
import { MessageForm } from "@/components/message-form";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <section className="stack">
        <h1 className="n-display">Contact</h1>
        <p className="n-body">[One sentence on getting in touch]</p>
        <p>{EMAIL}</p>
      </section>

      <section className="stack">
        <h2 className="n-heading">Write a message</h2>
        <MessageForm />
      </section>
    </>
  );
}
