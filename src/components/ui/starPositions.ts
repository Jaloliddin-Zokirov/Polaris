// Star positions for the shared sky (StarField).
// They come from a seeded generator, not Math.random, so the server draws the same sky every time
// and the page can be cached.

export type Star = {
  x: number; // 0..1000, left to right
  y: number; // 0..1000, top to bottom
  radius: number;
  opacity: number;
  phase: number; // 0..1, where in its twinkle a star starts
};

// A small pseudo-random generator (known as "mulberry32"): the same seed always gives the same
// series of numbers between 0 and 1.
function createRandom(seed: number) {
  let state = seed;

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

const MIN_RADIUS = 0.5;
const EXTRA_RADIUS = 1.2;
const MIN_OPACITY = 0.25;
const EXTRA_OPACITY = 0.6;

// Two decimals are plenty and keep the HTML short.
function round(value: number) {
  return Math.round(value * 100) / 100;
}

export function createStars(count: number, seed: number): Star[] {
  const random = createRandom(seed);

  return Array.from({ length: count }, () => ({
    x: round(random() * 1000),
    y: round(random() * 1000),
    // Cubing the number makes most stars small and only a few large, like a real sky.
    radius: round(MIN_RADIUS + random() ** 3 * EXTRA_RADIUS),
    opacity: round(MIN_OPACITY + random() * EXTRA_OPACITY),
    phase: round(random()),
  }));
}
