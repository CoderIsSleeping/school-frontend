"use client";

import Link from "next/link";
import { useState } from "react";
import { formatDate, type NoticesResponse } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { LoadProblem, Waiting } from "./LoadState";
import { PdfLinks } from "./PdfLinks";

const LATEST = "/notices/all?page=1&limit=3";

export function NoticeTicker() {
  const { data, error } = useApi<NoticesResponse>(LATEST, true);
  const headings = data?.notices.map((n) => n.heading) ?? [];

  if (!headings.length) {
    return (
      <div className="ticker">
        <p className="ticker-still">
          {error ? "Notices can't be loaded right now." : data ? "No notices at the moment." : "Loading notices…"}
        </p>
      </div>
    );
  }
  // Repeat short lists so the strip is always full, then double it for a seamless loop.
  const run = Array.from({ length: Math.ceil(12 / headings.length) }, () => headings).flat();
  return (
    <Link href="/notices" className="ticker" aria-label={`Latest notices: ${headings.join(", ")}`}>
      <div className="ticker-track" aria-hidden="true">
        {[...run, ...run].map((h, i) => (
          <span key={i}>{h}</span>
        ))}
      </div>
    </Link>
  );
}

export function LatestNotices() {
  const { data, error, slow, reload } = useApi<NoticesResponse>(LATEST, true);
  if (!data) return error ? <LoadProblem text={error} onRetry={reload} /> : <Waiting slow={slow} what="notices" />;
  return <NoticeList data={data} />;
}

export function AllNotices() {
  const [exams, setExams] = useState(false);
  const show = (value: boolean) => (
    <button type="button" className="button" aria-pressed={exams === value} onClick={() => setExams(value)}>
      {value ? "Examinations" : "All notices"}
    </button>
  );
  return (
    <>
      <div className="button-row notice-filter" role="group" aria-label="Show">
        {show(false)}
        {show(true)}
      </div>
      <NoticePages key={String(exams)} exams={exams} />
    </>
  );
}

function NoticePages({ exams }: { exams: boolean }) {
  const [page, setPage] = useState(1);
  const { data, error, slow, reload } = useApi<NoticesResponse>(
    `/notices/all?page=${page}&limit=20${exams ? "&category=examination" : ""}`,
    true,
  );
  if (!data) return error ? <LoadProblem text={error} onRetry={reload} /> : <Waiting slow={slow} what="notices" />;
  if (exams && !data.notices.length) return <p className="quiet">No examination notices at the moment.</p>;
  return (
    <>
      <NoticeList data={data} />
      <Pager page={page} pages={data.pagination.pages} onChange={setPage} />
    </>
  );
}

function NoticeList({ data }: { data: NoticesResponse }) {
  if (!data.notices.length) return <p className="quiet">No notices at the moment. New ones from the school will appear here.</p>;
  return (
    <ul className="notice-list">
      {data.notices.map((n) => (
        <li key={n._id}>
          <div className="notice-meta">
            <time dateTime={n.createdAt}>{formatDate(n.createdAt)}</time>
            {n.category === "examination" && <span className="notice-kind">Examination</span>}
          </div>
          <div className="notice-body">
            <h3>{n.heading}</h3>
            {n.details && <p>{n.details}</p>}
            {n.attachment && <PdfLinks url={n.attachment.url} what="PDF" />}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Pager({ page, pages, onChange }: { page: number; pages: number; onChange: (page: number) => void }) {
  if (pages <= 1) return null;
  const go = (to: number) => {
    onChange(to);
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <nav className="pager" aria-label="Pages">
      <button type="button" className="button" disabled={page <= 1} onClick={() => go(page - 1)}>
        Previous
      </button>
      <span>
        Page {page} of {pages}
      </span>
      <button type="button" className="button" disabled={page >= pages} onClick={() => go(page + 1)}>
        Next
      </button>
    </nav>
  );
}
