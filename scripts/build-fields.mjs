// Builds src/data/fields.json from the O*NET database and prints a sanity report.
// Run: npm run build:fields
// Source, licence and method are explained in docs/DATA.md.

import { writeFile } from "node:fs/promises";
import { FIELD_FAMILIES } from "./field-families.mjs";
import { printReport } from "./fields-report.mjs";
import { ONET_VERSION, readOnetTable } from "./onet-files.mjs";

const OUTPUT_FILE = new URL("../src/data/fields.json", import.meta.url);

// Always in this order, the same as AXES in src/engine/types.ts.
const AXES = ["R", "I", "A", "S", "E", "C"];
const AXIS_OF_INTEREST = {
  Realistic: "R",
  Investigative: "I",
  Artistic: "A",
  Social: "S",
  Enterprising: "E",
  Conventional: "C",
};

// O*NET rates how much an occupation involves each interest on the "OI" scale, from 1 to 7.
const INTEREST_LEVEL_SCALE = "OI";

const MIN_OCCUPATIONS = 5;
const MAX_OCCUPATIONS = 8;

// A family whose highest and lowest axis are closer than this (on the 1-7 scale) says too little
// about the kind of work, so the build stops instead of shipping it.
const MIN_PROTOTYPE_SPREAD = 1.5;

// ---- Reading O*NET ----

// Occupation code -> official title.
async function readTitles() {
  const rows = await readOnetTable("occupation_data.csv");
  return new Map(rows.map((row) => [row["O*NET-SOC Code"], row["Title"]]));
}

// Occupation code -> its six interest ratings in AXES order.
async function readInterestRatings() {
  const rows = await readOnetTable("career_interest_types.csv");
  const ratings = new Map();

  for (const row of rows) {
    const axis = AXIS_OF_INTEREST[row["Element Name"]];
    if (row["Scale ID"] !== INTEREST_LEVEL_SCALE || !axis) continue;

    const code = row["O*NET-SOC Code"];
    if (!ratings.has(code)) ratings.set(code, new Array(AXES.length).fill(null));
    ratings.get(code)[AXES.indexOf(axis)] = Number(row["Data Value"]);
  }
  if (ratings.size === 0) {
    throw new Error("No interest ratings found: has the O*NET file layout changed?");
  }

  return ratings;
}

// ---- Building the families ----

// Stops the build with a clear message when the curated list breaks one of its rules.
function checkFamilies(titles, ratings) {
  const problems = [];
  const familyOfCode = new Map();

  for (const family of FIELD_FAMILIES) {
    const count = family.occupations.length;
    if (count < MIN_OCCUPATIONS || count > MAX_OCCUPATIONS) {
      problems.push(
        `${family.id}: has ${count} occupations, needs ${MIN_OCCUPATIONS}-${MAX_OCCUPATIONS}`,
      );
    }
    for (const code of family.occupations) {
      if (!titles.has(code)) {
        problems.push(`${family.id}: ${code} is not an O*NET ${ONET_VERSION} occupation`);
      } else if (!ratings.has(code) || ratings.get(code).includes(null)) {
        problems.push(`${family.id}: ${code} (${titles.get(code)}) has no interest ratings`);
      }
      if (familyOfCode.has(code)) {
        problems.push(`${code} is in two families: ${familyOfCode.get(code)} and ${family.id}`);
      }
      familyOfCode.set(code, family.id);
    }
  }
  if (problems.length > 0) {
    throw new Error(`scripts/field-families.mjs needs fixing:\n  ${problems.join("\n  ")}`);
  }
}

// The family prototype: the mean rating of its occupations on each axis, rounded to two decimals.
function buildPrototype(family, ratings) {
  const prototype = AXES.map((_, axisIndex) => {
    const sum = family.occupations.reduce((total, code) => total + ratings.get(code)[axisIndex], 0);
    return Math.round((sum / family.occupations.length) * 100) / 100;
  });

  const spread = Math.max(...prototype) - Math.min(...prototype);
  if (spread < MIN_PROTOTYPE_SPREAD) {
    throw new Error(`${family.id}: prototype is too flat (spread ${spread.toFixed(2)})`);
  }

  return prototype;
}

// ---- Main ----

const titles = await readTitles();
const ratings = await readInterestRatings();
checkFamilies(titles, ratings);

const families = FIELD_FAMILIES.map((family) => ({
  id: family.id,
  prototype: buildPrototype(family, ratings),
  occupations: family.occupations,
}));

const output = { onetVersion: ONET_VERSION, axes: AXES, families };
// Lists of plain values go on one line each, so a prototype reads as one row of six numbers.
const json = JSON.stringify(output, null, 2).replace(/\[[^[\]{}]*\]/g, (list) =>
  list.replace(/\s+/g, " ").replace("[ ", "[").replace(" ]", "]"),
);
await writeFile(OUTPUT_FILE, json + "\n");

printReport(families, titles, AXES);
console.log(`\nWrote ${families.length} families to src/data/fields.json`);
