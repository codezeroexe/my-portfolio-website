import { ViewTransition } from "react";

/** one page, one screen: words on the left, the field everywhere else */
export function Room({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <ViewTransition enter="dg-page" exit="dg-page" default="none">
      <div className={`dg-room dg-wrap ${className}`}>{children}</div>
    </ViewTransition>
  );
}

/** arrives out of grain, once; `at` is its place in the order */
export function Set({
  as: Tag = "div",
  at = 0,
  className = "",
  children,
  ...rest
}: {
  as?: React.ElementType;
  at?: number;
  className?: string;
  children: React.ReactNode;
} & Record<string, unknown>) {
  return (
    <Tag className={`dg-set ${className}`} style={{ "--at": at }} {...rest}>
      {children}
    </Tag>
  );
}

/** label and value, small and exact */
export function Facts({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="dg-facts">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** the shape of what is coming, in grain; each entry is a line's [width, height] */
export function Skeleton({ lines, className = "justify-end" }: { lines: [string, string][]; className?: string }) {
  return (
    <div className={`dg-room dg-wrap ${className}`} role="status">
      <span className="sr-only">Loading</span>
      {lines.map(([width, height], i) => (
        <div key={i} className="dg-skel" style={{ width, height }} />
      ))}
    </div>
  );
}
