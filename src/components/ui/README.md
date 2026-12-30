# src/components/ui

Generic building blocks. One component per file, no game logic, no texts of their own.
See every one of them, in all states, at `/en/styleguide` (dev server only).

| Component          | Use it for                                                                                          |
| ------------------ | --------------------------------------------------------------------------------------------------- |
| `Button`           | An action on the page. `variant`: primary (one per screen), secondary, ghost. `size`: md, lg.       |
| `ButtonLink`       | A link to another page that looks like a Button.                                                    |
| `Card`             | A surface that groups content. `variant`: plain, raised, accent. `interactive` for clickable cards. |
| `Chip`             | A short, non-clickable label. `tone`: neutral, accent, success, danger.                             |
| `ProgressDots`     | Position in a short, fixed number of steps. Needs a `label` for screen readers.                     |
| `Modal`            | A question or detail above the page: a bottom sheet on phones, a dialog on wider screens.           |
| `Tooltip`          | A short explanation of a word or icon. Opens on hover, focus and tap.                               |
| `LanguageSwitcher` | The three language links in the header.                                                             |
| `StarField`        | The shared night-sky background. Rendered once, in the root layout.                                 |
| `PlaceholderPage`  | Stand-in for pages that later tickets build.                                                        |

Helpers: `buttonStyles.ts` (the look shared by Button and ButtonLink), `classNames.ts`
(`joinClasses`), `starPositions.ts` (where the stars are).

## Rules for a component

- Values come from tokens (`src/styles/tokens.css`). No raw colours, sizes or durations, and no
  square-bracket classes such as `w-[37px]` or `duration-[300ms]`.
- `className` on a component is for placement (margin, width, grid position), not for a new look.
  A new look is a new `variant`.
- Texts come from the caller. The only built-in text is the "Close" label of `Modal`
  (`Common.close` in `messages/`).
- The focus ring is global (`src/styles/base.css`). Do not remove or restyle it per component.
- A world's accent arrives through CSS: put `data-world="caravan"` on a wrapper (on `<main>` for
  a whole page) and every component inside uses that accent.

## Motion rules

Motion here has two jobs: to answer the player's action and to show where something came from.
The page should feel calm, like a night sky.

### What animates

| What                                                | How                               | Token                                                 |
| --------------------------------------------------- | --------------------------------- | ----------------------------------------------------- |
| Press of a button                                   | scale down slightly               | `duration-instant` (100 ms)                           |
| Hover, focus, colour or shadow change               | colour, border, shadow            | `duration-fast` (160 ms, the default of `transition`) |
| Small things appearing: tooltip, chip, progress dot | fade, and a shift of a few pixels | `duration-base` (240 ms)                              |
| Large things appearing: modal, sheet, a new scene   | fade, and a shift of up to 24 px  | `duration-slow` (420 ms)                              |
| The sky                                             | a few stars fade in and out       | `animate-twinkle` (5 s)                               |

Easing: `ease-out` for anything that enters or answers an action (it is the default),
`ease-in` for anything that leaves, `ease-in-out` for something that moves from place to place.

### When not to animate

- Nothing loops or moves by itself except the stars. No pulsing buttons, no bouncing arrows.
- Never make the player wait: a screen must be usable within `duration-slow`. Do not chain delays.
- Animate only `opacity`, `transform` (translate, scale) and colours. Not width, height, top or
  left of large elements: that is slow on phones. (The small progress dots are the one exception.)
- One thing asks for attention at a time. If two things move together, one of them should not.
- No motion tied to scrolling, no parallax.
- Do not animate text while it is being read.

### Reduced motion

When the system asks for reduced motion, nothing moves and every change is instant. One rule in
`src/styles/base.css` does this for the whole site, so components need no `motion-reduce:` classes.
The stars stand still. Anything animated from JavaScript (later tickets) must check
`prefers-reduced-motion` itself and use the same durations as the tokens.
