# T12 — Translations: Uzbek and Russian

- Branch: `translations`
- Model / effort: Sonnet 5.6 / medium
- Depends on: T09, T10, T11

## Goal
The whole product reads as if it was written in each language, not translated into it.

## Scope
- `messages/uz.json`, `messages/ru.json`: all UI strings.
- `content/worlds/caravan/uz.json`, `ru.json`: the story. The Uzbek text may reuse wording from the
  prototype where scenes match.
- `content/fields/uz.json`, `ru.json`: family and occupation names and descriptions.
- Translate meaning, not words. Keep the triad rules from T09: options stay equally attractive and
  similar in length in every language.
- Uzbek in the new Latin alphabet (`Ö Ğ Ş Ç`, tutuq belgisi `ʼ`), as described in `src/i18n/README.md`.
  Wording reused from the prototype is in the old spelling and must be converted.
- A script or test that fails when a key exists in one language and not in the others.
- Fix layouts that break with longer Russian or Uzbek strings.

## Out of scope
New features, new content.

## Acceptance criteria
- No missing keys; no English left in uz or ru pages.
- Full playthrough in each language with no clipped or overflowing text at 360 px.
- The owner (native Uzbek speaker) reviews the Uzbek text; list any lines you were unsure about.

## How to verify
Run the key-parity test; play once in uz and once in ru; give the owner the list of uncertain lines.
