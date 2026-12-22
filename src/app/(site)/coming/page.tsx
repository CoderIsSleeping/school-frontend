import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Coming soon" };

export default function Coming() {
  return (
    <>
      <PageHead title="Coming soon" intro="This page is under construction. Please check back again soon." tone="sun" />
      <section className="page-body">
        <Link className="button solid" href="/">
          Back to home
        </Link>
      </section>
    </>
  );
}
