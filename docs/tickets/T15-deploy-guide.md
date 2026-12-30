# T15 — Deploy guide and README

- Branch: `deploy`
- Model / effort: Haiku 5.5 / low
- Depends on: T14

## Goal
The owner can put the site online by following one page, and a visitor to the GitHub repo understands
the project in a minute.

## Scope
- `docs/DEPLOY.md`: step-by-step Vercel deployment from the GitHub repo, custom domain, what to check
  after the first deploy. The owner creates the account and connects the domain; do not do it for them.
- Root `README.md` for the portfolio: what it is, screenshots, how it works in five lines, tech stack,
  how to run, how to add a world, credits and licences (including O\*NET attribution).
- Choose and add a licence file for the code after asking the owner which one they want.

## Out of scope
Any code change.

## Acceptance criteria
- A person who has never seen the project can run it locally using only the README.
- DEPLOY.md contains no step that requires a secret or a paid plan.

## How to verify
Read both files top to bottom; run the README commands on a clean clone.
