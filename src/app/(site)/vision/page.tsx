import type { Metadata } from "next";
import { InkText } from "@/components/InkText";
import { PageHead } from "@/components/PageHead";
import { PetalPoints } from "@/components/PetalPoints";
import { PaintedFlower } from "@/components/PetalShape";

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
      <section className="mission">
        <PaintedFlower />
        <h2>Our mission</h2>
        <InkText
          className="mission-text"
          text="Our mission is to nurture our students to realize their own potential and identify and achieve their goals in an environment of rich tutelage, joyful and harmonious learning while keeping alive the spirit of togetherness and ‘Service Before Self’. Our aim is to bring forth responsible citizens of the world who make a difference and who will make the school and nation proud of their achievements and stellar personal qualities."
        />
      </section>
      <PetalPoints title="Our vision" points={VISION} tone="leaf" />
      <PetalPoints title="Our focus" points={FOCUS} tone="pink" flip />
    </>
  );
}
