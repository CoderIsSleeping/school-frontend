import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Vision, mission and focus" };

const VISION = [
  "Broadening their horizons so that their world encompasses the whole of mankind.",
  "Deepening their thoughts so learning becomes a means to perfection in reasoning and logic.",
  "Incorporating essential values like honesty, humility, and discipline as part of their being.",
  "Guiding them to face adversities without fear and overcome challenges with confidence.",
  "Instilling gender sensitivity and treating everyone equally without discrimination.",
];
const FOCUS = [
  "To promote learning in Science, Technology, Arts, and Languages as per student potential.",
  "To equip students with essential IT skills for modern learning.",
  "To create a healthy environment focused on values, mental agility, and physical fitness.",
  "To instill social responsibility by supporting those less fortunate.",
  "To ensure a ‘child-safe’ environment where children feel protected, respected, and empowered.",
];

export default function Vision() {
  return (
    <>
      <PageHead title="Vision, mission and focus" tone="wall" />
      <section className="belief">
        <h2>Our mission</h2>
        <p className="belief-lead">
          Our mission is to nurture our students to realize their own potential and identify and achieve their goals in an
          environment of rich tutelage, joyful and harmonious learning while keeping alive the spirit of togetherness and
          ‘Service Before Self’. Our aim is to bring forth responsible citizens of the world who make a difference and who
          will make the school and nation proud of their achievements and stellar personal qualities.
        </p>
      </section>
      <section className="belief">
        <h2>Our vision</h2>
        <ul className="petal-list">{VISION.map((v) => <li key={v}>{v}</li>)}</ul>
      </section>
      <section className="belief">
        <h2>Our focus</h2>
        <ul className="petal-list">{FOCUS.map((v) => <li key={v}>{v}</li>)}</ul>
      </section>
    </>
  );
}
