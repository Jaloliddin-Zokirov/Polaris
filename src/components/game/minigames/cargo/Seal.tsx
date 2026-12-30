import type { SealShape } from "./seals";

// A point on a circle around the middle of the 100 x 100 drawing. 0 degrees is straight up.
function pointAt(radius: number, degrees: number) {
  const angle = ((degrees - 90) * Math.PI) / 180;
  // Rounded, so that server and browser print the same numbers.
  const round = (value: number) => Math.round(value * 100) / 100;
  return [round(50 + radius * Math.cos(angle)), round(50 + radius * Math.sin(angle))];
}

// A star with a ring of dots. Decoration only: the button around it carries the name.
export function Seal({ points, dots, turn }: SealShape) {
  const star = Array.from({ length: points * 2 }, (_, index) =>
    pointAt(index % 2 === 0 ? 30 : 15, turn + (index * 180) / points).join(","),
  ).join(" ");

  return (
    <svg viewBox="0 0 100 100" aria-hidden className="size-16 fill-accent">
      <polygon points={star} />
      {Array.from({ length: dots }, (_, index) => {
        const [x, y] = pointAt(42, (index * 360) / dots);
        return <circle key={index} cx={x} cy={y} r={4} />;
      })}
    </svg>
  );
}
