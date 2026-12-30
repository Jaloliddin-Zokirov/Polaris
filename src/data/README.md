# src/data

Generated data. `fields.json` comes from `npm run build:fields` (`scripts/build-fields.mjs`); do not
edit it by hand. To change a family, edit `scripts/field-families.mjs` and rebuild.

Each family has an `id`, a `prototype` (its typical interests as six numbers in the order
`R I A S E C`, on the O\*NET scale from 1 to 7) and the O\*NET-SOC codes of its example `occupations`.
The names shown on the site live in `content/fields/`.

`fields.test.ts` checks the file and the English names against each other. Source and licence: `docs/DATA.md`.
