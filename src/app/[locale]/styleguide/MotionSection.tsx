import { ExampleLabel, StyleguideSection } from "./StyleguideSection";

const DURATIONS = [
  { name: "duration-instant", className: "duration-instant", use: "100 ms · press feedback" },
  { name: "duration-fast", className: "duration-fast", use: "160 ms · hover, focus, colour" },
  { name: "duration-base", className: "duration-base", use: "240 ms · tooltip, chip, dot" },
  { name: "duration-slow", className: "duration-slow", use: "420 ms · modal, sheet, scene" },
];

const EASINGS = [
  { name: "ease-out", className: "ease-out", use: "entering (the default)" },
  { name: "ease-in", className: "ease-in", use: "leaving" },
  { name: "ease-in-out", className: "ease-in-out", use: "moving from place to place" },
];

type Example = { name: string; className: string; use: string };

// Hover or focus a row and the star runs along its track with that duration or easing.
function MotionRow({ name, className, use, base }: Example & { base: string }) {
  return (
    <li
      tabIndex={0}
      className="group grid gap-2 rounded-md border border-line bg-surface p-3 sm:grid-cols-2 sm:items-center"
    >
      <div>
        <p className="text-sm font-medium text-star">{name}</p>
        <p className="text-xs text-star-muted">{use}</p>
      </div>
      <div className="rounded-pill bg-raised p-1">
        {/* The runner is one star narrower than the track, so the star stops at the far end. */}
        <div
          className={`mr-3 transition-transform group-hover:translate-x-full group-focus:translate-x-full ${base} ${className}`}
        >
          <span className="block size-3 rounded-pill bg-accent shadow-glow" />
        </div>
      </div>
    </li>
  );
}

export function MotionSection() {
  return (
    <StyleguideSection
      title="Motion"
      note="Rules are in src/components/ui/README.md. Hover or focus a row to play it."
    >
      <div className="grid gap-2">
        <ExampleLabel>Durations</ExampleLabel>
        <ul className="grid gap-2">
          {DURATIONS.map((example) => (
            <MotionRow key={example.name} base="ease-out" {...example} />
          ))}
        </ul>
      </div>

      <div className="grid gap-2">
        <ExampleLabel>Easings (shown at duration-slow)</ExampleLabel>
        <ul className="grid gap-2">
          {EASINGS.map((example) => (
            <MotionRow key={example.name} base="duration-slow" {...example} />
          ))}
        </ul>
      </div>

      <div className="grid gap-2">
        <ExampleLabel>Ambient · animate-twinkle (5 s)</ExampleLabel>
        <p className="flex items-center gap-3 text-sm">
          <span className="size-2 animate-twinkle rounded-pill bg-star" />
          The only animation that runs by itself: a few stars of the sky.
        </p>
      </div>
    </StyleguideSection>
  );
}
