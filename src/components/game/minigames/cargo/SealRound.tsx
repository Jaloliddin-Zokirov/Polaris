import { joinClasses } from "@/components/ui/classNames";
import type { MiniGameTexts } from "@/worlds/types";
import { fillText } from "../fillText";
import { describeSeal } from "./describeSeal";
import { Seal } from "./Seal";
import { SEALS_PER_ROUND, TRUE_SEAL, type SealShape } from "./seals";

type SealRoundProps = {
  falseSeal: SealShape;
  falsePlace: number;
  // The seal the player picked, or null while the question is open.
  answer: number | null;
  texts: MiniGameTexts["cargo"];
  onPick: (place: number) => void;
};

// Signs next to the colours, for players who cannot tell green from red.
const FALSE_SEAL_MARK = "✓";
const WRONG_PICK_MARK = "✕";

// Twelve seals, one of them false. After the pick the false one is marked.
export function SealRound({ falseSeal, falsePlace, answer, texts, onPick }: SealRoundProps) {
  const shapeAt = (place: number) => (place === falsePlace ? falseSeal : TRUE_SEAL);
  const nameOf = (place: number) =>
    `${fillText(texts.seal, { number: place + 1 })}. ${describeSeal(texts, shapeAt(place))}`;

  const look = (place: number) => {
    if (answer === null) return "border-line-strong bg-raised hover:border-accent";
    if (place === falsePlace) return "border-success bg-success/10";
    return place === answer ? "border-danger bg-danger/10" : "border-line";
  };

  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {Array.from({ length: SEALS_PER_ROUND }, (_, place) => (
        <button
          key={place}
          type="button"
          aria-disabled={answer !== null}
          aria-pressed={answer === place}
          aria-label={nameOf(place)}
          onClick={() => onPick(place)}
          className={joinClasses(
            "relative grid justify-items-center rounded-md border py-2 transition",
            look(place),
          )}
        >
          <Seal {...shapeAt(place)} />
          {answer !== null && (place === falsePlace || place === answer) && (
            <span aria-hidden className="absolute top-1 right-2 text-sm font-medium">
              {place === falsePlace ? FALSE_SEAL_MARK : WRONG_PICK_MARK}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
