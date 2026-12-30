import type { WorldStory } from "./types";

// Reads the texts of one world in one language. worlds.test.ts checks that every file is complete.
export async function loadStory(worldId: string, locale: string): Promise<WorldStory> {
  return (await import(`../../content/worlds/${worldId}/${locale}.json`)).default;
}
