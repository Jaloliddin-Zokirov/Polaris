"use client";

import { encode } from "@/engine/codec";
import { useRouter } from "@/i18n/navigation";
import type { World, WorldStory } from "@/worlds/types";
import { Hud } from "./Hud";
import { SceneView } from "./SceneView";
import { randomShuffle } from "./state/gameState";
import { toAnswers } from "./state/toAnswers";
import { useGame } from "./state/useGame";

type GameRunnerProps = {
  world: World;
  story: WorldStory;
};

// A new scene fades in and rises a little (motion rules: components/ui/README.md).
const ENTER = "transition duration-slow starting:translate-y-6 starting:opacity-0";

// Walks the player through the scenes of one world and ends on the result page.
export function GameRunner({ world, story }: GameRunnerProps) {
  const { game, send, hasMoved } = useGame(world);
  const router = useRouter();

  // The saved play is not read yet. This lasts a moment, so nothing is shown.
  if (!game) return null;

  const scene = world.scenes[game.sceneIndex];

  return (
    <>
      {scene.type !== "intro" && (
        <Hud
          world={world}
          story={story}
          game={game}
          onRestart={() => send({ type: "restart", shuffle: randomShuffle() })}
        />
      )}
      <div key={scene.id} className={ENTER}>
        <SceneView
          scene={scene}
          story={story}
          shuffle={game.shuffle}
          takeFocus={hasMoved}
          send={send}
          onFinish={() => router.push(`/r/${encode(toAnswers(world, game), world.number)}`)}
        />
      </div>
    </>
  );
}
