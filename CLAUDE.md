# Polaris (working name) — rules for every chat in this folder

A story-game website that suggests work fields at the end. Three languages: uz, ru, en.

## Read first, and only this

1. `docs/STATUS.md` — where the project stands and which ticket is next.
2. The one ticket you were asked to do: `docs/tickets/TNN-*.md`.
3. Parts of `docs/ARCHITECTURE.md` or `docs/PLAN.md` only when the ticket points to them.

## Working rules (set by the owner)

1. **Model and effort first.** Your first line to the owner names the model and effort written in the
   ticket. If the session seems to use something else, ask them to switch before you start.
2. **One ticket = one chat. The owner handles branches.** Never create, switch, rename or delete a
   branch, and never push. Make the changes in the working tree as it is (normally `main`); the owner
   moves them to a branch. The branch name in a ticket is only a suggestion for the owner. Commit only
   when the owner says so.
3. **Stay inside the ticket.** Anything outside its scope goes to "Follow-ups" in `docs/STATUS.md`.
   If the plan turns out to be wrong, stop, explain, and record it under "Deviations".
4. **English in the repo:** code, identifiers, comments, commit messages, docs. Talk to the owner in Uzbek.
5. **Code a person can maintain.** Follow the conventions in `docs/ARCHITECTURE.md`. The owner is a
   frontend developer and must be able to open any file and change it without help.
6. **Local only.** No Jira, Atlassian or any other external tracker. Tickets are the files in this repo.
7. **Save tokens.** Do not re-read the whole plan, do not read generated files or the prototype in full,
   batch independent tool calls, no forked sub-agents.
8. **End of ticket:** run the ticket's "How to verify" steps and report the real results, set the ticket
   to `in review` in `docs/STATUS.md`, update the diagrams in `docs/ARCHITECTURE.md` if the structure
   changed, then tell the owner what to look at.
