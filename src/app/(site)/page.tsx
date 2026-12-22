import Link from "next/link";
import { FlowerHero } from "@/components/FlowerHero";
import { PhotoString } from "@/components/Gallery";
import { Houses } from "@/components/Houses";
import { LatestNotices, NoticeTicker } from "@/components/Notices";
import { PaintedFlower } from "@/components/PetalShape";
import { Photo } from "@/components/Photo";
import { CHAIRMAN_MESSAGE, PRINCIPAL_MESSAGE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <NoticeTicker />
      <FlowerHero />

      <section className="about">
        <div className="about-photo">
          <PaintedFlower />
          <Photo
            name="circle"
            alt="Pupils sitting in a circle on the school field with basketballs"
            focus="42% 60%"
            sizes="(max-width: 860px) 90vw, 42vw"
          />
        </div>
        <div className="about-copy">
          <h2>About us</h2>
          <p className="about-lead">Welcome to A Little Flower Academy, where we nurture minds and shape futures.</p>
          <p>
            Our mission is to provide a safe, inclusive, and intellectually stimulating environment that empowers
            students to achieve academic excellence and personal growth. We focus on developing critical thinking,
            creativity, and strong moral values that last a lifetime.
          </p>
        </div>
      </section>

      <section className="home-notices">
        <div className="section-top">
          <h2>Notices</h2>
          <Link className="button" href="/notices">
            All notices
          </Link>
        </div>
        <LatestNotices />
      </section>

      <section className="home-gallery">
        <div className="section-top">
          <h2>Gallery</h2>
          <Link className="button" href="/gallery">
            Full gallery
          </Link>
        </div>
        <PhotoString />
      </section>

      <section className="home-houses">
        <div className="section-top">
          <h2>Four houses, four mathematicians</h2>
          <Link className="button" href="/housesystem">
            House system
          </Link>
        </div>
        <Houses />
      </section>

      <section className="messages">
        <Message title="Principal's message" lead={PRINCIPAL_MESSAGE[0]} rest={PRINCIPAL_MESSAGE.slice(1)} tone="pink" />
        <Message title="Chairman's message" lead={CHAIRMAN_MESSAGE[1]} rest={CHAIRMAN_MESSAGE.slice(2)} tone="wall" />
      </section>
    </>
  );
}

function Message({ title, lead, rest, tone }: { title: string; lead: string; rest: string[]; tone: string }) {
  return (
    <article className={`message tone-${tone}`}>
      <h2>{title}</h2>
      <p className="message-lead">{lead}</p>
      <details>
        <summary>Read the full message</summary>
        {rest.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </details>
    </article>
  );
}
