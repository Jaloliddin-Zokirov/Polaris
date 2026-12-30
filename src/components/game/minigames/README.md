# src/components/game/minigames

One folder per mini-game.

A mini-game is a component that receives `texts`, `takeFocus` and `onComplete` (`types.ts`) and
calls `onComplete` once with 0–4. The game shell knows nothing about its inside.

| Folder    | The player                                   | Points (the rules are in `score*.ts`)                    |
| --------- | -------------------------------------------- | -------------------------------------------------------- |
| `repair/` | lights the lamps of a box, then a harder one | real try, opened, took the second, opened it             |
| `ledger/` | continues number patterns                    | up to 2 for the main rows, took the extra row, solved it |
| `cargo/`  | balances three loads, then checks seals      | up to 2 for the balance, up to 2 for the seals           |

Leaving early keeps what was already earned; leaving before doing anything gives 0.

All visible words come from the world: `miniGames.<id>` in `content/worlds/<world>/<locale>.json`,
with the keys listed in `MiniGameTexts` (`src/worlds/types.ts`). `fillText.ts` fills the `{name}`
marks.

To add one: add its texts to `MiniGameTexts`, create `<id>/`, then list the component in
`registry.ts`. A world that names a mini-game which is not listed shows `NotReadyGame` in its place.
