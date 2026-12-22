"use client";

import { useState } from "react";

type Item = { label: string; file: string | null };

/** Pick a class, then view or download its PDF. */
export function FilePicker({ items, folder, noun }: { items: Item[]; folder: string; noun: string }) {
  const [picked, setPicked] = useState<Item | null>(null);
  const href = picked?.file ? `/${folder}/${picked.file}.pdf` : null;
  return (
    <div className="picker">
      <div className="picker-classes" role="group" aria-label="Class">
        {items.map((item) => (
          <button key={item.label} type="button" aria-pressed={picked === item} onClick={() => setPicked(item)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="picker-result" aria-live="polite">
        {!picked && <p>Choose a class to see its {noun}.</p>}
        {picked && !href && (
          <p>
            The {picked.label} {noun} hasn&apos;t been uploaded yet. Please ask the school office for a copy.
          </p>
        )}
        {picked && href && (
          <>
            <h2>
              {picked.label} {noun}
            </h2>
            <a className="button solid" href={href} target="_blank" rel="noreferrer">
              View {noun}
            </a>
            <a className="button" href={href} download>
              Download PDF
            </a>
          </>
        )}
      </div>
    </div>
  );
}
