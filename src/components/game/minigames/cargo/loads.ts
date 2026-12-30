// The bales and the three loads they are split into.
export const WEIGHTS: readonly number[] = [9, 8, 7, 6, 5, 4, 3, 3];
export const LOAD_COUNT = 3;

// Which load each bale starts in: clearly uneven.
export const START_PLACES: readonly number[] = [0, 0, 0, 1, 1, 2, 2, 2];

// The player cannot set off with a bigger difference than this.
export const MAX_DIFFERENCE = 4;

// places[i] is the load that bale i is in.
export function loadTotals(places: readonly number[]): number[] {
  return Array.from({ length: LOAD_COUNT }, (_, load) =>
    WEIGHTS.reduce((sum, weight, bale) => sum + (places[bale] === load ? weight : 0), 0),
  );
}

// Between the heaviest and the lightest load.
export function difference(places: readonly number[]): number {
  const totals = loadTotals(places);
  return Math.max(...totals) - Math.min(...totals);
}
