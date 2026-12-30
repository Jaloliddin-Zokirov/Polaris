import { assertValidAnswers, TRIADS, type Triad } from "./design";
import { AXES, type Answers, type Axis, type MiniGameResult, type TriadAnswer } from "./types";

// A result code is 12 characters: 10 hold the data, the last 2 are a checksum.
//
//   data     = (version, world number, answers) packed into one number below 2^50
//   checksum = data modulo 1021
//
// Raise CODE_VERSION whenever the design, the packing or the meaning of an answer changes, so that
// old links are refused instead of being read wrongly.
export const CODE_VERSION = 1;
export const CODE_LENGTH = 12;

// Worlds are stored as a number. A world keeps its number forever, or old links point to another world.
// (The first two characters hold the version, 1-15, and the world number, 0-63.)
export const MAX_WORLD_NUMBER = 63;

// Crockford's base 32: digits and capital letters without I, L, O and U, which are easy to misread.
const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const BASE = ALPHABET.length;
const DATA_LENGTH = 10;
const CHECKSUM_LENGTH = CODE_LENGTH - DATA_LENGTH;
const GROUP_LENGTH = 4;

// The largest prime below 32 * 32. Because it is prime, the checksum catches every single wrong
// character and every swap of two neighbouring characters (codec.test.ts tries them all).
const CHECKSUM_MODULUS = 1021;

// The six ways to pick two of three actions in order: [position of first pick, position of second].
const PICK_ORDERS = [
  [0, 1],
  [0, 2],
  [1, 0],
  [1, 2],
  [2, 0],
  [2, 1],
] as const;

const MINI_GAME_LEVELS = 5; // results 0-4
const WORLD_SLOTS = MAX_WORLD_NUMBER + 1;
// How many different sets of answers exist, and the room reserved for them inside the data number.
const ANSWER_SETS = PICK_ORDERS.length ** TRIADS.length * MINI_GAME_LEVELS ** AXES.length;
const ANSWER_SLOTS = 2 ** 40;

export type DecodeError =
  | "wrong-length" // not 12 characters after removing spaces and hyphens
  | "invalid-character" // a character that never appears in a code
  | "wrong-checksum" // a typo: a wrong character or two characters swapped
  | "unsupported-version" // a well-formed code from a version this site cannot read
  | "invalid-data"; // the checksum fits but the data is not a possible set of answers

export type DecodeResult =
  | { ok: true; version: number; worldNumber: number; answers: Answers }
  | { ok: false; error: DecodeError };

// Packs the answers and the world number into a 12-character code for the result link.
export function encode(answers: Answers, worldNumber: number): string {
  assertValidAnswers(answers);
  if (!Number.isInteger(worldNumber) || worldNumber < 0 || worldNumber > MAX_WORLD_NUMBER) {
    throw new RangeError(`World number must be a whole number from 0 to ${MAX_WORLD_NUMBER}.`);
  }

  const header = CODE_VERSION * WORLD_SLOTS + worldNumber;
  const data = header * ANSWER_SLOTS + packAnswers(answers);
  return toText(data, DATA_LENGTH) + toText(data % CHECKSUM_MODULUS, CHECKSUM_LENGTH);
}

// Reads a code back into answers, or says what is wrong with it. Never throws.
export function decode(code: string): DecodeResult {
  const text = normalizeCode(code);
  if (text.length !== CODE_LENGTH) return { ok: false, error: "wrong-length" };
  if ([...text].some((character) => !ALPHABET.includes(character))) {
    return { ok: false, error: "invalid-character" };
  }

  const data = toNumber(text.slice(0, DATA_LENGTH));
  const checksum = toNumber(text.slice(DATA_LENGTH));
  if (data % CHECKSUM_MODULUS !== checksum) return { ok: false, error: "wrong-checksum" };

  const header = Math.floor(data / ANSWER_SLOTS);
  const version = Math.floor(header / WORLD_SLOTS);
  if (version !== CODE_VERSION) return { ok: false, error: "unsupported-version" };

  const packedAnswers = data % ANSWER_SLOTS;
  if (packedAnswers >= ANSWER_SETS) return { ok: false, error: "invalid-data" };

  return {
    ok: true,
    version,
    worldNumber: header % WORLD_SLOTS,
    answers: unpackAnswers(packedAnswers),
  };
}

// Shows a code the way players see it: groups of four, e.g. "2000-0000-0000". decode() accepts both.
export function formatCode(code: string): string {
  const text = normalizeCode(code);
  const groups: string[] = [];
  for (let start = 0; start < text.length; start += GROUP_LENGTH) {
    groups.push(text.slice(start, start + GROUP_LENGTH));
  }
  return groups.join("-");
}

// Forgives what people do when they retype a code: lower case, spaces, hyphens, O for 0, I or L for 1.
function normalizeCode(code: string): string {
  return code.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
}

// Answers -> one whole number below ANSWER_SETS (each choice is a base-6 digit, each mini-game base-5).
function packAnswers(answers: Answers): number {
  let packed = 0;
  answers.choices.forEach((choice, index) => {
    packed = packed * PICK_ORDERS.length + pickOrderIndex(TRIADS[index], choice);
  });
  for (const axis of AXES) {
    packed = packed * MINI_GAME_LEVELS + answers.miniGames[axis];
  }
  return packed;
}

// The reverse of packAnswers: digits come out last-in, first-out.
function unpackAnswers(packed: number): Answers {
  let rest = packed;

  const miniGames = {} as Record<Axis, MiniGameResult>;
  for (const axis of [...AXES].reverse()) {
    miniGames[axis] = (rest % MINI_GAME_LEVELS) as MiniGameResult;
    rest = Math.floor(rest / MINI_GAME_LEVELS);
  }

  const choices: TriadAnswer[] = [];
  for (const triad of [...TRIADS].reverse()) {
    const [firstPosition, secondPosition] = PICK_ORDERS[rest % PICK_ORDERS.length];
    choices.unshift({ first: triad[firstPosition], second: triad[secondPosition] });
    rest = Math.floor(rest / PICK_ORDERS.length);
  }

  return { choices, miniGames };
}

// Which of the six PICK_ORDERS this choice is.
function pickOrderIndex(triad: Triad, choice: TriadAnswer): number {
  const firstPosition = triad.indexOf(choice.first);
  const secondPosition = triad.indexOf(choice.second);
  return PICK_ORDERS.findIndex(
    ([first, second]) => first === firstPosition && second === secondPosition,
  );
}

// Writes a whole number as fixed-length text in the code alphabet. Plain arithmetic instead of bit
// operators, because the data number is wider than the 32 bits those work on.
function toText(value: number, length: number): string {
  let text = "";
  let rest = value;
  for (let position = 0; position < length; position += 1) {
    text = ALPHABET[rest % BASE] + text;
    rest = Math.floor(rest / BASE);
  }
  return text;
}

// The reverse of toText. Expects only characters from the alphabet.
function toNumber(text: string): number {
  let value = 0;
  for (const character of text) {
    value = value * BASE + ALPHABET.indexOf(character);
  }
  return value;
}
