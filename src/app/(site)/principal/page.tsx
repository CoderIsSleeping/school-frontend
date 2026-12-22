import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { CHAIRMAN_MESSAGE, PRINCIPAL_MESSAGE } from "@/lib/site";

export const metadata: Metadata = { title: "Messages from the principal and chairman" };

export default function Principal() {
  return (
    <>
      <PageHead title="Messages" tone="pink" />
      <Letter title="Principal's message" text={PRINCIPAL_MESSAGE} />
      <Letter title="Chairman's message" text={CHAIRMAN_MESSAGE} />
    </>
  );
}

function Letter({ title, text }: { title: string; text: string[] }) {
  return (
    <section className="belief">
      <h2>{title}</h2>
      <div className="letter">
        {text.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </section>
  );
}
