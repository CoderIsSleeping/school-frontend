import type { Metadata } from "next";
import { ManagePhotos } from "@/components/staff/ManagePhotos";

export const metadata: Metadata = { title: "Manage photos" };

export default function Page() {
  return <ManagePhotos />;
}
