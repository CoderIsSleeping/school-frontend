"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { api, errorText, pdfProblem, type User } from "@/lib/api";
import { noticesChanged } from "@/lib/liveNotices";
import { LoadProblem } from "../LoadState";
import { LatestNotices } from "../Notices";
import { ConfirmButton } from "./ConfirmButton";
import { StaffPage } from "./StaffPage";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // same limit as the server

export function Dashboard() {
  return (
    <StaffPage>
      {(user) => (
        <>
          <h1>Welcome, {user.name || user.username}</h1>
          {user.role === "admin" && (
            <nav className="staff-links" aria-label="Manage">
              <Link className="button" href="/noticeAdmin">
                Manage all notices
              </Link>
              <Link className="button" href="/galleryAdmin">
                Manage all photos
              </Link>
              <Link className="button" href="/documentAdmin">
                Syllabus and timetables
              </Link>
            </nav>
          )}
          <div className="staff-grid">
            <UploadPhotos />
            {user.role === "admin" && <PostNotice />}
            {user.role === "admin" && <PendingTeachers />}
          </div>
        </>
      )}
    </StaffPage>
  );
}

function UploadPhotos() {
  const [progress, setProgress] = useState("");
  const [result, setResult] = useState("");
  const [failed, setFailed] = useState<string[]>([]);

  const upload = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const files = new FormData(form).getAll("images") as File[];
    const problems: string[] = [];
    setResult("");
    setFailed([]);

    // The server accepts one photo per request, so send them one at a time.
    for (const [i, file] of files.entries()) {
      setProgress(`Uploading ${i + 1} of ${files.length}…`);
      if (file.size > MAX_IMAGE_BYTES) {
        problems.push(`${file.name}: larger than 5 MB`);
        continue;
      }
      const body = new FormData();
      body.append("image", file);
      try {
        await api("/images/upload", { method: "POST", form: body, auth: true });
      } catch (err) {
        problems.push(`${file.name}: ${errorText(err)}`);
      }
    }

    const sent = files.length - problems.length;
    setProgress("");
    setFailed(problems);
    setResult(sent ? `${sent} ${sent === 1 ? "photo" : "photos"} uploaded.` : "");
    form.reset();
  };

  return (
    <section className="staff-card">
      <h2>Upload photos</h2>
      <form onSubmit={upload}>
        <div className="field">
          <label htmlFor="images">Photos</label>
          <input id="images" name="images" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple required />
          <small>JPEG, PNG, WebP or GIF, up to 5 MB each</small>
        </div>
        <button className="button solid" disabled={!!progress}>
          {progress || "Upload photos"}
        </button>
      </form>
      <p className="form-done" role="status">
        {result}
      </p>
      {failed.length > 0 && (
        <div className="form-error" role="alert">
          <p>Not uploaded:</p>
          <ul>
            {failed.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function PostNotice() {
  const [busy, setBusy] = useState(false);
  const [hasPdf, setHasPdf] = useState(false);
  const [done, setDone] = useState("");
  const [error, setError] = useState("");

  const post = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const pdf = data.get("pdf") as File;
    const problem = pdf.size > 0 ? pdfProblem(pdf) : null;
    setDone("");
    setError(problem ?? "");
    if (problem) return;
    if (!pdf.size) data.delete("pdf");
    setBusy(true);
    try {
      await api("/notices/create", { method: "POST", auth: true, form: data });
      form.reset();
      setHasPdf(false);
      setDone("Notice posted. It is on the website now.");
      noticesChanged();
    } catch (err) {
      setError(errorText(err));
    }
    setBusy(false);
  };

  return (
    <section className="staff-card">
      <h2>Post a notice</h2>
      <form onSubmit={post}>
        <div className="field">
          <label htmlFor="category">Type</label>
          <select id="category" name="category">
            <option value="general">General notice</option>
            <option value="examination">Examination</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="heading">Title</label>
          <input id="heading" name="heading" maxLength={200} required />
        </div>
        <div className="field">
          <label htmlFor="details">Message{hasPdf && " (optional)"}</label>
          <textarea id="details" name="details" rows={5} maxLength={5000} required={!hasPdf} />
        </div>
        <div className="field">
          <label htmlFor="pdf">PDF (optional)</label>
          <input id="pdf" name="pdf" type="file" accept="application/pdf" onChange={(e) => setHasPdf(!!e.target.files?.length)} />
          <small>Such as a signed exam schedule. Any number of pages, up to 10 MB</small>
        </div>
        <button className="button solid" disabled={busy}>
          {busy ? "Posting…" : "Post notice"}
        </button>
      </form>
      <p className="form-done" role="status">
        {done}
      </p>
      <p className="form-error" role="alert">
        {error}
      </p>
      <h3>Latest on the website</h3>
      <LatestNotices />
    </section>
  );
}

function PendingTeachers() {
  const [teachers, setTeachers] = useState<User[] | null>(null);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await api<{ teachers: User[] }>("/auth/pending-teachers", { auth: true });
      setTeachers(data.teachers);
      setError("");
    } catch (e) {
      setError(errorText(e));
    }
  }, []);

  useEffect(() => {
    const start = async () => load();
    start();
  }, [load]);

  const review = async (teacher: User, action: "approve" | "reject") => {
    setBusy(teacher._id);
    setDone("");
    try {
      await api(`/auth/${action}/${teacher._id}`, { method: "PATCH", auth: true });
      setTeachers((all) => all?.filter((t) => t._id !== teacher._id) ?? null);
      setDone(`${teacher.name ?? teacher.username} ${action === "approve" ? "approved" : "rejected"}.`);
      setError("");
    } catch (e) {
      setError(errorText(e));
    }
    setBusy("");
  };

  return (
    <section className="staff-card wide">
      <h2>Pending teacher requests</h2>
      <p className="form-done" role="status">
        {done}
      </p>
      {error && <LoadProblem text={error} onRetry={load} />}
      {!teachers && !error && <p className="quiet">Loading requests…</p>}
      {teachers?.length === 0 && <p className="quiet">No pending teacher requests.</p>}
      <ul className="rows">
        {teachers?.map((t) => (
          <li key={t._id}>
            <div>
              <h3>{t.name}</h3>
              <p>{t.email}</p>
            </div>
            <div className="button-row">
              <button type="button" className="button solid" disabled={busy === t._id} onClick={() => review(t, "approve")}>
                Approve
              </button>
              <ConfirmButton
                label="Reject"
                question={`Reject ${t.name ?? t.username}?`}
                detail="They won't be able to log in."
                busy={busy === t._id}
                onConfirm={() => review(t, "reject")}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
