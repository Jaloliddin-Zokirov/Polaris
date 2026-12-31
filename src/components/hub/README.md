# src/components/hub

The hub (`/`): the worlds under the night sky.

| File                 | What it does                                                         |
| -------------------- | -------------------------------------------------------------------- |
| `WorldCard.tsx`      | A world that can be played: picture, title, teaser, button           |
| `JourneyActions.tsx` | The button: start, continue, or see the result (read in the browser) |
| `CaravanHorizon.tsx` | The picture of the caravan's card                                    |
| `UpcomingWorlds.tsx` | The "coming soon" cards                                              |
| `announcedWorlds.ts` | Which worlds are announced, with their signs                         |
| `logic/journey.ts`   | Saved play -> new, underway or finished (with tests)                 |

A new world appears here by itself once it is in `src/worlds/`. Give it a `teaser` in its texts
and, if you like, a picture in `PICTURES` of `WorldCard.tsx`.

**Words:** `Hub` in `messages/`; the title and teaser of a world are in `content/worlds/<id>/`.
The hub never calls the game a test of any kind.
