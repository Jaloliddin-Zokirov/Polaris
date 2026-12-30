# T04 — Field data and matching

- Branch: `fields`
- Model / effort: Fable 5.2 / high
- Depends on: T03

## Goal
A trustworthy list of about 20 field families with example occupations, and the function that ranks
them for a profile. Read PLAN.md section 5 first.

## Scope
- Re-read the O\*NET database licence page and note the exact attribution wording and version.
- `scripts/build-fields.mjs`: reads the O\*NET "Occupation Data" and "Interests" files (downloaded by
  the owner or by the script into the git-ignored `scripts/onet-data/`), and writes `src/data/fields.json`.
- A curated definition file listing each family: id, 5–8 O\*NET occupation codes. Families must cover
  all kinds of work, not just office jobs (see the list in PLAN.md).
- Family prototype = mean interest profile of its occupations, stored as a six-number vector.
- `engine/matching.ts`: `rankFields(profile)` -> families ordered by correlation, each with a strength
  label (`strong`, `moderate`, `weak`); tests with hand-made profiles.
- Sanity report printed by the script: for each pure axis profile, the top three families. The report
  must look sensible (for example a pure S profile should not rank finance first).
- `content/fields/en.json`: English names for families and occupations, plus one line describing each family.
- `docs/DATA.md`: source, version, licence, what we changed, how to rebuild.

## Out of scope
Uzbek and Russian names (T12), any UI.

## Acceptance criteria
- `fields.json` is reproducible from the script and is not edited by hand.
- Every family has a prototype with real variation (not flat) and at least five occupations.
- Attribution text ready for the About page (T11).

## How to verify
Run the script and read its sanity report; `npm test -- matching`.
