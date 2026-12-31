// The words on screen, read from the same files as the site, so the tests survive rewording.
import { readFileSync } from "node:fs";

export const LOCALES = ["en", "uz", "ru"] as const;
export type Locale = (typeof LOCALES)[number];

const read = (path: string) => JSON.parse(readFileSync(path, "utf8"));

export const uiTexts = (locale: Locale) => read(`messages/${locale}.json`);
export const caravanTexts = (locale: Locale) => read(`content/worlds/caravan/${locale}.json`);
