# src/worlds

A world is data: which scenes happen, in which order, and what each action stands for. No texts and
no components here.

| File                   | What it does                                        |
| ---------------------- | --------------------------------------------------- |
| `types.ts`             | The world format (start here)                       |
| `index.ts`             | The registry: a world exists once it is listed here |
| `loadStory.ts`         | Reads `content/worlds/<id>/<locale>.json`           |
| `caravan/world.ts`     | The Silk Road caravan, the first real world         |
| `caravan/*.test.ts`    | Bots play the caravan: fairness and a valid code    |
| `placeholder/world.ts` | A draft world for tests and the styleguide, no page |
| `worlds.test.ts`       | Checks every world and its texts                    |

## Scene types

| `type`     | The player sees                | Extra fields       |
| ---------- | ------------------------------ | ------------------ |
| `intro`    | The opening text and "Begin"   |                    |
| `place`    | An arrival and "Continue"      |                    |
| `triad`    | Three actions, time for two    | `triad`, `options` |
| `minigame` | A mini-game                    | `game`, `axis`     |
| `finale`   | The ending and "See my result" |                    |

Scenes are played in the order of the `scenes` list. The first is an `intro`, the last the `finale`.

## Rules

- **`triad`** is the index of the question in `TRIADS` (`src/engine/design.ts`). The three options
  carry exactly the three axes of that triad. A full world asks all ten, in any order.
- **Option ids** say what the action is (`planks`, `song`), never which axis it is: they are stored
  in the player's browser.
- **The order of options** does not matter. The game shuffles it for every play.
- **Resources** are three counters that only decorate. `effects` says how an action changes them.
  They never go below zero and never touch the result.
- **`number`** goes into result links. Never change it, never reuse it.
- **`isDraft`** lets a development world skip decisions and mini-games. The missing answers are
  filled with fixed values, so never set it on a world real players see.

## Texts

`content/worlds/<id>/<locale>.json`:

```json
{
  "title": "World name",
  "teaser": "One or two sentences for the card on the hub",
  "resources": { "water": "Water" },
  "scenes": {
    "bridge": { "title": "...", "text": "...", "options": { "planks": "..." } }
  }
}
```

Mini-game scenes need no entry in `scenes`. Their words go to `miniGames.<game id>`; the keys are
listed in `MiniGameTexts` (`types.ts`).

A world without a file for a language is shown in English (`loadStory.ts`).

## Writing a decision scene

The player must not feel tested, and no way of playing may look like the winning one.

- The three actions are equally attractive and equally sensible. None is the "nice" or the "smart" one.
- An action never names a profession or a school subject.
- The three actions have a similar length and tone (`caravan.test.ts` checks the length).
- Do not give an axis a stamp: its five actions should not share a verb or an ending
  ("... to find out why" five times gives the axis away).
- Every axis gets the same rewards in total. The caravan uses five rewards and gives each axis
  every one of them once (`caravan/world.ts`).
