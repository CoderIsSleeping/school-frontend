import type { Metadata } from "next";
import { AllNotices } from "@/components/Notices";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "All notices" };

export default function Notices() {
  return (
    <>
      <PageHead title="All notices" tone="red" />
      <section className="page-body">
        <AllNotices />
      </section>
    </>
  );
}
