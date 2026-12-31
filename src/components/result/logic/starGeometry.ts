// Where the stars of a result sit. Shared by the StarMap on the page and the share image.
import { MAX_AXIS_TOTAL } from "@/engine/scoring";
import { AXES } from "@/engine/types";

// The drawing is 340 x 280 units: a circle in the middle, with room for a name on every side.
export const CENTRE = { x: 170, y: 140 };
// A star with the highest possible total sits on the outer circle. A star with no points still
// sits a little off the centre, so the shape never collapses into a line.
export const OUTER_RADIUS = 92;
const INNER_RADIUS = 12;
export const INNER_RING_RADII = [36, 64];
const SPARK_SIZE = 10; // from the centre of a bright star to the tip of a ray
export const HALO_RADIUS = 16;
export const DOT_RADIUS = 3.5;

// The point of star number `index` (0 = top, then clockwise) at a distance from the centre.
export function pointAt(index: number, radius: number) {
  const angle = (index / AXES.length) * Math.PI * 2 - Math.PI / 2;
  return {
    x: Math.round((CENTRE.x + Math.cos(angle) * radius) * 10) / 10,
    y: Math.round((CENTRE.y + Math.sin(angle) * radius) * 10) / 10,
  };
}

// More points, further out. The scale is fixed (0 to the highest possible total), so the shape
// is never stretched to look more dramatic than the play was.
export function radiusFor(total: number): number {
  return INNER_RADIUS + (OUTER_RADIUS - INNER_RADIUS) * (total / MAX_AXIS_TOTAL);
}

// A four-pointed spark, like the pole star of the background sky.
export function sparkPath({ x, y }: { x: number; y: number }): string {
  const s = SPARK_SIZE;
  return (
    `M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} ` +
    `Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`
  );
}
