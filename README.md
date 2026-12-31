# Polaris (working name)

A short story game. You make a few choices on a journey along the Silk Road, and at the end the
game suggests work fields that fit the way you chose. Available in Uzbek, Russian and English.

<!-- Screenshots: add image files under docs/screenshots/ and link them here. -->

## How it works

1. You pick one of several worlds on the hub. Each world is a story of about ten minutes.
2. Every decision offers three actions. Each action is a way of acting, not a job or a subject.
3. Some scenes are small mini-games (repairing, bargaining, a conversation).
4. The game counts your choices on six everyday axes and turns the counts into a profile.
5. The result compares your profile with 20 field families and shows the closest ones, with a short
   shareable code for your result.

## Tech stack

- Next.js 16 (App Router) and React 19, written in TypeScript
- Tailwind CSS 4 with our own design tokens (`src/styles/tokens.css`)
- next-intl 4 for the three languages
- Vitest for unit tests, Playwright for end-to-end tests
- Work field data from the O\*NET 31.1 Database (see Credits)

The game logic (scoring, result codes, matching) is pure TypeScript in `src/engine/`, with no React
and no browser code, so it is tested on its own.

## Run it on your computer

You need Node.js 22.12 or newer.

```bash
git clone https://github.com/Jaloliddin-Zokirov/Polaris.git
cd Polaris
npm install
npm run dev
```

Open http://localhost:3000 in the browser. The site redirects to a language.

## Commands

| Command                | What it does                                               |
| ---------------------- | ---------------------------------------------------------- |
| `npm run dev`          | Development server                                         |
| `npm run build`        | Production build                                           |
| `npm start`            | Serve the production build (run `build` first)             |
| `npm test`             | Unit tests (Vitest)                                        |
| `npm run test:e2e`     | End-to-end tests (Playwright, needs Google Chrome)         |
| `npm run lint`         | ESLint                                                     |
| `npm run format`       | Format the code with Prettier                              |
| `npm run build:fields` | Rebuild `src/data/fields.json` from O\*NET (needs network) |

On Netlify (where the site is hosted) and on Vercel the public address is read from the host. On
any other host set `SITE_URL` (for example `https://example.com`) before `npm run build`; without
it, links in the page metadata point to `http://localhost:3000`. See `docs/DEPLOY.md`.

## Add a world

A world is data: the scenes, the order, and what each action stands for. The full rules are in
[`src/worlds/README.md`](src/worlds/README.md). In short:

1. Create `src/worlds/<name>/world.ts` (copy `src/worlds/caravan/world.ts` as a start). Give it a
   world number that no other world uses; numbers are never changed or reused.
2. Write the texts in `content/worlds/<name>/en.json`, `uz.json` and `ru.json`. A world without a
   file for a language is shown in English.
3. Add the world to the list in `src/worlds/index.ts`. If the world was announced on the hub, remove
   it from `UPCOMING_WORLDS` in `src/components/hub/announcedWorlds.ts`.
4. Run `npm test`. The tests check that the world has all ten decisions and six mini-games, that
   its result codes work, and that its rewards are balanced.

## Where things are

- `src/app/[locale]/` — the pages: hub, game, result, About
- `src/components/` — the screens and building blocks
- `src/engine/` — scoring, result codes, matching (no React here)
- `src/worlds/` — the worlds, one folder each
- `content/worlds/` — the story texts in three languages
- `messages/` — the interface texts in three languages
- `docs/` — the project notes: architecture, data, quality checks, and the deploy guide
  ([`docs/DEPLOY.md`](docs/DEPLOY.md))

The folder map and conventions are in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Credits and licences

- **Work field data:** This page includes information from the O\*NET 31.1 Database by the U.S.
  Department of Labor, Employment and Training Administration (USDOL/ETA). Used under the
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) licence. O\*NET® is a trademark of
  USDOL/ETA. The project has modified all or some of this information. USDOL/ETA has not approved,
  endorsed, or tested these modifications. What we changed is described in
  [`docs/DATA.md`](docs/DATA.md).
- **Not used:** the O\*NET Interest Profiler and Work Importance Locator, which have a separate licence.
- **Fonts:** Cormorant and Onest, through `@fontsource`, under the SIL Open Font License.
- **Licence for the code:** MIT, see [`LICENSE`](LICENSE). The data above keeps its own licence (CC BY 4.0).
