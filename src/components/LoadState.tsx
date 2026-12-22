export function Waiting({ slow, what }: { slow: boolean; what: string }) {
  return (
    <p className="quiet" role="status">
      {slow ? `Still loading ${what}. The first visit of the day can take up to a minute.` : `Loading ${what}…`}
    </p>
  );
}

export function LoadProblem({ text, onRetry }: { text: string; onRetry: () => void }) {
  return (
    <div className="problem" role="alert">
      <p>{text}</p>
      <button type="button" className="button" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}
