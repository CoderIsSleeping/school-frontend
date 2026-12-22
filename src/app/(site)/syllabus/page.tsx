import type { Metadata } from "next";
import { FilePicker } from "@/components/FilePicker";
import { PageHead } from "@/components/PageHead";
import { SYLLABUS } from "@/lib/site";

export const metadata: Metadata = { title: "Syllabus" };

export default function Syllabus() {
  return (
    <>
      <PageHead title="Syllabus" intro="Select your class to view or download the syllabus." tone="red" />
      <FilePicker items={SYLLABUS} folder="syllabus" noun="syllabus" />
    </>
  );
}
