import { LINKS } from "@/lib/site";

// each one moves in its own way; the moves are in globals.css
const ICONS: Record<string, React.ReactNode> = {
  GitHub: (
    <path fill="currentColor" stroke="none" d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.82-.25.82-.57l-.01-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.41-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
  ),
  LinkedIn: (
    <>
      <circle className="hop" cx="5" cy="4.6" r="2" fill="currentColor" stroke="none" />
      <path d="M5 9.6V21M11 21V9.6M11 14.6c0-6.6 9-6.6 9 0V21" strokeWidth="3" />
    </>
  ),
  Instagram: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle className="lens" cx="12" cy="12" r="4.4" />
      <circle className="flash" cx="17.4" cy="6.6" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  X: (
    <>
      <path className="a" pathLength="1" d="M3.5 3h4.2l12.8 18h-4.2z" />
      <path className="b" pathLength="1" d="M20 3l-7.4 8.2M10.6 13.4 3.8 21" />
    </>
  ),
};

export function Socials() {
  return (
    <ul className="dg-social">
      {LINKS.map(([label, href]) => (
        <li key={label}>
          <a href={href} target="_blank" rel="me noopener noreferrer" aria-label={label} title={label} data-icon={label}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>{ICONS[label]}</svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
