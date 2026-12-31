import type { WorldStory } from "./types";

// Reads the texts of one world in one language. A world that is not translated yet is shown in
// English. worlds.test.ts checks that every file is complete.
export async function loadStory(worldId: string, locale: string): Promise<WorldStory> {
  try {
    return await loadStoryFile(worldId, locale);
  } catch {
    return loadStoryFile(worldId, "en");
  }
}

// The file itself, with no fallback: fails when the language has no file. The tests use this, so
// that a missing translation cannot hide behind the English text.
export async function loadStoryFile(worldId: string, locale: string): Promise<WorldStory> {
  return (await import(`../../content/worlds/${worldId}/${locale}.json`)).default;
}
