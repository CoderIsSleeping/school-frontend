"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { api, errorText, formatDate, pdfProblem, type ClassDocument, type DocumentsResponse } from "@/lib/api";
import { SYLLABUS, TIMETABLES } from "@/lib/site";
import { LoadProblem } from "../LoadState";
import { ConfirmButton } from "./ConfirmButton";
import { StaffPage } from "./StaffPage";

const SECTIONS = [
  { type: "timetable", title: "Timetables", items: TIMETABLES },
  { type: "syllabus", title: "Syllabus", items: SYLLABUS },
] as const;

export function ManageDocuments() {
  return (
    <StaffPage title="Syllabus and timetables" adminOnly>
      {() => <Sections />}
    </StaffPage>
  );
}

function Sections() {
  const [documents, setDocuments] = useState<ClassDocument[] | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setDocuments((await api<DocumentsResponse>("/documents/all")).documents);
      setError("");
    } catch (e) {
      setError(errorText(e));
    }
  }, []);

  useEffect(() => {
    const start = async () => load();
    start();
  }, [load]);

  if (error) return <LoadProblem text={error} onRetry={load} />;
  if (!documents) return <p className="quiet">Loading documents…</p>;

  return (
    <>
      <p className="staff-note">Each class has one timetable and one syllabus. Uploading a new PDF (up to 10 MB) replaces the old one on the website.</p>
      <div className="staff-grid">
        {SECTIONS.map(({ type, title, items }) => (
          <section key={type} className="staff-card">
            <h2>{title}</h2>
            <ul className="rows">
              {items.map(({ label, file }) => (
                <Row
                  key={label}
                  type={type}
                  className={label}
                  original={file ? `/${type}s/${file}.pdf` : null}
                  uploaded={documents.find((d) => d.type === type && d.className === label)}
                  onChange={load}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

type RowProps = {
  type: ClassDocument["type"];
  className: string;
  /** The PDF that ships with the website, used until one is uploaded. */
  original: string | null;
  uploaded?: ClassDocument;
  onChange: () => Promise<void>;
};

function Row({ type, className, original, uploaded, onChange }: RowProps) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const path = `/documents/${type}/${encodeURIComponent(className)}`;
  const url = uploaded?.file.url ?? original;

  const run = async (label: string, finished: string, work: () => Promise<unknown>) => {
    setBusy(label);
    setError("");
    setDone("");
    try {
      await work();
      await onChange();
      setDone(finished);
    } catch (e) {
      setError(errorText(e));
    }
    setBusy("");
  };

  const upload = (file: File | undefined) => {
    if (input.current) input.current.value = ""; // so the same file can be chosen again
    if (!file) return;
    const problem = pdfProblem(file);
    if (problem) return setError(problem);
    const form = new FormData();
    form.append("pdf", file);
    run("Uploading…", "Uploaded.", () => api(path, { method: "PUT", form, auth: true }));
  };

  return (
    <li>
      <div>
        <h3>{className}</h3>
        <p>
          {uploaded
            ? `${uploaded.file.name}, uploaded ${formatDate(uploaded.updatedAt)}`
            : original
              ? "Original PDF"
              : "Not uploaded yet"}
        </p>
        {url && (
          <a href={url} target="_blank" rel="noreferrer" aria-label={`View ${className} ${type}`}>
            View PDF
          </a>
        )}
        <p className="form-done" role="status">
          {done}
        </p>
        <p className="form-error" role="alert">
          {error}
        </p>
      </div>
      <div className="button-row">
        <input
          ref={input}
          type="file"
          accept="application/pdf"
          hidden
          aria-label={`${className} ${type} PDF`}
          onChange={(e) => upload(e.target.files?.[0])}
        />
        <button
          type="button"
          className="button"
          disabled={!!busy}
          aria-label={`${url ? "Replace" : "Upload"} ${className} ${type}`}
          onClick={() => input.current?.click()}
        >
          {busy || (url ? "Replace" : "Upload")}
        </button>
        {uploaded && (
          <ConfirmButton
            label="Remove"
            question={`Remove the ${className} ${type}?`}
            detail={original ? "The website will go back to the original PDF." : "The website will say it hasn't been uploaded yet."}
            busy={!!busy}
            onConfirm={() => run("Removing…", "Removed.", () => api(path, { method: "DELETE", auth: true }))}
          />
        )}
      </div>
    </li>
  );
}
