import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Guards the Uzbek spelling rules of src/i18n/README.md in every Uzbek text file.

// Whole words (lower case) that may break the rules: names and foreign words such as "washington".
const EXCEPTIONS = new Set<string>([]);

// Every character people type for an apostrophe. Only the tutuq belgisi ʼ (U+02BC) is correct.
const APOSTROPHES = "'`´ʹʻʼ‘’′＇";
const OLD_SPELLING = new RegExp(`[og][${APOSTROPHES}]|sh|ch`, "i");
const WRONG_APOSTROPHE = new RegExp(`\\p{L}[${APOSTROPHES.replace("ʼ", "")}]\\p{L}`, "u");
const WORD = new RegExp(`[\\p{L}${APOSTROPHES}]+`, "gu");

const root = path.resolve(import.meta.dirname, "../..");
const contentDir = path.join(root, "content");

// messages/uz.json and every uz.json under content/ (the story and field texts arrive later).
const files = [
  path.join(root, "messages/uz.json"),
  ...(existsSync(contentDir) ? readdirSync(contentDir, { recursive: true, encoding: "utf8" }) : [])
    .filter((file) => path.basename(file) === "uz.json")
    .map((file) => path.join(contentDir, file)),
];

// Every word of every text in a JSON value. Keys are ids, so they are not checked.
function words(value: unknown): string[] {
  if (typeof value === "string") {
    const text = value.replace(/\{\s*\w+/g, ""); // names of {placeholders} are code
    return (text.match(WORD) ?? []).filter((word) => !EXCEPTIONS.has(word.toLowerCase()));
  }

  return value && typeof value === "object" ? Object.values(value).flatMap(words) : [];
}

describe.each(files.map((file) => [path.relative(root, file), file]))("%s", (_, file) => {
  const allWords = words(JSON.parse(readFileSync(file, "utf8")));

  it("uses Ö, Ğ, Ş, Ç and not the old spelling", () => {
    expect(allWords.filter((word) => OLD_SPELLING.test(word))).toEqual([]);
  });

  it("has no dotted capital İ: the Uzbek alphabet writes I", () => {
    expect(allWords.filter((word) => word.includes("\u0130"))).toEqual([]);
  });

  it("writes the tutuq belgisi as ʼ (U+02BC)", () => {
    expect(allWords.filter((word) => WRONG_APOSTROPHE.test(word))).toEqual([]);
  });
});
