"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { MiniGameTexts } from "@/worlds/types";
import { fillText } from "../fillText";
import { describeSeal } from "./describeSeal";
import { SealRound } from "./SealRound";
import { Seal } from "./Seal";
import { FALSE_SEALS, SEALS_PER_ROUND, TRUE_SEAL } from "./seals";

type CheckSealsProps = {
  texts: MiniGameTexts["cargo"];
  // Called with the number of false seals spotted, also when the player leaves early.
  onDone: (found: number) => void;
};

const randomPlace = () => Math.floor(Math.random() * SEALS_PER_ROUND);

// The true seal first, then three rounds with one false seal in each.
export function CheckSeals({ texts, onDone }: CheckSealsProps) {
  // -1 is the introduction.
  const [round, setRound] = useState(-1);
  const [falsePlace, setFalsePlace] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [found, setFound] = useState(0);
  const isLastRound = round === FALSE_SEALS.length - 1;

  // The button that started the round is gone, so the focus moves to the round's question.
  const questionRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (round >= 0) questionRef.current?.focus();
  }, [round]);

  const nextRound = () => {
    setRound(round + 1);
    setFalsePlace(randomPlace());
    setAnswer(null);
  };

  const pick = (place: number) => {
    if (answer !== null) return;
    setAnswer(place);
    if (place === falsePlace) setFound(found + 1);
  };

  return (
    <>
      {round < 0 ? (
        <>
          <figure className="grid justify-items-center gap-2">
            <Seal {...TRUE_SEAL} />
            <figcaption className="text-sm text-star-soft">
              {texts.trueSeal}
              <span className="sr-only">. {describeSeal(texts, TRUE_SEAL)}</span>
            </figcaption>
          </figure>
        </>
      ) : (
        <>
          <p ref={questionRef} tabIndex={-1} className="rounded-sm">
            {fillText(texts.round, { number: round + 1 })}
          </p>
          <SealRound
            falseSeal={FALSE_SEALS[round]}
            falsePlace={falsePlace}
            answer={answer}
            texts={texts}
            onPick={pick}
          />
          <p role="status">
            {answer !== null && (answer === falsePlace ? texts.found : texts.missed)}
          </p>
        </>
      )}
      <div className="flex flex-wrap gap-3">
        {round < 0 && (
          <Button autoFocus onClick={nextRound}>
            {texts.showSeals}
          </Button>
        )}
        {answer !== null && (
          <Button autoFocus onClick={() => (isLastRound ? onDone(found) : nextRound())}>
            {isLastRound ? texts.continue : texts.nextRound}
          </Button>
        )}
        {answer === null && (
          <Button variant="ghost" onClick={() => onDone(found)}>
            {texts.leaveSeals}
          </Button>
        )}
      </div>
    </>
  );
}
