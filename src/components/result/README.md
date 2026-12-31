# src/components/result

The result page (`/r/<code>`): what the journey showed, worked out from the code alone.

Start at `ResultView.tsx`; the page that calls it is `src/app/[locale]/r/[code]/page.tsx`.

| File                | What it does                                                              |
| ------------------- | ------------------------------------------------------------------------- |
| `ResultGate.tsx`    | Shows the reveal first to a player who has just finished, then the result |
| `Reveal.tsx`        | Three short parts: "we were watching how you decide". Can be skipped      |
| `ResultView.tsx`    | The whole result, top to bottom                                           |
| `ResultSection.tsx` | One part of the page: heading, a line under it, content                   |
| `StarMap.tsx`       | The profile as a constellation of six stars (SVG, no numbers)             |
| `BrightStar.tsx`    | One of the strongest axes, with moments from the play                     |
| `StarList.tsx`      | The quieter axes, or all six for a flat profile                           |
| `FieldCard.tsx`     | One of the best-fitting kinds of work: rank, strength label, example jobs |
| `FurtherFields.tsx` | The weakest fits, said kindly                                             |
| `HonestyNote.tsx`   | "A game, not a diagnosis", with a link to About                           |
| `ShareActions.tsx`  | Copy the link, or the phone's share sheet                                 |
| `ViewerBanner.tsx`  | A visitor is told it is someone else's result; the owner sees their flag  |
| `NextSteps.tsx`     | Owner: play again, another world. Visitor: an invitation to play          |
| `InvalidCode.tsx`   | The friendly page for a code that cannot be read                          |

## logic/

Plain functions with tests (`result.test.ts`), and one hook.

| File                | What it does                                                               |
| ------------------- | -------------------------------------------------------------------------- |
| `readResult.ts`     | Code → everything the page shows, or the reason the code cannot be shown   |
| `moments.ts`        | The actions and the mini-game that explain why an axis came out strong     |
| `viewer.ts`         | Owner or visitor? Read from the play saved in the browser                  |
| `useViewer.ts`      | The hook and context that share that answer with the page                  |
| `loadFieldNames.ts` | Reads `content/fields/<locale>.json` (English when a language has no file) |

## How it fits together

- **The server renders the whole result from the code.** It cannot see the browser, so it always
  renders the visitor's page. Only `ResultGate`, `ViewerBanner`, `ShareActions` and `NextSteps` run
  in the browser.
- **The owner** is the browser whose saved play is finished and gives the same code. Only the owner
  sees the reveal (once per code), their flag, and "play again". After a reload the owner sees the
  visitor's banner for a moment, until the browser has checked the saved play.
- **All numbers come from the engine.** This folder decides what to show, never how to score.
- **No number is shown as a score.** The page shows ranks and strength words. The only counts are
  real ones: in how many decisions an axis was offered and picked.

## What the page shows, and when

| Profile                | Strongest axes                      | Kinds of work                                                   |
| ---------------------- | ----------------------------------- | --------------------------------------------------------------- |
| With a shape           | top two, plus any tied with the 2nd | the nearest three with labels, the furthest two                 |
| Flat                   | none: "an even sky", all six listed | the nearest that are better than weak, no labels, no "furthest" |
| Flat, every axis equal | none                                | none: one sentence says why                                     |

Families that six axes cannot tell apart (`groupNeighbours` in `engine/matching.ts`) share one
card: the second is named in the line "Almost the same direction".

## Where to change things

- **Any text:** `Result` in `messages/en.json`. Field and job names: `content/fields/`.
- **The names and sentences of the six stars:** `Result.axes` in `messages/`.
- **How many fields are named:** `NEAREST_FIELDS` and `FURTHEST_FIELDS` in `logic/readResult.ts`.
- **When a mini-game is mentioned, how many actions are quoted:** the constants in `logic/moments.ts`.
  The sentence of each mini-game (`Result.challenge`) must stay true for every play that reaches
  that result; check `score*.ts` of the mini-game before rewording it.
- **The size and layout of the star map:** the constants at the top of `StarMap.tsx`.
