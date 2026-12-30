import type { MiniGameId } from "@/worlds/types";
import { NotReadyGame } from "./minigames/NotReadyGame";
import { MINI_GAMES } from "./minigames/registry";
import type { MiniGameProps } from "./minigames/types";

// Shows a mini-game by its id. The shell only waits for its result.
export function MiniGameSlot({ game, onComplete }: MiniGameProps & { game: MiniGameId }) {
  const MiniGame = MINI_GAMES[game] ?? NotReadyGame;
  return <MiniGame onComplete={onComplete} />;
}
