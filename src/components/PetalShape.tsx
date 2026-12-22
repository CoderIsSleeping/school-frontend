/** The one petal outline used across the site, referenced as clip-path: url(#petal). */
export function PetalShape() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <clipPath id="petal" clipPathUnits="objectBoundingBox">
          <path d="M.5 1C.36 .84 0 .66 0 .37C0 .15 .27 .08 .5 0C.73 .08 1 .15 1 .37C1 .66 .64 .84 .5 1Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/** Plain painted flower; turns as the page scrolls. */
export function PaintedFlower({ className = "" }: { className?: string }) {
  return (
    <div className={`painted-flower ${className}`} aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <i key={i} style={{ "--i": i } as React.CSSProperties} />
      ))}
    </div>
  );
}
