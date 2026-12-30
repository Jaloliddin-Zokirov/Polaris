# content/fields

Field and occupation names: `en.json`, `ru.json`, `uz.json`.

One entry per field family, keyed by the family `id` from `src/data/fields.json`:

```json
"health": {
  "name": "Health care",
  "description": "One line about this kind of work.",
  "occupations": { "29-1141.00": "Nurse" }
}
```

- Occupation keys are O\*NET-SOC codes. Keep them exactly as in `fields.json`; translate only the values.
- Names are short everyday job names in the singular, not the official O\*NET titles.
- The keys contain a dot, so import these files directly. They cannot be passed to next-intl as
  messages (its keys must not contain dots).
- `src/data/fields.test.ts` fails when `en.json` misses a family or an occupation.
