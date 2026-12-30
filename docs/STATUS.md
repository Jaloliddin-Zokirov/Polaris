# Status

Updated at the end of every ticket. A new chat reads this file first, then its own ticket.

**Next ticket:** T03 (after the owner reviews T02)

| Ticket | Title | Model / effort | Status |
|---|---|---|---|
| T01 | Project scaffold | Sonnet 5.6 / medium | done |
| T02 | Languages and routing | Sonnet 5.6 / medium | in review |
| T03 | Engine core | Fable 5.2 / high | todo |
| T04 | Field data and matching | Fable 5.2 / high | todo |
| T05 | Design system | Fable 5.2 / high | todo |
| T06 | Game shell | Sonnet 5.6 / high | todo |
| T07 | Mini-games I (repair, ledger, cargo) | Sonnet 5.6 / medium | todo |
| T08 | Mini-games II (emblem, conversation, bargain) | Sonnet 5.6 / high | todo |
| T09 | Caravan world | Fable 5.2 / high | todo |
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

## Deviations from the plan

- 2026-12-31, T01: `main` has no commits yet (nothing is committed before owner review). At approval,
  commit the planning docs to `main` first, then T01 on `setup`.
- 2026-12-31, T01: `play/[world]`, `r/[code]` and `about` folders are not created yet; the tickets that
  build those pages add them. The placeholder page is `src/app/page.tsx` until T02 adds `[locale]`.

## Follow-ups noticed but not done

- ESLint 10 (the Next template default) prints peer-dependency warnings on `npm install`: some plugins
  of `eslint-config-next` only declare ESLint 9. Lint works; revisit when they update.
- `prototype/.kalit/` holds the answer key of the Caravan test. Resolved: it is in `.gitignore`.
- No localized 404 page yet: an unknown address shows the Next.js default.
