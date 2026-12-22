/** Words darken one after another as the paragraph scrolls up the screen. Plain text where unsupported. */
export function InkText({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={`ink-text ${className}`}>
      {words.map((word, i) => (
        <span key={i} style={{ "--p": (i / words.length).toFixed(3) } as React.CSSProperties}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
