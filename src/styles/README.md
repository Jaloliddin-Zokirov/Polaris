# src/styles

The design system as CSS. `src/app/globals.css` imports these files in this order.

| File               | What it holds                                                                 |
| ------------------ | ----------------------------------------------------------------------------- |
| `tokens.css`       | Every colour, type size, radius, shadow, duration and easing. **Start here.** |
| `worlds.css`       | The accent colours of each world (`data-world="caravan"`).                    |
| `base.css`         | Defaults for plain HTML elements, the focus ring, the reduced-motion rule.    |
| `modal.css`        | The enter and leave animation of the Modal component.                         |
| `contrast.test.ts` | Checks that the colours keep WCAG AA contrast. Runs with `npm test`.          |

## How a token becomes a class

Tailwind reads the `@theme` block in `tokens.css` and makes utilities from the names:

| Token                        | Classes                                                         |
| ---------------------------- | --------------------------------------------------------------- |
| `--color-surface`            | `bg-surface`, `text-surface`, `border-surface`, `bg-surface/50` |
| `--text-xl`                  | `text-xl` (the size and its line height)                        |
| `--radius-lg`                | `rounded-lg`                                                    |
| `--shadow-glow`              | `shadow-glow`                                                   |
| `--transition-duration-slow` | `duration-slow`                                                 |
| `--ease-out`                 | `ease-out`                                                      |
| `--container-reading`        | `max-w-reading`                                                 |

Tailwind's own colour, type, radius, shadow and easing scales are switched off, so a class such as
`bg-red-500` or `rounded-2xl` produces nothing. Spacing keeps Tailwind's scale: `p-4` is 4 × 4 px.

## Changing the look

- Change a value: edit it in `tokens.css`. Every component follows.
- Need a new value: add a token with a comment that says what it is for, then use its class.
  Never write a raw value (`#fff`, `13px`, `300ms`, `w-[37px]`) in a component.
- See the result: open `/en/styleguide` while `npm run dev` is running.

If the dev server keeps showing old styles after you add a new CSS file, restart it.
