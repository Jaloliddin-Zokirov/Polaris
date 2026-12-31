"use client";

import { useState } from "react";
import { SceneCard } from "@/components/game/SceneCard";
import { Button } from "@/components/ui/Button";
import { fillText } from "../fillText";
import type { MiniGameProps } from "../types";
import { BUYER_OFFER, OPENINGS, type Opening } from "./prices";
import { scoreBargain } from "./scoreBargain";

type Phase = "start" | "price" | "counter" | "raised" | "final" | "sold";

// The buyer answers, raises once and then says a last word.
const MAX_PUSHES = 2;

// Sell something: who speaks first, how much to ask, and how long to hold out.
export function Bargain({ texts, takeFocus, onComplete }: MiniGameProps<"bargain">) {
  const [phase, setPhase] = useState<Phase>("start");
  const [tookLead, setTookLead] = useState(false);
  const [opening, setOpening] = useState<Opening | null>(null);
  const [pushes, setPushes] = useState(0);

  const offer = opening ? [opening.counter, opening.raised, opening.final][pushes] : BUYER_OFFER;
  const finish = () => onComplete(scoreBargain({ tookLead, opening: opening?.id ?? null, pushes }));

  const start = (lead: boolean) => {
    setTookLead(lead);
    setPhase("price");
  };

  const ask = (choice: Opening) => {
    setOpening(choice);
    setPhase("counter");
  };

  const push = () => {
    setPushes(pushes + 1);
    setPhase(pushes + 1 < MAX_PUSHES ? "raised" : "final");
  };

  const story: Record<Phase, string> = {
    start: texts.intro,
    price: tookLead ? texts.yourTurn : texts.theirOffer,
    counter: texts.counter,
    raised: texts.raised,
    final: texts.final,
    sold: texts.sold,
  };

  return (
    // A new key per phase moves the focus to the title, because the pressed button is gone.
    <SceneCard
      key={phase}
      title={texts.title}
      text={fillText(story[phase], { price: offer })}
      takeFocus={takeFocus || phase !== "start"}
    >
      <div className="flex flex-wrap gap-3">
        {phase === "start" && (
          <>
            <Button variant="secondary" onClick={() => start(false)}>
              {texts.listenFirst}
            </Button>
            <Button variant="secondary" onClick={() => start(true)}>
              {texts.speakFirst}
            </Button>
          </>
        )}
        {phase === "price" &&
          OPENINGS.map((choice) => (
            <Button key={choice.id} variant="secondary" onClick={() => ask(choice)}>
              {fillText(texts.ask, { price: choice.ask })}
            </Button>
          ))}
        {(phase === "counter" || phase === "raised" || phase === "final") && (
          <Button variant="secondary" onClick={() => setPhase("sold")}>
            {fillText(texts.accept, { price: offer })}
          </Button>
        )}
        {(phase === "counter" || phase === "raised") && (
          <Button variant="secondary" onClick={push}>
            {phase === "counter" ? texts.push : texts.pushAgain}
          </Button>
        )}
        {(phase === "start" || phase === "price") && (
          <Button variant="ghost" onClick={finish}>
            {texts.leave}
          </Button>
        )}
        {phase === "sold" && <Button onClick={finish}>{texts.continue}</Button>}
      </div>
    </SceneCard>
  );
}
