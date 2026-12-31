# Quality report (T14)

Measured on 2026-12-31 on a local production build, on a Mac with Google Chrome. The bar is in
PLAN.md section 10.

## Lighthouse (mobile, simulated slow network)

Lighthouse 12.8.2, one run per page and language.

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/en` | 93 | 100 | 100 | 100 | 3.3 s | 40 ms | 0 |
| `/en/play/caravan` | 92 | 100 | 100 | 100 | 3.3 s | 30 ms | 0.054 |
| `/en/r/<code>` | 93 | 100 | 100 | 100 | 3.3 s | 40 ms | 0 |
| `/ru` | 92 | 100 | 100 | 100 | 3.3 s | 20 ms | 0.054 |
| `/ru/play/caravan` | 92 | 100 | 100 | 100 | 3.2 s | 20 ms | 0.054 |
| `/ru/r/<code>` | 92 | 100 | 100 | 100 | 3.2 s | 20 ms | 0.054 |

All pages meet the bar of 90. The page weight was about 380 KiB. The one weak number is LCP
(3.2-3.3 s; "good" is 2.5 s). The likely next step is to preload fonts per language; it was not
done because the bar is met.

To measure again: `SITE_URL=http://localhost:3200 npm run build`, `npx next start -p 3200`, then
`npx lighthouse@12 http://localhost:3200/en`. Without the matching `SITE_URL` the canonical link
points to another address.

The game page was measured on its first scene only, and the result page as a visitor sees it.

## End-to-end tests

`npm run build && npm run test:e2e` (see `e2e/README.md`):

- a whole journey in `en`, `uz` and `ru`, at 360 px and 1440 px, with no sideways scroll on any step;
- hub and About at both sizes in all three languages;
- resume after reload; broken result code; unknown world; blocked storage; held-back scripts;
- reduced motion (emulated): no transition or animation longer than 1 ms;
- a journey by keyboard only, in English, every mini-game played to its end, with the focus still on
  the page after every step.

Colour contrast is checked by `src/styles/contrast.test.ts`.

## Fixed in this ticket

- The keyboard focus was lost after "Look at the tags" and "Next handful" in the loads mini-game.
- A screen reader could not tell the seals apart; each one now has a description.
- The first loads instruction stayed on screen during the seals part.
- The game page was empty until its scripts arrived; it now says that the journey is loading.

## Not checked, or still short of the bar

- No person used a screen reader, and no real phone was used (share sheet, reduced-motion setting).
- Only Chrome was tested: not Safari or Firefox.
- On a 360 px screen the pole star of the sky sits behind the hub's promise line (cosmetic; moving
  it means changing the shared sky).
- With JavaScript switched off the game page keeps saying that it is loading.
- An unknown address shows the default, English, Next.js 404 page.
