import type { WorldStory } from "./types";

// Reads the texts of one world in one language. A world that is not translated yet is shown in
// English. worlds.test.ts checks that every file is complete.
export async function loadStory(worldId: string, locale: string): Promise<WorldStory> {
  try {
    return (await import(`../../content/worlds/${worldId}/${locale}.json`)).default;
  } catch {
    return (await import(`../../content/worlds/${worldId}/en.json`)).default;
  }
}
