"use client";

import { useState } from "react";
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
  const [result, setResult] = useState<MiniGameResult | null>(null);

  if (result === null) {
    return <MiniGameSlot game={game} texts={texts} takeFocus={false} onComplete={setResult} />;
  }

  return (
    <div className="grid justify-items-start gap-3">
      <p role="status">Score: {result} of 4</p>
      <Button variant="secondary" onClick={() => setResult(null)}>
        Play again
      </Button>
    </div>
  );
}
