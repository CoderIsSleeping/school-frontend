import type { Metadata } from "next";
import { Facility } from "@/components/Facility";

export const metadata: Metadata = { title: "Smart class" };

export default function SmartPage() {
  return <Facility id="smart" />;
}
