# Status

Updated at the end of every ticket. A new chat reads this file first, then its own ticket.

**Next ticket:** T10 (after the owner reviews T09)

| Ticket | Title | Model / effort | Status |
|---|---|---|---|
| T01 | Project scaffold | Sonnet 5.6 / medium | done |
| T02 | Languages and routing | Sonnet 5.6 / medium | done |
| T03 | Engine core | Fable 5.2 / high | done |
| T04 | Field data and matching | Fable 5.2 / high | done |
| T05 | Design system | Fable 5.2 / high | done |
| T06 | Game shell | Sonnet 5.6 / high | done |
| T07 | Mini-games I (repair, ledger, cargo) | Sonnet 5.6 / medium | done |
| T08 | Mini-games II (emblem, conversation, bargain) | Sonnet 5.6 / high | done |
| T09 | Caravan world | Fable 5.2 / high | in review |
| T10 | Result experience | Fable 5.2 / high | todo |
| T11 | Hub and About pages | Sonnet 5.6 / high | todo |
| T12 | Translations (uz, ru) | Sonnet 5.6 / medium | todo |
| T13 | Share card and SEO | Sonnet 5.6 / medium | todo |
| T14 | QA, accessibility, performance | Sonnet 5.6 / medium | todo |
| T15 | Deploy guide and README | Haiku 5.5 / low | todo |

Status values: `todo`, `in review` (work done, waiting for the owner), `done` (owner merged it).

## Decisions made along the way

- 2026-12-31 — Plan written. Open decisions and their defaults are listed in PLAN.md section 12.
- 2026-12-31 — Owner approved the plan and the tickets as written, including the defaults.
- 2026-12-31 — T01: kept the current `create-next-app` defaults (Next 16.5.3 with `cacheComponents`,
  `partialPrefetching`, Tailwind 4 through `@tailwindcss/turbopack`, so no PostCSS config). TypeScript
  stays on 5.x because the lint tooling does not support 7 yet. Node 22.12+ is required.
- 2026-12-31 — Owner creates all branches. Chats only edit files in the working tree, normally on `main`.
- 2026-12-31 — T02: next-intl 4 with `next/root-params` (no `setRequestLocale`). `hreflang` is sent as
  HTTP `Link` headers by the proxy, so no site URL setting is needed. The language choice is kept in the
  `NEXT_LOCALE` cookie for one year (T11 privacy text should mention it).
- 2026-12-31 — T03: `Answers.choices[i]` always answers `TRIADS[i]` (design order). A world may show the
  scenes in any order but must store each answer under its triad's index.
- 2026-12-31 — T03: result code = 10 data characters + 2 checksum characters in Crockford base 32
  (no I, L, O, U). Data holds version (1–15), world number (0–63) and the answers. Checksum is
  `data mod 1021`: it catches every single wrong character and every swap of two neighbours.
- 2026-12-31 — T03: a profile is flat when its strongest and weakest axis are less than 3 points apart
  (`FLAT_PROFILE_MAX_SPREAD`). About 4% of players who pick at random fall under it.
- 2026-12-31 — T04: field data is built from the O\*NET 31.1 Database (CC BY 4.0). `docs/DATA.md` holds
  the source, what we changed and the attribution text for the About page.
- 2026-12-31 — T04: 20 field families, 137 occupations. The 19 kinds of work listed in PLAN.md section 5
  plus one more, "Counselling and social care" (`social-care`), so that helping work is not only
  health and teaching.
- 2026-12-31 — T04: a family prototype is the plain mean of its occupations' O\*NET ratings (1–7), not
  rescaled against other occupations. Correlation ignores level, and the sanity report looks right.
- 2026-12-31 — T04: strength labels: `strong` from correlation 0.7, `moderate` from 0.4, `weak` below.
  Of players who pick at random, 57% get a strong best family; the typical player has one strong family.
- 2026-12-31 — T04: `content/fields/<locale>.json` is keyed by family id; each family holds `name`,
  `description` and `occupations` (O\*NET-SOC code -> everyday job name).
- 2026-12-31 — T05: typefaces are Cormorant (headings) and Onest (body and interface), both with Latin
  and Cyrillic, loaded with `next/font` (downloaded at build time, served from our own domain).
- 2026-12-31 — T05: all design values live in `src/styles/tokens.css`. Tailwind's own colour, type,
  radius, shadow and easing scales are switched off, so only token classes exist. Spacing keeps
  Tailwind's 4 px scale.
- 2026-12-31 — T05: a world's accent is applied with `data-world="<id>"` (`src/styles/worlds.css`).
  On a page's `<main>` it also recolours the shared sky. The site's own accent is pale starlight.
- 2026-12-31 — T05: `Modal` is one component on the native `<dialog>`: a bottom sheet on phones, a
  centred dialog from 640 px. `Tooltip` needs no placement prop: it moves itself to stay on screen.
- 2026-12-31 — T05: sample texts of the styleguide are in `src/app/[locale]/styleguide/samples.ts`, not
  in `messages/`: they are test material for a dev-only page and must not reach players' browsers.
- 2026-12-31 — All Uzbek text uses the new Latin alphabet (`Ö Ğ Ş Ç`, law O'RQ-1184); rules in
  `src/i18n/README.md`, checked by `src/i18n/uzbek.test.ts`.
- 2026-12-31 — T06: the three actions of a scene are shuffled for every play (one random number in
  the saved game). The order written in a world file does not matter.
- 2026-12-31 — T06: only scene and option ids are saved (`polaris:save:v1:<world>`). Counters are
  recomputed from the picks; axes are looked up only when the code is made.
- 2026-12-31 — T06: the save is kept after the finale, so coming back shows the finale again;
  "Start over" clears the play.
- 2026-12-31 — T06: world numbers are permanent: Caravan takes 0, the placeholder world uses 63.
- 2026-12-31 — T07: a mini-game gets its words as a `texts` prop, from `miniGames.<id>` in the
  world's content file (keys in `MiniGameTexts`, `src/worlds/types.ts`).
- 2026-12-31 — T07: scoring rule for all three: leaving early keeps what was already earned, leaving
  before doing anything gives 0. Points are listed in `components/game/minigames/README.md`.
- 2026-12-31 — T08: the emblem is the one mini-game that returns more than points:
  `onComplete(result, emblem)`. It is saved as `GameState.emblem`; `SAVE_VERSION` stays 1, because
  older saves still fit. The default name is not stored, so it follows the chosen language.
- 2026-12-31 — T08: bargain points: spoke first 1, asking price 0 / 1 / 2, held out 1. Every road ends
  in a sale with the same warm closing line; a careful player gets fewer points, never a loss.
- 2026-12-31 — T08: conversation: three rounds with one listening reply each (in a different place
  each time), then two optional chats; one point for each, at most 4.
- 2026-12-31 — T09: the caravan has 25 scenes: intro, banner, 7 arrivals (Samarkand, Jizzakh, the
  Hungry Steppe, Kokand, Margilan, Osh, the pass), 10 decisions, 6 mini-games, finale in Kashgar.
  Mini-games: banner A, ledger I, loads C, coppersmith's box R, Salim S, selling paper E.
- 2026-12-31 — T09: counters are Coins 20, Water 14, Trust 5. There are five rewards and every axis
  gets each of them once, so all axes earn the same in total (tested). A random play ends near
  36 / 6 / 13; in about 2% of plays water reaches 0, and nothing happens then.
- 2026-12-31 — T09: a world without a file for a language is shown in English (`loadStory.ts`).
  Until T12 the caravan is English in all three languages; the interface is translated.
- 2026-12-31 — T09: the placeholder world left the registry, so `/play/placeholder` is a 404. The
  file stays: `game.test.ts` and the styleguide use it, and `worlds.test.ts` still checks it.
- 2026-12-31 — T09: the rules for writing a decision scene are in `src/worlds/README.md`. One is
  tested: the longest action of a scene is at most 1.3 times the shortest, in every language.

## Deviations from the plan

- 2026-12-31, T01: `main` has no commits yet (nothing is committed before owner review). At approval,
  commit the planning docs to `main` first, then T01 on `setup`.
- 2026-12-31, T01: `play/[world]`, `r/[code]` and `about` folders are not created yet; the tickets that
  build those pages add them. The placeholder page is `src/app/page.tsx` until T02 adds `[locale]`.

- 2026-12-31, T03: `encode(answers, worldNumber)` takes a number, not the world's string id as the
  ticket wrote. The engine must not import the worlds registry, and a number fits the short code.
- 2026-12-31, T03: two additions the ticket did not list: `src/engine/simulation.ts` (the bots, kept
  apart from the tests so T09 can reuse them) and an ESLint rule that forbids React, Next.js and
  browser globals inside `src/engine/`.
- 2026-12-31, T04: the ticket names the O\*NET "Interests" file. Since release 30.3 it is called
  "Career Interest Types", and the per-file downloads are CSV, not tab-delimited text. The script reads
  `career_interest_types.csv` and `occupation_data.csv`.
- 2026-12-31, T04: additions the ticket did not list: `scripts/onet-files.mjs` (download and CSV
  reading) and `scripts/fields-report.mjs` (the sanity report), both split from the build script, `src/data/fields.test.ts` (checks the data and the English
  names), and the `npm run build:fields` command.
- 2026-12-31, T05: the Motion library (PLAN section 8) is not installed. Everything in this ticket
  animates with CSS. T06 adds Motion when a game screen first needs it.
- 2026-12-31, T05: the sky background is `components/ui/StarField`, rendered once in the root layout
  (ARCHITECTURE.md had it under `components/hub`).
- 2026-12-31, T05: additions the ticket did not list: `ButtonLink` (a link that looks like a Button),
  `src/styles/contrast.test.ts` (checks WCAG AA for every colour pair and every world) and the
  `Common.close` message in three languages for the Modal's close button.
- 2026-12-31, T06: the Motion library is still not installed. Scene transitions are CSS
  (`starting:`), which fades a new scene in; there is no leave animation. Add Motion only when a
  screen really needs it.
- 2026-12-31, T06: a result code needs all ten answers, and the placeholder world has three scenes.
  A world can be marked `isDraft`, and the missing answers are then filled with fixed values.
  `worlds.test.ts` requires all ten decisions and six mini-games from every other world.
- 2026-12-31, T06: additions the ticket did not list: `NotReadyGame` (stand-in for a mini-game that
  is not built yet) and a fix in `worlds.css` so that the hidden game page does not colour other pages.
- 2026-12-31, T07: the "skip" path gives 0 only when nothing was done yet. A flat 0 would leave
  persistence in the repair game unrewarded, which the ticket asks for.
- 2026-12-31, T07: the placeholder world now has the three mini-games, with texts in all three
  languages. A browser that saved a play of the old placeholder resumes at a shifted scene.
- 2026-12-31, T08: flag colours are new tokens (`--color-flag-*` in `tokens.css`). The design module
  is `emblem/flagDesign.ts`: `emblem.ts` next to `Emblem.tsx` clashes on macOS.
- 2026-12-31, T08: the placeholder world now has all six mini-games. A saved play of the older
  placeholder starts over.
- 2026-12-31, T09: **the blind check failed.** Three fresh readers (sub-agents, Sonnet) got only the
  ten decision scenes, with the actions in random order. One was told the six types, two were only
  told "the game quietly records something". All three tagged 30 of 30 actions correctly (chance is
  about 5 of 30), and the two untold readers named six groups of their own that match the six axes.
  Their context held the project instructions ("suggests work fields"), which they reported; so
  the check was not fully blind, but they knew no categories. Rewording three actions between the
  runs changed nothing. Reason: an action that honestly stands for an axis can be recognised by
  anyone who is asked to sort all thirty; hiding it would mean vaguer actions and a weaker result.
  What protects the player is the play itself: one scene at a time, a story, counters. That needs
  a check with people, not with a model. Owner decides: accept, or rewrite towards vaguer actions.
- 2026-12-31, T09: the balance test cannot tell whether the words of an action fit its axis: a bot
  picks by the axis written in `world.ts`. It proves the structure (all ten decisions, six
  mini-games, a valid code, equal rewards); the fit of the words was checked by the readers above.
- 2026-12-31, T09: play time was not measured with a person. The whole game was played once in the
  browser at 390 px, by a script pressing the buttons. By word count (about 1,100 story words and
  700 mini-game words) a player who does every optional part needs about 12–13 minutes, one who
  skips them about 9. The target is 8–10.
- 2026-12-31, T09: additions the ticket did not list: the English fallback in `loadStory.ts`,
  `topAxes` moved from the engine test into `simulation.ts`, and the placeholder world taken out of
  the registry (it was a follow-up for this ticket).

## Follow-ups noticed but not done

- ESLint 10 (the Next template default) prints peer-dependency warnings on `npm install`: some plugins
  of `eslint-config-next` only declare ESLint 9. Lint works; revisit when they update.
- `prototype/.kalit/` holds the answer key of the Caravan test. Resolved: it is in `.gitignore`.
- No localized 404 page yet: an unknown address shows the Next.js default.
- T10: the result page turns the five `DecodeError` values of `codec.ts` into translated messages.
- T10: occupation keys in `content/fields/*.json` contain a dot (`29-1141.00`), so import the JSON
  directly; next-intl refuses message keys with dots.
- T10: some families almost always appear together (construction + trades, education + social care).
  Six axes cannot tell them apart; the result page should not present them as separate discoveries.
  Wording for `strong` should stay modest: it is common for the best family.
- T11: the O\*NET attribution text is in `docs/DATA.md`. Compare it with the licence page once more
  and link the "what we changed" list from the About page.
- T12: add `content/fields/ru.json` and `uz.json`, and extend `src/data/fields.test.ts` to check them.
- Owner: O\*NET asks developers who use the database to fill in an optional registration form
  (https://www.onetcenter.org/register). Not a licence condition.
- When Motion is installed, keep its durations and easings equal to the tokens (one small file
  that mirrors them) and make JavaScript animations respect `prefers-reduced-motion`.
- T10: the result page can show the player's flag: read `emblem` from the saved game of the world
  (`loadGame`) and draw it with `EmblemFlag`. It is not part of the result code, so a shared link has
  no flag.
- The counters do not change after a mini-game or an arrival (the prototype gave coins there and
  took water on the road). The prototype also showed one line of outcome after each pick. Both
  would make the counters feel earned; they need a small change in the game shell.
- Owner: time one real play of the caravan. If it is over 10 minutes, the cheapest cuts are two
  handfuls of seals instead of three (`cargo/`) and shorter arrival texts.
- Owner or T14: ask two or three people after a play what they think the game was recording. This
  is the real version of the blind check (see Deviations, T09).
- T12: `content/worlds/caravan/uz.json` and `ru.json`. The length rule of `caravan.test.ts` runs for
  every language. Keep each axis free of a repeated verb or ending (`src/worlds/README.md`).
- T14: in the loads mini-game the first instruction ("Pick a bale…") stays on screen during the
  seals part.
- T12: review the Uzbek and Russian mini-game words of the placeholder world (T08 added many).
- T14: the seals can only be told apart by sight. A screen reader user can leave them, but cannot
  earn their 2 points.
- T14: `play/[world]` shows nothing for a moment while the saved game is read. If that is visible on a
  slow phone, add a skeleton.
- T11: at 360 px the LanguageSwitcher fills most of the header row. If a logo must sit next to it,
  show short codes (UZ, RU, EN) on phones.
- T12: review the Uzbek and Russian `Common.close` and, if useful, the styleguide samples.
- T14: both subsets (Latin, Cyrillic) of both fonts are preloaded for every language; preload per
  language if the Lighthouse score needs it. Also test reduced motion on a real device: here only the
  CSS rule was checked, the setting itself was not switched on.
- Dev server: after a new CSS file is imported in `globals.css`, a running `npm run dev` may keep the
  old styles (Turbopack cache). Restarting it, or saving `globals.css` with a change, fixes it.
