# T03 — Engine core

- Branch: `engine`
- Model / effort: Fable 5.2 / high
- Depends on: T01

## Goal
The pure-TypeScript heart of the product: turn a player's answers into a profile and a short code,
with tests that prove it is fair. Read PLAN.md sections 3 and 4 first.

## Scope
- `engine/types.ts`: `Axis` (`R I A S E C`), `TriadAnswer` (first pick, second pick),
  `MiniGameResult` (0–4), `Answers`, `AxisTotals`, `Profile`.
- `engine/design.ts`: the ten triads `RIA RAS RSE REC RCI IAE ASC SEI ECA CIS` and a test proving
  every pair of axes meets exactly twice and every axis appears five times.
- `engine/scoring.ts`: answers -> axis totals (choices 2/1/0, mini-games ×0.75) -> profile
  (totals minus mean) and a `isFlat(profile)` check.
- `engine/codec.ts`: `encode(answers, worldId)` and `decode(code)`. The code is at most 12 characters,
  URL-safe, case-insensitive, with a version field and a checksum; `decode` returns a clear error
  for a mistyped code. Shown to players grouped in fours.
- Unit tests for all of the above, including round-trip of random answers.
- Simulation test helper: a bot that always prefers one axis ends with that axis on top; 10,000 random
  bots give each axis the same mean within a small tolerance.
- `engine/README.md`: the model in ten lines, where to change weights.

## Out of scope
Field matching (T04), any React code, world content.

## Acceptance criteria
- No import of React, Next.js or browser globals anywhere in `src/engine/`.
- All tests pass; the design and fairness tests exist and are readable.
- Weights and thresholds are named constants in one place.

## How to verify
`npm test -- engine` and read the test names: they should describe the rules of the model.
