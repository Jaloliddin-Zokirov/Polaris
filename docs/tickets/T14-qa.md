# T14 — QA, accessibility, performance

- Branch: `testing`
- Model / effort: Sonnet 5.6 / medium
- Depends on: T13

## Goal
Prove the quality bar in PLAN.md section 10 with real measurements, and fix what falls short.

## Scope
- Playwright: one full playthrough per language ending on a result page; one resume-after-reload test;
  one invalid-code test.
- Accessibility pass: keyboard-only playthrough, focus order, labels, contrast, reduced-motion.
- Performance pass on a production build: Lighthouse mobile for hub, game and result; fix the largest
  problems (bundle size, fonts, images, animation cost).
- Small-screen pass at 360 px and a large-screen pass.
- Error and empty states: storage blocked, JavaScript slow, unknown world id.
- Write the measured numbers into `docs/QA.md`, including anything that still misses the bar.

## Out of scope
New features. Anything bigger than a fix goes to Follow-ups in STATUS.md.

## Acceptance criteria
- All Playwright tests pass.
- Lighthouse mobile ≥ 90 in all four categories on the three key pages, or the gap is documented
  with the reason.

## How to verify
`npm run build && npm run test:e2e`; read `docs/QA.md`.
