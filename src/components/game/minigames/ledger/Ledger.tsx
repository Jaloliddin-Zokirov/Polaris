"use client";

import { useState } from "react";
import { SceneCard } from "@/components/game/SceneCard";
import { Button } from "@/components/ui/Button";
import type { MiniGameTexts } from "@/worlds/types";
import { fillText } from "../fillText";
import type { MiniGameProps } from "../types";
import { RowPuzzle } from "./RowPuzzle";
import { EXTRA_ROW, MAIN_ROWS } from "./rows";
import { scoreLedger } from "./scoreLedger";

// The step after the main rows asks whether to try one more; the step after that is that row.
const OFFER = MAIN_ROWS.length;
const EXTRA = OFFER + 1;

function storyText(texts: MiniGameTexts["ledger"], step: number): string {
  if (step === 0) return texts.intro;
  if (step === OFFER) return texts.offer;
  return step === EXTRA ? texts.lastRow : texts.nextRow;
}

// Continue number patterns; a harder last one is optional.
export function Ledger({ texts, takeFocus, onComplete }: MiniGameProps<"ledger">) {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);

  // No row at the OFFER step.
  const row = step === EXTRA ? EXTRA_ROW : MAIN_ROWS[step];

  const finish = () =>
    onComplete(
      scoreLedger({
        correct,
        tookExtra: step === EXTRA,
        solvedExtra: step === EXTRA && answer === EXTRA_ROW.next,
      }),
    );

  const pick = (value: number) => {
    setAnswer(value);
    if (step < OFFER && value === row.next) setCorrect(correct + 1);
  };

  const goTo = (nextStep: number) => {
    setStep(nextStep);
    setAnswer(null);
  };

  return (
    // A new key per step moves the focus to the title, because the pressed button is gone.
    <SceneCard
      key={step}
      title={texts.title}
      text={storyText(texts, step)}
      takeFocus={takeFocus || step > 0}
    >
      {row && (
        <>
          <RowPuzzle row={row} answer={answer} onAnswer={pick} />
          <p role="status">
            {answer === null && texts.choose}
            {answer === row.next && texts.correct}
            {answer !== null && answer !== row.next && fillText(texts.wrong, { answer: row.next })}
          </p>
        </>
      )}
      <div className="flex flex-wrap gap-3">
        {step === OFFER && (
          <>
            <Button onClick={() => goTo(EXTRA)}>{texts.more}</Button>
            <Button variant="secondary" onClick={finish}>
              {texts.decline}
            </Button>
          </>
        )}
        {row && answer !== null && (
          <Button autoFocus onClick={() => (step === EXTRA ? finish() : goTo(step + 1))}>
            {step < OFFER - 1 ? texts.next : texts.continue}
          </Button>
        )}
        {step !== OFFER && answer === null && (
          <Button variant="ghost" onClick={finish}>
            {texts.leave}
          </Button>
        )}
      </div>
    </SceneCard>
  );
}
