/** drawn on the same square cells as everything else */
export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg className="dg-arrow" viewBox="0 0 9 9" fill="currentColor" shapeRendering="crispEdges" aria-hidden>
      <path transform={back ? "matrix(-1 0 0 1 9 0)" : undefined} d="M0 4h9v1H0zM7 3h1v3H7zM6 2h1v5H6zM5 1h1v2H5zM5 6h1v2H5zM4 0h1v2H4zM4 7h1v2H4z" />
    </svg>
  );
}
