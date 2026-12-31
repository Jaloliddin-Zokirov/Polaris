// Turns a result code into everything the result page shows. The code is the only input: no saved
// play, no server. All numbers come from the engine; this file only decides what to present.
import { decode, encode, type DecodeError } from "@/engine/codec";
import { groupNeighbours, rankFields, type FieldGroup } from "@/engine/matching";
import { isFlat, rankAxes, scoreAnswers, strongestAxes, toProfile } from "@/engine/scoring";
import type { Answers, Axis, AxisTotals } from "@/engine/types";
import { findWorldByNumber } from "@/worlds";
import type { World } from "@/worlds/types";

// How many kinds of work the page names at each end of the ranking.
export const NEAREST_FIELDS = 3;
export const FURTHEST_FIELDS = 2;

// Why a code cannot be shown: the five reasons of the codec, or a world this site does not have.
export type ResultError = DecodeError | "unknown-world";

export type JourneyResult = {
  // The code in its standard spelling: capital letters, no hyphens.
  code: string;
  world: World;
  answers: Answers;
  totals: AxisTotals;
  // A flat profile has no strong and weak sides to name (engine/scoring.ts).
  isFlat: boolean;
  // All six axes, strongest first.
  axes: Axis[];
  // The axes to present as the strongest. Empty for a flat profile.
  brightest: Axis[];
  // Kinds of work, best fit first. Neighbouring families share one entry. A flat profile keeps
  // only the fits that are better than weak, so this can be empty: a sky with no shape at all
  // is equally far from every kind of work, and naming three would be arbitrary.
  nearestFields: FieldGroup[];
  // The weakest fits, weakest last. Empty for a flat profile: it is too even to rule anything out.
  furthestFields: FieldGroup[];
};

export type ResultRead = { ok: true; result: JourneyResult } | { ok: false; error: ResultError };

export function readResult(code: string): ResultRead {
  const decoded = decode(code);
  if (!decoded.ok) return decoded;

  const world = findWorldByNumber(decoded.worldNumber);
  if (!world) return { ok: false, error: "unknown-world" };

  const { answers } = decoded;
  const totals = scoreAnswers(answers);
  const profile = toProfile(totals);
  const flat = isFlat(profile);
  const fields = groupNeighbours(rankFields(profile));
  const nearest = fields.slice(0, NEAREST_FIELDS);

  return {
    ok: true,
    result: {
      code: encode(answers, world.number),
      world,
      answers,
      totals,
      isFlat: flat,
      axes: rankAxes(totals),
      brightest: flat ? [] : strongestAxes(totals),
      nearestFields: flat ? nearest.filter((field) => field.strength !== "weak") : nearest,
      furthestFields: flat ? [] : fields.slice(-FURTHEST_FIELDS),
    },
  };
}
