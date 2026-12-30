# T06 — Game shell

- Branch: `game`
- Model / effort: Sonnet 5.6 / high
- Depends on: T03, T05

## Goal
The part of the game that is the same in every world: it walks through a world's scene list, shows
each scene, records answers and survives a page reload.

## Scope
- World format in `worlds/`: a typed scene list (`intro`, `place`, `triad`, `minigame`, `finale`),
  option -> axis tags, decoy resource effects, theme. Document it in `worlds/README.md`.
- A small placeholder world (three triads, no mini-games) to develop against.
- `components/game/`: `GameRunner` (state machine with a reducer), `SceneCard`, `ChoiceTriad`
  ("time for two of three": pick first, pick second, confirm), `Hud` with three decoy resources,
  `PlaceCard`, progress indicator, restart with confirmation.
- Mini-game contract: every mini-game is a component with `onComplete(result)`; the shell does not know
  what is inside.
- Save and resume through localStorage (versioned key, safe if storage is unavailable).
- On the last scene: encode answers and navigate to `/r/[code]`.
- Scene transitions using the motion tokens.

## Out of scope
Real mini-games (T07, T08), Caravan story (T09), result page (T10).

## Acceptance criteria
- The placeholder world can be played start to finish by mouse and by keyboard only.
- Reloading mid-game resumes at the same scene with the same resources.
- No axis names or scores appear anywhere in the UI or in the saved state labels shown to the player.

## How to verify
Play the placeholder world in the dev server, reload halfway, finish, and check the code in the URL
decodes to the picks you made.
