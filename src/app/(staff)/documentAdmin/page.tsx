import type { Metadata } from "next";
import { ManageDocuments } from "@/components/staff/ManageDocuments";

export const metadata: Metadata = { title: "Syllabus and timetables" };

export default function Page() {
  return <ManageDocuments />;
}
