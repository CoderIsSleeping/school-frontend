import type { HouseId } from "@/lib/site";

const SPIRAL = Array.from({ length: 200 }, (_, i) => {
  const t = (i / 199) * Math.PI * 8;
  const r = (96 * t) / (Math.PI * 8);
  return `${i ? "L" : "M"}${(100 + r * Math.cos(t)).toFixed(1)} ${(100 + r * Math.sin(t)).toFixed(1)}`;
}).join("");

const LINES: Record<Exclude<HouseId, "ramanujan">, string[]> = {
  // Side 200, legs 120 and 160, so the middle square has side 40.
  bhaskara: ["M0 0H200V200H0Z", "M0 0L128 96", "M200 0L104 128", "M200 200L72 104", "M0 200L96 72"],
  archimedes: [SPIRAL, "M100 100H196"],
  aryabhat: ["M196 100A96 96 0 1 1 4 100A96 96 0 1 1 196 100", "M100 100L161.7 26.5", "M100 100L161.7 173.5", "M161.7 173.5V26.5", "M100 100H196"],
};

const PARTITIONS = [[5], [4, 1], [3, 2], [3, 1, 1], [2, 2, 1], [2, 1, 1, 1], [1, 1, 1, 1, 1]];
const SPOTS = [[0, 0], [116, 0], [0, 40], [84, 40], [152, 40], [40, 122], [116, 122]];

/** A drawing from each house's namesake. Draws itself when a parent has data-draw="true". */
export function HouseFigure({ id }: { id: HouseId }) {
  if (id === "ramanujan") {
    let n = 0;
    return (
      <svg className="house-figure dots" viewBox="-10 -10 220 220" aria-hidden="true">
        {PARTITIONS.map((rows, p) =>
          rows.map((count, y) =>
            Array.from({ length: count }, (_, x) => (
              <circle
                key={`${p}-${y}-${x}`}
                cx={SPOTS[p][0] + 8 + x * 20}
                cy={SPOTS[p][1] + 4 + y * 18}
                r="7"
                style={{ "--n": n++ } as React.CSSProperties}
              />
            )),
          ),
        )}
      </svg>
    );
  }
  return (
    <svg className="house-figure" viewBox="-6 -6 212 212" aria-hidden="true">
      {LINES[id].map((d, i) => (
        <path key={d.slice(0, 24)} d={d} pathLength={1} style={{ "--n": i } as React.CSSProperties} />
      ))}
    </svg>
  );
}
