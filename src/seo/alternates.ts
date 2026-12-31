import { routing } from "@/i18n/routing";

// The hreflang links of one page: its address in every language, and the address without a
// language, which sends each visitor to their own. `path` is "" for the hub, else "/about".
export function languageAlternates(path: string, origin = ""): Record<string, string> {
  return {
    ...Object.fromEntries(routing.locales.map((locale) => [locale, `${origin}/${locale}${path}`])),
    "x-default": `${origin}${path || "/"}`,
  };
}
