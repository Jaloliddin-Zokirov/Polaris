"use client";

import { useState } from "react";
import { SceneCard } from "@/components/game/SceneCard";
import { Button } from "@/components/ui/Button";
import type { MiniGameProps } from "../types";
import { LeverBox } from "./LeverBox";
import { LightGrid } from "./LightGrid";
import { allLit, flip, GRID_SIDE, gridTargets, LEVERS } from "./puzzles";
import { scoreRepair } from "./scoreRepair";

type Phase = "levers" | "opened" | "grid" | "solved";

const dark = (size: number) => Array<boolean>(size).fill(false);

// Open a box by lighting all its lamps, then, if you like, a harder one.
export function Repair({ texts, takeFocus, onComplete }: MiniGameProps<"repair">) {
  const [phase, setPhase] = useState<Phase>("levers");
  const [levers, setLevers] = useState(() => dark(LEVERS.length));
  const [grid, setGrid] = useState(() => dark(GRID_SIDE * GRID_SIDE));
  const [presses, setPresses] = useState(0);
  const [secondPresses, setSecondPresses] = useState(0);

  const finish = () =>
    onComplete(
      scoreRepair({
        presses,
        openedFirst: phase !== "levers",
        tookSecond: phase === "grid" || phase === "solved",
        secondPresses,
        openedSecond: phase === "solved",
      }),
    );

  const pull = (lever: number) => {
    const next = flip(levers, LEVERS[lever]);
    setLevers(next);
    setPresses(presses + 1);
    if (allLit(next)) setPhase("opened");
  };

  const press = (cell: number) => {
    const next = flip(grid, gridTargets(cell));
    setGrid(next);
    setSecondPresses(secondPresses + 1);
    if (allLit(next)) setPhase("solved");
  };

  const story: Record<Phase, string> = {
    levers: texts.intro,
    opened: texts.opened,
    grid: texts.gridIntro,
    solved: texts.solved,
  };

  return (
    // A new key per phase moves the focus to the title, because the pressed button is gone.
    <SceneCard
      key={phase}
      title={texts.title}
      text={story[phase]}
      takeFocus={takeFocus || phase !== "levers"}
    >
      {phase === "levers" && (
        <LeverBox lamps={levers} leverLabel={texts.lever} litText={texts.lit} onPull={pull} />
      )}
      {phase === "grid" && <LightGrid lamps={grid} cellLabel={texts.cell} onPress={press} />}
      <div className="flex flex-wrap gap-3">
        {phase === "levers" && (
          <Button variant="ghost" onClick={finish}>
            {texts.leave}
          </Button>
        )}
        {phase === "opened" && (
          <>
            <Button onClick={() => setPhase("grid")}>{texts.tryMore}</Button>
            <Button variant="secondary" onClick={finish}>
              {texts.enough}
            </Button>
          </>
        )}
        {phase === "grid" && (
          <Button variant="ghost" onClick={finish}>
            {texts.enough}
          </Button>
        )}
        {phase === "solved" && <Button onClick={finish}>{texts.continue}</Button>}
      </div>
    </SceneCard>
  );
}
