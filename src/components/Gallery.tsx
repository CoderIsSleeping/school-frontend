"use client";

import { useEffect, useRef, useState } from "react";
import { sizedImage, type ImagesResponse } from "@/lib/api";
import { FALLBACK_PHOTOS } from "@/lib/site";
import { useApi } from "@/lib/useApi";
import { LoadProblem, Waiting } from "./LoadState";
import { Pager } from "./Notices";

type Shot = { id: string; thumb: string; full: string; alt: string };

const toShots = (data: ImagesResponse): Shot[] =>
  data.images.map((img, i) => ({
    id: img._id,
    thumb: sizedImage(img.cloudinaryUrl, 640),
    full: sizedImage(img.cloudinaryUrl, 1600),
    alt: `School photo ${(data.pagination.page - 1) * data.pagination.limit + i + 1}`,
  }));

const FALLBACK: Shot[] = FALLBACK_PHOTOS.map(({ photo, alt }) => ({
  id: photo,
  thumb: `/photos/${photo}-640.webp`,
  full: `/photos/${photo}-640.webp`,
  alt,
}));

/** Photos pegged on a string, the way classrooms hang up children's work. They swing as you scroll the string. */
export function PhotoString() {
  const { data } = useApi<ImagesResponse>("/images/all?page=1&limit=8");
  const shots = data?.images.length ? toShots(data) : FALLBACK;
  const [open, setOpen] = useState<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = strip.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = el.scrollLeft;
    let angle = 0;
    let velocity = 0;
    let frame = 0;
    const tick = () => {
      const push = Math.max(-14, Math.min(14, (el.scrollLeft - last) * 0.35));
      last = el.scrollLeft;
      velocity = (velocity + (push - angle) * 0.09) * 0.9; // damped spring
      angle += velocity;
      el.style.setProperty("--swing", `${angle.toFixed(2)}deg`);
      if (Math.abs(angle) + Math.abs(velocity) > 0.02 || push) frame = requestAnimationFrame(tick);
      else frame = 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    el.addEventListener("scroll", start, { passive: true });
    return () => {
      el.removeEventListener("scroll", start);
      cancelAnimationFrame(frame);
    };
  }, []);

  const move = (dir: number) => strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <>
      <div className="string" ref={strip} tabIndex={0} role="group" aria-label="Latest photos, scroll sideways">
        {shots.map((s, i) => (
          <div className="string-cell" key={s.id}>
            <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 1Q50 37 100 1" />
            </svg>
            <button type="button" className="pegged" onClick={() => setOpen(i)} aria-label={`Open ${s.alt}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.thumb} alt="" loading="lazy" decoding="async" />
            </button>
          </div>
        ))}
      </div>
      <div className="string-controls">
        <button type="button" className="button" onClick={() => move(-1)}>
          Back
        </button>
        <button type="button" className="button" onClick={() => move(1)}>
          More photos
        </button>
      </div>
      <Lightbox shots={shots} index={open} onChange={setOpen} />
    </>
  );
}

export function GalleryGrid() {
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<number | null>(null);
  const { data, error, slow, reload } = useApi<ImagesResponse>(`/images/all?page=${page}&limit=10`);
  if (!data) return error ? <LoadProblem text={error} onRetry={reload} /> : <Waiting slow={slow} what="photos" />;
  if (!data.images.length) return <p className="quiet">No photos yet. New ones from the school will appear here.</p>;
  const shots = toShots(data);
  return (
    <>
      <div className="wall">
        {shots.map((s, i) => (
          <button type="button" key={s.id} onClick={() => setOpen(i)} aria-label={`Open ${s.alt}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.thumb} alt="" loading={i < 4 ? "eager" : "lazy"} decoding="async" />
          </button>
        ))}
      </div>
      <Pager page={page} pages={data.pagination.pages} onChange={setPage} />
      <Lightbox shots={shots} index={open} onChange={setOpen} />
    </>
  );
}

function Lightbox({ shots, index, onChange }: { shots: Shot[]; index: number | null; onChange: (i: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [sharp, setSharp] = useState<string | null>(null); // id of the photo whose large copy has arrived
  const isOpen = index !== null;

  useEffect(() => {
    if (isOpen) ref.current?.showModal();
    else ref.current?.close();
  }, [isOpen]);

  const step = (by: number) => index !== null && onChange((index + by + shots.length) % shots.length);
  const shot = index === null ? null : shots[index];

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Photo"
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      {shot && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={shot.id} src={sharp === shot.id ? shot.full : shot.thumb} alt={shot.alt} />
          {/* eslint-disable-next-line @next/next/no-img-element -- loads the large copy behind the thumbnail */}
          <img key={shot.full} src={shot.full} alt="" hidden onLoad={() => setSharp(shot.id)} />
          <div className="lightbox-bar">
            <button type="button" className="button" onClick={() => step(-1)}>
              Previous
            </button>
            <button type="button" className="button" onClick={() => step(1)}>
              Next
            </button>
            <button type="button" className="button" onClick={() => onChange(null)}>
              Close
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
