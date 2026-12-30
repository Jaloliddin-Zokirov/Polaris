# T10 — Result experience

- Branch: `result`
- Model / effort: Fable 5.2 / high
- Depends on: T04, T05, T09

## Goal
The moment people screenshot and share. `/r/[code]` decodes the code and tells the player, honestly
and beautifully, what the journey showed.

## Scope
- Reveal sequence for a player who just finished (short, skippable): "we were watching how you decide".
- Profile view: six axes as a star-map shape, each with a human name and one sentence; the two
  strongest explained with concrete moments from the game ("you opened every optional chat").
- Top three field families with strength label, one-line description and example occupations;
  the two weakest fits, worded kindly.
- Flat-profile variant: says the profile is balanced and what that means.
- Honesty block: this is a game, not a diagnosis; link to About.
- Share: copy link, native share where available; "play another world" and "play again".
- Visitor view: someone opening a shared link sees the result plus an invitation to play.
- Invalid or mistyped code: a friendly page, not an error.
- English strings only, all through `messages/` and `content/fields/`.

## Out of scope
Share image and SEO (T13), uz and ru (T12).

## Acceptance criteria
- The page works from the code alone, with no saved state, on a fresh browser.
- No percentages that pretend precision; ranks and strength labels only.
- Looks finished at 360 px and on desktop; reveal respects reduced-motion.

## How to verify
Open three hand-made codes (a strong profile, a flat one, an invalid one) and one real playthrough;
take screenshots for the owner.
