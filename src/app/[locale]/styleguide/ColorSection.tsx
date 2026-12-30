import { StyleguideSection } from "./StyleguideSection";

// Every colour token from src/styles/tokens.css with what it is for.
const COLOURS = [
  { token: "night", use: "Page background" },
  { token: "surface", use: "Cards, sheets" },
  { token: "raised", use: "Hover, raised cards" },
  { token: "line", use: "Decorative hairline" },
  { token: "line-strong", use: "Edge of a control" },
  { token: "star", use: "Headings, strong text" },
  { token: "star-soft", use: "Body text" },
  { token: "star-muted", use: "Captions, hints" },
  { token: "accent", use: "Main action, highlights" },
  { token: "accent-strong", use: "Accent on hover" },
  { token: "on-accent", use: "Text on accent" },
  { token: "polar", use: "Focus ring, cool glow" },
  { token: "success", use: "Right, done" },
  { token: "danger", use: "Wrong, warning" },
  { token: "overlay", use: "Behind a modal" },
];

export function ColorSection() {
  return (
    <StyleguideSection
      title="Colours"
      note="src/styles/tokens.css. The accent tokens change with the world (src/styles/worlds.css)."
    >
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {COLOURS.map(({ token, use }) => (
          <li key={token} className="grid gap-2">
            <div
              className="h-16 rounded-md border border-line"
              // The token name is data here, so it cannot be a utility class.
              style={{ backgroundColor: `var(--color-${token})` }}
            />
            <div>
              <p className="text-sm font-medium text-star">{token}</p>
              <p className="text-xs text-star-muted">{use}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="grid gap-3 sm:grid-cols-3">
        <p className="rounded-md bg-night p-4 text-star">star on night</p>
        <p className="rounded-md bg-surface p-4 text-star-soft">star-soft on surface</p>
        <p className="rounded-md bg-raised p-4 text-star-muted">star-muted on raised</p>
        <p className="rounded-md bg-surface p-4 text-accent">accent on surface</p>
        <p className="rounded-md bg-accent p-4 text-on-accent">on-accent on accent</p>
        <p className="rounded-md bg-surface p-4 text-danger">danger on surface</p>
      </div>
    </StyleguideSection>
  );
}
