import type { Metadata } from "next";
import { Facility } from "@/components/Facility";

export const metadata: Metadata = { title: "Security" };

export default function SecurityPage() {
  return <Facility id="security" />;
}
