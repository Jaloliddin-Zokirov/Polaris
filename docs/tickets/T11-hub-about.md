# T11 — Hub and About pages

- Branch: `home`
- Model / effort: Sonnet 5.6 / high
- Depends on: T02, T05

## Goal
The first screen has to earn the next ten minutes; the About page has to earn trust.

## Scope
- Hub (`/[locale]`): hero with the promise line, world cards on the night sky (Caravan active, the
  others shown as "coming soon"), a "continue your journey" state when a saved game exists.
- The hub must not say "career test"; it keeps the surprise without lying.
- About (`/[locale]/about`): what the game is, how it works (RIASEC in plain words), what it cannot
  tell you, O\*NET attribution with version and the "modified by us" note (text from `docs/DATA.md`),
  privacy (nothing is collected, the result lives in the link), who made it.
- Header with language switcher, footer with About link.
- English strings only.

## Out of scope
uz and ru (T12), metadata and share images (T13).

## Acceptance criteria
- From the hub a new visitor can start the Caravan in one click.
- The About page states the limits of the method plainly and includes the required attribution.
- Both pages look finished at 360 px and on desktop.

## How to verify
Open both pages on desktop and at 360 px; take screenshots for the owner.
