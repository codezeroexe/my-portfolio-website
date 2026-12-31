"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui";
import { drop, LOOKS } from "@/lib/drop";
import { EMAIL, FIRST_LINE, MAKES, SEND_TO, WHEN } from "@/lib/site";

const KINDS = [...MAKES.map((m) => ({ id: m.id as string, ask: m.ask.replace(/^An? /, (a) => a.toLowerCase()) })), { id: "other", ask: "something else" }];

const HINT = "do the thing nothing else does";

/** What is said when a field is not right yet: when it is empty, and when it is filled in wrongly. */
const WRONG: Record<string, [string, string]> = {
  message: ["Say something first.", "Say something first."],
  name: ["Any name will do.", "Any name will do."],
  email: ["We need somewhere to answer.", "That is not an email address yet."],
};

type State = "writing" | "sending" | "sent" | "failed";

/** A letter with blanks. Its words fall and pile up beside it; sending opens the floor under them. */
export function SaySomething() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const letter = useRef<HTMLDivElement>(null);
  const live = useRef<Awaited<ReturnType<typeof drop>>>(null);
  const [ready, setReady] = useState(false);
  const [kind, setKind] = useState("other");
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [when, setWhen] = useState(1);
  const [state, setState] = useState<State>("writing");
  const [wrong, setWrong] = useState<Record<string, string>>({});
  const right = (field: string) => wrong[field] && setWrong(({ [field]: _, ...rest }) => rest);

  /** Checks the fields with the browser's own rules, and says so in our own way. */
  const check = (form: HTMLFormElement) => {
    const bad = [...form.elements].filter(
      (e): e is HTMLInputElement =>
        "validity" in e && !!WRONG[(e as HTMLInputElement).name] && (!(e as HTMLInputElement).value.trim() || !(e as HTMLInputElement).validity.valid),
    );
    setWrong(Object.fromEntries(bad.map((e) => [e.name, WRONG[e.name][e.value.trim() ? 1 : 0]])));
    bad[0]?.focus();
    return !bad.length;
  };
  /** The same for each field: its name, and whether something is wrong with it. */
  const field = (name: string) => ({ name, required: true, "aria-invalid": !!wrong[name], "aria-describedby": wrong[name] ? `wrong-${name}` : undefined });
  const said = (name: string) =>
    wrong[name] && (
      <p className="wrong" id={`wrong-${name}`} role="alert">
        {wrong[name]}
      </p>
    );

  useEffect(() => {
    let gone = false;
    drop(canvas.current!, letter.current!, HINT).then((made) => {
      if (gone) return made?.stop();
      live.current = made;
      setReady(true);
    });
    // what was chosen or written on the page before this one
    const id = new URLSearchParams(location.search).get("for");
    if (KINDS.some((k) => k.id === id)) setKind(id!);
    try {
      setText(sessionStorage.getItem(FIRST_LINE) ?? "");
    } catch {}
    return () => {
      gone = true;
      live.current?.stop();
      live.current = null;
    };
  }, []);
  useEffect(() => live.current?.look(LOOKS[kind]), [kind, ready]);
  useEffect(() => live.current?.hurry(when / (WHEN.length - 1)), [when, ready]);
  useEffect(() => live.current?.say(text), [text, ready]);
  const before = useRef<State>("writing");
  useEffect(() => {
    const it = live.current;
    it?.open(state === "sending");
    if (state === "failed") it?.back();
    if (state === "sent") it?.done(true);
    if (before.current === "sent" && state === "writing") it?.done(false);
    before.current = state;
  }, [state]);

  const ask = KINDS.find((k) => k.id === kind)!.ask;

  const send = async (trap: string) => {
    setState("sending");
    scrollTo({ top: 0, behavior: "smooth" }); // to where the words disappear
    const wait = new Promise((done) => setTimeout(done, 1400)); // the words need this long to disappear
    let ok = false;
    try {
      const answer = await fetch(SEND_TO, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          name,
          email,
          wants: ask,
          message: text,
          when: WHEN[when],
          _subject: `Nihilum: ${name} wants ${ask}`,
          _replyto: email,
          _template: "table",
          _captcha: "false",
          _honey: trap,
        }),
      });
      ok = answer.ok && String((await answer.json()).success) === "true";
    } catch {}
    await wait;
    if (ok)
      try {
        sessionStorage.removeItem(FIRST_LINE);
      } catch {}
    setState(ok ? "sent" : "failed");
  };

  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(`I want ${ask}`)}&body=${encodeURIComponent(`${text}\n\nWhen: ${WHEN[when]}\n\n${name}\n${email}`)}`;

  return (
    <section className="speak" data-kind={kind}>
      <canvas ref={canvas} aria-hidden />
      <div className="letter" ref={letter}>
        <h1>{state === "sent" ? "Heard" : "Say something"}</h1>
        {state === "sent" ? (
          <div className="heard" role="status">
            <p>Your words are now with the one person who reads them. The answer goes to {email}.</p>
            <Button
              onClick={() => {
                setText("");
                setState("writing");
              }}
            >
              Say more
            </Button>
          </div>
        ) : (
          <form
            noValidate
            aria-busy={state === "sending"}
            onSubmit={(e) => {
              e.preventDefault();
              if (state !== "sending" && check(e.currentTarget)) send(String(new FormData(e.currentTarget).get("_honey") ?? ""));
            }}
          >
            <fieldset disabled={state === "sending"}>
              <div className="kinds" role="radiogroup" aria-label="What do you want?">
                <span>I want</span>
                {KINDS.map((k) => (
                  <label key={k.id}>
                    <input type="radio" name="kind" value={k.id} checked={kind === k.id} onChange={() => setKind(k.id)} />
                    <span>{k.ask}</span>
                  </label>
                ))}
              </div>
              <div className="ask">
                <label className="long">
                  <span>It should</span>
                  <textarea
                    {...field("message")}
                    rows={2}
                    maxLength={1500}
                    value={text}
                    placeholder={HINT}
                    onChange={(e) => {
                      setText(e.target.value);
                      right("message");
                    }}
                  />
                </label>
                {said("message")}
              </div>
              <div className="who">
                <div className="ask">
                  <label>
                    <span>I am</span>
                    <input
                      {...field("name")}
                      autoComplete="name"
                      maxLength={80}
                      placeholder="your name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        right("name");
                      }}
                    />
                  </label>
                  {said("name")}
                </div>
                <div className="ask">
                  <label>
                    <span>Answer me at</span>
                    <input
                      {...field("email")}
                      type="email"
                      autoComplete="email"
                      maxLength={120}
                      placeholder="your email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        right("email");
                      }}
                    />
                  </label>
                  {said("email")}
                </div>
              </div>
              <label className="when">
                <span>
                  I need it <b>{WHEN[when]}</b>
                </span>
                <input
                  type="range"
                  min={0}
                  max={WHEN.length - 1}
                  step={1}
                  value={when}
                  aria-valuetext={WHEN[when]}
                  onChange={(e) => setWhen(+e.target.value)}
                />
              </label>
              <input className="trap" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden />
              <div className="actions">
                <Button type="submit" accent tone={kind === "ai" ? "black" : "red"}>
                  {state === "sending" ? "Sending" : "Send it"}
                </Button>
                <a href={mail}>Or by email</a>
              </div>
            </fieldset>
            <p className="failed" role="status">
              {state === "failed" && "That did not go through. Your words are still here, and the email link takes them along."}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
