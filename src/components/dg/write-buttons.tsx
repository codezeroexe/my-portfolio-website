import { EMAIL } from "@/lib/site";

/** a mail link does nothing on a computer with no mail app, so Gmail in the browser stands next to it */
export function WriteButtons() {
  return (
    <div className="dg-actions">
      <a href={`mailto:${EMAIL}`} className="dg-btn" data-main>
        <span>Email me</span>
      </a>
      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="dg-btn"
      >
        <span>Open in Gmail</span>
      </a>
    </div>
  );
}
