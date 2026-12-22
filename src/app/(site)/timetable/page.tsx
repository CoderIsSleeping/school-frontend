import type { Metadata } from "next";
import { FilePicker } from "@/components/FilePicker";
import { PageHead } from "@/components/PageHead";
import { TIMETABLES } from "@/lib/site";

export const metadata: Metadata = { title: "Class timetables" };

export default function Timetable() {
  return (
    <>
      <PageHead title="Class timetables" intro="Select your class to view or download the timetable." tone="leaf" />
      <FilePicker items={TIMETABLES} folder="timetables" noun="timetable" />
    </>
  );
}
