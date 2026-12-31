import type { Metadata } from "next";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <section>
        <h1>Contact</h1>
        <p>[One sentence on getting in touch]</p>
        <p>{EMAIL}</p>
      </section>

      <section>
        <h2>Write a message</h2>
        {/* Not connected yet: the button stays off until messages have somewhere to go. */}
        <form>
          <label>
            Name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            What is it about?
            <select name="kind">
              <option>A project</option>
              <option>A role</option>
              <option>Something else</option>
            </select>
          </label>
          <label>
            Message
            <textarea name="message" rows={6} required />
          </label>
          <button disabled>Send</button>
        </form>
      </section>
    </>
  );
}
