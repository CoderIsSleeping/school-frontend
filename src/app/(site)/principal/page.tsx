import type { Metadata } from "next";
import { InkText } from "@/components/InkText";
import { PageHead } from "@/components/PageHead";
import { PaintedFlower } from "@/components/PetalShape";
import { Photo } from "@/components/Photo";
import { CHAIRMAN_MESSAGE, PRINCIPAL_MESSAGE, type PhotoName } from "@/lib/site";

export const metadata: Metadata = { title: "Messages from the principal and chairman" };

export default function Principal() {
  return (
    <>
      <PageHead title="Messages" tone="pink" />
      <Letter
        title="Principal's message"
        text={PRINCIPAL_MESSAGE}
        tone="sun"
        photo="independence"
        alt="Three girls dancing in white at the Independence Day programme"
      />
      <Letter
        title="Chairman's message"
        text={CHAIRMAN_MESSAGE}
        tone="wall"
        photo="innovative"
        alt="Students explaining their science models to visiting parents"
      />
    </>
  );
}

type LetterProps = { title: string; text: string[]; tone: string; photo: PhotoName; alt: string };

function Letter({ title, text, tone, photo, alt }: LetterProps) {
  return (
    <section className={`letter-band tone-${tone}`}>
      <PaintedFlower />
      <div className="letter-side">
        <h2>{title}</h2>
        <Photo name={photo} alt={alt} sizes="(max-width: 860px) 90vw, 34vw" />
      </div>
      <div className="letter">
        <InkText className="letter-lead" text={text[0]} />
        {text.slice(1).map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </section>
  );
}
