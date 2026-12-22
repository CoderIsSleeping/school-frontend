import type { Metadata } from "next";
import { HouseFigure } from "@/components/HouseFigure";
import { InView } from "@/components/InView";
import { PageHead } from "@/components/PageHead";
import { HOUSES } from "@/lib/site";

export const metadata: Metadata = { title: "House system" };

export default function HouseSystem() {
  return (
    <>
      <PageHead title="House system" intro="Every house carries the name of a great mathematician." tone="sun" />
      {HOUSES.map((h) => (
        <section key={h.id} className={`house-band house-${h.id}`}>
          <div className="house-band-copy">
            <h2>{h.name}</h2>
            <p>{h.text}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/photos/house-${h.id}.webp`} width={h.logo[0]} height={h.logo[1]} alt={`${h.name} House emblem`} loading="lazy" />
          </div>
          <InView className="house-band-figure">
            <HouseFigure id={h.id} />
            <p>{h.figure}</p>
          </InView>
        </section>
      ))}
    </>
  );
}
