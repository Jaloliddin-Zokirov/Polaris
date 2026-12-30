# T13 — Share card and SEO

- Branch: `share`
- Model / effort: Sonnet 5.6 / medium
- Depends on: T10, T12

## Goal
A shared link looks good in Telegram, X and LinkedIn, and search engines understand the site in
three languages.

## Scope
- `r/[code]/opengraph-image.tsx`: an image generated from the code — profile shape, top field family,
  product name — in the page's language. Check that the fonts cover Cyrillic, the Uzbek letters
  `Ö Ğ Ş Ç` and the tutuq belgisi `ʼ` (`Ğ` and `Ş` are in the `latin-ext` subset).
- A default share image for the hub and About pages per language.
- Per-page titles and descriptions in three languages; canonical and `hreflang` links.
- `sitemap.xml`, `robots.txt`, favicon and app icons, web manifest.
- Result pages: indexable or not? Default: `noindex` (they are personal and endless), still shareable.

## Out of scope
Analytics, ads, structured data beyond the basics.

## Acceptance criteria
- The share image renders for a valid code in all three languages and falls back gracefully for an
  invalid one.
- Metadata validates in a link-preview checker run locally or described step by step for the owner.

## How to verify
Open the image route directly for three codes and three languages; view page source for the meta tags.
