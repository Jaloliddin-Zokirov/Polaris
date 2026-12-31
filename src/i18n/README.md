# src/i18n

Languages and locale-aware routing, built on [next-intl](https://next-intl.dev).

| File               | What it does                                                                 |
| ------------------ | ---------------------------------------------------------------------------- |
| `routing.ts`       | The list of languages, the fallback and the cookie that remembers the choice |
| `navigation.ts`    | `Link`, `redirect`, `useRouter`, `usePathname` that keep the locale prefix   |
| `request.ts`       | Loads `messages/<locale>.json`; a missing group is shown in English          |
| `useListFormat.ts` | Joins a list in words; by hand where the browser gets it wrong               |
| `types.d.ts`       | Turns an unknown message key into a type error                               |
| `messages.test.ts` | Fails when a language misses a key or has an empty string                    |
| `uzbek.test.ts`    | Fails when Uzbek text uses the old spelling or a wrong apostrophe            |

`src/proxy.ts` redirects `/` to the browser's language (else English) and sends the `hreflang`
`Link` headers for every page.

## Uzbek spelling

All Uzbek text uses the new Latin alphabet of law O'RQ-1184 (signed 2026-10-21, in force from
2027-04-22, <https://lex.uz/uz/docs/8548754>).

| Old | New |     | Old | New |
| --- | --- | --- | --- | --- |
| Oʻ  | Ö   |     | Sh  | Ş   |
| Gʻ  | Ğ   |     | Ch  | Ç   |

- `ng` is no longer a letter of the alphabet, but words are written as before: `tong`, `singil`.
- The tutuq belgisi stays. Always type it as `ʼ` (U+02BC): `maʼno`, `taʼmirlash`, not `'` or `’`.
- Where `s` and `h` are two separate sounds, keep the tutuq belgisi between them: `Isʼhoq`. The law
  does not cover this case, so check it again when the new spelling rules are published.
- Names and foreign words that keep their own spelling go into `EXCEPTIONS` in `uzbek.test.ts`.
- `prototype/` is still in the old spelling. Convert any wording taken from it.

## Add a string

1. Add the key to `messages/en.json`, grouped by component or page.
2. Add the same key to `uz.json` and `ru.json`.
3. Read it with `useTranslations("Group")`, or `await getTranslations("Group")` in async code.

`npm test` fails if a language lacks the key; `npm run build` fails on a misspelled key.

## Lists

Use `useListFormat()` for "a, b and c", not `useFormatter().list`: Chrome lacks Uzbek list
data, and Russian "unit" lists come out without commas.

## Missing groups

The one exception: a whole group listed in `NOT_TRANSLATED_YET` (`messages.test.ts`) may be missing
from `uz.json` and `ru.json`. The site then shows that group in English. The list is empty now; empty
it again once a new group is translated.

## Add a language

1. Add its code to `locales` in `routing.ts`.
2. Copy `messages/en.json` to `messages/<code>.json` and translate it.
3. Add the language's own name to `LANGUAGE_NAMES` in `components/ui/LanguageSwitcher.tsx`.
4. Import the new file in `messages.test.ts`.
5. Add the story and field texts under `content/` once those exist.

## Add a page

Put it under `src/app/[locale]/` and link to it with `Link` from `@/i18n/navigation`, not from
`next/link`. Give it a `generateMetadata` that returns a translated title.
