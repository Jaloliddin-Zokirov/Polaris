import { describe, expect, it } from "vitest";
import { CODE_LENGTH, decode, encode, formatCode, MAX_WORLD_NUMBER } from "./codec";
import { createRandom, listedOrderAnswers, randomAnswers } from "./simulation";
import type { Answers } from "./types";

const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

// A fixed play, written out in full so that the code below never depends on a helper.
const SAMPLE_ANSWERS: Answers = {
  choices: [
    { first: "A", second: "R" }, // RIA
    { first: "R", second: "S" }, // RAS
    { first: "E", second: "S" }, // RSE
    { first: "C", second: "R" }, // REC
    { first: "I", second: "C" }, // RCI
    { first: "I", second: "E" }, // IAE
    { first: "S", second: "A" }, // ASC
    { first: "E", second: "I" }, // SEI
    { first: "A", second: "C" }, // ECA
    { first: "S", second: "C" }, // CIS
  ],
  miniGames: { R: 1, I: 4, A: 3, S: 0, E: 2, C: 4 },
};
const SAMPLE_WORLD = 2;
const SAMPLE_CODE = "22KTPYPZWWH4";

// Finds the two checksum characters for ten data characters by trying all of them. Lets the tests
// build codes that are well-formed but carry data the site must refuse.
function withChecksum(data: string): string {
  for (const first of ALPHABET) {
    for (const second of ALPHABET) {
      const result = decode(data + first + second);
      if (result.ok || result.error !== "wrong-checksum") return data + first + second;
    }
  }
  throw new Error(`No checksum fits ${data}.`);
}

describe("a result code", () => {
  it("is 12 characters of digits and capital letters, without I, L, O and U", () => {
    const random = createRandom(1);
    for (let bot = 0; bot < 500; bot += 1) {
      expect(encode(randomAnswers(random), 0)).toMatch(/^[0-9A-HJKMNP-TV-Z]{12}$/);
    }
    expect(CODE_LENGTH).toBe(12);
  });

  it("gives back exactly the answers and the world it was made from", () => {
    const random = createRandom(2);
    for (let bot = 0; bot < 5000; bot += 1) {
      const answers = randomAnswers(random);
      const worldNumber = Math.floor(random() * (MAX_WORLD_NUMBER + 1));

      expect(decode(encode(answers, worldNumber))).toEqual({
        ok: true,
        version: 1,
        worldNumber,
        answers,
      });
    }
  });

  it("never changes for the same answers: old links keep working", () => {
    // If this fails, the format changed. Raise CODE_VERSION instead of updating the expected code.
    expect(encode(SAMPLE_ANSWERS, SAMPLE_WORLD)).toBe(SAMPLE_CODE);
    expect(decode(SAMPLE_CODE)).toMatchObject({
      worldNumber: SAMPLE_WORLD,
      answers: SAMPLE_ANSWERS,
    });
  });

  it("is shown to players in groups of four", () => {
    expect(formatCode(SAMPLE_CODE)).toBe(
      `${SAMPLE_CODE.slice(0, 4)}-${SAMPLE_CODE.slice(4, 8)}-${SAMPLE_CODE.slice(8)}`,
    );
  });

  it("cannot be made for a world number outside 0-63", () => {
    expect(() => encode(listedOrderAnswers(), -1)).toThrow(RangeError);
    expect(() => encode(listedOrderAnswers(), 64)).toThrow(RangeError);
    expect(() => encode(listedOrderAnswers(), 1.5)).toThrow(RangeError);
  });
});

describe("reading a code that a person typed", () => {
  const expected = decode(SAMPLE_CODE);

  it("ignores upper and lower case", () => {
    expect(decode(SAMPLE_CODE.toLowerCase())).toEqual(expected);
  });

  it("ignores the hyphens and spaces between the groups", () => {
    expect(decode(formatCode(SAMPLE_CODE))).toEqual(expected);
    expect(decode(` ${formatCode(SAMPLE_CODE).replace(/-/g, " ")} `)).toEqual(expected);
  });

  it("reads the letter O as zero and the letters I and L as one", () => {
    const code = encode(listedOrderAnswers(), 1); // contains both 0 and 1
    expect(code).toContain("0");
    expect(code).toContain("1");

    expect(decode(code.replace(/0/g, "O").replace(/1/g, "I"))).toEqual(decode(code));
    expect(decode(code.replace(/0/g, "o").replace(/1/g, "l"))).toEqual(decode(code));
  });
});

describe("a mistyped code", () => {
  it("is refused for every single wrong character", () => {
    for (let position = 0; position < CODE_LENGTH; position += 1) {
      for (const wrong of ALPHABET) {
        if (wrong === SAMPLE_CODE[position]) continue;
        const typo = SAMPLE_CODE.slice(0, position) + wrong + SAMPLE_CODE.slice(position + 1);
        expect(decode(typo), typo).toEqual({ ok: false, error: "wrong-checksum" });
      }
    }
  });

  it("is refused for every swap of two neighbouring characters", () => {
    const random = createRandom(3);
    for (let bot = 0; bot < 200; bot += 1) {
      const code = encode(randomAnswers(random), bot % (MAX_WORLD_NUMBER + 1));
      for (let position = 0; position < CODE_LENGTH - 1; position += 1) {
        const [left, right] = [code[position], code[position + 1]];
        if (left === right) continue; // swapping equal characters changes nothing
        const typo = code.slice(0, position) + right + left + code.slice(position + 2);
        expect(decode(typo), typo).toEqual({ ok: false, error: "wrong-checksum" });
      }
    }
  });

  it("is refused as too short or too long when a character is missing or extra", () => {
    expect(decode(SAMPLE_CODE.slice(1))).toEqual({ ok: false, error: "wrong-length" });
    expect(decode(`${SAMPLE_CODE}0`)).toEqual({ ok: false, error: "wrong-length" });
    expect(decode("")).toEqual({ ok: false, error: "wrong-length" });
  });

  it("is refused when it holds a character no code can contain", () => {
    expect(decode(`U${SAMPLE_CODE.slice(1)}`)).toEqual({ ok: false, error: "invalid-character" });
    expect(decode(`${SAMPLE_CODE.slice(0, 11)}?`)).toEqual({
      ok: false,
      error: "invalid-character",
    });
  });
});

describe("a well-formed code this site cannot use", () => {
  it("is refused when it comes from another version of the format", () => {
    // The first two characters hold the version and the world: "40" is version 2, world 0.
    const fromVersion2 = withChecksum(`40${SAMPLE_CODE.slice(2, 10)}`);
    expect(decode(fromVersion2)).toEqual({ ok: false, error: "unsupported-version" });
  });

  it("is refused when its data is not a possible set of answers", () => {
    // "20" is version 1, world 0; eight Z's are a bigger number than any set of answers packs into.
    expect(decode(withChecksum("20ZZZZZZZZ"))).toEqual({ ok: false, error: "invalid-data" });
  });
});
