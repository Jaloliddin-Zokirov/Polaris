import type { ComponentType } from "react";
import type { MiniGameId, MiniGameTexts, WorldStory } from "@/worlds/types";
import { NotReadyGame } from "./minigames/NotReadyGame";
import { MINI_GAMES } from "./minigames/registry";
import type { MiniGameProps } from "./minigames/types";

type MiniGameSlotProps = Omit<MiniGameProps, "texts"> & {
  game: MiniGameId;
  texts: WorldStory["miniGames"];
};

// Shows a mini-game by its id, with the world's words for it. The shell only waits for its result.
export function MiniGameSlot({ game, texts, ...props }: MiniGameSlotProps) {
  const ownTexts = texts?.[game as keyof MiniGameTexts];
  // The registry pairs every id with its own texts; TypeScript cannot follow that for a variable id.
  const MiniGame = MINI_GAMES[game] as ComponentType<MiniGameProps> | undefined;

  if (!MiniGame || !ownTexts) return <NotReadyGame onComplete={props.onComplete} />;
  return <MiniGame {...props} texts={ownTexts as never} />;
}
