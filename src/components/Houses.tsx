"use client";

import { useState } from "react";
import { HOUSES } from "@/lib/site";
import { HouseFigure } from "./HouseFigure";

/** Four painted panels; the chosen one opens and its figure draws itself. */
export function Houses() {
  const [active, setActive] = useState(0);
  return (
    <div className="houses">
      {HOUSES.map((h, i) => (
        <article key={h.id} className={`house house-${h.id}`} data-draw={i === active} onMouseEnter={() => setActive(i)}>
          <h3>
            <button type="button" aria-expanded={i === active} onClick={() => setActive(i)}>
              {h.name}
            </button>
          </h3>
          <HouseFigure id={h.id} />
          <p className="house-text">{h.text}</p>
        </article>
      ))}
    </div>
  );
}
