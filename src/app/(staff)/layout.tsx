import type { Metadata } from "next";
import "./staff.css";

export const metadata: Metadata = { robots: { index: false } };

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return <div className="staff">{children}</div>;
}
