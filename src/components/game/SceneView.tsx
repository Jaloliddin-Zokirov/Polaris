"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import type { Scene, WorldStory } from "@/worlds/types";
import { ChoiceTriad } from "./ChoiceTriad";
import { MiniGameSlot } from "./MiniGameSlot";
import { PlaceCard } from "./PlaceCard";
import { SceneCard } from "./SceneCard";
import type { GameAction } from "./state/gameReducer";
import { orderOptions } from "./state/optionOrder";

type SceneViewProps = {
  scene: Scene;
  story: WorldStory;
  shuffle: number;
  takeFocus: boolean;
  send: (action: GameAction) => void;
  onFinish: () => void;
};

// Picks the screen for the current scene and connects its buttons to the game.
export function SceneView({ scene, story, shuffle, takeFocus, send, onFinish }: SceneViewProps) {
  const t = useTranslations("Game");

  if (scene.type === "minigame") {
    return (
      <MiniGameSlot
        game={scene.game}
        texts={story.miniGames}
        takeFocus={takeFocus}
        onComplete={(result, emblem) =>
          send({ type: "completeMiniGame", sceneId: scene.id, result, emblem })
        }
      />
    );
  }

  const { title, text, options } = story.scenes[scene.id];
  const next = () => send({ type: "continue", sceneId: scene.id });

  switch (scene.type) {
    case "intro":
      return (
        <SceneCard title={title} text={text} takeFocus={takeFocus}>
          <Button size="lg" onClick={next}>
            {t("begin")}
          </Button>
        </SceneCard>
      );
    case "place":
      return (
        <PlaceCard title={title} text={text} takeFocus={takeFocus}>
          <Button onClick={next}>{t("continue")}</Button>
        </PlaceCard>
      );
    case "triad":
      return (
        <SceneCard title={title} text={text} takeFocus={takeFocus}>
          <ChoiceTriad
            options={orderOptions(scene.options, shuffle, scene.triad).map(({ id }) => ({
              id,
              text: options?.[id] ?? "",
            }))}
            onConfirm={(pick) => send({ type: "pick", sceneId: scene.id, pick })}
          />
        </SceneCard>
      );
    case "finale":
      return (
        <SceneCard title={title} text={text} takeFocus={takeFocus}>
          <Button size="lg" onClick={onFinish}>
            {t("seeResult")}
          </Button>
        </SceneCard>
      );
  }
}
