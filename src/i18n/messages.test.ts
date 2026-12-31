import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import ru from "../../messages/ru.json";
import uz from "../../messages/uz.json";
import { routing } from "./routing";

type Messages = { [key: string]: string | Messages };

const messagesByLocale: Record<string, Messages> = { en, ru, uz };

// Turns nested messages into ["group.key", "text"] pairs.
function flatten(messages: Messages, prefix = ""): [string, string][] {
  return Object.entries(messages).flatMap(([key, value]) =>
    typeof value === "string" ? [[prefix + key, value]] : flatten(value, `${prefix}${key}.`),
  );
}

// Groups that only English has so far. The site shows them in English in every language
// (request.ts). Keep it empty unless a new group has to ship before its translation.
const NOT_TRANSLATED_YET: string[] = [];

function withoutGroups(messages: Messages, groups: string[]): Messages {
  return Object.fromEntries(Object.entries(messages).filter(([group]) => !groups.includes(group)));
}

// The keys a language must have: all of English, or all but the groups above.
function expectedKeys(locale: string): string[] {
  const required = locale === "en" ? en : withoutGroups(en, NOT_TRANSLATED_YET);
  return flatten(required)
    .map(([key]) => key)
    .sort();
}

describe.each(routing.locales)("messages/%s.json", (locale) => {
  const entries = flatten(messagesByLocale[locale]);

  it("has exactly the same keys as English", () => {
    expect(entries.map(([key]) => key).sort()).toEqual(expectedKeys(locale));
  });

  it("has no empty strings", () => {
    expect(entries.filter(([, text]) => text.trim() === "")).toEqual([]);
  });
});
