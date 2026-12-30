# src/components/game/minigames

One folder per mini-game.

A mini-game is a component that receives `onComplete(result)` (`types.ts`) and calls it once with
0–4. It brings its own texts (in `messages/`); the game shell knows nothing about its inside.

To add one: create `<id>/`, then list the component in `registry.ts`. A world that names a mini-game
which is not listed shows `NotReadyGame` in its place.
