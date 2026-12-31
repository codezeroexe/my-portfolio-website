"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui";
import { INK, RED, WHITE } from "@/lib/drawing-kit";
import { EMAIL, FIRST_LINE, MAKES, SEND_TO, WHEN } from "@/lib/site";
import { voice } from "@/lib/voice";

const KINDS = [...MAKES.map((m) => ({ id: m.id as string, ask: m.ask.replace(/^An? /, (a) => a.toLowerCase()) })), { id: "other", ask: "something else" }];
const LOOKS: Record<string, Parameters<NonNullable<ReturnType<typeof voice>>["look"]>[0]> = {
  website: { ink: INK, mark: INK, fresh: RED },
  app: { ink: WHITE, mark: WHITE, fresh: RED },
  ai: { ink: WHITE, mark: WHITE, fresh: INK },
  other: { ink: INK, mark: RED, fresh: RED },
};

type State = "writing" | "sending" | "sent" | "failed";

/** A letter with blanks. Its words are set along the ripple beside it; sending pulls them into the mark. */
export function SaySomething() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const letter = useRef<HTMLDivElement>(null);
  const live = useRef<ReturnType<typeof voice>>(null);
  const [kind, setKind] = useState("other");
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [when, setWhen] = useState(1);
  const [state, setState] = useState<State>("writing");

  useEffect(() => {
    live.current = voice(canvas.current!, letter.current!);
    // what was chosen or written on the page before this one
    const id = new URLSearchParams(location.search).get("for");
    if (KINDS.some((k) => k.id === id)) setKind(id!);
    try {
      setText(sessionStorage.getItem(FIRST_LINE) ?? "");
    } catch {}
    return () => live.current?.stop();
  }, []);
  useEffect(() => live.current?.say(text), [text]);
  useEffect(() => live.current?.look(LOOKS[kind]), [kind]);
  useEffect(() => live.current?.hurry(when / (WHEN.length - 1)), [when]);
  useEffect(() => live.current?.swallow(state === "sending" || state === "sent" ? 1 : 0), [state]);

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
            aria-busy={state === "sending"}
            onSubmit={(e) => {
              e.preventDefault();
              if (state !== "sending") send(String(new FormData(e.currentTarget).get("_honey") ?? ""));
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
              <label className="long">
                <span>It should</span>
                <textarea
                  required
                  rows={2}
                  maxLength={1500}
                  value={text}
                  placeholder="do the thing nothing else does"
                  onChange={(e) => setText(e.target.value)}
                />
              </label>
              <div className="who">
                <label>
                  <span>I am</span>
                  <input required autoComplete="name" maxLength={80} placeholder="your name" value={name} onChange={(e) => setName(e.target.value)} />
                </label>
                <label>
                  <span>Answer me at</span>
                  <input required type="email" autoComplete="email" maxLength={120} placeholder="your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>
              </div>
              <label className="when">
                <span>
                  I need it <b>{WHEN[when]}</b>
                </span>
                <input type="range" min={0} max={WHEN.length - 1} step={1} value={when} aria-valuetext={WHEN[when]} onChange={(e) => setWhen(+e.target.value)} />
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
