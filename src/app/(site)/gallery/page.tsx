import type { Metadata } from "next";
import { GalleryGrid } from "@/components/Gallery";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Gallery" };

export default function Gallery() {
  return (
    <>
      <PageHead title="Gallery" tone="wall" />
      <section className="page-body">
        <GalleryGrid />
      </section>
    </>
  );
}
