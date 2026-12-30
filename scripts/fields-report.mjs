// The sanity report of build-fields.mjs: what a person should read before keeping a new fields.json.
// docs/DATA.md explains each part.

import { ONET_VERSION } from "./onet-files.mjs";

// Pearson correlation of two six-number vectors. The site itself uses src/engine/matching.ts;
// this copy only serves the report below.
function correlation(a, b) {
  const meanA = a.reduce((sum, value) => sum + value, 0) / a.length;
  const meanB = b.reduce((sum, value) => sum + value, 0) / b.length;
  let product = 0;
  let squaresA = 0;
  let squaresB = 0;
  for (let i = 0; i < a.length; i++) {
    product += (a[i] - meanA) * (b[i] - meanB);
    squaresA += (a[i] - meanA) ** 2;
    squaresB += (b[i] - meanB) ** 2;
  }
  return product / Math.sqrt(squaresA * squaresB);
}

// Prints the families with their official titles, their prototypes and three checks to read by eye.
export function printReport(families, titles, axes) {
  console.log(`\nFamilies built from the O*NET ${ONET_VERSION} Database\n`);

  for (const family of families) {
    console.log(family.id);
    for (const code of family.occupations) console.log(`    ${code}  ${titles.get(code)}`);
  }

  console.log("\nPrototypes (mean O*NET rating, 1-7) and the two strongest axes\n");
  console.log(`  ${"".padEnd(18)}${axes.map((axis) => axis.padStart(6)).join("")}`);
  for (const family of families) {
    const strongest = [...axes]
      .sort((a, b) => family.prototype[axes.indexOf(b)] - family.prototype[axes.indexOf(a)])
      .slice(0, 2);
    const numbers = family.prototype.map((value) => value.toFixed(2).padStart(6)).join("");
    console.log(`  ${family.id.padEnd(18)}${numbers}   ${strongest.join("")}`);
  }

  console.log("\nSanity check: a player with one clear interest gets these top three families\n");
  for (const axis of axes) {
    const pureProfile = axes.map((other) => (other === axis ? 1 : 0));
    const top = families
      .map((family) => ({ id: family.id, fit: correlation(pureProfile, family.prototype) }))
      .sort((a, b) => b.fit - a.fit)
      .slice(0, 3);
    console.log(
      `  ${axis}  ${top.map((match) => `${match.id} (${match.fit.toFixed(2)})`).join(", ")}`,
    );
  }

  // Two families with almost the same prototype would always appear together in a result.
  console.log("\nMost similar pairs of families\n");
  const pairs = [];
  for (let i = 0; i < families.length; i++) {
    for (let j = i + 1; j < families.length; j++) {
      const fit = correlation(families[i].prototype, families[j].prototype);
      pairs.push({ names: `${families[i].id} + ${families[j].id}`, fit });
    }
  }
  pairs.sort((a, b) => b.fit - a.fit);
  for (const pair of pairs.slice(0, 5)) console.log(`  ${pair.fit.toFixed(2)}  ${pair.names}`);
}
