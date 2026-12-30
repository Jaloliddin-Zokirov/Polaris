# T01 — Project scaffold

- Branch: `setup`
- Model / effort: Sonnet 5.6 / medium
- Depends on: nothing

## Goal
An empty but working Next.js project with the folder structure from ARCHITECTURE.md, so every later
ticket has a place to put its files.

## Scope
- `git init` with `main` as the default branch (the owner creates the GitHub repo and pushes).
- Check the current stable Next.js version and its docs before scaffolding; do not rely on memory.
- Next.js (App Router) + TypeScript (strict) + Tailwind CSS + ESLint + Prettier + Vitest.
- Create the folders from the folder map, each with a short `README.md` where the map shows several files.
- Move `karvon/` and `.kalit/` into `prototype/` (reference only, excluded from lint and build).
- Root `README.md`: what the project is, how to run, test, lint.
- `.gitignore`, `.editorconfig`, npm scripts: `dev`, `build`, `lint`, `test`, `format`.
- One placeholder page that renders "Polaris".

## Out of scope
Languages, design, any game code.

## Acceptance criteria
- `npm run build`, `npm run lint`, `npm test` all pass on a clean clone.
- Folder structure matches ARCHITECTURE.md.
- The prototype still opens from `prototype/karvon/index.html`.

## How to verify
Run the three commands above; open the dev server and see the placeholder page.
