# T07 — Mini-games I: repair, ledger, cargo

- Branch: `minigames-1`
- Model / effort: Sonnet 5.6 / medium
- Depends on: T06

## Goal
Three mini-games that follow the contract from T06. Their logic already exists in the prototype
(`prototype/karvon/index.html`: read only the named functions, not the whole file).

| Mini-game | Axis | Prototype function | What earns 0–4 |
|---|---|---|---|
| Repair (lever box, optional lights puzzle) | R | `mgT` | solving, persistence, taking the optional puzzle |
| Ledger (number patterns, optional extra row) | I | `mgN` | correct answers, taking the optional row |
| Cargo (balance loads, then check seals) | C | `mgS`, `mgG` | exactness of balance, spotting the fake seals |

## Scope
- One folder per mini-game in `components/game/minigames/`, each with its own pure scoring function
  and unit tests for that function.
- All visible text comes from the world's content file through props, so every world can re-skin it.
- Keyboard and touch support; a "skip" path that scores 0 so nobody gets stuck.

## Out of scope
The other three mini-games, story text.

## Acceptance criteria
- Each mini-game works standalone on the styleguide page and inside the placeholder world.
- Scoring functions are pure, tested and mention no axis letters in player-visible output.

## How to verify
`npm test -- minigames`; play each one on the styleguide page by mouse, keyboard and at 360 px.
