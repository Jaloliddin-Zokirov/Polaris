// The number patterns. The first ones are for everyone, the last one is optional and harder.
export type LedgerRow = {
  shown: readonly number[];
  next: number;
  // The four answers offered, `next` among them.
  options: readonly number[];
};

export const MAIN_ROWS: readonly LedgerRow[] = [
  { shown: [3, 6, 12, 24], next: 48, options: [36, 48, 30, 42] },
  { shown: [2, 3, 5, 8, 12], next: 17, options: [15, 16, 17, 18] },
  { shown: [40, 37, 31, 22], next: 10, options: [13, 10, 12, 9] },
];

export const EXTRA_ROW: LedgerRow = {
  shown: [2, 6, 12, 20, 30],
  next: 42,
  options: [40, 42, 36, 44],
};
