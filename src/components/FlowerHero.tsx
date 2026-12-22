"use client";

import { useEffect, useState } from "react";
import { SLIDES } from "@/lib/site";
import { Photo } from "./Photo";

const HOLD_MS = 5000;

export function FlowerHero() {
  // `turn` keeps counting up or down so the flower always takes the short way round.
  const [turn, setTurn] = useState(0);
  const [playing, setPlaying] = useState(true);
  const active = ((turn % 4) + 4) % 4;

  useEffect(() => {
    if (!playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => !document.hidden && setTurn((t) => t + 1), HOLD_MS);
    return () => clearInterval(timer);
  }, [playing, turn]);

  const goTo = (i: number) => {
    const step = (((i - active) % 4) + 4) % 4;
    setTurn(turn + (step === 3 ? -1 : step));
  };

  return (
    <section className="hero" aria-label="Welcome">
      <div className="hero-copy">
        <h1 className="hero-title">
          <span>A Little </span>
          <span>Flower </span>
          <span>Academy</span>
        </h1>
        <p className="hero-tagline">Creating the future</p>

        <div className="hero-slides">
          <div className="hero-tabs" role="group" aria-label="What we stand for">
            {SLIDES.map((s, i) => (
              <button key={s.title} type="button" aria-pressed={i === active} onClick={() => goTo(i)}>
                {s.title}
              </button>
            ))}
          </div>
          <p className="hero-text" key={active}>
            {SLIDES[active].text}
          </p>
        </div>
      </div>

      <div className="flower" style={{ "--turn": turn } as React.CSSProperties}>
        <div className="flower-spin">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className="petal-back" style={{ "--i": i } as React.CSSProperties} />
          ))}
          {SLIDES.map((s, i) => (
            <div
              key={s.title}
              className="petal"
              data-active={i === active}
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => goTo(i)}
            >
              <div className="petal-clip">
                <div className="petal-photo">
                  <Photo
                    name={s.photo}
                    alt={s.alt}
                    focus={s.focus}
                    sizes="(max-width: 640px) 70vw, 36vw"
                    priority={i === 0}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="flower-centre"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Stop the flower turning" : "Start the flower turning"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7z" />}
          </svg>
        </button>
      </div>
    </section>
  );
}
