import { joinClasses } from "@/components/ui/classNames";
import type { LedgerRow } from "./rows";

type RowPuzzleProps = {
  row: LedgerRow;
  // What the player picked, or null while the question is open.
  answer: number | null;
  onAnswer: (value: number) => void;
};

const BASE = "min-h-14 rounded-md border text-lg font-medium transition";

// One number pattern with four answers. After the pick the right one is marked.
export function RowPuzzle({ row, answer, onAnswer }: RowPuzzleProps) {
  const isAnswered = answer !== null;

  const look = (value: number) => {
    if (!isAnswered) return "border-line-strong bg-raised hover:border-accent";
    if (value === row.next) return "border-success bg-success/10 text-success";
    if (value === answer) return "border-danger bg-danger/10 text-danger";
    return "border-line-strong bg-raised opacity-40";
  };

  return (
    <div className="grid gap-4">
      <p className="flex flex-wrap justify-center gap-2 font-medium">
        {[...row.shown, "?"].map((value, index) => (
          <span
            key={index}
            className="min-w-10 rounded-md border border-line px-2 py-1 text-center"
          >
            {value}
          </span>
        ))}
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {row.options.map((value) => (
          <button
            key={value}
            type="button"
            aria-disabled={isAnswered}
            aria-pressed={value === answer}
            onClick={() => !isAnswered && onAnswer(value)}
            className={joinClasses(BASE, look(value))}
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}
