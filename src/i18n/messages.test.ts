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

const englishKeys = flatten(en)
  .map(([key]) => key)
  .sort();

describe.each(routing.locales)("messages/%s.json", (locale) => {
  const entries = flatten(messagesByLocale[locale]);

  it("has exactly the same keys as English", () => {
    expect(entries.map(([key]) => key).sort()).toEqual(englishKeys);
  });

  it("has no empty strings", () => {
    expect(entries.filter(([, text]) => text.trim() === "")).toEqual([]);
  });
});
