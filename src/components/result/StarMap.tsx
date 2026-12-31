import { MAX_AXIS_TOTAL } from "@/engine/scoring";
import { AXES, type Axis, type AxisTotals } from "@/engine/types";

type StarMapProps = {
  totals: AxisTotals;
  // The axes drawn as bright stars. Empty for a flat profile.
  brightest: readonly Axis[];
  // The name of each star, written next to it.
  names: Record<Axis, string>;
  // What a screen reader says instead of the drawing.
  label: string;
};

// The drawing is 340 x 280 units: a circle in the middle, with room for a name on every side.
const CENTRE = { x: 170, y: 140 };
// A star with the highest possible total sits on the outer circle. A star with no points still
// sits a little off the centre, so the shape never collapses into a line.
const OUTER_RADIUS = 92;
const INNER_RADIUS = 12;
const INNER_RING_RADII = [36, 64];
const SPARK_SIZE = 10; // from the centre of a bright star to the tip of a ray
const HALO_RADIUS = 16;
const DOT_RADIUS = 3.5;

// Where the name of each star goes, from the top clockwise, measured from the outer circle.
// The gaps keep a name clear of the halo of a bright star that sits on the circle.
const NAME_PLACES = [
  { anchor: "middle", baseline: "auto", dx: 0, dy: -20 },
  { anchor: "start", baseline: "middle", dx: 18, dy: -6 },
  { anchor: "start", baseline: "middle", dx: 18, dy: 6 },
  { anchor: "middle", baseline: "hanging", dx: 0, dy: 20 },
  { anchor: "end", baseline: "middle", dx: -18, dy: 6 },
  { anchor: "end", baseline: "middle", dx: -18, dy: -6 },
] as const;

// The point of star number `index` (0 = top, then clockwise) at a distance from the centre.
function pointAt(index: number, radius: number) {
  const angle = (index / AXES.length) * Math.PI * 2 - Math.PI / 2;
  return {
    x: Math.round((CENTRE.x + Math.cos(angle) * radius) * 10) / 10,
    y: Math.round((CENTRE.y + Math.sin(angle) * radius) * 10) / 10,
  };
}

// More points, further out. The scale is fixed (0 to the highest possible total), so the shape
// is never stretched to look more dramatic than the play was.
function radiusFor(total: number): number {
  return INNER_RADIUS + (OUTER_RADIUS - INNER_RADIUS) * (total / MAX_AXIS_TOTAL);
}

// A four-pointed spark, like the pole star of the background sky.
function sparkPath({ x, y }: { x: number; y: number }): string {
  const s = SPARK_SIZE;
  return (
    `M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} ` +
    `Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`
  );
}

// The profile as a small constellation: six stars, one per axis, joined into a shape.
// It shows no numbers on purpose: the shape is the message.
export function StarMap({ totals, brightest, names, label }: StarMapProps) {
  const stars = AXES.map((axis, index) => ({
    axis,
    point: pointAt(index, radiusFor(totals[axis])),
    namePoint: pointAt(index, OUTER_RADIUS),
    namePlace: NAME_PLACES[index],
    isBright: brightest.includes(axis),
  }));

  return (
    <svg
      viewBox="0 0 340 280"
      role="img"
      aria-label={label}
      className="mx-auto w-full max-w-figure"
    >
      {/* The disc of the map. It is filled, so the stars of the page's sky do not shine through. */}
      <circle cx={CENTRE.x} cy={CENTRE.y} r={OUTER_RADIUS} className="fill-surface stroke-line" />
      <g className="fill-none stroke-star/10">
        {INNER_RING_RADII.map((radius, index) => (
          <circle
            key={radius}
            cx={CENTRE.x}
            cy={CENTRE.y}
            r={radius}
            // Every second circle is dashed, as on printed star maps.
            strokeDasharray={index % 2 === 1 ? "2 6" : undefined}
          />
        ))}
        {stars.map(({ axis, namePoint }) => (
          <line key={axis} x1={CENTRE.x} y1={CENTRE.y} x2={namePoint.x} y2={namePoint.y} />
        ))}
      </g>

      <polygon
        points={stars.map(({ point }) => `${point.x},${point.y}`).join(" ")}
        className="fill-accent/10 stroke-accent/60"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />

      {stars.map(({ axis, point, isBright }) =>
        isBright ? (
          <g key={axis}>
            <circle cx={point.x} cy={point.y} r={HALO_RADIUS} className="fill-accent/15" />
            <path d={sparkPath(point)} className="fill-accent-strong" />
          </g>
        ) : (
          <circle key={axis} cx={point.x} cy={point.y} r={DOT_RADIUS} className="fill-star-soft" />
        ),
      )}

      {stars.map(({ axis, namePoint, namePlace, isBright }) => (
        <text
          key={axis}
          x={namePoint.x + namePlace.dx}
          y={namePoint.y + namePlace.dy}
          textAnchor={namePlace.anchor}
          dominantBaseline={namePlace.baseline}
          className={isBright ? "fill-star text-sm font-medium" : "fill-star-muted text-sm"}
        >
          {names[axis]}
        </text>
      ))}
    </svg>
  );
}
