import type { Metadata, Viewport } from "next";
import { Anek_Latin } from "next/font/google";
import { PetalShape } from "@/components/PetalShape";
import "./globals.css";
import "./home.css";
import "./pages.css";

const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anek", display: "swap" });

export const metadata: Metadata = {
  title: { default: "A Little Flower Academy, Bagodar", template: "%s | A Little Flower Academy" },
  description: "A Little Flower Academy is a school on Jarmune road, Bagodar, Giridih. See notices, photos, timetables and how to reach us.",
};

export const viewport: Viewport = { themeColor: "#ffc01f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={anek.variable}>
      <body>
        <PetalShape />
        {children}
      </body>
    </html>
  );
}
