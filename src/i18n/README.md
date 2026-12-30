# src/i18n

Languages and locale-aware routing, built on [next-intl](https://next-intl.dev).

| File               | What it does                                                                 |
| ------------------ | ---------------------------------------------------------------------------- |
| `routing.ts`       | The list of languages, the fallback and the cookie that remembers the choice |
| `navigation.ts`    | `Link`, `redirect`, `useRouter`, `usePathname` that keep the locale prefix   |
| `request.ts`       | Loads `messages/<locale>.json` for the current request                       |
| `types.d.ts`       | Turns an unknown message key into a type error                               |
| `messages.test.ts` | Fails when a language misses a key or has an empty string                    |

`src/proxy.ts` redirects `/` to the browser's language (else English) and sends the `hreflang`
`Link` headers for every page.

## Add a string

1. Add the key to `messages/en.json`, grouped by component or page.
2. Add the same key to `uz.json` and `ru.json`.
3. Read it with `useTranslations("Group")`, or `await getTranslations("Group")` in async code.

`npm test` fails if a language lacks the key; `npm run build` fails on a misspelled key.

## Add a language

1. Add its code to `locales` in `routing.ts`.
2. Copy `messages/en.json` to `messages/<code>.json` and translate it.
3. Add the language's own name to `LANGUAGE_NAMES` in `components/ui/LanguageSwitcher.tsx`.
4. Import the new file in `messages.test.ts`.
5. Add the story and field texts under `content/` once those exist.

## Add a page

Put it under `src/app/[locale]/` and link to it with `Link` from `@/i18n/navigation`, not from
`next/link`. Give it a `generateMetadata` that returns a translated title.
