import fieldData from "../data/fields.json";
import { AXES, type Profile } from "./types";

// ---- Thresholds: change how confident the labels sound here, nowhere else. ----

// A family is a "strong" match from the first correlation up, a "moderate" one from the second up,
// and "weak" below that. Six axes make high correlations common, so the bars are high.
// For scale: of players who pick at random, 57% get a strong best family, 39% a moderate one, and
// the typical player has one strong family and four that are moderate or better.
export const STRONG_MATCH_MIN_CORRELATION = 0.7;
export const MODERATE_MATCH_MIN_CORRELATION = 0.4;

// Two families are "neighbours" when their own prototypes correlate at least this much. Six axes
// cannot tell such families apart, so the result page shows them as one direction, not as two
// separate finds. In the current data: construction + trades, education + social care,
// business + sales and marketing, transport + safety services.
export const NEIGHBOUR_MIN_CORRELATION = 0.95;

// ----------------------------------------------------------------------

// One kind of work: its id, its typical interests in AXES order, and example O*NET occupation codes.
export type FieldFamily = {
  id: string;
  prototype: readonly number[];
  occupations: readonly string[];
};

// A plain word for how well a family fits. The site shows this, never a percentage.
export type MatchStrength = "strong" | "moderate" | "weak";

export type FieldMatch = {
  familyId: string;
  // From -1 (opposite shape) to 1 (same shape). Used for ordering; not shown to the player.
  correlation: number;
  strength: MatchStrength;
};

// A match together with the families that are too close to it to count as separate matches.
export type FieldGroup = FieldMatch & {
  // Family ids, best fit first. Empty for most families.
  neighbours: string[];
};

// The families built from the O*NET database by scripts/build-fields.mjs.
export const FIELD_FAMILIES: readonly FieldFamily[] = fieldData.families;

// Orders the families from best to worst fit for a profile. Families with the same fit keep their
// order in the data file.
export function rankFields(
  profile: Profile,
  families: readonly FieldFamily[] = FIELD_FAMILIES,
): FieldMatch[] {
  const playerShape = AXES.map((axis) => profile[axis]);

  const matches = families.map((family) => {
    const correlation = correlate(playerShape, family.prototype);
    return { familyId: family.id, correlation, strength: toStrength(correlation) };
  });

  return matches.sort((a, b) => b.correlation - a.correlation);
}

// Folds each family into the best-fitting family it is a neighbour of. The groups keep the order
// of the matches, so the first three groups are three different directions.
export function groupNeighbours(
  matches: readonly FieldMatch[],
  families: readonly FieldFamily[] = FIELD_FAMILIES,
): FieldGroup[] {
  const prototypeOf = (familyId: string) =>
    families.find((family) => family.id === familyId)?.prototype ?? [];

  const groups: FieldGroup[] = [];
  for (const match of matches) {
    const group = groups.find(
      (candidate) =>
        correlate(prototypeOf(candidate.familyId), prototypeOf(match.familyId)) >=
        NEIGHBOUR_MIN_CORRELATION,
    );

    if (group) group.neighbours.push(match.familyId);
    else groups.push({ ...match, neighbours: [] });
  }
  return groups;
}

// Turns a correlation into the word the result page shows.
export function toStrength(correlation: number): MatchStrength {
  if (correlation >= STRONG_MATCH_MIN_CORRELATION) return "strong";
  if (correlation >= MODERATE_MATCH_MIN_CORRELATION) return "moderate";
  return "weak";
}

// Pearson correlation: compares the shape of two lists and ignores their level and scale, so a
// profile centred on 0 can be compared with O*NET ratings from 1 to 7. A list with no shape at all
// (every value the same) fits nothing, so it gives 0.
function correlate(a: readonly number[], b: readonly number[]): number {
  const meanA = mean(a);
  const meanB = mean(b);

  let product = 0;
  let squaresA = 0;
  let squaresB = 0;
  for (let i = 0; i < a.length; i++) {
    product += (a[i] - meanA) * (b[i] - meanB);
    squaresA += (a[i] - meanA) ** 2;
    squaresB += (b[i] - meanB) ** 2;
  }
  if (squaresA === 0 || squaresB === 0) return 0;

  return product / Math.sqrt(squaresA * squaresB);
}

function mean(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
