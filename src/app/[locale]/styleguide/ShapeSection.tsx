import { ExampleLabel, StyleguideSection } from "./StyleguideSection";

const RADII = [
  { name: "rounded-sm", className: "rounded-sm" },
  { name: "rounded-md", className: "rounded-md" },
  { name: "rounded-lg", className: "rounded-lg" },
  { name: "rounded-pill", className: "rounded-pill" },
];

const SHADOWS = [
  { name: "shadow-raised", className: "shadow-raised" },
  { name: "shadow-glow", className: "shadow-glow" },
];

// The steps of the spacing scale that the components use. One step is 4 px.
const SPACES = [
  { name: "1", className: "w-1" },
  { name: "2", className: "w-2" },
  { name: "3", className: "w-3" },
  { name: "4", className: "w-4" },
  { name: "6", className: "w-6" },
  { name: "8", className: "w-8" },
  { name: "12", className: "w-12" },
  { name: "16", className: "w-16" },
  { name: "24", className: "w-24" },
];

const BOX = "grid h-20 place-content-center border border-line-strong bg-raised text-xs text-star";

export function ShapeSection() {
  return (
    <StyleguideSection
      title="Shape and space"
      note="Corner radii, shadows and the spacing scale (p-4 = 4 steps = 16 px)."
    >
      <div className="grid gap-2">
        <ExampleLabel>Radii</ExampleLabel>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {RADII.map(({ name, className }) => (
            <div key={name} className={`${BOX} ${className}`}>
              {name}
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-2">
        <ExampleLabel>Shadows</ExampleLabel>
        <div className="grid grid-cols-2 gap-6 sm:max-w-reading">
          {SHADOWS.map(({ name, className }) => (
            <div key={name} className={`${BOX} rounded-md ${className}`}>
              {name}
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-2">
        <ExampleLabel>Spacing</ExampleLabel>
        <ul className="grid gap-2">
          {SPACES.map(({ name, className }) => (
            <li key={name} className="flex items-center gap-3 text-xs">
              <span className="w-6 text-right">{name}</span>
              <span className={`h-3 rounded-sm bg-accent ${className}`} />
            </li>
          ))}
        </ul>
      </div>
    </StyleguideSection>
  );
}
