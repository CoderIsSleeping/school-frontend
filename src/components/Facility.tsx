import Link from "next/link";
import { FACILITIES } from "@/lib/site";
import { PageHead, type Tone } from "./PageHead";
import { Photo } from "./Photo";

export function Facility({ id }: { id: keyof typeof FACILITIES }) {
  const f = FACILITIES[id];
  const others = Object.entries(FACILITIES).filter(([key]) => key !== id);
  return (
    <>
      <PageHead title={f.title} tone={f.tone as Tone} />
      <section className={`facility facility-${id}`}>
        <Photo name={f.photo} alt={f.alt} sizes="(max-width: 860px) 100vw, 55vw" priority />
        <p>{f.text}</p>
      </section>
      <nav className="facility-more" aria-label="Other facilities">
        {others.map(([key, o]) => (
          <Link key={key} href={`/${key}`} className={`tone-${o.tone}`}>
            {o.title}
          </Link>
        ))}
      </nav>
    </>
  );
}
