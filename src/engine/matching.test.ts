import { describe, expect, it } from "vitest";
import {
  FIELD_FAMILIES,
  groupNeighbours,
  MODERATE_MATCH_MIN_CORRELATION,
  STRONG_MATCH_MIN_CORRELATION,
  rankFields,
  toStrength,
  type FieldFamily,
} from "./matching";
import { isFlat, scoreAnswers, toProfile } from "./scoring";
import { createRandom, randomAnswers } from "./simulation";
import { AXES, type Axis, type Profile } from "./types";

// A profile with one clear interest: that axis stands out, the other five are level.
function pureProfile(favourite: Axis): Profile {
  const profile: Profile = { R: -1, I: -1, A: -1, S: -1, E: -1, C: -1 };
  profile[favourite] = 5;
  return profile;
}

function topIds(profile: Profile, count: number, families?: readonly FieldFamily[]): string[] {
  return rankFields(profile, families)
    .slice(0, count)
    .map((match) => match.familyId);
}

// Three made-up families, so these tests do not depend on the O*NET numbers. Order: R I A S E C.
const WORKSHOP: FieldFamily = { id: "workshop", prototype: [7, 4, 2, 1, 2, 4], occupations: [] };
const STAGE: FieldFamily = { id: "stage", prototype: [2, 2, 7, 4, 4, 1], occupations: [] };
const OFFICE: FieldFamily = { id: "office", prototype: [1, 3, 1, 3, 5, 7], occupations: [] };
const TOY_FAMILIES = [WORKSHOP, STAGE, OFFICE];

describe("rankFields with hand-made families", () => {
  it("puts the family with the player's shape first", () => {
    expect(topIds(pureProfile("R"), 1, TOY_FAMILIES)).toEqual(["workshop"]);
    expect(topIds(pureProfile("A"), 1, TOY_FAMILIES)).toEqual(["stage"]);
    expect(topIds(pureProfile("C"), 1, TOY_FAMILIES)).toEqual(["office"]);
  });

  it("returns every family once, best fit first", () => {
    const matches = rankFields(pureProfile("A"), TOY_FAMILIES);

    expect(matches.map((match) => match.familyId).sort()).toEqual(["office", "stage", "workshop"]);
    expect(matches[0].correlation).toBeGreaterThan(matches[1].correlation);
    expect(matches[1].correlation).toBeGreaterThan(matches[2].correlation);
  });

  it("gives correlation 1 to the same shape and -1 to the opposite shape", () => {
    // The workshop prototype minus its mean, and the same numbers with the sign turned.
    const sameShape: Profile = { R: 11, I: 2, A: -4, S: -7, E: -4, C: 2 };
    const oppositeShape: Profile = { R: -11, I: -2, A: 4, S: 7, E: 4, C: -2 };

    expect(rankFields(sameShape, [WORKSHOP])[0].correlation).toBeCloseTo(1);
    expect(rankFields(oppositeShape, [WORKSHOP])[0].correlation).toBeCloseTo(-1);
  });

  it("compares shape only: the level and size of a profile change nothing", () => {
    const profile: Profile = { R: 3, I: 1, A: -2, S: -1, E: 0, C: -1 };
    const louder: Profile = { R: 16, I: 12, A: 6, S: 8, E: 10, C: 8 }; // profile * 2 + 10

    const quietMatches = rankFields(profile, TOY_FAMILIES);
    const loudMatches = rankFields(louder, TOY_FAMILIES);

    for (let i = 0; i < quietMatches.length; i += 1) {
      expect(loudMatches[i].familyId).toBe(quietMatches[i].familyId);
      expect(loudMatches[i].correlation).toBeCloseTo(quietMatches[i].correlation);
    }
  });

  it("fits a completely level profile to nothing: all weak, in data order", () => {
    const level: Profile = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

    expect(rankFields(level, TOY_FAMILIES)).toEqual([
      { familyId: "workshop", correlation: 0, strength: "weak" },
      { familyId: "stage", correlation: 0, strength: "weak" },
      { familyId: "office", correlation: 0, strength: "weak" },
    ]);
  });

  it("does not change the list of families it was given", () => {
    const before = TOY_FAMILIES.map((family) => family.id);
    rankFields(pureProfile("C"), TOY_FAMILIES);
    expect(TOY_FAMILIES.map((family) => family.id)).toEqual(before);
  });
});

describe("strength labels", () => {
  it("turn a correlation into strong, moderate or weak", () => {
    expect(toStrength(1)).toBe("strong");
    expect(toStrength(STRONG_MATCH_MIN_CORRELATION)).toBe("strong");
    expect(toStrength(STRONG_MATCH_MIN_CORRELATION - 0.01)).toBe("moderate");
    expect(toStrength(MODERATE_MATCH_MIN_CORRELATION)).toBe("moderate");
    expect(toStrength(MODERATE_MATCH_MIN_CORRELATION - 0.01)).toBe("weak");
    expect(toStrength(-1)).toBe("weak");
  });

  it("agree with the correlation of every match", () => {
    for (const match of rankFields(pureProfile("S"))) {
      expect(match.strength).toBe(toStrength(match.correlation));
    }
  });
});

// What a player with one clear interest should see. Each list allows a few sensible families, so
// rebuilding from a newer O*NET release does not break the tests for a small shift in the numbers.
const SENSIBLE_TOP_FAMILIES: Record<Axis, string[]> = {
  R: ["construction", "trades", "nature", "engineering", "transport"],
  I: ["science", "engineering", "software-data", "health"],
  A: ["design", "media", "performing-arts"],
  S: ["social-care", "education", "health", "sports"],
  E: ["sales-marketing", "business", "law-public"],
  C: ["finance", "software-data", "law-public", "business"],
};

describe("rankFields with the real field families", () => {
  it.each(AXES)("gives a pure %s player sensible top three families", (axis) => {
    for (const familyId of topIds(pureProfile(axis), 3)) {
      expect(SENSIBLE_TOP_FAMILIES[axis]).toContain(familyId);
    }
  });

  it.each(AXES)("labels the best family of a pure %s player as strong", (axis) => {
    expect(rankFields(pureProfile(axis))[0].strength).toBe("strong");
  });

  it("does not send a people person to finance, or a numbers person to the stage", () => {
    const socialOrder = topIds(pureProfile("S"), FIELD_FAMILIES.length);
    const conventionalOrder = topIds(pureProfile("C"), FIELD_FAMILIES.length);

    expect(socialOrder.indexOf("finance")).toBeGreaterThan(9);
    expect(conventionalOrder.indexOf("performing-arts")).toBeGreaterThan(9);
  });

  it("ranks a family first for a player whose shape is that family's prototype", () => {
    for (const family of FIELD_FAMILIES) {
      const [R, I, A, S, E, C] = family.prototype;
      const best = rankFields({ R, I, A, S, E, C })[0];

      expect(best.familyId).toBe(family.id);
      expect(best.correlation).toBeCloseTo(1);
    }
  });

  it("lets every family come first for some player: none is hidden behind a similar one", () => {
    const random = createRandom(400);
    const cameFirst = new Set<string>();

    for (let bot = 0; bot < 10_000; bot += 1) {
      const profile = toProfile(scoreAnswers(randomAnswers(random)));
      if (!isFlat(profile)) cameFirst.add(rankFields(profile)[0].familyId);
    }

    expect([...cameFirst].sort()).toEqual(FIELD_FAMILIES.map((family) => family.id).sort());
  });
});

describe("neighbouring families", () => {
  // Almost the same shape as WORKSHOP: six axes cannot tell the two apart.
  const FORGE: FieldFamily = { id: "forge", prototype: [7, 4, 2, 1, 2, 5], occupations: [] };
  const families = [...TOY_FAMILIES, FORGE];

  it("are folded into the better-fitting one, so the groups are different directions", () => {
    const groups = groupNeighbours(rankFields(pureProfile("R"), families), families);

    expect(groups.map((group) => group.familyId)).toEqual(["workshop", "stage", "office"]);
    expect(groups[0].neighbours).toEqual(["forge"]);
    expect(groups[1].neighbours).toEqual([]);
  });

  it("keep every family exactly once", () => {
    const groups = groupNeighbours(rankFields(pureProfile("S")));
    const ids = groups.flatMap((group) => [group.familyId, ...group.neighbours]);

    expect([...ids].sort()).toEqual(FIELD_FAMILIES.map((family) => family.id).sort());
  });

  it("are these four pairs in the real data", () => {
    const pairs = groupNeighbours(rankFields(pureProfile("S")))
      .filter((group) => group.neighbours.length > 0)
      .map((group) => [group.familyId, ...group.neighbours].sort().join(" + "));

    expect(pairs.sort()).toEqual([
      "business + sales-marketing",
      "construction + trades",
      "education + social-care",
      "safety + transport",
    ]);
  });
});
