# scripts

Build-time scripts. Nothing here runs on the site.

| File                 | What it does                                                              |
| -------------------- | ------------------------------------------------------------------------- |
| `build-fields.mjs`   | O\*NET files -> `src/data/fields.json`, plus a sanity report. Start here. |
| `fields-report.mjs`  | The sanity report that the build prints.                                  |
| `field-families.mjs` | The curated list: each field family and its O\*NET occupation codes.      |
| `onet-files.mjs`     | The O\*NET version we use; downloads and reads its CSV files.             |
| `onet-data/`         | Downloaded O\*NET files. Git-ignored; delete it to download again.        |

Run `npm run build:fields`. `docs/DATA.md` explains the source, the licence and how to read the report.
