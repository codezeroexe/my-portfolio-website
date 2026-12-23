export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg className="dg-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path transform={back ? "matrix(-1 0 0 1 16 0)" : undefined} d="M2 8h11.5M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}
