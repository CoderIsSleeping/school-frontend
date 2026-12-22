import type { Metadata } from "next";
import { Facility } from "@/components/Facility";

export const metadata: Metadata = { title: "Transport" };

export default function TransportPage() {
  return <Facility id="transport" />;
}
