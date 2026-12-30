"use client";

import { useState } from "react";
import { SceneCard } from "@/components/game/SceneCard";
import { Button } from "@/components/ui/Button";
import { fillText } from "../fillText";
import type { MiniGameProps } from "../types";
import { BUYER_OFFER, OPENINGS, type Opening } from "./prices";
import { scoreBargain } from "./scoreBargain";

type Phase = "start" | "price" | "counter" | "raised" | "sold";

// Sell something: who speaks first, how much to ask, and whether to hold out.
export function Bargain({ texts, takeFocus, onComplete }: MiniGameProps<"bargain">) {
  const [phase, setPhase] = useState<Phase>("start");
  const [tookLead, setTookLead] = useState(false);
  const [opening, setOpening] = useState<Opening | null>(null);
  const [pushed, setPushed] = useState(false);

  const offer = opening ? (pushed ? opening.raised : opening.counter) : BUYER_OFFER;
  const finish = () => onComplete(scoreBargain({ tookLead, opening: opening?.id ?? null, pushed }));

  const start = (lead: boolean) => {
    setTookLead(lead);
    setPhase("price");
  };

  const ask = (choice: Opening) => {
    setOpening(choice);
    setPhase("counter");
  };

  const push = () => {
    setPushed(true);
    setPhase("raised");
  };

  const story: Record<Phase, string> = {
    start: texts.intro,
    price: tookLead ? texts.yourTurn : texts.theirOffer,
    counter: texts.counter,
    raised: texts.raised,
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
        {(phase === "counter" || phase === "raised") && (
          <Button variant="secondary" onClick={() => setPhase("sold")}>
            {fillText(texts.accept, { price: offer })}
          </Button>
        )}
        {phase === "counter" && (
          <Button variant="secondary" onClick={push}>
            {texts.push}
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
