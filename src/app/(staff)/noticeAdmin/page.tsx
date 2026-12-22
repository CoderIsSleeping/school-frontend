import type { Metadata } from "next";
import { ManageNotices } from "@/components/staff/ManageNotices";

export const metadata: Metadata = { title: "Manage notices" };

export default function Page() {
  return <ManageNotices />;
}
