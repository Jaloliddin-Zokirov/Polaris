import { AXES, type Axis, type AxisTotals } from "@/engine/types";
import {
  CENTRE,
  DOT_RADIUS,
  HALO_RADIUS,
  INNER_RING_RADII,
  OUTER_RADIUS,
  pointAt,
  radiusFor,
  sparkPath,
} from "./logic/starGeometry";

type StarMapProps = {
  totals: AxisTotals;
  // The axes drawn as bright stars. Empty for a flat profile.
  brightest: readonly Axis[];
  // The name of each star, written next to it.
  names: Record<Axis, string>;
  // What a screen reader says instead of the drawing.
  label: string;
};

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
