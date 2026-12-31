import { joinClasses } from "@/components/ui/classNames";
import { fillText } from "../fillText";
import { LEVERS } from "./puzzles";

type LeverBoxProps = {
  lamps: readonly boolean[];
  // Text with {number}.
  leverLabel: string;
  // Text with {on} and {total}.
  litText: string;
  onPull: (lever: number) => void;
};

// Only a mark to tell the levers apart; screen readers get the number.
const MARKS = ["◆", "●", "▲", "■", "✚"];

// The small box: five lamps and five levers.
export function LeverBox({ lamps, leverLabel, litText, onPull }: LeverBoxProps) {
  // The lamps are only drawn, so screen readers get the numbers of the lit ones.
  const litNumbers = lamps.flatMap((isLit, index) => (isLit ? [index + 1] : []));

  return (
    <div className="grid justify-items-center gap-4">
      <div aria-hidden className="flex gap-3">
        {lamps.map((isLit, index) => (
          <span
            key={index}
            className={joinClasses(
              "size-7 rounded-pill border transition",
              isLit ? "border-accent bg-accent shadow-glow" : "border-line-strong bg-night",
            )}
          />
        ))}
      </div>
      <p role="status" className="text-sm text-star-soft">
        {fillText(litText, { on: litNumbers.length, total: lamps.length })}
        {litNumbers.length > 0 && <span className="sr-only"> ({litNumbers.join(", ")})</span>}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {LEVERS.map((_, lever) => (
          <button
            key={lever}
            type="button"
            aria-label={fillText(leverLabel, { number: lever + 1 })}
            onClick={() => onPull(lever)}
            className="size-12 rounded-md border border-line-strong bg-raised transition hover:border-accent"
          >
            <span aria-hidden>{MARKS[lever]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
