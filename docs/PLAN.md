# Polaris — product plan

"Polaris" is a working name (not checked for availability). This file is the single source of truth for
*what* we build. *How* it is structured lives in [ARCHITECTURE.md](ARCHITECTURE.md), progress lives in
[STATUS.md](STATUS.md), and the work is split into [tickets](tickets/).

## 1. Purpose

A free website where anyone picks a short story-game ("world"), plays for 8–10 minutes, and at the end
gets a suggestion of work fields that may suit them. The player is not told what is measured until the
end. Three languages: Uzbek, Russian, English. It is also a portfolio piece, so design and code quality
both matter.

## 2. Player experience

1. **Hub** — a night-sky page with a few worlds to choose from. The promise on the page:
   "A 10-minute journey. At the end we will tell you something about yourself."
2. **Game** — the player leads something (a caravan, a space station, ...). They make decisions,
   play small mini-games, and watch three resource counters. The counters are a decoy: they keep
   attention away from what is really recorded.
3. **Reveal** — the game admits it was watching *how* the player decides, shows their profile,
   the three best-fitting field families with example occupations, and the two weakest fits.
4. **Share** — the result is a short code inside the link. Opening a shared link shows that result
   and invites the visitor to play.

No accounts, no database, no personal data.

## 3. What is measured

Six interest types from Holland's RIASEC model, the most widely used model in career counselling:

| Axis | Name | Likes |
|---|---|---|
| R | Realistic | hands-on work, tools, machines, nature |
| I | Investigative | analysing, researching, solving puzzles |
| A | Artistic | creating, designing, expressing |
| S | Social | helping, teaching, caring |
| E | Enterprising | leading, persuading, taking risks |
| C | Conventional | organising, checking, keeping order |

Two kinds of evidence are collected in every world:

- **10 decision scenes.** Each scene offers three actions and "time for only two". Every action belongs
  to one axis. The ten scenes use a balanced design in which every pair of axes meets exactly twice and
  every axis appears five times: `RIA RAS RSE REC RCI IAE ASC SEI ECA CIS`.
- **6 mini-games**, one per axis. They record behaviour (effort, care, voluntary extra steps),
  not only success.

## 4. Scoring

- Decision scenes: first pick = 2 points, second pick = 1, unpicked = 0. Each axis: 0–10.
- Mini-games: each 0–4, weighted ×0.75. Mini-games show ability as much as interest, so they weigh less.
- Axis total: 0–13. The profile is the six totals minus their mean (shape matters, not level).
- If the profile is nearly flat, the result says so ("balanced profile") instead of pretending to be sure.

## 5. Result

- About 20 **field families** covering all kinds of work (health, education, science, engineering,
  software and data, construction, trades, nature, transport, design, media, performing arts, business,
  sales and marketing, finance, law and public service, safety services, hospitality, sports).
  The final list is fixed in ticket T04.
- Each family has 5–8 example occupations and a RIASEC prototype computed from the public
  **O\*NET database** (occupational interest ratings). O\*NET is licensed CC BY 4.0: the site must credit
  the exact version used and state that we modified the data.
- Fit = correlation between the player's profile and each family prototype. The site shows ranks and
  a plain strength label, never a fake percentage.
- The About page explains the method and its limits in plain words: **this is a game, not a diagnosis.**
  We do not use the O\*NET Interest Profiler (separate licence) and do not claim scientific validity.

## 6. Worlds

One engine, many worlds. A world is a content pack: structure file + texts + visual theme. Adding a
world must not require engine changes.

- **v1:** Caravan (Silk Road) — rebuilt from the prototype in `prototype/` on the new six axes.
- **Later:** Space station, Sea voyage, Island (see [tickets/BACKLOG.md](tickets/BACKLOG.md)).

## 7. Languages

`uz`, `ru`, `en`, each under its own URL prefix. English is written first; Uzbek and Russian are
translated once the English text is stable (ticket T12) so nothing is translated twice.

## 8. Tech stack

- Next.js (App Router) + TypeScript, latest stable at scaffold time (T01 checks the current docs).
- Tailwind CSS with design tokens as CSS variables; Motion for animation.
- next-intl for routing and messages.
- Vitest for the engine; Playwright for one end-to-end playthrough.
- npm. Hosting on Vercel (needed for per-result share images). No backend, no database.

## 9. Not in scope for v1

Accounts, saving results on a server, analytics, sound, AI-generated text, more than one world,
a CMS, payments.

## 10. Quality bar

- Works from 360 px wide; fully playable by keyboard; respects reduced-motion.
- Lighthouse (mobile) ≥ 90 for performance, accessibility, best practices, SEO.
- Engine is covered by unit tests, including a simulation: a bot that always prefers one axis must get
  that axis on top, and random bots must not favour any axis.
- Code a person can read: see the conventions in ARCHITECTURE.md.

## 11. Phases and tickets

| Phase | Tickets | Outcome |
|---|---|---|
| A. Foundation | T01 T02 T03 T04 T05 | project, languages, engine, field data, design system |
| B. Game | T06 T07 T08 T09 | playable Caravan in English |
| C. Product | T10 T11 T12 T13 | result, hub, three languages, sharing |
| D. Release | T14 T15 | tested, documented, ready to deploy |
| E. Growth | backlog | more worlds |

One ticket = one branch = one chat. The owner creates, reviews and pushes each branch.

## 12. Open decisions (defaults apply unless the owner says otherwise)

| Decision | Default |
|---|---|
| Product name | Polaris |
| Hosting | Vercel (owner creates the account and domain) |
| Styling | Tailwind CSS |
| Package manager | npm |
| Analytics | none in v1 |
| Order of later worlds | Space station, Sea voyage, Island |

## 13. Sources

- O\*NET database licence (CC BY 4.0): https://www.onetcenter.org/license_db.html
- Holland, J. L. — RIASEC theory of vocational interests.
