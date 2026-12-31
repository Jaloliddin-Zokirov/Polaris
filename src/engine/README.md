# src/engine

Pure TypeScript: no React, no Next.js, no browser APIs (ESLint enforces it). Everything here can be
read and tested without opening the site.

## The model in ten lines

1. Six axes, always in the order `R I A S E C` (Holland's interest types).
2. Ten decision scenes, each offering three axes: `TRIADS` in `design.ts`.
3. Every pair of axes meets twice and every axis appears five times, so no axis has a head start.
4. In a scene the first pick earns 2 points, the second 1, the action left out 0.
5. Six mini-games, one per axis, each scored 0–4 and weighted ×0.75.
6. Axis total = choice points (0–10) + weighted mini-game (0–3), so 0–13.
7. Profile = the six totals minus their mean: the shape counts, not the level.
8. A profile is flat when its strongest and weakest axis are less than 3 points apart.
9. The answers and the world number pack into a 12-character code; the result is recomputed from it.
10. The code has a version and a checksum, so a mistyped or outdated code is refused, never misread.

## Files

| File            | What it does                                                                |
| --------------- | --------------------------------------------------------------------------- |
| `types.ts`      | `Axis`, `TriadAnswer`, `MiniGameResult`, `Answers`, `AxisTotals`, `Profile` |
| `design.ts`     | The ten triads and `assertValidAnswers`                                     |
| `scoring.ts`    | `scoreAnswers` → `toProfile` → `isFlat`, `rankAxes`, and all weights        |
| `codec.ts`      | `encode`, `decode`, `formatCode` for the result code                        |
| `matching.ts`   | `rankFields`: profile → field families, best fit first; `groupNeighbours`   |
| `simulation.ts` | Bots for the fairness tests (random, one favourite axis, listed order)      |

Typical use: `rankFields(toProfile(scoreAnswers(answers)))`, and `decode(code)` on the result page.

## Where to change things

- **Weights and the flat threshold:** the block of constants at the top of `scoring.ts`.
- **The scenes:** `TRIADS` in `design.ts`. `design.test.ts` fails if the set stops being balanced.
- **The strength labels:** the two thresholds at the top of `matching.ts`.
- **Which families count as one direction:** `NEIGHBOUR_MIN_CORRELATION` in `matching.ts`.
- **The field families:** not here. Edit `scripts/field-families.mjs` and rebuild (`docs/DATA.md`).
- **The code format:** the constants at the top of `codec.ts`.

Changing the triads or what an answer means makes old result links wrong. Raise `CODE_VERSION` in
`codec.ts` when you do; the test "never changes for the same answers" reminds you.

Changing only a weight keeps old links readable, but they will show a slightly different result.

## Tests

`npm test -- engine`. The test names read as the rules of the model. `simulation.test.ts` holds the
fairness checks: 10,000 random bots must give every axis the same mean, and a bot that always
prefers one axis must end with that axis on top.
