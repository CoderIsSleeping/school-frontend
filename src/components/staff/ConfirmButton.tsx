"use client";

import { useRef } from "react";

type Props = { label: string; question: string; detail?: string; busy?: boolean; onConfirm: () => void };

/** A red button that asks before doing something that can't be undone. */
export function ConfirmButton({ label, question, detail, busy, onConfirm }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="button danger" disabled={busy} onClick={() => ref.current?.showModal()}>
        {label}
      </button>
      <dialog className="confirm" ref={ref} aria-label={question}>
        <h2>{question}</h2>
        {detail && <p>{detail}</p>}
        <div className="button-row">
          <button type="button" className="button" onClick={() => ref.current?.close()}>
            Cancel
          </button>
          <button
            type="button"
            className="button danger solid"
            onClick={() => {
              ref.current?.close();
              onConfirm();
            }}
          >
            {label}
          </button>
        </div>
      </dialog>
    </>
  );
}
