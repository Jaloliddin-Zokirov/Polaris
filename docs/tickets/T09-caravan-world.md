# T09 — Caravan world (English)

- Branch: `caravan`
- Model / effort: Fable 5.2 / high
- Depends on: T03, T07, T08

## Goal
The first real world: the Silk Road caravan, rewritten for six axes, in English. This is where the
"it must not feel like a test" promise is kept or broken.

## Scope
- `worlds/caravan/world.ts`: scene order (intro, emblem, 7–8 places, 10 triads, 6 mini-games, finale),
  option -> axis tags following the ten triads from the engine, decoy resource effects, theme.
- `content/worlds/caravan/en.json`: all story text.
- Writing rules for triad scenes:
  - the three options are equally attractive and equally "right";
  - no option names a profession or a school subject;
  - option length and tone are similar, and the axis order on screen varies between scenes;
  - resource rewards are rotated so no axis is consistently richer.
- Reuse the prototype's route and tone (Samarkand to Kashgar); do not copy its seven-axis scenes one to one.
- Balance simulation test for this world (from the T03 helper).
- Target play time 8–10 minutes: time one real playthrough.

## Out of scope
Uzbek and Russian text (T12), result page (T10).

## Acceptance criteria
- Full playthrough in English ends with a valid code.
- Simulation: each "always prefers X" bot gets X on top; random bots show no favoured axis.
- A blind check: ask a fresh reader (a sub-agent with only the English text) what the game measures per
  option; it should not be able to tag options with axes much better than chance. Report the real result.

## How to verify
Play it once start to finish; `npm test -- caravan`; read the blind-check result in the ticket summary.
