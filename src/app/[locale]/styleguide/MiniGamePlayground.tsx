"use client";

import { useState } from "react";
import type { EmblemDesign } from "@/components/game/minigames/emblem/flagDesign";
import { EmblemFlag } from "@/components/game/minigames/emblem/EmblemFlag";
import { MiniGameSlot } from "@/components/game/MiniGameSlot";
import { Button } from "@/components/ui/Button";
import type { MiniGameResult } from "@/engine/types";
import type { MiniGameId, WorldStory } from "@/worlds/types";

type MiniGamePlaygroundProps = {
  game: MiniGameId;
  texts: WorldStory["miniGames"];
};

// One mini-game on its own: shows the score it reports and lets it be played again.
export function MiniGamePlayground({ game, texts }: MiniGamePlaygroundProps) {
  const [outcome, setOutcome] = useState<{
    result: MiniGameResult;
    emblem?: EmblemDesign;
  } | null>(null);

  if (!outcome) {
    return (
      <MiniGameSlot
        game={game}
        texts={texts}
        takeFocus={false}
        onComplete={(result, emblem) => setOutcome({ result, emblem })}
      />
    );
  }

  const { result, emblem } = outcome;

  return (
    <div className="grid justify-items-start gap-3">
      <p role="status">Score: {result} of 4</p>
      {emblem && (
        <>
          <EmblemFlag design={emblem} label="Finished emblem" className="w-32" />
          <p className="wrap-anywhere">
            {emblem.name || texts?.emblem?.defaultName} {emblem.motto && `· ${emblem.motto}`}
          </p>
        </>
      )}
      <Button variant="secondary" onClick={() => setOutcome(null)}>
        Play again
      </Button>
    </div>
  );
}
