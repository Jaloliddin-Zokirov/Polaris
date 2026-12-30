# T08 — Mini-games II: emblem, conversation, bargain

- Branch: `minigames-2`
- Model / effort: Sonnet 5.6 / high
- Depends on: T06

## Goal
The three mini-games that measure expression, care for people and drive. Same contract and rules as T07.

| Mini-game | Axis | Prototype function | What earns 0–4 |
|---|---|---|---|
| Emblem (design a flag or badge, name it, add a motto) | A | flag designer | number of changes, time spent, custom name, motto |
| Conversation (a tired companion, three replies; optional chats) | S | `mgP`, crew chats | listening replies, optional chats opened |
| Bargain (set a price, counter-offer, decide when to push) | E | `mgV` (risk idea only) | ambition of the opening, pushing on, taking the lead |

The Bargain game is new: the prototype measured risk with a well. Design it so that bold, persuasive
play scores high without making cautious players feel they lost.

## Scope
Same as T07: one folder each, pure tested scoring, texts through props, keyboard and touch, skip path.
The emblem designer returns the finished emblem so the HUD and result page can show it.

## Out of scope
Story text, result page.

## Acceptance criteria
- Each mini-game works standalone on the styleguide page and inside the placeholder world.
- A player who skips or rushes gets a low score, not an error.
- The emblem is saved with the game state and survives reload.

## How to verify
`npm test -- minigames`; play each one on the styleguide page by mouse, keyboard and at 360 px.
