"use client";

import { useEffect, useState } from "react";
import { Button, ChoiceBar, Field } from "@/components/ui";
import { FIRST_LINE, MAKES } from "@/lib/site";

const KINDS = [...MAKES.map((m) => m.ask), "Other"];

/** Not connected yet: the button stays off until messages have somewhere to go. */
export function MessageForm() {
  const [kind, setKind] = useState<string>();
  const [message, setMessage] = useState("");

  // what was chosen or written on the page before this one
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("for");
    const made = MAKES.find((m) => m.id === id);
    if (made) setKind(made.ask);
    try {
      const line = sessionStorage.getItem(FIRST_LINE);
      if (line) setMessage(line);
    } catch {}
  }, []);

  return (
    <form className="stack">
      <div>
        <p className="n-small" aria-hidden>
          What do you need?
        </p>
        <ChoiceBar label="What do you need?" name="kind" options={KINDS} value={kind} onChange={setKind} />
      </div>
      <Field label="Message" name="message" rows={6} required value={message} onChange={setMessage} />
      <Field label="Name" name="name" autoComplete="name" required />
      <Field label="Email" name="email" type="email" autoComplete="email" required />
      <Button type="submit" disabled>
        Send
      </Button>
    </form>
  );
}
