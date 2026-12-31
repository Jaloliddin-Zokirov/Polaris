# src/components/game/minigames

One folder per mini-game.

A mini-game is a component that receives `texts`, `takeFocus` and `onComplete` (`types.ts`) and
calls `onComplete` once with 0–4. The game shell knows nothing about its inside. The one exception:
`emblem/` also passes the finished flag, which is saved with the game and shown in the HUD
(`emblem/EmblemFlag.tsx`).

| Folder          | The player                                   | Points (the rules are in `score*.ts`)                     |
| --------------- | -------------------------------------------- | --------------------------------------------------------- |
| `repair/`       | lights the lamps of a box, then a harder one | real try, opened, took the second, opened or really tried |
| `ledger/`       | continues number patterns                    | up to 2 for the main rows, took the extra row, solved it  |
| `cargo/`        | balances three loads, then checks seals      | up to 2 for the balance, up to 2 for the seals            |
| `emblem/`       | designs a flag, names it, adds a motto       | tried looks, worked on them, own name, motto              |
| `conversation/` | talks to a tired companion, then others      | up to 2 for listening replies, 1 for each extra chat      |
| `bargain/`      | sells something and sets the price           | spoke first, asked above the lowest, held out (twice)     |

Leaving early keeps what was already earned; leaving before doing anything gives 0.

**One rule for all six, so that no kind of activity earns points more cheaply than another:** the
part everyone goes through gives at most 2 of the 4 points, and the other 2 come from something
the player chose to do on top of it (the second box, the extra row, the seals, a name and a motto,
the chats by the fire, holding out). No single press is worth more than 1 point. `points.test.ts`
checks this for every game; keep it true when a game is changed or added.

All visible words come from the world: `miniGames.<id>` in `content/worlds/<world>/<locale>.json`,
with the keys listed in `MiniGameTexts` (`src/worlds/types.ts`). `fillText.ts` fills the `{name}`
marks.

To add one: add its texts to `MiniGameTexts`, create `<id>/`, then list the component in
`registry.ts`. A world that names a mini-game which is not listed shows `NotReadyGame` in its place.
