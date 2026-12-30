# Figma diagrams

A small local Figma plugin that draws the module map and the ticket order from
[ARCHITECTURE.md](../ARCHITECTURE.md). No network access, no API key.

## Run it

1. Open a Design file in the Figma desktop app.
2. Plugins → Development → Import new plugin from manifest... → choose `manifest.json` here (once).
3. Plugins → Development → Polaris diagrams.

Each run adds new frames below what is already on the page. Delete old ones yourself.

## Change a diagram

Edit the DATA section at the top of `code.js` (one line per node or edge) and run the plugin again.
ARCHITECTURE.md stays the source of truth, so change it there too.
