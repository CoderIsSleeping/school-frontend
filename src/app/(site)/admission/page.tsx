import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { SCHOOL } from "@/lib/site";

export const metadata: Metadata = { title: "Admission" };

export default function Admission() {
  return (
    <>
      <PageHead title="Admission" intro="Online admission details are coming soon." tone="pink" />
      <section className="page-body">
        <p className="big-note">Until then, call or write to the school office and we will help you directly.</p>
        <p className="button-row">
          <a className="button solid" href={SCHOOL.phoneHref}>
            Call {SCHOOL.phone}
          </a>
          <a className="button" href={`mailto:${SCHOOL.email}`}>
            Email the office
          </a>
        </p>
      </section>
    </>
  );
}
