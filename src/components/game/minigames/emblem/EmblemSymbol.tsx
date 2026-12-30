import type { ReactNode } from "react";
import type { FlagSymbol } from "./flagDesign";

// The points of an eight-pointed star around the middle of the flag.
const STAR_POINTS = Array.from({ length: 16 }, (_, index) => {
  const radius = index % 2 === 0 ? 13 : 5.5;
  const angle = (index * Math.PI) / 8 - Math.PI / 2;
  return `${(30 + radius * Math.cos(angle)).toFixed(2)},${(20 + radius * Math.sin(angle)).toFixed(2)}`;
}).join(" ");

const LINE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round",
} as const;

// Drawn on a 60 x 40 flag, in the current text colour.
const SHAPES: Record<FlagSymbol, ReactNode> = {
  star: <polygon points={STAR_POINTS} />,
  mountain: <path d="M11 31 25 10l8 12 5-6 11 15z" />,
  waves: [13, 20, 27].map((y) => <path key={y} d={`M12 ${y}q4.5-5 9 0t9 0 9 0 9 0`} {...LINE} />),
  flame: (
    <path d="M30 6c-2 8-10 10-10 18a10 10 0 0 0 20 0c0-5-3-7-4-10-1 3-2 4-4 5 1-5 0-9-2-13z" />
  ),
  sun: (
    <>
      <circle cx="30" cy="20" r="6.5" />
      <path
        d="M30 6v4M30 30v4M16 20h4M40 20h4M20 10l3 3M37 27l3 3M40 10l-3 3M23 27l-3 3"
        {...LINE}
      />
    </>
  ),
  leaf: (
    <>
      <path d="M41 8C27 8 19 16 21 28c13 2 21-7 20-20z" />
      <path d="M21 28l-4 5" {...LINE} />
    </>
  ),
};

export function EmblemSymbol({ symbol }: { symbol: FlagSymbol }) {
  return <g fill="currentColor">{SHAPES[symbol]}</g>;
}
