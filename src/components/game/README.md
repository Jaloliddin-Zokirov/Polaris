# src/components/game

The game shell: everything that is the same in every world. No scoring logic here.

Start at `GameRunner.tsx`.

| File               | What it does                                           |
| ------------------ | ------------------------------------------------------ |
| `GameRunner.tsx`   | Shows the current scene and HUD, ends on `/r/<code>`   |
| `SceneView.tsx`    | Picks the screen for a scene type                      |
| `SceneCard.tsx`    | Frame of a story scene; moves the keyboard focus to it |
| `PlaceCard.tsx`    | An arrival between decisions                           |
| `ChoiceTriad.tsx`  | Pick first, pick second, confirm (`ChoiceOption.tsx`)  |
| `Hud.tsx`          | Progress, the three counters, `RestartButton.tsx`      |
| `MiniGameSlot.tsx` | Shows a mini-game by id                                |
| `minigames/`       | The mini-games and their contract                      |

## state/

Plain functions with tests, a small store and one hook.

| File             | What it does                                                         |
| ---------------- | -------------------------------------------------------------------- |
| `gameState.ts`   | What is remembered: scene number, shuffle, picks, mini-game results  |
| `gameReducer.ts` | The state machine: which action ends which scene                     |
| `useGame.ts`     | The hook that connects the reducer, saving and React                 |
| `gameStorage.ts` | Save, resume and reset in localStorage, safe when storage is missing |
| `resources.ts`   | Counter values, worked out from the picks                            |
| `optionOrder.ts` | On-screen order of the three actions                                 |
| `toAnswers.ts`   | A finished play → `Answers` for the engine                           |

Only scene and option ids are saved, so the browser storage says nothing about what is measured.
