"use client";

import { useState } from "react";
import type { ClassDocument, DocumentsResponse } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { LoadProblem, Waiting } from "./LoadState";
import { PdfLinks } from "./PdfLinks";

type Item = { label: string; file: string | null };

/** Pick a class, then view or download its PDF. An uploaded PDF replaces the one shipped with the site. */
export function FilePicker({ items, type }: { items: Item[]; type: ClassDocument["type"] }) {
  const [picked, setPicked] = useState<Item | null>(null);
  const { data, error, slow, reload } = useApi<DocumentsResponse>("/documents/all");
  const uploaded = data?.documents.find((d) => d.type === type && d.className === picked?.label);
  const url = uploaded?.file.url ?? (picked?.file ? `/${type}s/${picked.file}.pdf` : null);

  const result = () => {
    if (!picked) return <p>Choose a class to see its {type}.</p>;
    // Wait for the answer, so an old timetable is never shown while a newer one is loading.
    if (!data && !error) return <Waiting slow={slow} what={type} />;
    if (url)
      return (
        <>
          <h2>
            {picked.label} {type}
          </h2>
          <PdfLinks url={url} what={type} />
        </>
      );
    if (!data && error) return <LoadProblem text={error} onRetry={reload} />;
    return (
      <p>
        The {picked.label} {type} hasn&apos;t been uploaded yet. Please ask the school office for a copy.
      </p>
    );
  };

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
        {result()}
      </div>
    </div>
  );
}
