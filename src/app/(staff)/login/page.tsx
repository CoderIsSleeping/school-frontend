import type { Metadata } from "next";
import { Login } from "@/components/staff/Login";

export const metadata: Metadata = { title: "Staff login" };

export default function Page() {
  return <Login />;
}
