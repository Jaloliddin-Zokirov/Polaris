# Field data

Where the field families come from, what we changed, and how to rebuild them.

## Source

| | |
|---|---|
| Database | O\*NET® 31.1 Database, U.S. Department of Labor, Employment and Training Administration (USDOL/ETA) |
| Download page | https://www.onetcenter.org/database.html |
| Licence | Creative Commons Attribution 4.0 International (CC BY 4.0), https://www.onetcenter.org/license_db.html |
| Files used | `occupation_data.csv` (1,016 occupations: code, title, description) and `career_interest_types.csv` (interest ratings for 923 occupations) |
| Checked on | 2026-12-31 |

`career_interest_types.csv` is the file that was called "Interests" before O\*NET 30.3. We read only
its `OI` rows ("Occupational Interests"): six ratings per occupation, one for each RIASEC interest,
from 1 to 7. The ratings in 31.1 are dated 02/2026 and their source is "Machine Learning/Expert".

The downloaded files stay in `scripts/onet-data/` and are not committed.

## What we changed

The site does not show O\*NET data as it is. `scripts/build-fields.mjs` makes these changes:

1. **Selection.** We picked 137 of the 923 rated occupations and grouped them into 20 field families
   of our own (`scripts/field-families.mjs`). The families are not an O\*NET classification.
2. **Averaging.** A family's prototype is the mean of its occupations' ratings on each of the six
   interests, rounded to two decimals. Single occupations' ratings are not kept.
3. **Renaming.** `content/fields/*.json` gives occupations short everyday names ("Nurse" for
   "Registered Nurses") and translates them. O\*NET titles and descriptions are not shown.
4. **Dropped.** Everything else in the database (descriptions, high-point codes, all other tables).

The result is `src/data/fields.json`: for every family its id, its six-number prototype in the order
R I A S E C, and the O\*NET-SOC codes of its occupations.

## Attribution (on the About page)

The licence asks for this wording when the data was modified. It is on the About page
(`About.data` in `messages/`, links in `src/components/about/DataSource.tsx`), with
"O\*NET 31.1 Database" linked to https://www.onetcenter.org/database.html and "CC BY 4.0" linked to
https://creativecommons.org/licenses/by/4.0/:

> This page includes information from the O\*NET 31.1 Database by the U.S. Department of Labor,
> Employment and Training Administration (USDOL/ETA). Used under the CC BY 4.0 license. O\*NET® is a
> trademark of USDOL/ETA. Polaris has modified all or some of this information. USDOL/ETA has not
> approved, endorsed, or tested these modifications.

Rules that come with it:

- Always name the version ("O\*NET 31.1 Database", not "O\*NET Database").
- Write O\*NET with the ® sign at least once and use it as an adjective ("the O\*NET database"),
  never as a plural or possessive.
- The licence also asks to show where changes were made. The About page should summarise
  "What we changed" above or link to this file. It has a summary (`About.data`): keep the two in step.
- Replace "Polaris" if the product name changes.

The wording was compared with the licence page again on 2026-12-31, when the About page was
written.

**Not covered by this licence, and not used:** the O\*NET Career Exploration Tools (Interest Profiler,
Work Importance Locator) have a separate licence. Our scenes, mini-games and scoring are our own.
Do not copy items or texts from those tools.

## How to rebuild

```bash
npm run build:fields
```

The script downloads the two files on first run (about 1.4 MB), checks the curated list, writes
`src/data/fields.json` and prints a sanity report. The same input always gives the same file.
Never edit `fields.json` by hand.

Read the report before keeping the result:

- **Families:** every code with its official O\*NET title. Check that each one is the job you meant.
- **Prototypes:** the six means and the two strongest axes of each family.
- **Sanity check:** the top three families for a player with one clear interest. A pure S player
  should see caring and teaching work, a pure C player finance, and so on.
- **Most similar pairs:** families that will usually appear together in a result.

Then run `npm test`. It fails if a family has too few occupations, a flat prototype or a missing
English name, or if a pure profile stops getting sensible families.

### Changing the families

Edit `scripts/field-families.mjs`, rebuild, then add the names to `content/fields/en.json` (and to
`ru.json` and `uz.json` once they exist). To find a code, search `scripts/onet-data/31.1/occupation_data.csv`.
Occupations without interest ratings (mostly "All Other" groups and military jobs) cannot be used.

### Moving to a newer O\*NET release

1. Change `ONET_VERSION` in `scripts/onet-files.mjs` and rebuild. If file or column names changed,
   the script stops with a message.
2. Update the version in this file and in the attribution on the About page.
3. Old result links stay valid: a code stores the player's answers, not the matched families.
   The families shown for an old link may change slightly.

## How the match works

`rankFields` in `src/engine/matching.ts` computes the Pearson correlation between the player's
profile and each prototype. Correlation compares shape only, so a profile centred on 0 and ratings
from 1 to 7 can be compared directly. The label is `strong` from 0.7, `moderate` from 0.4, `weak` below.

For scale, among 20,000 simulated players who answer at random (flat profiles left out): the best
family is strong for 57%, moderate for 39% and weak for 4%. The typical player has one strong family
and four that are moderate or better. Every family comes first for some players, from 1.5% (safety)
to 11% (performing arts).

## Known limits

- **Six axes cannot separate everything.** Construction and trades have almost the same prototype
  (correlation 0.99), and so do education and social care (0.98). They will usually appear side by side.
- **Ratings describe work in the United States.** The same job can look different elsewhere.
- **The families are our own grouping**, built from 5–8 well-known occupations each. They are examples
  of a kind of work, not a full list.
- **Interests are not abilities** and say nothing about the job market. This is a game, not a diagnosis.
