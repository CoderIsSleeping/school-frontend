import { PaintedFlower } from "./PetalShape";

export type Tone = "sun" | "wall" | "leaf" | "red" | "pink";

export function PageHead({ title, intro, tone = "sun" }: { title: string; intro?: string; tone?: Tone }) {
  return (
    <div className={`page-head tone-${tone}`}>
      <PaintedFlower />
      <h1>{title}</h1>
      {intro && <p>{intro}</p>}
    </div>
  );
}
