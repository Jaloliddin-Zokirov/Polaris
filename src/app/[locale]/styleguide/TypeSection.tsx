import type { Samples } from "./samples";
import { ExampleLabel, StyleguideSection } from "./StyleguideSection";

// Full class names are written out because Tailwind only finds classes that appear as whole words.
const DISPLAY_SIZES = [
  { name: "text-4xl", className: "text-3xl sm:text-4xl", note: "page title (3xl on phones)" },
  { name: "text-3xl", className: "text-2xl sm:text-3xl", note: "screen title (2xl on phones)" },
  { name: "text-2xl", className: "text-2xl", note: "section title" },
  { name: "text-xl", className: "text-xl", note: "card and modal title" },
];

const BODY_SIZES = [
  { name: "text-lg", className: "text-lg", note: "lead paragraph, story text" },
  { name: "text-base", className: "text-base", note: "default" },
  { name: "text-sm", className: "text-sm", note: "chips, captions" },
  { name: "text-xs", className: "text-xs", note: "labels only" },
];

export function TypeSection({ samples }: { samples: Samples }) {
  return (
    <StyleguideSection
      title="Type"
      note="Display: Cormorant. Body: Onest. Both cover Latin and Cyrillic (src/app/fonts.ts)."
    >
      <div className="grid gap-6">
        {DISPLAY_SIZES.map(({ name, className, note }) => (
          <div key={name} className="grid gap-1">
            <ExampleLabel>
              {name} · {note}
            </ExampleLabel>
            <p className={`font-display font-semibold text-star ${className}`}>{samples.heading}</p>
          </div>
        ))}
      </div>

      <div className="grid max-w-reading gap-6">
        {BODY_SIZES.map(({ name, className, note }) => (
          <div key={name} className="grid gap-1">
            <ExampleLabel>
              {name} · {note}
            </ExampleLabel>
            <p className={className}>{samples.body}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-2">
        <ExampleLabel>Letters to check · weights 400, 500, 600</ExampleLabel>
        <p className="font-display text-2xl font-semibold text-star">{samples.letters}</p>
        <p className="font-regular">{samples.letters}</p>
        <p className="font-medium">{samples.letters}</p>
        <p className="font-semibold">{samples.letters}</p>
        <p className="text-xs font-medium tracking-label uppercase">{samples.letters}</p>
      </div>
    </StyleguideSection>
  );
}
