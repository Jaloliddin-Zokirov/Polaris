# End-to-end tests

```bash
npm run build && npm run test:e2e
```

They run in the installed Google Chrome against the production build (port 3100).

| File               | What it checks                                                            |
| ------------------ | ------------------------------------------------------------------------- |
| `journey.spec.ts`  | a whole journey per language, small and large screen, resume after reload |
| `keyboard.spec.ts` | a journey by keyboard only, every mini-game played to its end             |
| `states.spec.ts`   | broken code, unknown world, blocked storage, slow scripts, reduced motion |

`play.ts` is the quickest way through the game; `texts.ts` reads the words on screen.
The measured numbers are in `docs/QA.md`.
