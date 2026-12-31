import { Button, ChoiceBar, Field } from "@/components/ui";

/** Not connected yet: the button stays off until messages have somewhere to go. */
export function MessageForm() {
  return (
    <form className="stack">
      <Field label="Name" name="name" autoComplete="name" required />
      <Field label="Email" name="email" type="email" autoComplete="email" required />
      <div>
        <p className="n-small" aria-hidden>
          What is it about?
        </p>
        <ChoiceBar label="What is it about?" name="kind" options={["A project", "A role", "Something else"]} />
      </div>
      <Field label="Message" name="message" rows={6} required />
      <Button type="submit" disabled>
        Send
      </Button>
    </form>
  );
}
