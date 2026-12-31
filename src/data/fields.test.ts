import { describe, expect, it } from "vitest";
import englishNames from "../../content/fields/en.json";
import russianNames from "../../content/fields/ru.json";
import uzbekNames from "../../content/fields/uz.json";
import fieldData from "./fields.json";

type FamilyNames = { name: string; description: string; occupations: Record<string, string> };
const namesByLocale: [string, Record<string, FamilyNames>][] = [
  ["en", englishNames],
  ["ru", russianNames],
  ["uz", uzbekNames],
];

// Checks the generated data and the names in every language against each other. If one fails after a
// rebuild, fix scripts/field-families.mjs or content/fields/*.json, never fields.json itself.
describe("fields.json", () => {
  it("has about twenty families with unique ids", () => {
    const ids = fieldData.families.map((family) => family.id);

    expect(ids.length).toBeGreaterThanOrEqual(18);
    expect(ids.length).toBeLessThanOrEqual(22);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("lists the six axes in the engine's order", () => {
    expect(fieldData.axes).toEqual(["R", "I", "A", "S", "E", "C"]);
  });

  it.each(fieldData.families)("$id has 5-8 occupations", (family) => {
    expect(family.occupations.length).toBeGreaterThanOrEqual(5);
    expect(family.occupations.length).toBeLessThanOrEqual(8);
  });

  it.each(fieldData.families)("$id has a prototype with real variation", (family) => {
    expect(family.prototype).toHaveLength(6);
    for (const rating of family.prototype) {
      // O*NET rates interests from 1 to 7.
      expect(rating).toBeGreaterThanOrEqual(1);
      expect(rating).toBeLessThanOrEqual(7);
    }
    expect(Math.max(...family.prototype) - Math.min(...family.prototype)).toBeGreaterThanOrEqual(
      1.5,
    );
  });

  it("puts each occupation in one family only", () => {
    const codes = fieldData.families.flatMap((family) => family.occupations);
    expect(new Set(codes).size).toBe(codes.length);
  });
});

describe.each(namesByLocale)("content/fields/%s.json", (_, names) => {
  it("names exactly the families of fields.json", () => {
    expect(Object.keys(names).sort()).toEqual(fieldData.families.map((family) => family.id).sort());
  });

  it.each(fieldData.families)("$id has a name, a description and all its occupations", (family) => {
    const familyNames = names[family.id];

    expect(familyNames.name).not.toBe("");
    expect(familyNames.description).not.toBe("");
    expect(Object.keys(familyNames.occupations).sort()).toEqual([...family.occupations].sort());
    for (const occupationName of Object.values(familyNames.occupations)) {
      expect(occupationName).not.toBe("");
    }
  });
});
