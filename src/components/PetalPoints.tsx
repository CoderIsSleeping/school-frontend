"use client";

import { useEffect, useRef, useState } from "react";

type Props = { title: string; points: string[]; tone: string; flip?: boolean };

/** One petal per point. The flower turns so the petal for the point being read faces the text. */
export function PetalPoints({ title, points, tone, flip }: Props) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // The line being read: mid-screen, or on phones just below the flower pinned at the top.
    const phone = window.matchMedia("(max-width: 860px)").matches;
    const line = phone ? Math.min(88, (560 / window.innerHeight) * 100) : 50;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
      },
      { rootMargin: `-${line - 1}% 0px -${99 - line}% 0px` },
    );
    list.current?.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <section className={`points tone-${tone}`} data-flip={flip}>
      <div className="points-side">
        <h2>{title}</h2>
        <div className="points-flower" aria-hidden="true" style={{ "--active": active, "--count": points.length } as React.CSSProperties}>
          {points.map((p, i) => (
            <i key={p} data-active={i === active} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>
      </div>
      <ul ref={list}>
        {points.map((p, i) => (
          <li key={p} data-index={i} data-active={i === active}>
            {p}
          </li>
        ))}
      </ul>
    </section>
  );
}
