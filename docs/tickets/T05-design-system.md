# T05 — Design system

- Branch: `design`
- Model / effort: Fable 5.2 / high
- Depends on: T01

## Goal
A distinctive visual language that makes people stay, defined once as tokens and base components so
later tickets only assemble. Direction: a night-sky atlas — dark, calm, starlit, with one warm accent
per world.

## Scope
- Design tokens as CSS variables wired into Tailwind: colours, type scale, spacing, radii, shadows,
  motion durations and easings. A per-world accent palette (Caravan first).
- Two typefaces that support Latin and Cyrillic (Uzbek and Russian must look as good as English).
- Base components in `components/ui/`: Button, Card, Chip, ProgressDots, Modal or Sheet, Tooltip,
  and the styled LanguageSwitcher.
- Shared background: animated star field that is cheap on phones and still under reduced-motion.
- Motion rules in `components/ui/README.md`: what animates, how long, when not to.
- A dev-only `/[locale]/styleguide` page showing every token and component in all states.

## Out of scope
Game screens, result page, hub layout.

## Acceptance criteria
- No hard-coded colour, size or duration in any component.
- Text contrast meets WCAG AA; visible focus styles; works at 360 px.
- The styleguide page is the visual reference the owner approves before T06 starts.

## How to verify
Open the styleguide page on desktop and at 360 px, in all three languages; take screenshots for the owner.
