"use client";

import { useState } from "react";
import { SceneCard } from "@/components/game/SceneCard";
import type { MiniGameProps } from "../types";
import { BalanceLoads } from "./BalanceLoads";
import { CheckSeals } from "./CheckSeals";
import { scoreCargo } from "./scoreCargo";

// Balance three loads, then find the false seals.
export function Cargo({ texts, takeFocus, onComplete }: MiniGameProps<"cargo">) {
  // Null until the player sets off.
  const [departedWith, setDepartedWith] = useState<number | null>(null);

  return (
    <SceneCard
      title={texts.title}
      text={departedWith === null ? texts.intro : texts.sealIntro}
      takeFocus={takeFocus}
    >
      {departedWith === null ? (
        <BalanceLoads
          texts={texts}
          onDepart={setDepartedWith}
          // Leaving keeps what the balance earned; the seals were not looked at.
          onLeave={(difference) => onComplete(scoreCargo({ difference, sealsFound: 0 }))}
        />
      ) : (
        <CheckSeals
          texts={texts}
          onDone={(sealsFound) => onComplete(scoreCargo({ difference: departedWith, sealsFound }))}
        />
      )}
    </SceneCard>
  );
}
