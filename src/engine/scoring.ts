import { assertValidAnswers } from "./design";
import { AXES, type Answers, type Axis, type AxisTotals, type Profile } from "./types";

// ---- Weights and thresholds: change the model here, nowhere else. ----

// A decision scene gives 2 points to the first pick, 1 to the second, 0 to the action left out.
export const FIRST_PICK_POINTS = 2;
export const SECOND_PICK_POINTS = 1;

// Mini-games show ability as much as interest, so one mini-game point counts less than a choice point.
export const MINI_GAME_WEIGHT = 0.75;

// The most one axis can collect: first pick in all five of its scenes (10) plus a perfect
// mini-game (4 x 0.75). The result page uses it as the outer edge of the star map.
export const MAX_AXIS_TOTAL = 13;

// A profile is "flat" when its strongest and weakest axis are less than this many points apart.
// For scale: the widest possible gap is 13, and players who pick at random average about 5.8.
export const FLAT_PROFILE_MAX_SPREAD = 3;

// ----------------------------------------------------------------------

// Adds up the points of every axis: 0-10 from the choices plus 0-3 from its mini-game.
export function scoreAnswers(answers: Answers): AxisTotals {
  assertValidAnswers(answers);

  const totals: AxisTotals = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  for (const choice of answers.choices) {
    totals[choice.first] += FIRST_PICK_POINTS;
    totals[choice.second] += SECOND_PICK_POINTS;
  }
  for (const axis of AXES) {
    totals[axis] += answers.miniGames[axis] * MINI_GAME_WEIGHT;
  }

  return totals;
}

// Turns totals into a profile by subtracting their mean: the shape matters, not the level.
export function toProfile(totals: AxisTotals): Profile {
  const mean = AXES.reduce((sum, axis) => sum + totals[axis], 0) / AXES.length;

  const profile: Profile = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  for (const axis of AXES) {
    profile[axis] = totals[axis] - mean;
  }
  return profile;
}

// The gap between the strongest and the weakest axis of a profile.
export function profileSpread(profile: Profile): number {
  const values = AXES.map((axis) => profile[axis]);
  return Math.max(...values) - Math.min(...values);
}

// True when the profile has too little shape to name strong and weak sides honestly.
export function isFlat(profile: Profile): boolean {
  return profileSpread(profile) < FLAT_PROFILE_MAX_SPREAD;
}

// The axes from strongest to weakest. Axes with the same total keep the order of AXES.
export function rankAxes(totals: AxisTotals): Axis[] {
  return [...AXES].sort((a, b) => totals[b] - totals[a]);
}

// A tie with the second-best axis is named as long as the list stays this short.
export const MAX_TIED_STRONGEST_AXES = 3;

// The axes worth naming as a player's strongest: the top two, plus any that tie with the second,
// because leaving out an axis with the very same total would be arbitrary. When that tie is too
// wide to mean anything (one clear leader and the rest level), only the axes above it are named.
export function strongestAxes(totals: AxisTotals): Axis[] {
  const ranked = rankAxes(totals);
  const secondBest = totals[ranked[1]];
  const withTies = ranked.filter((axis) => totals[axis] >= secondBest);
  if (withTies.length <= MAX_TIED_STRONGEST_AXES) return withTies;

  const clearLeaders = ranked.filter((axis) => totals[axis] > secondBest);
  return clearLeaders.length > 0 ? clearLeaders : withTies;
}
