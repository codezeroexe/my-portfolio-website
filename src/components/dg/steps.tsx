/** one square for each project, the one at `at` lit */
export function Steps({ count, at }: { count: number; at: number }) {
  return (
    <span className="dg-steps" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <i key={i} data-on={i === at || undefined} />
      ))}
    </span>
  );
}
