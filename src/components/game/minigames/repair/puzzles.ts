// The two boxes. A box is a row of lamps (true = lit); pressing a control flips some of them.

// Small box: what each of the five levers flips.
export const LEVERS: readonly (readonly number[])[] = [
  [0, 1, 2],
  [1, 3],
  [2, 3, 4],
  [0, 4],
  [1, 2, 3],
];

export const GRID_SIDE = 3;

export function flip(lamps: readonly boolean[], targets: readonly number[]): boolean[] {
  return lamps.map((isLit, index) => (targets.includes(index) ? !isLit : isLit));
}

// Big box: a button flips its own lamp and the lamps above, below, left and right of it.
export function gridTargets(index: number): number[] {
  const column = index % GRID_SIDE;
  const row = Math.floor(index / GRID_SIDE);
  const cells = [
    [column, row],
    [column - 1, row],
    [column + 1, row],
    [column, row - 1],
    [column, row + 1],
  ];

  return cells
    .filter(([x, y]) => x >= 0 && x < GRID_SIDE && y >= 0 && y < GRID_SIDE)
    .map(([x, y]) => y * GRID_SIDE + x);
}

export const allLit = (lamps: readonly boolean[]) => lamps.every(Boolean);
