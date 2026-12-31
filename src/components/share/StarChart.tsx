import {
  CENTRE,
  DOT_RADIUS,
  HALO_RADIUS,
  INNER_RING_RADII,
  OUTER_RADIUS,
  pointAt,
  radiusFor,
  sparkPath,
} from "@/components/result/logic/starGeometry";
import { AXES, type Axis, type AxisTotals } from "@/engine/types";
import { SHARE_COLOURS, type Accent } from "./palette";

type StarChartProps = {
  totals: AxisTotals;
  brightest: readonly Axis[];
  colours: Accent;
  size: number;
};

// The shape of a profile, like StarMap on the result page but without the names.
export function StarChart({ totals, brightest, colours, size }: StarChartProps) {
  const stars = AXES.map((axis, index) => ({
    axis,
    point: pointAt(index, radiusFor(totals[axis])),
    edge: pointAt(index, OUTER_RADIUS),
    isBright: brightest.includes(axis),
  }));
  // A square around the disc, with room for the halo of a star on its edge.
  const half = OUTER_RADIUS + HALO_RADIUS;
  const viewBox = `${CENTRE.x - half} ${CENTRE.y - half} ${half * 2} ${half * 2}`;

  return (
    <svg width={size} height={size} viewBox={viewBox}>
      <circle
        cx={CENTRE.x}
        cy={CENTRE.y}
        r={OUTER_RADIUS}
        fill={SHARE_COLOURS.surface}
        stroke={SHARE_COLOURS.line}
      />
      {INNER_RING_RADII.map((radius) => (
        <circle
          key={radius}
          cx={CENTRE.x}
          cy={CENTRE.y}
          r={radius}
          fill="none"
          stroke={SHARE_COLOURS.line}
        />
      ))}
      {stars.map(({ axis, edge }) => (
        <line
          key={axis}
          x1={CENTRE.x}
          y1={CENTRE.y}
          x2={edge.x}
          y2={edge.y}
          stroke={SHARE_COLOURS.line}
        />
      ))}
      <polygon
        points={stars.map(({ point }) => `${point.x},${point.y}`).join(" ")}
        fill={colours.accent}
        fillOpacity={0.15}
        stroke={colours.accent}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      {stars.map(({ axis, point, isBright }) =>
        isBright ? (
          <path key={axis} d={sparkPath(point)} fill={colours["accent-strong"]} />
        ) : (
          <circle
            key={axis}
            cx={point.x}
            cy={point.y}
            r={DOT_RADIUS}
            fill={SHARE_COLOURS["star-soft"]}
          />
        ),
      )}
    </svg>
  );
}
