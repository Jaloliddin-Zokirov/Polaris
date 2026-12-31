"use client";

import { useTranslations } from "next-intl";
import { ProgressDots } from "@/components/ui/ProgressDots";
import type { Scene, World, WorldStory } from "@/worlds/types";
import { EmblemFlag } from "./minigames/emblem/EmblemFlag";
import { RestartButton } from "./RestartButton";
import type { GameState } from "./state/gameState";
import { resourceValues } from "./state/resources";

type HudProps = {
  world: World;
  story: WorldStory;
  game: GameState;
  onRestart: () => void;
};

// Only scenes where the player does something count as steps.
const isStep = (scene: Scene) => scene.type === "triad" || scene.type === "minigame";

// The bar above a scene: the player's flag, progress, the three counters and "start over".
export function Hud({ world, story, game, onRestart }: HudProps) {
  const t = useTranslations("Game");
  const values = resourceValues(world, game.picks);
  const total = world.scenes.filter(isStep).length;
  // Past the last step the number is total + 1, which shows every dot as done.
  const current = world.scenes.slice(0, game.sceneIndex).filter(isStep).length + 1;

  return (
    <div className="grid gap-3">
      {game.emblem && (
        <div className="flex items-center gap-3">
          <EmblemFlag design={game.emblem} className="w-12 shrink-0" />
          <p className="grid min-w-0 wrap-anywhere">
            <span className="font-medium text-star">
              {game.emblem.name || story.miniGames?.emblem?.defaultName}
            </span>
            {game.emblem.motto && (
              <span className="text-sm text-star-muted">{game.emblem.motto}</span>
            )}
          </p>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-3">
        <ProgressDots
          total={total}
          current={current}
          label={t("step", { current: Math.min(current, total), total })}
        />
        <RestartButton onRestart={onRestart} />
      </div>
      <dl aria-label={t("resources")} className="grid grid-cols-3 gap-2">
        {world.resources.map(({ id }) => (
          <div key={id} className="rounded-md border border-line bg-surface px-3 py-2">
            <dt className="text-xs text-star-muted">{story.resources[id]}</dt>
            <dd className="text-lg font-semibold text-star tabular-nums">{values[id]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
