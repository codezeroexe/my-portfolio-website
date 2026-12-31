"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui";
import { FIRST_LINE, FIRST_LINES } from "@/lib/site";

/** Closes every page except the contact page: a blank line to write on, which opens the contact form with those words in it. */
export function Start() {
  const onWork = usePathname() === "/work";
  const router = useRouter();
  const [text, setText] = useState("");
  const [writing, setWriting] = useState(false);
  const hint = useRef<HTMLSpanElement>(null);

  // examples type themselves, one after the other, while the line is empty and on screen
  useEffect(() => {
    const el = hint.current;
    if (!el || writing || text) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = FIRST_LINES[0];
      return;
    }
    let [line, n, back, timer] = [0, 0, false, 0];
    const type = () => {
      const all = FIRST_LINES[line];
      n += back ? -2 : 1;
      if (n < 0) [n, back, line] = [0, false, (line + 1) % FIRST_LINES.length];
      el.textContent = all.slice(0, n);
      const full = !back && n === all.length;
      if (full) back = true;
      timer = window.setTimeout(type, full ? 2200 : back ? 24 : 48 + (n % 3) * 18);
    };
    const seen = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (e.isIntersecting) type();
    });
    seen.observe(el.parentElement!);
    return () => {
      clearTimeout(timer);
      seen.disconnect();
      el.textContent = "";
    };
  }, [writing, text]);

  return (
    <section className="start">
      <h2 className="large">This part is still blank</h2>
      <p>Write the first line. What should exist that does not yet?</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          try {
            if (text.trim()) sessionStorage.setItem(FIRST_LINE, text.trim());
          } catch {} // private windows may refuse; the form then opens empty
          router.push("/contact");
        }}
      >
        <div className="first-line">
          <input
            aria-label="What should exist?"
            value={text}
            maxLength={300}
            autoComplete="off"
            enterKeyHint="go"
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setWriting(true)}
            onBlur={() => setWriting(false)}
          />
          <span ref={hint} aria-hidden />
        </div>
        <div className="actions">
          <Button type="submit" accent tone="red">
            Start from here
          </Button>
          {!onWork && <Button href="/work">See the work first</Button>}
        </div>
      </form>
    </section>
  );
}
