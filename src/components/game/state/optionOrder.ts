// The order of the three actions on screen is shuffled for every play. Without this, an axis that
// is often written first would be picked more often just by players who tap the top action.

const ORDERS = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
] as const;

// `shuffle` holds one base-6 digit per triad, so the same play always shows the same order.
export function orderOptions<T>(options: readonly [T, T, T], shuffle: number, triad: number): T[] {
  const digit = Math.floor(shuffle / ORDERS.length ** triad) % ORDERS.length;
  return ORDERS[digit].map((position) => options[position]);
}
