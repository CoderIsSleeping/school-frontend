import Link from "next/link";
import { SCHOOL } from "@/lib/site";
import { PaintedFlower } from "./PetalShape";

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <PaintedFlower />
      <div className="footer-grid">
        <div>
          <h2>Contact</h2>
          <address>
            <a className="footer-phone" href={SCHOOL.phoneHref}>
              {SCHOOL.phone}
            </a>
            <a href={`mailto:${SCHOOL.email}`}>{SCHOOL.email}</a>
            <span>{SCHOOL.address}</span>
            <span>{SCHOOL.website}</span>
          </address>
        </div>
        <div>
          <h2>Student help</h2>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/syllabus">Syllabus</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/notices">Notices</Link></li>
            <li><Link href="/login">Staff login</Link></li>
          </ul>
        </div>
        <div>
          <h2>Our location</h2>
          <a className="footer-map" href={SCHOOL.map} target="_blank" rel="noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/map.webp" width={526} height={382} alt="Map showing the school on Jarmune road" loading="lazy" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
