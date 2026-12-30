import { getLocale } from "next-intl/server";
import { loadStory } from "@/worlds/loadStory";
import { MiniGamePlayground } from "./MiniGamePlayground";
import { Example } from "./StyleguideSection";

const GAMES = ["repair", "ledger", "cargo", "emblem", "conversation", "bargain"] as const;

// The mini-games with the words of the placeholder world.
export async function MiniGameExamples() {
  const { miniGames } = await loadStory("placeholder", await getLocale());

  return GAMES.map((game) => (
    <Example key={game} label={`Mini-game · ${game}`}>
      <div className="max-w-reading">
        <MiniGamePlayground game={game} texts={miniGames} />
      </div>
    </Example>
  ));
}
