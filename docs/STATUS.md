# Status

Updated at the end of every ticket. A new chat reads this file first, then its own ticket.

**Next ticket:** none. All fifteen tickets are merged. A whole-project review ran on 2026-12-31;
its changes wait in the working tree for the owner (see Deviations, "review").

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
| T09 | Caravan world | Fable 5.2 / high | done |
| T10 | Result experience | Fable 5.2 / high | done |
| T11 | Hub and About pages | Sonnet 5.6 / high | done |
| T12 | Translations (uz, ru) | Sonnet 5.6 / medium | done |
| T13 | Share card and SEO | Sonnet 5.6 / medium | done |
| T14 | QA, accessibility, performance | Sonnet 5.6 / medium | done |
| T15 | Deploy guide and README | Haiku 5.5 / low | done |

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
- 2026-12-31 — T10: the profile is drawn as six stars with everyday names: Maker (R), Seeker (I),
  Artist (A), Helper (S), Leader (E), Keeper (C). The star map has a fixed scale (0 to 13 points)
  and shows no numbers.
- 2026-12-31 — T10: "the strongest" are the top two axes plus any axis that ties with the second
  (`strongestAxes`), so a result can name three.
- 2026-12-31 — T10: families whose prototypes correlate 0.95 or more are shown as one direction
  (`groupNeighbours`): construction + trades, education + social care, business + sales and
  marketing, transport + safety services. The better fit gets the card, the other one a line in it.
- 2026-12-31 — T10: strength labels in words: `strong` = "Close match", `moderate` = "Partial
  match", `weak` = "Faint match".
- 2026-12-31 — T10: a flat profile shows no strongest axes, no weakest fits and no strength labels;
  it lists only the nearest fields that are better than weak. When every axis has the same total it
  names no field at all.
- 2026-12-31 — T10: moments come from the code alone: how often an axis was picked, up to two of
  the player's own actions (quoted from the world's texts), and the mini-game of that axis when its
  result is 3 or 4. One sentence per mini-game, written to be true for every such play.
- 2026-12-31 — T10: the owner of a result is the browser whose saved, finished play gives the same
  code. The reveal is shown to the owner once per code (`polaris:revealed:v1:<world>` in
  localStorage; T11 privacy text should mention it next to the saved play).
- 2026-12-31 — T10: the shared link has no language in it (`/r/<code>`), so the proxy opens it in
  the language of the person who receives it.
- 2026-12-31 — T10: "Play again" replaces the saved play with a new one. Removing it is not enough:
  a game page that Next.js keeps in memory would bring the old play back.
- 2026-12-31 — T11: the hub's promise line is "A 10-minute journey" + "At the end we will tell you
  something about yourself." (PLAN section 2). The word "career" is not on the hub.
- 2026-12-31 — T11: the announced worlds (Space station, Sea voyage, Island) are listed in
  `components/hub/announcedWorlds.ts`, not in the worlds registry.
- 2026-12-31 — T11: a world's card text is `teaser` in its content file; a test requires it for
  every listed world in every language.
- 2026-12-31 — T11: a saved play still on its first scene counts as new. A finished one links
  straight to its result; "Play again" stays on the result page.
- 2026-12-31 — T11: the About page warns that it gives the surprise away, and links to the hub.
- 2026-12-31 — T11: every page has a header (site name, languages) and a footer (About). On phones
  the languages show as EN, UZ, RU.
- 2026-12-31 — T11: "who made it" links to the owner's portfolio, https://jzzdev.uz. The owner wants no
  name and no GitHub link on the site.
- 2026-12-31 — T12: Uzbek axis names: Usta, Izlovçi, Ijodkor, Hamdard, Yetakçi, Tartibçi.
- 2026-12-31 — T12: the O\*NET attribution stays in its English licence wording, after a translated
  introduction, in `uz` and `ru`.
- 2026-12-31 — T12: lists are written with `useListFormat` (`src/i18n/`), not the browser's list
  format: Chrome has no Uzbek data, and Russian "unit" lists lost their commas.
- 2026-12-31 — T13: the public address comes from `SITE_URL` (default `http://localhost:3000`).
- 2026-12-31 — T13: hreflang and canonical links are in the page metadata and the sitemap; the proxy
  no longer sends hreflang headers (`alternateLinks: false`).
- 2026-12-31 — T13: result pages are `noindex, follow` and are not in the sitemap. `robots.txt`
  allows everything, so that crawlers can read that and draw previews.
- 2026-12-31 — T13: the share images draw with `@fontsource/onest` and `@fontsource/cormorant`
  version 5 (owner approved). Version 6 ships only woff2, which `ImageResponse` cannot read.
- 2026-12-31 — T13 (owner's decision, replaces the T10 one): the shared link keeps the sender's
  language (`/<locale>/r/<code>`), so previews are in that language. `/r/<code>` still works and
  opens in the receiver's language.
- 2026-12-31 — T14: end-to-end tests run in the installed Google Chrome (no browser download).
  Lighthouse is run with `npx`, not added to the project. Numbers are in `docs/QA.md`.
- 2026-12-31 — T15: deploy target is Vercel (Hobby plan). `docs/DEPLOY.md` sets `SITE_URL` before the
  first build and again after the domain is connected, because the address is written at build time.
- 2026-12-31 — T15: the root `README.md` is the portfolio page. It names no author and links no
  GitHub profile, as the owner asked for the site.

- 2026-12-31 — Review (the owner left these three to the reviewer): **mini-game points follow one
  rule.** The part everyone goes through gives at most 2 of the 4 points; the other 2 come from
  something the player chose to do on top of it, and no single press is worth more than 1. Changed
  to fit: the bargain (a bold ask is worth 1 like a fair one, and holding out can be done twice,
  with a new last word from the buyer), the conversation (listening gives at most 2) and the repair
  (a real try at the second box counts like opening it). `minigames/points.test.ts` keeps the rule.
- 2026-12-31 — Review: **the T09 blind check is accepted as it stands.** The actions stay clear: an
  action that honestly stands for a kind of work can always be sorted by a reader who sees all
  thirty side by side, and vaguer actions would give a weaker result. What hides the measuring is
  the play itself (one scene at a time, a story, counters), and the About page says openly that
  the result can be steered. Whether that works can only be learned from people; that check stays
  in Follow-ups.
- 2026-12-31 — Review: **the Uzbek story keeps "çöl"** where English says "steppe". It is the
  word of the place itself (Mirzaçöl is the Hungry Steppe) and covers dry steppe as well as desert;
  "daşt" would read as bookish.

- 2026-12-31 — **The site is hosted on Netlify, not Vercel** (the owner deployed it there; this replaces
  the T15 decision above and PLAN.md section 12). `src/seo/site.ts` reads the address from Netlify's
  `URL` variable, so `SITE_URL` is only needed to overrule it; `.nvmrc` sets Node.js 22 for the
  build; `docs/DEPLOY.md` is rewritten for Netlify. Not checked on the live site by the reviewer:
  the per-result share image and the link previews (see the checklist in DEPLOY.md).

## Open for the owner (T15)

- Story texts: no licence chosen yet (the code is MIT, see `LICENSE`). The copyright line says
  "Polaris contributors"; replace it with a name if you want one.
- Add screenshots: the README has a placeholder comment where they go (`docs/screenshots/`).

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
  a check with people, not with a model. Decided on 2026-12-31: accepted (see Decisions).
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
- 2026-12-31, T10: the ticket says "English strings only", but `messages.test.ts` required the same
  keys in all three languages, and English text in `uz.json` fails the spelling test. So a group
  that a language lacks now falls back to English (`i18n/request.ts`), and the test allows the
  groups in `NOT_TRANSLATED_YET` (now: `Result`) to be missing. `Result.title` was removed from
  `uz.json` and `ru.json`: its English text changed, so T12 translates it again.
- 2026-12-31, T10: a code of a world that is not on the site is a sixth kind of unreadable code
  (`unknown-world`), next to the five of the codec. It gets the same friendly page.
- 2026-12-31, T10: additions the ticket did not list: engine functions `rankAxes`, `strongestAxes`,
  `groupNeighbours` and the constant `MAX_AXIS_TOTAL`; `findWorldByNumber`; `resetGame` in
  `gameStorage.ts`; the token `--container-figure` (width of the star map).
- 2026-12-31, T10: "one real playthrough" was done twice in the built-in browser at 360 px. The
  first used the finished play that T09 left in that browser; the second was a new play through the
  interface by a script that picks two actions in every decision and leaves every mini-game at
  once (so its profile was flat). No person played it.
- 2026-12-31, T10: not checked with real devices or settings: the phone's share sheet (the button
  only appears where the browser has one), a real clipboard (the built-in browser refuses it, so
  the fallback line was seen for real and the success line with a stand-in), and the system's
  reduced-motion setting (the reveal uses CSS transitions only, which the rule in `base.css`
  switches off).
- 2026-12-31, T11: "English strings only", as in T10: the `Hub` and `About` titles were removed
  from `uz.json` and `ru.json`, and `Hub`, `About`, `Site` joined `NOT_TRANSLATED_YET`.
- 2026-12-31, T11: additions the ticket did not list: `components/site/`, `components/about/`, the
  `teaser` of a world, `ui/linkStyles.ts` (also used by `HonestyNote`); `PlaceholderPage` and
  `Common.comingSoon` were removed because nothing uses them now.
- 2026-12-31, T11: screenshots and the flow hub -> game -> hub were checked with a headless Chrome
  script at 360 px and 1280 px against a production build. No real phone was used.
- 2026-12-31, T12: additions the ticket did not list: `src/i18n/useListFormat.ts`, a test against the
  dotted capital İ in Uzbek (the placeholder world had it), and a layout fix in the game's top bar
  (the Uzbek "Start over" pushed the page 17 px wide).
- 2026-12-31, T12: both languages were played to the result by a headless Chrome script at 360 px
  that checked every step for overflow and English words. No person played them, and no real phone
  was used. The coppersmith's box was opened or given back by trial, so not every text of it was
  necessarily on screen.
- 2026-12-31, T13: additions the ticket did not list: `components/share/`, `src/seo/`,
  `result/logic/starGeometry.ts` (moved out of `StarMap`), `scripts/build-icons.mjs`, and the
  `ShareCard` messages. The share image colours repeat the tokens; `palette.test.ts` keeps them equal.
- 2026-12-31, T13: previews were checked by opening the images and reading the page source of a local
  production build. No real Telegram, X or LinkedIn preview yet (needs a public address); the steps
  are in `src/seo/README.md`.
- 2026-12-31, T14: additions the ticket did not list: `@playwright/test` as a dev dependency, the
  `npm run test:e2e` command, the `Game.loading` message and two seal texts per world.
- 2026-12-31, review: a whole-project review outside the tickets, asked for by the owner. Four
  sub-agents read the code and the translations; the pages were looked at in the browser at 375 px.
  Fixed: a localized "not found" page (`[locale]/not-found.tsx` and the catch-all `[...rest]`); the
  "Start over" dialog stayed open and blocked scrolling after the browser's Back button (`Modal`);
  a result kept treating a player as its owner after they started a new journey (`useViewer`); a
  profile with one clear leader no longer names all six stars (`strongestAxes`); a separate sentence
  when every pick was a first pick; the ledger's extra row can be left; leaving the loads after
  balancing them keeps the balance points; each "Move here" button names its load; the false seal
  and a wrong pick carry a sign besides the colour; screen readers hear which lamps are lit; a
  failed share falls back to copying; `SITE_URL` falls back to Vercel's production domain; the
  story tests read the language files without the English fallback; about thirty wording fixes in
  `uz` and `ru`. Checked after the fixes: unit tests, lint, build and the end-to-end tests pass.

## Follow-ups noticed but not done

- ESLint 10 (the Next template default) prints peer-dependency warnings on `npm install`: some plugins
  of `eslint-config-next` only declare ESLint 9. Lint works; revisit when they update.
- `prototype/.kalit/` holds the answer key of the Caravan test. Resolved: it is in `.gitignore`.
- Owner: O\*NET asks developers who use the database to fill in an optional registration form
  (https://www.onetcenter.org/register). Not a licence condition.
- When Motion is installed, keep its durations and easings equal to the tokens (one small file
  that mirrors them) and make JavaScript animations respect `prefers-reduced-motion`.
- The counters do not change after a mini-game or an arrival (the prototype gave coins there and
  took water on the road). The prototype also showed one line of outcome after each pick. Both
  would make the counters feel earned; they need a small change in the game shell.
- Owner: time one real play of the caravan. If it is over 10 minutes, the cheapest cuts are two
  handfuls of seals instead of three (`cargo/`) and shorter arrival texts.
- Owner or T14: ask two or three people after a play what they think the game was recording. This
  is the real version of the blind check (see Deviations, T09).
- Dev server: after a new CSS file is imported in `globals.css`, a running `npm run dev` may keep the
  old styles (Turbopack cache). Restarting it, or saving `globals.css` with a change, fixes it.
- T14: after a reload, the owner of a result sees the visitor's banner and invitation until the
  browser has checked the saved play (a moment; longer on a slow phone). Showing nothing first would
  move the page for every visitor instead.
- A profile with a shape can still get "Faint match" for its second and third field (seen with
  Maker + Helper). It is honest, but the owner may prefer to show fewer cards in that case.
- `docs/figma-diagram/code.js` was not updated with the new "Inside the result page" diagram.
- Owner: review the Uzbek and Russian texts (T12).
- `docs/figma-diagram/code.js` does not know about the share image and SEO files.
- LCP is 3.2-3.3 s on mobile: preload fonts per language, and pass only the needed message groups
  to `NextIntlClientProvider`, if it should go under 2.5 s.
- Test the result page with a screen reader, and the site on a real phone and in Safari.
- Owner: review the new short texts in `uz` and `ru` (`Game.loading`, `sealShape`, `sealTurned`).
- A double click on "Next page" (ledger), "Next round" (seals) or an ask (bargain) can land on the
  button that takes its place and leave the game or accept a price. Keeping the leave button in its
  own row, or ignoring the second click of a double click, would fix it.
- A reload or a language switch in the middle of a mini-game starts that mini-game again (only
  finished results are saved), so a player can see the ledger's answers and then redo it.
- A visitor who already has a finished journey and presses "Start the journey" on someone else's
  result lands on the last screen of their old journey. "Start over" there is the way out.
- `worlds.test.ts` compares the mini-game text keys of a language with the English file only. A key
  missing from all three languages passes; an explicit key list per game would catch it.
- The pole star is only dimmed on phones (it still sits behind the hub's promise line at 360 px).
  Moving it there would need a second drawing of the sky.
- Owner: look over the names changed in the review: "Yurist", "Bortkuzatuvçi", "Favqulodda
  xizmatlar dispetçeri" (uz), "Спортивный судья", "Инженер авиакосмической техники" (ru), and the
  two new lines of the bargain (`pushAgain`, `final`) in `uz` and `ru`.
- The mini-games now cost the same on paper, but three of them still ask for a right answer in
  part (the ledger's rows, the seals, opening the first box) and the other three do not. Whether
  that tilts results can only be seen in real plays: once people have played, compare the average
  points of the six games and adjust the rules in `score*.ts`.
