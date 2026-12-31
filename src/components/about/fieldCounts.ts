import type { FieldFamily } from "@/engine/matching";

// How many families and occupations the matching uses, so the page never states an old number.
export function fieldCounts(families: readonly FieldFamily[]) {
  return {
    families: families.length,
    occupations: new Set(families.flatMap((family) => family.occupations)).size,
  };
}
