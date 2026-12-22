import type { Metadata } from "next";
import { Facility } from "@/components/Facility";

export const metadata: Metadata = { title: "Sports and games" };

export default function SportsPage() {
  return <Facility id="sports" />;
}
