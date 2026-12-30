import { joinClasses } from "@/components/ui/classNames";
import { fillText } from "../fillText";

type LightGridProps = {
  lamps: readonly boolean[];
  // Text with {number}.
  cellLabel: string;
  onPress: (cell: number) => void;
};

// The big box: nine buttons that are lamps themselves.
export function LightGrid({ lamps, cellLabel, onPress }: LightGridProps) {
  return (
    <div className="grid grid-cols-3 gap-3 justify-self-center">
      {lamps.map((isLit, cell) => (
        <button
          key={cell}
          type="button"
          aria-pressed={isLit}
          aria-label={fillText(cellLabel, { number: cell + 1 })}
          onClick={() => onPress(cell)}
          className={joinClasses(
            "size-16 rounded-md border transition hover:border-accent",
            isLit ? "border-accent bg-accent shadow-glow" : "border-line-strong bg-night",
          )}
        />
      ))}
    </div>
  );
}
